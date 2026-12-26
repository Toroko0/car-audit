---
id: technology/software/frontend/design-systems-and-a11y-part-2
pillar: technology
subdomain: frontend
tags: [accessibility, wcag, design-system, aria, rtl]
file_types: ["*.tsx", "*.jsx", "*.css", "*.scss", "*.vue", "*.svelte", "*.html"]
---
# Domain Playbook: Design Systems And A11Y (Part 2)

*Covers: Additional edge cases overflowed from `design-systems-and-a11y.md`.*

## Map
- Identify modules, entry points, and configuration relevant to design systems and a11y (part 2).

## Simulate
- Trace failure states, boundary inputs, concurrency races, and lifecycle interruptions.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Unhandled boundary state | Missing guard or cleanup | Runtime crash or stale state |

## Edge Cases
- Verify error handling, resource cleanup, and version/platform compatibility gates.

## Personas
- **End User**: Expects reliable, responsive behavior without silent failures or crashes.

## Line-Level & Implementation Checks
- Check guards, nullability, bounds, thread affinity, and cleanup in `finally`/teardown hooks.

## Verification Commands
```bash
npm test
```

## Learned Edge Cases
- Implementing custom modal dialogs without keyboard focus trap logic allows Tab navigation to escape into background DOM. Wrap modal dialogs in focus trap containers to constrain keyboard focus.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Apply the inert attribute or aria-hidden="true" to the main application container when a modal is open to prevent background navigation.
- Never nest buttons inside links or vice versa, as this creates invalid HTML and completely breaks assistive technology navigation.
- Use aria-live="polite" for standard dynamic updates. Reserve aria-live="assertive" only for critical, time-sensitive errors.
- Provide a visually hidden "Skip to main content" link at the top of the DOM that becomes visible on focus.
- Omitting a Skip to main content link at the top of web pages forces keyboard users to tab through entire site headers on every page load. Include an off-screen skip link that becomes visible on focus.
- Avoid using tabindex values greater than 0, as they break the logical, predictable reading order of the document.
- Provide a `<caption>` element or `aria-label` for data tables to give screen reader users context about the table's purpose before they navigate its cells.
- Defining tabular data headers using th without explicit scope attributes leads to ambiguous screen reader cell navigation in multi-row tables. Provide explicit scope attributes on table header cells.
- Do not autoplay audible video without a visible way to pause or stop it; mute ambient autoplay by default and provide keyboard-accessible controls so it does not obscure assistive speech or trap users in moving content.
- Verify that disabled and tertiary button states still meet minimum WCAG color contrast ratios against their respective backgrounds.
- Constrain keyboard tabbing within active modal dialogs using a focus trap. Prevent interactions outside.
- Strictly map all UI colors to semantic design tokens (e.g., surface-primary) to enable robust dark mode and theme switching.
- Never concatenate translated strings with variables; use interpolation frameworks that support varying word orders across languages.
- Leverage Intl.DateTimeFormat instead of hardcoding localized string formats (like MM/DD/YYYY) to respect the user locale automatically.
- Wrap dynamically inserted variables in <bdi> (Bi-Directional Isolation) tags to prevent RTL text from corrupting the layout of surrounding LTR text.
- Avoid using `new Date("YYYY-MM-DD")` as browser parsing of ISO strings without timezones can inconsistently default to UTC or Local time. Parse explicitly.
- Use `Intl.PluralRules` or a robust i18n library for plurals instead of `count === 1 ? "item" : "items"`, which fails in languages with duals or complex cases.
- Format numbers and currencies using Intl.NumberFormat to respect localized decimal commas and thousands separators.
- Use robust i18n libraries that support complex pluralization rules (e.g., zero, one, two, few, many, other), not just a simple ternary operator.
- Use `Intl.RelativeTimeFormat` for "time ago" displays to ensure grammatically correct plurals and tense across all languages.
- Never concatenate translated fragments (e.g., `t("Welcome") + " " + name`). Use template interpolation so translators can rearrange word order.
- Never rely on hardcoded timezone math (e.g., subtracting hours). Always use `Intl.DateTimeFormat` with the explicit `timeZone` option to handle DST anomalies.
- Keep heading levels sequential for document structure and use CSS for visual sizing; jumping from `<h1>` to `<h3>` for appearance can confuse screen-reader heading navigation.
- Place a skip-to-main-content link before repeated navigation and make it visible on keyboard focus so keyboard users can bypass large headers.
- Use the `ch` (character) unit to limit paragraph `max-width` (e.g., `65ch`) to maintain optimal reading line lengths on ultra-wide desktop monitors.
- Ensure the minimum value in `clamp(MIN, VAL, MAX)` is small enough to fit within narrow mobile screens (e.g., iPhone SE) without causing horizontal scrolling.
- When using CSS `clamp()` for fluid typography, incorporate relative units (`rem`) rather than purely `vw` to ensure text still scales when users activate browser zoom.
- Always use unitless numbers for `line-height` (e.g., `line-height: 1.5`) rather than percentages or ems to ensure correct inheritance across varying font sizes.
- Set `text-size-adjust: 100%` on the body element to prevent iOS Safari from arbitrarily blowing up text sizes when rotating to landscape mode.
- Animate transform and opacity properties instead of width, height, or margins to utilize GPU acceleration and avoid reflows.
- Prioritize animating CSS transform and opacity properties; animating layout properties like margin or padding causes heavy browser repaints.
- Use the @media (hover: hover) media query to prevent hover styles from sticking permanently on mobile touch devices.
- Respect prefers-reduced-motion media queries by disabling or replacing heavy parallax and zoom animations with simple fades.
- Avoid overriding native browser scroll physics. Use CSS scroll-snap if distinct sectional alignment is required.
- Overlaying white text on a vibrant CSS gradient without checking the minimum contrast ratio (4.5:1) at the lightest point of the gradient makes the text illegible for visually impaired users. Fix: Apply a semi-transparent dark overlay (
- Opening a custom modal or dialog without managing the 	abindex constraints allows keyboard users to tab out of the modal into the obscured background UI, trapping them. Fix: Implement a focus trap utility that restricts the Tab key progression exclusively within the modal's DOM children until it is closed.
- Designing interactive mobile buttons or icon links smaller than 48x48 density-independent pixels (dp) causes accidental user touch mis-clicks and accessibility compliance failures. Fix: Enforce a minimum 48x48dp touch target bounding box for all interactive elements using CSS min-width/min-height or transparent padding hit-boxes.
- Binding click handlers to non-semantic div or span elements instead of native button elements breaks keyboard focus, Enter activation, and screen-reader announcements. Use native button or anchor elements for all interactive controls.
- Specifying fractional pixel dimensions (like 10.5px) or odd dimensions in centered flex layouts causes sub-pixel rasterization blur and visual jitter during CSS animations. Fix: Round all layout dimensions and margins to even integer pixel values or enforce an 8px/4px spatial grid system.
- When a custom modal dialog opens without trapping Tab focus inside the dialog and restoring focus to the trigger element on Escape or close, keyboard users tab into hidden background links; implement focus trapping, Escape dismissal, and trigger focus restoration.
- Scaling a complex SVG containing drop shadows or blur effects in a web browser can cause pixelation if the effects are not hardware-accelerated. Fix: Pre-rasterize complex shadow/blur layers into high-res PNGs or replace them with native CSS filters (

