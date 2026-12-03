# explain-this-thing

[![skills.sh](https://skills.sh/b/yasasbanukaofficial/explain-this-thing)](https://skills.sh/yasasbanukaofficial/explain-this-thing)

Portable agent skills that turn any repository or multi-repo workspace into a self-contained, animated HTML architecture portal (`index.html`) and a companion plain-English domain primer (`domain-concepts.html`).

Built to eliminate generic AI-slop UIs by enforcing **Swiss Architectural Blueprint** typography (`Syne` + `IBM Plex Sans` + `JetBrains Mono`), semantic color roles, `<animateMotion>` traveling packet flows, View Transitions drawer inspection, and mandatory `.agents/` / `.claude/` / `.cursor/` context ingestion.

---

## Global Installation (`npx skills`)

Install globally for all your agents (`Antigravity`, `Claude Code`, `Cursor`, `Codex`, `Copilot`, `Windsurf`, `Gemini`):

```bash
# Recommended global install
npx skills add yasasbanukaofficial/explain-this-thing -g

# Or install into the current project only
npx skills add yasasbanukaofficial/explain-this-thing

# Or install a single skill
npx skills add yasasbanukaofficial/explain-this-thing --skill explain-this-thing -g
npx skills add yasasbanukaofficial/explain-this-thing --skill repo-domain-guide -g
```

### Manual Installation

Copy or symlink `skills/explain-this-thing` and `skills/repo-domain-guide` into:
- **Cross-agent (Antigravity / Codex / Gemini / Copilot):** `~/.agents/skills/` (or `.agents/skills/`)
- **Claude Code:** `~/.claude/skills/` (or `.claude/skills/`)

---

## Slash Commands

| Command | What It Does | Output |
|---|---|---|
| `/explain-this-thing` | Reads `.agents/`, `.claude/`, `.cursor/`, `CLAUDE.md`, `AGENTS.md`, and build files, then generates an interactive visual portal with System Topology SVG, animated flows, real-life + technical examples, and a searchable module inspector. | `index.html` |
| `/explain-this-thing update` | Re-scans recent code/branch changes and updates an existing `index.html` without regressing the UI. | Updated `index.html` |
| `/explain-this-thing audit` | Runs `scripts/verify-blueprint.mjs` and fixes broken links, `< 12px` text, JS errors, or AI-slop patterns. | Verified `index.html` |
| `/repo-domain-guide` | Builds a companion domain primer explaining business concepts from scratch in plain English, mapped to exact services/controllers/events with animated flows. | `domain-concepts.html` + topbar link |

---

## Supported Project Archetypes

`/explain-this-thing` automatically adapts its topology bands and tables for:
- **Multi-Repo Microservices** (Clients → Gateway/BFF → Core Services → Adapters → Infra)
- **Full-Stack / Modular Monoliths** (Browser/Mobile → Routes/Actions → Domain Modules → DB/Cache)
- **Event / Data / ML Pipelines** (Sources → Ingestion → Stream/Batch Workers → Stores → Consumers)
- **CLI / Library / SDKs** (Public API/CLI → Core Engine → Plugins/Drivers → Runtime)

---

## Security & Verification

Every generated HTML portal is checked with the bundled zero-dependency, parse-only verifier (no `eval` or `new Function`, no network calls, no secret/env access):

```bash
node skills/explain-this-thing/scripts/verify-blueprint.mjs index.html
```

See [SECURITY.md](SECURITY.md), [CONTRIBUTING.md](CONTRIBUTING.md), and the [MIT License](LICENSE).
