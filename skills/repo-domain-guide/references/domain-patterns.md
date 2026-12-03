# Domain Guide Patterns (Plain-English + Codebase Mapping)

When building `domain-concepts.html` via `/repo-domain-guide`, structure the page for someone with **zero prior domain knowledge**:

## 1. Golden Rule Visual

Start with a 1-glance SVG diagram capturing the single most important mental model of the domain:
- *E-Commerce*: `Storefront → Cart / Checkout → Order State Machine → Payment / Inventory → Fulfillment`
- *Multi-Tenant SaaS*: `Tenant App → Edge Gateway → Shared Core (Tenant Context) → Billing / Webhooks`
- *Event / Data Pipeline*: `Producers → Message Broker → Stream Workers → Projections / Warehouse`
- *Fintech / Ledger*: `Client App → Domain Core → Integration ACL → External Ledger / Switch`

## 2. Real-Life + Technical Animated Scenarios

Include 3–4 interactive scenarios with `<animateMotion>` packet dots, `Step X/N` active-node glow, and two paired boxes below:
- **Real-Life Example**: Named person, concrete everyday action, clear outcome.
- **Technical Trace in Codebase**: Exact services, controllers, headers, queues, and caches.

## 3. Domain Mechanic Diagrams

Use crisp inline SVGs to explain tricky domain rules instead of long paragraphs:
- **Equations / Calculations**: e.g., `Gross Total − Discounts + Tax = Net Payable` or `Quota − Used = Remaining`
- **State Machines**: e.g., `DRAFT → PENDING_REVIEW → APPROVED → PUBLISHED` (or `CREATED → PAID → SHIPPED → DELIVERED`)
- **Branching Hubs**: e.g., `Notification Router → Email / Push / SMS / Webhook` or `Checkout → Card / Wallet / BNPL`
- **Retry / Idempotency Shields**: e.g., `Attempt 1 (Commits) vs Attempt 2 (Matched Idempotency Key → Cached Response)`

## 4. Two-Column Concept Rows & Glossary

- Left column: Concept name + owning service badge.
- Right column: Two side-by-side sub-columns — **Domain Concept** (plain English) and **In This Project** (verified symbol/path).
- End with an instant `/` or `⌘K` filterable **Acronym Glossary** table.
