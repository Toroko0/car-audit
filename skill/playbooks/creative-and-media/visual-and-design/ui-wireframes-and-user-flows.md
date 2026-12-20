---
id: creative-and-media/visual-and-design/ui-wireframes-and-user-flows
pillar: creative-and-media
subdomain: visual-and-design
tags: [wireframes, ux-flows, states, responsive, handoff]
file_types: ["*.fig", "*.svg", "*.html"]
---
# Domain Playbook: UI Wireframes and User Flows

*Covers: Low/mid-fidelity wireframes, multi-step task flows, edge-state matrices, and developer handoff specs.*

## Map
- **Primary Task Funnel**: Entry trigger -> happy-path steps -> confirmation/outcome -> return loop.
- **Screen-State Matrix**: Default/loaded, empty/first-run, loading/skeleton, partial/truncated, error/retry, and permission-denied.
- **Navigation & Backtrack Paths**: Breadcrumbs, cancel/discard confirmations, deep-link entry, and unsaved-changes guards.
- **Responsive Breakpoint Rules**: Desktop (>= 1024px), tablet, and mobile (360-390px) reflow and touch-target specs.
- **Copy & Validation Constraints**: Real data lengths (not Lorem Ipsum), field error phrasing, and inline vs. submit validation.

## Simulate
1. **Cold-Entry & Deep-Link Walkthrough**: Drop a new user directly onto Step 3 via a shared URL or notification click with zero prior context. Verify navigation still shows where they are, what is required, and how to escape safely.
2. **State Completeness Check (5-State Gate)**: Audit every screen in the wireframe against `[Empty, Loading, Populated, Error, Overflow]`. Any screen specifying only the ideal populated state fails engineering readiness.
3. **Worst-Case Content Stress Test**: Replace tidy 2-word names ("Jane Doe") with 45-character names, 0-item lists, 500-item lists, and missing avatars. Check for button wrapping, modal clipping, and overlap.
4. **Click-Count & Thumb-Zone Audit**: Count taps/clicks from entry to task completion on 375x812px mobile viewport. Verify primary CTAs meet `>= 44x44px` tap targets and avoid destructive/primary button adjacency.
5. **30% Scope Cut Simulation**: Identify which secondary filters, widgets, or settings panels can be deferred to v1.1 without blocking the core user job-to-be-done.

## Line-Level & Implementation Checks
- **5-State Screen Coverage**: Verify every screen frame/spec explicitly defines `[Empty, Loading, Populated, Error, Overflow]` states rather than populated-only happy paths.
- **Lorem Ipsum & Fake-Data Sweep**: Scan all wireframe copy, SVG text, and HTML prototypes for `Lorem ipsum`, `John Doe`, or `Test 123` and replace with realistic max-length strings.
- **Touch-Target & Destructive-Spacing Check**: Confirm mobile interactive controls measure `>= 44x44px` and destructive actions ("Delete", "Remove") are separated from primary CTAs with confirmation friction.
- **Keyboard Focus & ARIA Label Annotations**: Verify icon-only buttons, modals, and form errors specify accessible labels, focus-trap rules, and tab order.
- **Escape-Hatch & Backtrack Audit**: Confirm every modal, multi-step wizard, and permission-denied screen provides an explicit Cancel/Back/Retry path that preserves unsaved input.

## Verification Commands
```bash
# Scan HTML/SVG/MD wireframe specs for placeholder Lorem Ipsum or missing alt/aria labels
rg -ni 'lorem ipsum 2>/dev/null |placeholder text|tbd' wireframes/ || true
rg -n '<button[^>]*>' wireframes/*.html 2>/dev/null || true

# Run HTML accessibility/link checks if interactive prototypes exist
npx html-validate wireframes/*.html
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Happy-Path-Only Mockups | Zero empty, loading, error, or offline states designed | Engineers invent inconsistent ad-hoc error screens |
| Lorem Ipsum Layout Mirage | Fake short placeholder copy hides real label lengths | Live UI breaks, wraps awkwardly, or truncates key info |
| Dead-End / Trap Modal | Flow has no Cancel, Back, or escape hatch on failure | Users refresh browser and lose entered form data |
| Unbounded List Explosion | Table/dropdown assumes 5 items, breaks at 200 items | No pagination, search, or virtual scroll specified |
| Destructive Click Misalignment | "Delete Account" sits 4px from "Save" in same color | High accidental data-loss rate; support ticket spike |
| Mobile Shrunk-Desktop Illusion | 4-column desktop grid compressed onto 375px screen | Tiny unreadable text and horizontal scrollbars |

## Edge Cases
- **Multi-Tab / Concurrent Edits**: Specify behavior when a user opens the same draft in two tabs or their auth session expires mid-form (preserve local draft before redirect).
- **Keyboard-Only & Screen-Reader Flow**: Annotate explicit tab focus order, modal focus trapping, and visible focus rings for non-mouse navigation.
- **Async Long-Running Jobs**: For actions taking > 3 seconds, specify progress indicator, background toast, or cancel behavior instead of freezing the UI.

## Personas
- **First-Time Unoriented User**: Skips onboarding tooltips; relies on clear labels and reversible actions.
- **Frontend Implementer**: Hunts for unspecified breakpoints, hover/focus states, and API error mapping.
- **Keyboard / Screen-Reader User**: Blocked by unlabeled icon buttons, focus traps, and hover-only actions.
- **Impatient Mobile Commuter**: Uses one thumb on spotty 3G; needs >= 44px targets and resilient retries.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always design the "first-run empty state" with a single clear CTA and example preview; blank tables without guidance cause immediate user drop-off.
- **Destructive UI Action Lacking Undo or Typed Confirm**: When a destructive action like deleting a workspace or billing history sits next to routine controls with a single click, accidental clicks cause irreversible loss; separate destructive actions visually and pair with undo or explicit confirmation.
- **UI Wireframes Designing Only the Happy-Path State**: When UI wireframes specify only populated ideal states without empty, loading, error, or long-text states, engineering invents ad-hoc fallbacks during build; include all four edge states in every screen spec.
- **UI Wireframes Omitting Empty and Error States**: Delivering UI wireframes that show only populated happy-path data forces developers to improvise empty, loading, and error states, leading to broken layouts. Specify empty, skeleton-loading, and error-recovery states for every screen.
- **UI Wireframe Modal Dialog Keyboard Focus Trap Missing**: When designing modal dialog user flows, omitting explicit focus traps allows keyboard navigation to interact with obscured background elements; require focus trapping and ESC key dismissal in modal wireframe interaction specs.
- **UI Wireframe Touch Target Minimum Dimension Violation**: Designing interactive UI touch targets smaller than 44x44 CSS pixels causes mis-taps on mobile viewports. Enforce a minimum 44x44 pixel touch target bounding box in design wireframes.
