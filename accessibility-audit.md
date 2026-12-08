# Accessibility Audit & Remediation Notes

## Findings Summary
1. **Keyboard Focus Visibility (P0):** Custom buttons use explicit `:focus-visible` outlines (`3px solid #2563eb`) so keyboard navigation position remains clear.
2. **Modal Focus & Escape Return (P0):** `CartDrawer` focuses its close button on open, listens for `Escape` via `useKeyboardEscape`, and restores focus to the prior trigger on close.
3. **Landmark & Label Semantics (P1):** Pages include a skip link (`#main-content`), `<header>`, `<nav>`, `<main>`, `<article>`, and descriptive `aria-label` attributes on interactive controls.
4. **Hydration & Live Announcements (P1):** Cart actions update `aria-live="polite"` status text without mutating layout geometry unexpectedly.
5. **Service Boundary Isolation (P2):** `apiClient` centralizes HTTP status handling and decouples UI components from raw fetch calls.
