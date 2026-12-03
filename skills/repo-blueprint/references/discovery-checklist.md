# Discovery Checklist (Truth-First Ingestion)

Always execute Step 1 before reading source code or proposing any architecture diagram.

## 1. Agent, Rule & Context Files (Read First)

Search for and read these files at the workspace root and inside each sub-repository:

- `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`
- `.claude/rules/*.md`, `.claude/skills/*`
- `.cursor/rules/*.mdc`
- `.agents/rules/*.md`, `.agents/skills/*`, `PRODUCT.md`, `DESIGN.md`
- `docs/ARCHITECTURE.md`, `docs/DEVELOPER_GUIDE.md`, `docs/DOCUMENTATION_INDEX.md`

**Why:** These files encode architectural invariants (tenancy boundaries, call-flow rules, forbidden patterns, security boundaries, formatting, and test gates) that prevent misinterpreting the codebase.

## 2. Verify Against Actual Build & Git State

`README.md` files frequently lag behind reality. Cross-check:

- **Git state**: `git branch -a` per repo (note when a repo's real source is on `development` or a feature branch rather than `main`).
- **Java / JVM**: `pom.xml`, `build.gradle`, `settings.gradle` (Java version, Spring Boot version, Maven vs Gradle, MVC vs WebFlux, Flyway, Kafka, Redis).
- **JS / TS**: `package.json`, `next.config.*`, `tsconfig.json`, `vitest.config.*` (Next.js App Router, React version, Zustand/Redux, Vitest vs Jest, `pnpm`/`npm`/`yarn`).
- **Python / Go / Rust**: `pyproject.toml`, `requirements.txt`, `go.mod`, `Cargo.toml`.

## 3. Choose the Right Project Archetype

Adapt your System Topology SVG layers and catalog tables to match the actual codebase:

| Archetype | Topology Bands | Key Diagrams to Include |
|---|---|---|
| **Multi-Repo Microservices** | Clients → Gateway / BFF → Core Services → Adapters / ACL → Infra | Service-to-service hops, Event/Queue matrix, Core vs Extension split |
| **Full-Stack / Modular Monolith** | Browser / Mobile → Routes / Actions → Domain Modules → DB / Cache / Jobs | Request lifecycle, Module boundary map, Schema/Migration ownership |
| **Event / Data / ML Pipeline** | Sources → Ingestion → Stream / Batch Workers → Stores → Downstream Consumers | DAG / lineage flow, Retry & DLQ path, Backpressure/batching |
| **CLI / Library / SDK** | Public API / CLI → Core Engine → Plugins / Drivers → OS / Network | Execution pipeline, Plugin/Adapter extension contract, Config precedence |

## 4. Map the System Boundaries

Extract and verify:

1. **Core vs Extension Split**: Which code is permanent & shared vs swappable per tenant, plugin, or environment?
2. **Ports, Protocols & Auth**: Exact dev ports, HTTP headers, token/session boundaries, and encryption.
3. **Async & Scheduled Wiring**: Queues/topics (producers, consumers, DLQs) and distributed job locks.
