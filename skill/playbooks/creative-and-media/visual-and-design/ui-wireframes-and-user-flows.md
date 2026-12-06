---
id: creative-and-media/visual-and-design/ui-wireframes-and-user-flows
pillar: creative-and-media
subdomain: visual-and-design
tags: [wireframes, ux-flows, states, responsive, handoff]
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
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always design the "first-run empty state" with a single clear CTA and example preview; blank tables without guidance cause immediate user drop-off.