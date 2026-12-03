# Design System & Anti-Slop Rules

## Default Aesthetic: Swiss Architectural Blueprint

- **Aesthetic School**: Swiss International Typographic Style + Bauhaus drafting precision.
- **Typography**:
  - Display headings: `"Syne"` (`700`–`800`, `-0.03em` tracking, `text-wrap: balance`)
  - Body & UI: `"IBM Plex Sans"` (`15px`, `1.62` line-height, `65–72ch` prose measure, `text-wrap: pretty`)
  - Code, ports, endpoints: `"JetBrains Mono"` (`tabular-nums`)
  - *Bans*: Never use `Inter`, `Roboto`, `Arial`, or `Space Grotesk` as default body/display voices.
- **Color Palette (90% Neutral, 10% Semantic)**:
  - Light: Paper `#F4F5F7` (avoid warm cream/beige), Surface `#FFFFFF`, Recessed `#E8EAEF`, Ink `#111216`, Line `#D8DCE3`.
  - Dark: Paper `#0D0F13`, Surface `#14171D`, Recessed `#1B1F27`, Ink `#F2EFE9`, Line `#262B36`.
  - Semantic Domain Roles:
    - Permanent Core / Shared: Deep Teal (`#0F5257` light / `#2DD4BF` dark)
    - Primary Tenant / Edge / Active Signal: Oxblood Crimson (`#9E1B1B` light / `#F87171` dark)
    - Secondary / Reference Tenant: Slate Cobalt (`#1E3A8A` light / `#60A5FA` dark)
- **Drafting Grid**: Apply `radial-gradient(var(--line) 1px, transparent 1px)` (`20px 20px`) **only** inside `.blueprint-frame` diagram containers.

## Optional Presets (When User Requests Another Direction)

1. **Editorial Technical Monograph**: `Playfair Display` + `Plus Jakarta Sans` + `JetBrains Mono`, chalk `#F7F7F5` + burnished ochre `#B45309` + slate navy `#1E293B`.
2. **Industrial Control Room (Dark-First)**: `Archivo` + `IBM Plex Sans` + `JetBrains Mono`, obsidian `#0A0C0E` + signal emerald `#10B981` + crimson `#E11D48`.

## Absolute AI-Slop Bans

- No purple-to-indigo-to-blue gradients or `#3B82F6` default blue.
- No eyebrow/kicker labels above `<h1>`.
- No hero-metric stat grids (big number + small label cards).
- No one-sided colored border bars (`border-left: 3px solid ...`) on rounded boxes — use full borders + subtle background tint.
- No glassmorphism (`backdrop-blur` + translucent cards) or heavy `shadow-lg` drop shadows.
- No uniform 3-column feature card grids or nested cards inside cards.
- No Unicode emojis standing in for UI icons.
