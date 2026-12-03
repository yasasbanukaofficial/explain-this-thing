# explain-this-thing

[![skills.sh](https://img.shields.io/badge/skills.sh-explain--this--thing-0f5257)](https://skills.sh/yasasbanukaofficial/explain-this-thing)
[![Verify Skills](https://github.com/yasasbanukaofficial/explain-this-thing/actions/workflows/ci.yml/badge.svg)](https://github.com/yasasbanukaofficial/explain-this-thing/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-111216.svg)](LICENSE)

Agent skills that read any repository and generate an interactive, animated `index.html` architecture guide (and an optional `domain-concepts.html` plain-English explainer).

---

## Install

```bash
npx skills add yasasbanukaofficial/explain-this-thing -g
```

For the full design quality bar (`impeccable` + `no-ai-slop-ui`), install the companion design skills too (or the agent will offer to install them automatically on first run):

```bash
npx skills add pbakaus/impeccable --skill impeccable -g
npx skills add 12valor/LLM-SKills --skill no-ai-slop-ui -g
```

Works with Antigravity, Claude Code, Cursor, Codex, Copilot, Windsurf, and Gemini.

---

## Commands

| Command | What it does | Output |
|---|---|---|
| `/explain-this-thing` | Reads your project's `.agents/`, `.claude/`, `.cursor/`, `CLAUDE.md`, `AGENTS.md`, and build files, then builds an interactive architecture page with diagrams, animated flows, and search. | `index.html` |
| `/explain-this-thing update` | Updates an existing `index.html` after code or branch changes. | `index.html` |
| `/explain-this-thing audit` | Runs the verifier script to check JS syntax, links, and layout rules. | `index.html` |
| `/repo-domain-guide` | Creates a companion page explaining the project's business concepts in plain English with real-life + code examples. | `domain-concepts.html` |

---

## What You Get

- **System Diagram**: Interactive layer map—click any module or service to inspect its stack, files, and connections.
- **Animated Flows**: Step-by-step request flows with real-life and technical examples.
- **Zero Dependencies**: Self-contained HTML files you can open directly in any browser, with light/dark mode and `/` search.

---

## Verify Locally

```bash
node skills/explain-this-thing/scripts/verify-blueprint.mjs index.html
```

[Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [MIT License](LICENSE)
