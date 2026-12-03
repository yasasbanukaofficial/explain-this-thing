# repo-blueprint-skills

Portable agent skills that turn any repository or multi-repo workspace into a self-contained, animated HTML architecture portal (`index.html`) and a companion plain-English domain primer (`domain-concepts.html`).

Designed to eliminate generic AI-slop UIs by enforcing **Swiss Architectural Blueprint** typography (`Syne` + `IBM Plex Sans` + `JetBrains Mono`), semantic color roles, `<animateMotion>` traveling packet flows, View Transitions drawer inspection, and mandatory `.agents/` / `.claude/` / `.cursor/` context ingestion.

---

## Installation (`npx skills`)

Install all skills globally or into your workspace:

```bash
# Install all skills from GitHub
npx skills add yasasbanukaofficial/repo-blueprint-skills

# Or install a single skill
npx skills add yasasbanukaofficial/repo-blueprint-skills --skill repo-blueprint
npx skills add yasasbanukaofficial/repo-blueprint-skills --skill repo-domain-guide
```

### Manual Installation

Copy or symlink `skills/repo-blueprint` and `skills/repo-domain-guide` into:
- **Cross-agent (Antigravity / Codex / Gemini / Copilot):** `~/.agents/skills/` (or `.agents/skills/`)
- **Claude Code:** `~/.claude/skills/` (or `.claude/skills/`)

---

## Slash Commands

| Command | What It Does | Output |
|---|---|---|
| `/repo-blueprint` | Reads `.agents/`, `.claude/`, `.cursor/`, `CLAUDE.md`, `AGENTS.md`, and build files, then generates an interactive visual portal with System Topology SVG, animated flows, real-life + technical examples, and a searchable module inspector. | `index.html` |
| `/repo-blueprint update` | Re-scans recent code/branch changes and updates an existing `index.html` without regressing the UI. | Updated `index.html` |
| `/repo-blueprint audit` | Runs `scripts/verify-blueprint.mjs` and fixes broken links, `< 12px` text, JS errors, or AI-slop patterns. | Verified `index.html` |
| `/repo-domain-guide` | Builds a companion domain primer explaining business concepts from scratch in plain English, mapped to exact services/controllers/events with animated flows. | `domain-concepts.html` + topbar link |

---

## Supported Project Archetypes

`/repo-blueprint` automatically adapts its topology bands and tables for:
- **Multi-Repo Microservices** (Clients → Gateway/BFF → Core Services → Adapters → Infra)
- **Full-Stack / Modular Monoliths** (Browser/Mobile → Routes/Actions → Domain Modules → DB/Cache)
- **Event / Data / ML Pipelines** (Sources → Ingestion → Stream/Batch Workers → Stores → Consumers)
- **CLI / Library / SDKs** (Public API/CLI → Core Engine → Plugins/Drivers → Runtime)

---

## Verification

Every generated HTML portal is checked with the bundled zero-dependency verifier:

```bash
node skills/repo-blueprint/scripts/verify-blueprint.mjs index.html
```

## Contributing & License

See [CONTRIBUTING.md](CONTRIBUTING.md). Released under the [MIT License](LICENSE).
