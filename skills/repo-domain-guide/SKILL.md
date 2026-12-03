---
name: repo-domain-guide
description: Use when asked to create a separate domain-concepts.html page explaining a project's business domain from scratch in plain English and mapping each concept to the codebase with animated flow diagrams.
metadata:
  version: "1.0.0"
  license: MIT
---

# Repo Domain Guide

Create a companion `domain-concepts.html` page (and link it from `index.html`'s topbar switcher) that teaches the **business/domain concepts** of a repository from zero background, paired directly with **where each concept lives in code** and **animated real-life + technical flow diagrams**.

---

## Phase 0: Companion Design Skills (`impeccable` + `no-ai-slop-ui`)

1. **Check** if `impeccable` and `no-ai-slop-ui` are installed (`~/.agents/skills/`, `~/.claude/skills/`, `~/.gemini/config/skills/`, `.agents/skills/`).
2. **If missing**, ask the user for confirmation and install them:
   ```bash
   npx --yes skills add pbakaus/impeccable --skill impeccable -g -y
   npx --yes skills add 12valor/LLM-SKills --skill no-ai-slop-ui -g -y
   ```
3. **Apply both** when styling and verifying `domain-concepts.html` (`impeccable detect` + `impeccable shot` if available).

---

## Phase 1: Read Project Context & Domain Surfaces

1. Read `CLAUDE.md`, `AGENTS.md`, `.claude/rules/*.md`, `.cursor/rules/*.mdc`, `.agents/rules/*.md`, and `index.html` (if present) first.
2. Inventory the domain controllers, DTOs, entities, queues, and external integrations to extract every real domain concept (never invent concepts absent from the codebase).
3. Group concepts into 4–6 logical domain sections (e.g., *Core Mental Model*, *Primary Entities/Accounts*, *Transactions/Rails*, *Security & Governance*, *Glossary*).

---

## Phase 2: Visual & Pedagogical Structure

Follow the same **Swiss Architectural Blueprint** design system (`Syne` + `IBM Plex Sans` + `JetBrains Mono`, `#F4F5F7` / `#0D0F13`) as `explain-this-thing`, and apply [references/domain-patterns.md](references/domain-patterns.md):

1. **Topbar Navigation Sync**: Include a `Architecture | Domain Concepts` switcher in both `domain-concepts.html` and `index.html` (responsive on `<= 640px` without button clipping).
2. **Golden Rule Diagram**: Lead with a 1-glance SVG mental model explaining the domain's core separation (e.g., Digital App vs Core Ledger, Control Plane vs Data Plane).
3. **Interactive Real-Life & Technical Flows**:
   - Build 3–4 concrete animated SVG scenarios (`<animateMotion>` traveling packet dots + `Step X/N` active-node glow + `Replay signal`).
   - Show both **Real-Life Example** (named actor, concrete action) and **Technical Trace in Codebase** (exact services, headers, queues, caches).
4. **Domain-Specific Visual Diagrams**:
   - Add at least 2–3 inline SVG visuals for non-obvious domain mechanics (e.g., *Balance vs Hold Equation*, *Retry Idempotency Shield*, *Maker-Checker State Machine*, *Channel Branching Map*).
5. **Two-Column Concept Rows + Acronym Glossary**:
   - Each concept row pairs **Domain Concept (Plain English)** on the left with **In This Project (Exact Code Mapping)** on the right.
   - End with an instant `/` / `⌘K` filterable **Acronym Glossary**.

---

## Phase 3: Verification

Run the blueprint verifier on both `domain-concepts.html` and `index.html`:

```bash
node <path-to-explain-this-thing>/scripts/verify-blueprint.mjs domain-concepts.html index.html
```

Confirm zero JS errors, zero `< 12px` labels, and clean mobile topbar layout.
