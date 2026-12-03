# Craft & Accessibility Floor

Run this checklist (and `scripts/verify-blueprint.mjs`) before declaring any blueprint complete:

- **Minimum Font Size**: Every label, table header, SVG `<text>`, and badge must be `>= 12px` (`node-title: 12.5px`, `node-sub: 12px`, `edge-lbl: 12px`, `band-lbl: 12px`, `th: 12px`).
- **Contrast**: Body text `>= 4.5:1`, large text & UI controls `>= 3:1` in both Light and Dark themes.
- **Browser Surfaces**: Style `::selection`, `::-webkit-scrollbar`, `caret-color`, `:focus-visible`, and `font-variant-numeric: tabular-nums` on ports/counts.
- **Table Padding**: Wrap tables in `.table-wrap` with `padding: 6px` (never let table borders collide flush against a bordered wrapper).
- **Keyboard & Focus**:
  - Use native `<button type="button">` for every interactive trigger (never `<div onclick>`).
  - Support `/` and `Cmd/Ctrl+K` to focus search, `Escape` to clear search or close the inspector drawer.
  - Drawer must have `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, and restore focus to `lastFocusedElement` on close.
- **Mobile Topbar (`<= 640px`)**: Ensure the page switcher and theme toggle never clip or overlap at `390px` width.
