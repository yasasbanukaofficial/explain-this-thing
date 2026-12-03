#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error("Usage: node verify-blueprint.mjs <file1.html> [file2.html ...]");
  process.exit(1);
}

let hasError = false;

function fail(file, msg) {
  console.error(`[FAIL] ${file}: ${msg}`);
  hasError = true;
}

function warn(file, msg) {
  console.warn(`[WARN] ${file}: ${msg}`);
}

for (const filePath of files) {
  const abs = path.resolve(filePath);
  if (!fs.existsSync(abs)) {
    fail(filePath, "File does not exist");
    continue;
  }

  const html = fs.readFileSync(abs, "utf8");
  const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
  const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);

  if (!styleMatch) fail(filePath, "Missing <style> block");
  if (!scriptMatch) fail(filePath, "Missing <script> block");

  if (styleMatch) {
    const css = styleMatch[1];
    if (!css.includes("prefers-reduced-motion")) {
      fail(filePath, "Missing @media (prefers-reduced-motion: reduce) rule");
    }
    const fontSizes = [...css.matchAll(/font-size\s*:\s*([0-9.]+)px/g)].map(m => Number(m[1]));
    const tiny = fontSizes.filter(sz => sz < 11);
    if (tiny.length > 0) {
      fail(filePath, `Found font-size < 11px (${tiny.join(", ")}px); keep labels >= 12px`);
    }
    if (/font-family\s*:[^;]*\b(Inter|Roboto|Space Grotesk)\b/i.test(css)) {
      warn(filePath, "Detected banned default font (Inter/Roboto/Space Grotesk) in font-family");
    }
    if (/backdrop-filter\s*:\s*blur/i.test(css)) {
      warn(filePath, "Detected glassmorphism backdrop-filter blur");
    }
  }

  if (html.includes('id="backdrop"') && !html.includes('role="dialog"')) {
    fail(filePath, 'Drawer backdrop missing role="dialog"');
  }

  if (scriptMatch) {
    const js = scriptMatch[1];
    try {
      // Parse-only syntax check (no execution of untrusted HTML script)
      new vm.Script(js);

      const reposBlock = js.match(/const\s+REPOS\s*=\s*\[([\s\S]*?)\n\];/);
      if (reposBlock) {
        const names = new Set([...reposBlock[1].matchAll(/name\s*:\s*"([^"]+)"/g)].map(m => m[1]));
        const staticRefs = [...html.matchAll(/data-open-repo="([^"]+)"/g)]
          .map(m => m[1])
          .filter(ref => !ref.includes("${"));
        const missing = staticRefs.filter(ref => !names.has(ref));
        if (missing.length > 0) {
          fail(filePath, `Broken data-open-repo targets: ${[...new Set(missing)].join(", ")}`);
        }
      }
      console.log(`[PASS] ${filePath}`);
    } catch (err) {
      fail(filePath, `Script syntax error: ${err.message}`);
    }
  }
}

process.exit(hasError ? 1 : 0);
