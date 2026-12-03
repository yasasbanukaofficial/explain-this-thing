---
name: explain-this-thing
description: Use when asked to explain or document a repository or multi-repo workspace as an interactive visual index.html architecture portal, update an existing blueprint, or audit its UI and flow diagrams.
metadata:
  version: "1.0.0"
  license: MIT
---

# Explain This Thing

Generate a self-contained, visual-first, animated `index.html` architecture portal for any repository or multi-repo workspace. Zero external runtime dependencies, zero walls of prose, zero AI-slop UI.

## Subcommands

- **`/explain-this-thing`** (default / `init`): Companion check → discovery → design contract → generate `index.html` → verify.
- **`/explain-this-thing update`**: Re-scan git branches, build files, and `.claude`/`.cursor`/`.agents` rules; update `index.html` facts without regressing the UI.
- **`/explain-this-thing audit`**: Run `scripts/verify-blueprint.mjs` (and `impeccable detect` / `shot` if installed) on `index.html` and fix any failing craft, link, or JS checks.

---

## Phase 0: Companion Design Skills (`impeccable` + `no-ai-slop-ui`)

To achieve the full craft, typography, color, animation, and visual verification bar:

1. **Check** whether `impeccable` and `no-ai-slop-ui` are already installed (in your active skills list or `~/.agents/skills/`, `~/.claude/skills/`, `~/.gemini/config/skills/`, `.agents/skills/`).
2. **If missing**, ask the user for confirmation to install them with the `skills` CLI before building the UI:
   ```bash
   npx --yes skills add pbakaus/impeccable --skill impeccable -g -y
   npx --yes skills add 12valor/LLM-SKills --skill no-ai-slop-ui -g -y
   ```
3. **Apply both** throughout Phases 2–4: read `no-ai-slop-ui/SKILL.md` and `impeccable/SKILL.md` (`typeset`, `colorize`, `animate`, `delight`, `quieter`), and run `impeccable detect` + `impeccable shot` during verification when installed.

---

## Phase 1: Mandatory Context & Rules Ingestion (Read First)

Before scanning random source files or designing anything, **always read the project's own AI/engineering context files first** so you understand the architecture, conventions, tenancy, and boundaries without guessing:

1. **Agent & Rule Files** (check root and every sub-repo in a workspace):
   - `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`
   - `.claude/rules/*.md`, `.claude/skills/*`
   - `.cursor/rules/*.mdc`
   - `.agents/rules/*.md`, `.agents/skills/*`, `PRODUCT.md`, `DESIGN.md`
2. **Build & Branch Truth** (never trust `README.md` blindly—verify against):
   - `git branch -a` / `git status` (note if key repos are on `development` vs `main` vs feature branches)
   - `pom.xml`, `build.gradle`, `package.json`, `pyproject.toml`, `go.mod`, `Cargo.toml`
   - Actual `controller/`, `service/`, `config/`, `kafka/`, `db/migration/` layouts
3. **Identify the Core Thesis**:
   - Distinguish **permanent core / shared architecture** from **tenant-specific, environment-specific, or swappable edge modules**.
   - See [references/discovery-checklist.md](references/discovery-checklist.md) for stack-specific targets.

---

## Phase 2: Distillation & Design Contract

Never dump raw prose or uniform card grids. Follow [references/design-system.md](references/design-system.md):

1. **Cut Prose**: Keep descriptions to 1–2 crisp lines. Prefer diagrams, tables, and interactive inspection drawers over paragraphs.
2. **Select Aesthetic World** (default: **Swiss Architectural Blueprint**):
   - **Typography**: `Syne` (display) + `IBM Plex Sans` (body, `15px`) + `JetBrains Mono` (code, ports, `tabular-nums`). Never default to `Inter`, `Roboto`, or `Space Grotesk`.
   - **Palette**: Cool drafting paper (`#F4F5F7`) & deep carbon ink (`#111216`) + dark mode (`#0D0F13`). Assign 1–3 semantic domain colors (e.g., Deep Teal `#0F5257` for Core, Oxblood `#9E1B1B` for primary tenant/edge, Cobalt `#1E3A8A` for secondary) while keeping 90% neutral.
   - **Bans**: No purple-to-blue gradients, no eyebrow kickers above `<h1>`, no hero-metric stat grids, no one-sided colored left borders on rounded boxes, no `glassmorphism` card soup, no tiny text `< 12px`.
   - *(Optional)* If the user explicitly asks for a different style, see the Editorial or Control Room presets in [references/design-system.md](references/design-system.md).

---

## Phase 3: Build Visuals, Animations & Concrete Flows

Use [templates/blueprint-shell.html](templates/blueprint-shell.html) as the structural baseline and [references/svg-animations.md](references/svg-animations.md) for diagram mechanics:

1. **Interactive System Topology SVG**:
   - Layered architectural map on a subtle drafting dot-grid (`radial-gradient`), with deployment/domain lens filters (`All` vs `Primary Stack` vs `Reference`).
   - Animated `<circle class="packet-dot">` + `<animateMotion>` pulses flowing down layer connectors.
   - Every service/module node is clickable (`data-open-repo`) and opens the **Slide-Over Inspector Drawer** (`View Transitions API` + `@starting-style`, keyboard `Escape` + focus restoration).
2. **Core Pattern / Wiring Walkthrough**:
   - If the repo has a signature architectural pattern (e.g., multi-tenant factory wiring, plugin registry, event bus), include an interactive SVG switch diagram + 4-step code stepper with a **Copy** button.
3. **Animated Business / Technical Flows**:
   - 3–5 selectable end-to-end flows rendered as animated SVG hop diagrams (`<animateMotion>` packet dots + `Step X/N` active-node glow + **Replay signal** button).
   - Pair **every** flow with two concise boxes below the diagram: **Real-World Scenario** + **Technical Execution** (exact endpoints, headers, queues, DB/cache).
4. **Scannable Reference Tables**:
   - Filterable **Module / Repository Catalog** table (clicking any row opens the Inspector Drawer).
   - **Event / Queue Matrix**, **Code vs Data Boundaries**, and **Engineering Standards** tables.
   - Global `/` or `⌘K` search across all modules, patterns, topics, and ports + persisted Light/Dark mode.

---

## Phase 4: Mandatory Verification Gate

Before reporting completion, run the automated verifier on the generated `index.html`:

```bash
node <path-to-skill>/scripts/verify-blueprint.mjs index.html
```

Fix every reported error (JS runtime failures, broken `data-open-repo` targets, `< 12px` labels, banned AI-slop defaults, missing `prefers-reduced-motion`). If the `impeccable` CLI is installed in the environment, also run `impeccable detect --json index.html` and `impeccable shot index.html` to visually confirm desktop (`1440x900`) and mobile (`390x844`) layouts.
