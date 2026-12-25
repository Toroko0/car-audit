---
id: business-and-finance/growth-and-sales/user-onboarding-and-activation
pillar: business-and-finance
subdomain: growth-and-sales
tags: [onboarding, activation, ttfv, funnel, product-led-growth]
file_types: ["*.tsx", "*.jsx", "*.html", "*.json", "*onboarding*", "*signup*"]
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

## Line-Level & Implementation Checks
- **Pre-Value Field & Gate Count**: Count mandatory `<input>` fields and blocking modals between signup click and first core workflow action; flag if `> 5` required fields or credit card is gated before workspace preview.
- **Empty-State Seed Data**: Verify first-run dashboard components render realistic sample/template data rather than an empty `"0 items"` blank canvas.
- **Invite-Link & Domain-Merge Flow**: Check invite acceptance routes for handling users already signed in under a different email or unverified SSO domain without creating orphan workspaces.
- **Trial Clock Start Trigger**: Inspect trial expiration logic to confirm the clock starts on workspace activation/first meaningful event (or supports grace extensions), not raw email registration.
- **Deterministic Step Telemetry**: Verify every onboarding step emits `user_id`, `workspace_id`, and `step_name` events with consistent naming across client and server.
- **Timezone & Locale Defaults**: Check onboarding schedule/digest defaults use browser/IP-detected timezone (`Intl.DateTimeFormat().resolvedOptions().timeZone`) rather than hardcoded `America/New_York`.

## Verification Commands
```bash
# Scan onboarding UI and config for hardcoded timezones, blocking credit-card gates, or TODOs
rg -n "America/New_York|credit_card|requirePayment|TBD|TODO" --glob "*.{tsx,jsx,html,json,md}" . 2>/dev/null || true

# Verify onboarding telemetry event schema consistency across frontend components
rg -n "track\(|analytics\.track|onboarding_step" --glob "*.{tsx,jsx,ts,js}" . 2>/dev/null || true
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **User Onboarding Measuring Account Creation as Activation**: When growth teams treat email signup as activation instead of tracking first core value delivery, leaky onboarding hides behind high top-of-funnel volume; define activation around the aha-moment action.
- **Mandatory Setup Wizard Blocking Day-Zero Activation**: Forcing new users through a mandatory multi-step configuration wizard before showing product value causes high Day-0 abandonment. Provide a pre-populated sample workspace or progressive setup after the first core action.
- **User Onboarding Deferred Email Verification Feature Lockout**: When allowing users to access core product onboarding flows before verifying email addresses, unverified session timeouts block onboarding completion without clear re-verification triggers; preserve onboarding progress state across email re-verification loops.
- Define activation around completing a repeatable core value workflow (such as creating and sharing one artifact) rather than merely verifying an email address. Celebrating empty signups hides steep early abandonment.
- Launching a twelve-step tooltip spotlight tour across every menu icon on first login trains users to click skip frantically before learning the single workflow they came to accomplish. Replace encyclopedic tours with a short goal-oriented checklist guiding users straight to one meaningful first win.
- When new users land on zero-data empty tables with no sample preview or single clear setup action, many close the tab before seeing value; provide an interactive sample view paired with one obvious next button.
- Dropping newly signed-up users onto empty dashboards with no sample data, quickstart checklist, or single next action stalls time-to-first-value and causes permanent day-one churn. Preload realistic demo fixtures or present one guided first action immediately after signup.
- Allowing trial users to manually tick off setup steps like connect webhook hides broken keys until core features fail silently later. Drive onboarding completion strictly from verified system events.
- Front-loading account setup with profile preferences and tours delays users from experiencing core product value. Defer optional setup until after the user completes one meaningful activation milestone.
- Blocking new users on a mandatory inbox-confirmation wall before letting them explore the workspace adds friction that loses mobile and corporate firewall traffic permanently. Permit instant sandbox preview access while deferring email verification until save, share, or billing actions occur.
- Dropping new users onto a blank dashboard with no sample data or guided checklist forces them to configure schemas before experiencing core value. Preload reversible starter templates or interactive sample projects so users reach the activation milestone in the first session.
- Dropping new signups onto a blank workspace that requires manual imports before showing any output causes rapid first-session abandonment; provide one-click sample datasets or pre-populated templates so users reach value immediately.
- When blocking fresh signups behind long non-skippable feature tours, users click next blindly without absorbing anything; replace forced tours with a short interactive checklist tied to one real task.
- Requiring new signups to invite colleagues before testing the workspace personally creates hesitation and stalls trial activation. Allow solo sandbox trials first and prompt invites right after first output.
- Launching lengthy multi-step tooltip carousels immediately upon first login trains new users to click dismiss rapidly without learning core workflows. Guide newcomers directly to completing one meaningful task and defer secondary tips until contextually relevant.
- Defer optional profile fields, team invites, and billing prompts until after a new user completes their first meaningful core action inside the product. Front-loading multi-step wizards drains signup intent before users experience value.
- Replace multi-step passive tooltip tours with a concise interactive checklist tied to one concrete first win inside the workspace. Sequential walkthrough popups interrupt users attempting to explore naturally.
- Greeting new trial users with an empty analytics grid forces them to imagine value before seeing how the tool works. Seed one realistic removable sample project or interactive demo template at signup.
- Locking new users inside a mandatory multi-step tooltip walkthrough blocks exploration and triggers immediate skips without retention benefit; keep tours optional and celebrate the first completed real workflow action instead.
- Blocking first login behind lengthy sequential tooltip overlays prompts immediate dismissal before users retain button locations. Replace linear tours with short contextual prompts triggered on first feature visit.
- Enabling daily promotional newsletters by default alongside transactional onboarding alerts overwhelms new signups and drives spam reports that hurt deliverability. Separate essential product alerts from marketing emails and default promotional sequences to explicit opt-in.
- Allowing new workspace admins to invite an entire department during first-run setup without surfacing the free-tier seat cap stalls activation when the eleventh invite fails silently; display live remaining seat capacity inside the invite modal and offer a graceful downgrade or queue.
- Allowing new admins to bulk-enter teammate emails without showing the remaining seat quota drops excess invitations silently or errors mid-submission, stalling team activation. Display live remaining seat counts inline before submit and let admins either trim the list or preview upgrade pricing cleanly.
- When new user profiles default silently to UTC instead of detecting browser timezone or prompting confirmation, scheduled reports and reminders arrive at odd hours and erode first-week trust. Auto-detect the local timezone during signup and display it visibly for one-click confirmation.
- Starting a strict seven-day trial countdown at signup in a single corporate timezone cuts off weekend signups in distant regions before their first weekday onboarding session. Start usage-based trial clocks on first meaningful action or include a forty-eight-hour timezone grace period.
