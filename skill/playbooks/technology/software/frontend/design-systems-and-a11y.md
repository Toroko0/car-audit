---
id: technology/software/frontend/design-systems-and-a11y
pillar: technology
subdomain: software
tags: [accessibility, wcag, design-system, aria, rtl]
file_types: ["*.tsx", "*.jsx", "*.css", "*.scss", "*.vue", "*.svelte", "*.html"]
---
# Domain Playbook: Design Systems & A11y

*Covers: UI component libraries, design tokens, WCAG 2.2 AA compliance, keyboard navigation, focus management, screen readers, and RTL/i18n layout.*

## Map
- **Token & primitive hierarchy**: Raw palette/spacing tokens -> semantic tokens (`--bg-surface`, `--text-danger`) -> accessible primitives (`Button`, `Dialog`, `Combobox`).
- **Keyboard & focus model**: Tab order, `roving tabindex` for composite widgets, Escape dismissal, and focus restoration on modal close.
- **Semantic & ARIA layer**: Native HTML elements first (`<button>`, `<a>`, `<label>`), ARIA roles/states (`aria-expanded`, `aria-live`, `aria-describedby`) only where native semantics fall short.
- **Visual & sensory thresholds**: Text contrast (`>= 4.5:1` normal, `>= 3:1` large/UI components), touch targets (`>= 24x24px` WCAG 2.2, `44x44px` mobile), and `prefers-reduced-motion`.
- **Internationalization & RTL**: CSS logical properties (`margin-inline-start`, `padding-block`) and bidirectional text isolation (`dir="auto"`).

## Simulate
- **Keyboard-only end-to-end trace**: Unplug/ignore the mouse and complete the primary user journey (open menu -> filter -> open modal -> submit form -> dismiss toast) using only `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, and Arrow keys; verify zero focus traps outside modals and visible `:focus-visible` ring on every stop.
- **200% zoom & 320px reflow test**: Zoom browser to `200%` and resize viewport to `320px` width; verify zero horizontal page scroll, zero clipped button text, and zero overlapping sticky headers.
- **Contrast & state audit**: Verify normal text `>= 4.5:1`, large text (`>= 18pt` / `14pt bold`) and focus rings/input borders `>= 3:1` across both light and dark themes, including `:hover`, `:disabled`, and error states.
- **RTL + 2x string expansion check**: Flip `<html dir="rtl">` and lengthen labels by `+40%` (German/Finnish simulation); verify directional icons (chevrons/arrows) mirror appropriately while numeric/code values stay LTR, and buttons wrap cleanly without truncation.
- **Screen-reader announcement check**: Trigger form validation error and async toast; verify `aria-invalid="true"`, `aria-describedby`, and `aria-live="polite"` / `role="alert"` announce without stealing focus unexpectedly.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| `<div onClick>` instead of `<button>` | Keyboard or screen-reader user navigates UI | Unreachable via `Tab`, ignores `Enter`/`Space`, silent role |
| Removing `outline: none` without replacement | Designer dislikes browser focus box | Keyboard users have zero clue where focus is on page |
| Modal missing focus trap & return focus | User opens modal, presses `Tab` or `Esc` | Focus escapes behind backdrop; closing modal resets to `<body>` |
| Color-only status indicators | Red/green dot or border without icon/text | Colorblind (~8% male) and screen-reader users miss errors |
| Hardcoded `margin-left` / `text-align: right` | App localized to Arabic or Hebrew (`dir="rtl"`) | Broken padding, overlapping icons, backwards alignment |
| Hover-only tooltips / action menus | Touch user or keyboard user inspects row | Controls unreachable on mobile/tablet and via keyboard |
| Non-semantic icon-only buttons | `<button><svg/></button>` with no `aria-label` | Screen reader announces "button" with zero purpose |

## Edge Cases
- **Nested portals & `z-index` stacking wars**: Dropdown inside a modal renders behind the dialog backdrop or gets clipped by `overflow: hidden` unless portal + focus scope coordinate.
- **Reduced motion & Vestibular triggers**: Parallax, auto-playing carousels, and spring animations cause nausea unless gated behind `@media (prefers-reduced-motion: reduce)`.
- **Placeholder text as `<label>`**: Disappears as soon as user types, failing cognitive/a11y checks and usually failing `4.5:1` contrast.
- **Dynamic route changes in SPAs**: Client-side navigation leaves screen-reader virtual cursor at bottom of old page unless focus moves to `<main>` or `<h1>` and `document.title` updates.
- **Custom scrollbars / `user-scalable=no`**: Disabling pinch-to-zoom (`maximum-scale=1`) breaks low-vision mobile users (`WCAG 1.4.4`).

## Personas
- **Keyboard-Only Power User**: Navigates the entire app without touching a trackpad, expecting predictable Tab order and `Esc` dismissal.
- **Screen-Reader Navigator**: Jumps between headings (`H1-H3`), landmarks, and form controls expecting concise labels and live-region feedback.
- **200%-Zoom Low-Vision User**: Views the UI at `320px` effective width with high-contrast OS mode and `prefers-reduced-motion` enabled.
- **RTL Long-String Translator**: Runs the interface in Arabic (`dir="rtl"`) and German (`+40%` button text length).

## Line-Level & Implementation Checks
- **Interactive semantic elements**: Check JSX/HTML for `<div onClick>` or `<span onClick>` without `role="button"` + `tabIndex={0}` + `onKeyDown`; prefer native `<button type="button">` and `<a href>`.
- **Accessible names & focus visibility**: Verify icon-only buttons set `aria-label`, form inputs link `<label htmlFor>` + `aria-describedby` for errors, and CSS never sets `outline: none` without `:focus-visible` styling.
- **Logical CSS & reduced-motion media queries**: Flag physical directional CSS (`margin-left`, `padding-right`, `text-align: left`) in RTL-capable apps; require `margin-inline-start` / `padding-inline-end` and `@media (prefers-reduced-motion: reduce)`.
- **Focus trap & restoration on modals**: Confirm dialogs/drawers trap `Tab`, close on `Escape`, and restore focus to the triggering element on unmount.

## Verification Commands
- `npx eslint .` (with `eslint-plugin-jsx-a11y`) — flags missing `alt`, non-interactive `onClick`, and invalid ARIA attributes.
- `npx stylelint "**/*.{css,scss}"` — checks logical properties, contrast tokens, and CSS syntax.
- `npx playwright test` (with `@axe-core/playwright`) — runs automated WCAG 2.2 AA and keyboard-navigation checks.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **A11y ARIA Expanded Toggle Screen Reader State Desync**: When building accessible disclosure components, toggling DOM visibility without updating aria-expanded attributes keeps screen readers out of sync with visual state; update aria-expanded attributes synchronously on click events.
- **ARIA Live Region Rapid Queue Truncation**: Updating aria-live region inner text rapidly without debouncing or queuing causes screen readers to drop preceding announcements before they finish speaking; debounce state notifications or append items into an accessible notifications log.
- **Combobox Active Descendant Selection State Mismatch**: Managing combobox listbox selection via aria-activedescendant without synchronizing DOM focus attributes or option element IDs causes screen readers to read outdated list item selections; update aria-activedescendant on arrow navigation and maintain matching item DOM IDs.
- **Windows High Contrast Mode Custom Focus Ring Failure**: Replacing native browser focus outlines with CSS box-shadow styles renders focus rings invisible in Windows High Contrast Mode because forced colors mode strips box shadows; pair custom focus styles with transparent outline declarations.
- **Modal Overlay Background Body Touch Scroll Leak**: Displaying modal overlays without locking body scroll or setting touch action boundaries allows touch drag gestures inside the modal to scroll underlying page content; apply overflow hidden to document root and set overscroll-behavior contain.
- **CSS Keyframe Animation Reduced Motion Preference Bypass**: Triggering UI state transitions via CSS keyframe animations without checking prefers-reduced-motion media features causes vestibular discomfort; wrap movement animations inside prefers-reduced-motion no-preference media queries or provide static fade fallbacks.
- **Responsive Data Table Display Grid ARIA Role Loss**: Applying display grid or display flex to HTML table tags for responsive layout overrides native table accessibility tree roles; re-apply explicit ARIA table, row, and cell roles when overriding table CSS display properties.
- **Shadow DOM Slot Boundary ARIA Reference Isolation**: Referencing slotted element IDs from inside Shadow DOM roots via aria-labelledby or aria-describedby breaks accessible name resolution because ARIA ID references cannot cross Shadow DOM boundaries; pass accessible labels via host attributes or slotted label slots.
- **Data Table Missing Semantic th Scope and Caption**: Rendering data tables with `<div>` grids or `<td>` cells without `<th scope="col">` / `<th scope="row">` and `<caption>` prevents screen readers from announcing column headers per cell; use semantic `<table>` markup with `scope`.
- **Hover-Only Tooltip Unreachable by Keyboard Users**: Triggering tooltips exclusively on `onMouseEnter` leaves keyboard-only and touch users unable to read them; trigger tooltips on both `:hover` and `:focus-visible` and dismiss on `Escape`.
- **Tooltip Hover Dismissal and Keyboard Escape Defect**: Displaying hover tooltips on focused elements without supporting Escape key dismissal or hover persistence violates WCAG content on hover or focus rules; handle Escape key events to dismiss tooltips without altering keyboard focus.
- **ARIA Live Assertive Announcement Spam**: Avoid setting `aria-live="assertive"` on frequently updating UI regions (such as keystroke counters or live feeds), as assertive politeness interrupts screen reader speech immediately; use `polite` instead.
