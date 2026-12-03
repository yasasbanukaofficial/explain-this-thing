#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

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
    const els = {};
    const mkEl = () => ({
      innerHTML: "",
      textContent: "",
      value: "",
      style: {},
      dataset: {},
      classList: { toggle() {}, add() {}, remove() {}, contains() { return false; } },
      addEventListener() {},
      querySelector() { return mkEl(); },
      querySelectorAll() { return []; },
      appendChild() {},
      focus() {},
      getAttribute() { return ""; }
    });
    const doc = {
      getElementById: id => (els[id] ||= mkEl()),
      querySelectorAll: () => [],
      addEventListener() {},
      body: mkEl()
    };
    const IO = function () { return { observe() {} }; };
    const ls = { getItem() { return null; }, setItem() {} };
    const noopInterval = () => 1;
    const noopClear = () => {};

    try {
      const fn = new Function(
        "document",
        "IntersectionObserver",
        "localStorage",
        "setInterval",
        "clearInterval",
        js + "; return typeof REPOS !== 'undefined' ? REPOS : null;"
      );
      const repos = fn(doc, IO, ls, noopInterval, noopClear);
      if (Array.isArray(repos)) {
        const names = new Set(repos.map(r => r.name));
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
      fail(filePath, `Script execution error: ${err.message}`);
    }
  }
}

process.exit(hasError ? 1 : 0);
