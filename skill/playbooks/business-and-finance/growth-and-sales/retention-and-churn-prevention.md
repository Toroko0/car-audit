---
id: business-and-finance/growth-and-sales/retention-and-churn-prevention
pillar: business-and-finance
subdomain: growth-and-sales
tags: [retention, churn, nrr, cohorts, customer-success]
file_types: ["*.xlsx", "*.tsx", "*churn*", "*retention*"]
---
# Domain Playbook: Retention & Churn Prevention

*Covers: Cohort retention models, health scoring, cancel/pause flows, and CS renewal playbooks.*

## Map
1. **Cohort & Segment Split**: Separate logo churn vs. dollar churn (GRR/NRR), and segment SMB monthly vs. mid-market/enterprise annual cohorts.
2. **Leading Health Signals**: Identify usage drops `30-60 days` before renewal (champion departure, weekly active seats `< 40%`, zero API/integration calls, unresolved Sev-2 tickets).
3. **Involuntary vs. Voluntary Split**: Partition failed card/invoice churn from deliberate cancellations.
4. **Save & Offboarding Flow**: Trace cancel-button steps (pause option, plan downgrade, structured exit reason capture, win-back trigger).
5. **Renewal Cadence**: Map `T-90`, `T-60`, `T-30` executive value reviews ahead of auto-renew notice deadlines.

## Simulate
1. **Logo vs. NRR Math Check**: Compute `GRR = (Start_ARR - Contraction - Churn) / Start_ARR` (capped at `100%`) and `NRR = (Start_ARR + Expansion - Contraction - Churn) / Start_ARR`:
   - Flag if `NRR >= 105%` hides `30%` annual SMB logo churn (masked by 2 whale expansions — unsustainable once expansion saturates).
2. **Cohort Curve Flattening Check**: Inspect Month `1, 3, 6, 12` retention curves; if the curve slopes continuously toward `0%` without plateauing by Month 6, acquisition is pouring into a leaky bucket.
3. **Cancel-Save Economics**: Verify save discounts (`30%` off for 3 months) do not train healthy customers to click "Cancel" every quarter as a coupon hack.
4. **CS Capacity Ratio**: Check `ARR_per_CSM`; if a CSM manages `> $3M` across `150+` high-touch accounts, `T-60` proactive saves are mathematically impossible (`< 1h/account/quarter`).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Blended Average Churn | Averaging 1-yr annual and monthly plans | Masks acute Month-2 drop-off in new monthly cohorts |
| Champion Single-Thread Risk | Only 1 user logs in at `$50k` account | Champion leaves job; silent non-renewal 6 months later |
| Hostile Cancel Dark Pattern | Requiring phone call to cancel `$19/mo` | Triggers bank chargebacks, FTC/regulatory risk, brand hate |
| Lagging-Only Health Score | Alert fires only when renewal quote ignored | Customer already signed rival contract 45 days earlier |
| Involuntary Churn Neglect | No smart dunning or card-updater retries | Loses 20-35% of total churn to expired credit cards |
| Coupon-Trained Cancellations | Instant 50% off shown on every cancel click | Loyal users game cancel flow repeatedly; ARPU erodes |

## Edge Cases
- **Seasonal Usage Businesses**: Tax, school, or event businesses go silent for 4 months naturally; offer low-cost "park/archive" tier instead of losing full account and historical data.
- **Auto-Renew Notice Trap**: Sending renewal notice only 7 days before a 30-day opt-out deadline causes hostile escalations and forced refunds.
- **M&A / Restructuring Contraction**: Seat reduction due to customer layoffs requires graceful downsell path to keep logo for future rebound.
- **Support-Ticket Churn Correlation**: Accounts with `>= 3` reopened tickets in 30 days churn at `3-4x` baseline; route directly to engineering/CSM escalation, not automated NPS surveys.

## Personas
- **Ghosting Champion**: Replaced internally; new manager has zero context on why your tool was bought.
- **Coupon-Hunting Subscriber**: Clicks cancel quarterly expecting an automatic retention discount modal.
- **Seasonal Operator**: Wants data preserved cheaply during off-season rather than permanent cancellation.
- **Overloaded CSM**: Manages 180 accounts and only notices churn risks after cancellation tickets arrive.

## Line-Level & Implementation Checks
- **GRR vs. NRR Formula Integrity**: Check cohort spreadsheet/SQL definitions to confirm `GRR` caps at `100%` (excludes expansion) and `annual` vs. `monthly` plans are not blended into a single headline churn rate.
- **Cancel-Flow Dark Pattern Check**: Inspect cancel UI components to verify online self-serve cancellation takes `<= 3` clicks without forced phone calls or hidden buttons.
- **Save-Offer Cooldown Guard**: Check retention discount logic for per-account cooldown (`>= 12 months`) so repeat cancel-clicks cannot farm infinite 30–50% coupons.
- **Dunning & Card-Updater Retries**: Verify billing webhook/config enables smart retry schedules (`>= 4` retries over 14–21 days) and pre-expiry email nudges for involuntary churn.
- **Auto-Renew Notice Window**: Check renewal email templates and scheduler triggers fire `>= 30 days` before annual auto-renew opt-out deadlines.
- **Health Score & Single-Thread Alert**: Verify SQL/telemetry health queries flag accounts with `< 40%` active seats, `>= 3` reopened tickets in 30 days, or only `1` active user.

## Verification Commands
```bash
# Search billing/cancel-flow code and SQL for dunning retries, save-offer cooldowns, and GRR/NRR formulas
rg -n "GRR|NRR|cancel|dunning|cooldown|auto_renew|TBD|TODO" --glob "*.{sql,tsx,md,csv}" . 2>/dev/null || true

# Verify cohort retention CSV has no Month-N values > 100% for GRR or missing cohort_month keys
python3 -c "import csv, sys; rows=list(csv.DictReader(open(sys.argv[1]))); bad=[r for r in rows if float(r.get('grr_pct',0)) > 100]; print('Invalid GRR > 100%:', len(bad))" <target_file>
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Retention Program Reacting Only After Cancellation Click**: When customer success intervenes only when a user clicks cancel, switching decisions are already locked in; instrument leading usage-drop and seat-utilization alerts 30 to 60 days ahead of renewal.
- **Churn Surveys Triggered Only After Subscription Cancellation**: Collecting cancellation reasons exclusively via exit popups captures lagging symptoms weeks after engagement silently collapsed and offers little chance to save the account. Trigger proactive health checks and contextual check-ins on leading disengagement signals such as declining weekly active usage.
- **Friction-Heavy Cancellation Driving Chargebacks**: Blocking self-serve subscription cancellation behind phone-only support or multi-step dark patterns prompts frustrated customers to file bank chargebacks, harming payment processor standing. Offer clear self-serve cancellation with optional pause or downgrade alternatives.
- **Retention Win-Back Campaigns Offering Perpetual Deep Discounts**: Automatically emailing large percentage discounts whenever a customer clicks cancel trains price-sensitive subscribers to churn and re-subscribe repeatedly to harvest promotional rates. Limit win-back incentives strictly by cooling-off windows and diagnose value or onboarding gaps before discounting.
- Monitoring a single aggregate monthly churn percentage lets mature sticky legacy accounts hide sudden early drop-off among newly onboarded signups. Track retention separately by signup cohort across days seven, thirty, and ninety to spot onboarding regressions early.
- Sending annual renewal reminders only a week prior to billing collides with corporate procurement cycles and prompts defensive cancellations. Trigger renewal touchpoints 60 to 90 days before contract end.
- Making cancellation harder than signup triggers bank disputes, regulatory risk, and hostile social posts that cost more than retained fees. Keep cancellation self-serve and collect brief optional exit feedback.
- Displaying automatic discount offers on every cancellation attempt teaches customers to trigger cancel screens to lower renewals permanently. Cap save offers per account per year and route high-value accounts to pause options.
- Separate unpaid trial expiration drop-off strictly from paying-subscriber churn curves inside retention reporting. Mixing trial non-conversions into paid churn distorts true product stickiness and obscures billing-recovery issues.
- Offer a self-serve subscription pause or lower-tier retention option alongside a transparent one-click cancel button for users with temporary inactivity. Presenting only an all-or-nothing cancel path permanently churns cyclical customers who intended to return.
- Reporting a single blended monthly churn percentage across new and tenured customers conceals catastrophic first-month onboarding attrition behind loyal long-term accounts. Segment retention curves separately by signup cohort and tenure age before prioritizing fixes.
- When a self-serve cancellation screen always grants an automatic discount without cooldown, customers repeatedly click cancel to lock in lower rates; enforce a once-per-12-month eligibility cap and tie offers to exit-survey reasons.
- Giving seasonal or project-based customers no pause option turns temporary lulls into permanent churn requiring costly re-acquisition later. Offer a clean timed billing pause preserving saved workspaces.
- Offer granular digest frequency controls (instant, weekly, or muted) directly inside notification footers rather than binary unsubscribe-all links. Over-frequent emails push mildly engaged users into permanent opt-outs.
- Triggering customer success alerts only on full account closures lets shrinking usage erode enterprise revenue silently over quarters. Monitor active seat drops and trigger proactive health checks early.
- Forcing canceling self-serve customers to call sales or navigate buried menus triggers public complaints and credit-card chargebacks that cost far more than lost subscriptions; offer a clean one-page cancel flow with optional pause or downgrade alternatives.
- Waiting until a customer clicks cancel leaves no time to intervene on annual or auto-renewing plans that already stopped delivering value months earlier. Track leading product-usage decay and seat inactivity alerts so outreach triggers well before the renewal notice window.
- Blocking subscription cancellation behind a mandatory free-text survey forces frustrated users to enter gibberish or abandon the flow and dispute the next charge via their bank. Use single-click structured reason chips with an optional comment field and confirm cancellation immediately.
- Measuring customer satisfaction only via exit surveys misses silent disengagement while accounts are still salvageable; monitor declining core-action frequency weeks prior and trigger proactive outreach before renewal dates.
- Offering steep last-minute discounts to hit quarterly close targets signals to prospects and existing customers that published list prices are fake, causing deliberate delays into quarter-end. Cap discretionary discounting strictly, trade price concessions for multi-year terms, and anchor renewals on demonstrated usage value.
- When free trials convert silently into paid charges without an advance reminder email, surprised customers file disputes and churn loudly; send a clear notice 48 to 72 hours prior with an easy cancel link.
- Limit win-back promotional discounts strictly to returning accounts inactive past a meaningful cooling window and focus messaging on newly shipped product fixes first. Instant heavy discounts after canceling train savvy buyers to churn periodically for coupons.

- When involuntary payment failure cuts off active subscribers on the exact billing timestamp with zero grace window, solvable card expirations become preventable churn; pair smart retry schedules with a short read-only grace period and clear card-update prompts.
- When automated failed-payment notices default to a no-reply sender, customers who hit billing questions cannot respond and churn involuntarily despite wanting to stay subscribed. Route payment-recovery notices through a monitored support inbox and include a direct billing update link.
- Evaluating annual renewal deadlines in local server time rather than coordinated universal time cuts off customers up to twenty-four hours before their stated expiration date. Store renewal timestamps in UTC with an explicit grace window covering all global timezone offsets.
- When subscription pause or freeze states exclude accounts from active churn metrics without capping pause duration, stalled accounts mask a delayed churn cliff and inflate reported retention; cap pauses at 60 to 90 days, send scheduled re-activation reminders, and track paused MRR separately.
