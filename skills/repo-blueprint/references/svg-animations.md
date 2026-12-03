# SVG Diagrams, Traveling Packets & View Transitions

## 1. Animated Traveling Packet Dots (`<animateMotion>`)

Use native SVG `<animateMotion>` on `<circle class="packet-dot" r="4.5">` paired with dashed `.signal-pulse` paths so readers immediately see direction and causality:

```xml
<line class="flow-line" x1="168" y1="55" x2="196" y2="55" marker-end="url(#arr)" />
<line class="signal-pulse" x1="168" y1="55" x2="194" y2="55" />
<circle class="packet-dot" r="4">
  <animateMotion dur="1.2s" begin="0.45s" repeatCount="indefinite" path="M168,55 L196,55" />
</circle>
```

- Stagger `begin` across sequential hops (`0s`, `0.45s`, `0.90s`, ...) so the flow reads left-to-right.
- Include a **Replay signal** button that re-renders the flow SVG and restarts the hop cycle.

## 2. Step-by-Step Active Node Highlight

Cycle an `.svg-node-active` class across nodes every `1400ms` and update a live `.hop-pill` (`Step X/N: <Node Name>`), giving readers a synchronized visual + textual anchor.

## 3. View Transitions Drawer Inspection

Wrap drawer open/close in `document.startViewTransition()` (with graceful instant fallback) and `@starting-style` for crisp `240ms` mechanical entrance (`cubic-bezier(0.16, 1, 0.3, 1)`).

## 4. Accessibility & Reduced Motion

Always include:

```css
@media (prefers-reduced-motion: reduce) {
  .signal-pulse { animation: none; stroke-dasharray: none; }
  .packet-dot { display: none; }
  * { scroll-behavior: auto !important; }
}
```
