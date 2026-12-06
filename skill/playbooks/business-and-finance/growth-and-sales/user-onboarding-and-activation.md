---
id: business-and-finance/growth-and-sales/user-onboarding-and-activation
pillar: business-and-finance
subdomain: growth-and-sales
tags: [onboarding, activation, ttfv, funnel, product-led-growth]
---
# Domain Playbook: User Onboarding & Activation

*Covers: Signup flows, first-run product tours, B2B implementation plans, and activation milestone definitions.*

## Map
1. **Aha! Moment Definition**: Identify the concrete user action correlated with Day-30 retention (e.g., "invited 2 teammates and completed 1 workflow"), not vanity events like "logged in."
2. **Step-by-Step Friction Ledger**: Count every screen, form field, OAuth/verification email, API key paste, and data import required before first value.
3. **Empty-State & Sample Data Path**: Verify whether a new user sees realistic templates/seed data or a blank dashboard requiring 30 minutes of manual setup.
4. **Persona Split**: Separate solo evaluator, team admin (needs SSO/billing), and invited collaborator (needs instant context).
5. **Fallback & Rescue Triggers**: Map automated nudges, concierge calls, or checklist recovery when users stall at a high-drop step for `> 24h`.

## Simulate
1. **Time-to-First-Value (TTFV) Budget**: Time every step from landing click to Aha! completion on a cold browser:
   - Self-serve PLG threshold: `TTFV <= 5 minutes` and `<= 5 mandatory fields` before experiencing core product value.
   - Calculate cumulative conversion: `5` steps at `70%` each = `0.7^5 = 16.8%` end-to-end activation; cutting 2 gates boosts activation to `34.3%`.
2. **Dead-End Cold-Start Walk**: Create a fresh account with no existing team, no CSV file handy, and no admin permissions; verify a working interactive path still succeeds.
3. **Invited-Teammate Loop**: Simulate clicking an invite link while logged into a different email or unverified domain; verify seamless join without orphaned workspace creation.
4. **Telemetry Audit**: Verify every onboarding step emits deterministic `user_id` + `workspace_id` events so drop-off funnel math has `< 2%` untracked loss.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Premature Paywall / CC Gate | Credit card required before seeing workspace | 60-85% drop-off before users understand product value |
| 12-Step Tooltip Tour | Modal popups block clicks on Day 1 | Users mash "Skip" and forget every UI cue immediately |
| Blank-Canvas Empty State | Dashboard shows "0 items" with tiny "+ New" | Solo evaluators bounce unable to picture real workflow |
| Admin-Blocked Integration Gate | First step requires AWS/IT admin credentials | Champion stalls waiting 3 weeks for IT ticket; trial expires |
| Vanity Activation Metric | Defining activation as "email verified" | Funnel looks 85% healthy while D30 retention sits at 4% |
| Broken Invite Domain Merge | Invited user signs up separately instead | Creates duplicate billing workspace; team splits data |

## Edge Cases
- **Trial Clock Expiry Before Setup**: A 7-day or 14-day clock starts on signup even when enterprise procurement or data sync takes 10 days; trigger trial clock on first active event or provide one-click extension.
- **Mobile Signup to Desktop App**: User registers via phone ad click while core workflow requires desktop IDE or large screen; provide "email me desktop link" handoff instead of dead mobile UI.
- **SSO Enforcement Trap**: Domain-claimed SSO blocks contractor or external agency guest invites unless explicit guest-bypass rules exist.
- **Locale & Timezone Defaults**: Defaulting onboarding schedules to `America/New_York` breaks international users' first automated digest or calendar sync.

## Personas
- **Impatient Solo Evaluator**: Closes the tab within 90 seconds if forced to fill company size, phone number, and watch a video.
- **Non-Admin Champion**: Wants to test the workflow before asking IT/Security for OAuth approval.
- **Invited Collaborator**: Clicks a Slack/email link expecting to jump directly to the shared item, not a generic wizard.
- **High-Touch Enterprise Admin**: Needs bulk CSV/SCIM provisioning and clear progress milestones across 50 seats.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
