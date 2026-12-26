---
id: business-and-finance/growth-and-sales/referrals-and-viral-loops
pillar: business-and-finance
subdomain: growth-and-sales
tags: [referrals, viral-loops, k-factor, growth, fraud-prevention]
file_types: ["*.json", "*.tsx", "*referral*"]
---
# Domain Playbook: Referrals & Viral Loops

*Covers: Double-sided referral programs, product-led sharing loops, affiliate programs, and invite mechanics.*

## Map
1. **Loop Type Classification**: Distinguish organic collaborative virality (team workspaces, shared docs), casual exposure ("Powered by" badges), and incentivized referral programs.
2. **Loop Steps**: Trace `Active User -> Trigger Moment -> Share Action -> Recipient Landing -> Signup -> Activation -> Reward Unlock`.
3. **Incentive & Fraud Controls**: Map who gets rewarded, reward timing (on *paid/activated* conversion vs. raw signup), and abuse prevention (self-referrals, disposable emails, payout caps).
4. **Unit Economics Ceiling**: Compare `Total_Referral_Cost (Reward_A + Reward_B + Ops)` against paid CAC and gross margin.

## Simulate
1. **Viral Coefficient (`K`) & Cycle Time Math**: Compute `K = i * c` where `i` = average invites sent per active user and `c` = conversion rate per invite:
   - Example: `2.0` invites * `15%` conversion = `K = 0.30` (amplifies acquisition by `1 / (1 - 0.30) = 1.43x`, does NOT create runaway `K > 1` exponential growth!). Flag any forecast assuming `K > 1.0` without observed multi-cohort proof.
2. **Sybil / Self-Referral Abuse Test**: Try creating Account A, referring `A+alias@example.com` with virtual debit card or free trial; verify reward unlocks *only* after paid invoice clearance or real payment method + threshold usage.
3. **Social Capital Risk Check**: Walk through the exact pre-filled share copy; would a respected professional feel embarrassed posting it to colleagues or LinkedIn?
4. **Reward Cannibalization Check**: Simulate existing organic buyers hunting public coupon sites for referral codes (`"refer-a-friend 20% off"`), turning organic zero-CAC signups into subsidized referrals.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Rewarding Raw Email Signups | `$25` credit granted before payment/activation | Bot farms drain promo budget overnight with fake accounts |
| "K > 1" Fantasy Spreadsheet | Model assumes every user brings 1.5 new users | Real K = 0.15; acquisition forecast misses by 80%+ |
| One-Sided Selfish Incentive | "Get $50, friend gets nothing" | Feels spammy to share; lower conversion than double-sided |
| Cringe Auto-Spam Contacts | Importing address book & auto-DMing contacts | Destroys user trust, app store rating collapses |
| Hidden Deep-Menu Referral Link | Link buried 4 clicks inside Billing Settings | <1% of satisfied users ever discover program exists |
| Uncapped Affiliate Leakage | Coupon sites hijack brand-search keywords | Pays 20% commission on users already searching brand name |

## Edge Cases
- **Enterprise Procurement Block**: Corporate employees cannot accept personal `$100` Amazon gift cards due to anti-bribery policies; offer account credit, charity donation, or swag instead.
- **High-Churn Mercenary Cohort**: Aggressive cash bounties attract reward-hunters who cancel immediately after payout clears (`Month 2` retention near `0%`).
- **Broken Attribution Across Devices**: Recipient clicks link on mobile Safari, then converts 3 days later on desktop Chrome, losing attribution and causing angry support tickets.
- **B2B Workspace Invite Collision**: "Invite teammate" mixed with "Refer external company" triggers wrong reward rules if domain matching is omitted.

## Personas
- **Bonus-Farming Abuser**: Spins up 50 virtual cards and alias emails to farm uncapped signup credits.
- **Brand-Conscious Champion**: Refuses to share tools that auto-spam contacts or attach tacky giant watermarks.
- **Coupon-Code Poacher**: Googles `"[Product] referral code"` right at checkout, capturing credit on organic intent.
- **Compliance-Bound Enterprise User**: Legally barred from accepting personal cash kickbacks for vendor recommendations.

## Line-Level & Implementation Checks
- **Reward Trigger Gate**: Inspect referral reward logic to verify payouts trigger on `invoice.paid` / `activated_user` events, never on raw `user.created` or unverified email signup.
- **K-Factor Formula Bounds**: Check spreadsheet/model cells for `K = invites_per_user * conversion_rate`; flag any forecast where `K >= 1.0` without historical cohort backing.
- **Self-Referral & Email-Alias Deduplication**: Verify code/rules normalize `+alias` emails (`a+1@domain.com`), block same-domain B2B teammate invites from referral bounties, and cap rewards per referrer.
- **Pre-Filled Share Copy & Disclosure**: Review exact share copy strings for spammy claims, missing FTC/affiliate disclosure (`"referral link"` / `"credit"`), or embarrassing tone.
- **Cross-Device Attribution Persistence**: Verify referral codes/cookies persist across OAuth redirects and `localStorage`/server-side session storage (`>= 30 days` TTL).
- **Unit Economics Ceiling**: Check `reward_referrer + reward_referee + ops_cost < target_CAC * gross_margin` in pricing/promo config.

## Verification Commands
```bash
# Audit referral code/config for signup-only triggers, missing caps, or hardcoded promo values
rg -n "user\.created|onSignup|max_rewards|referral_code|TBD|TODO" --glob "*.{ts,tsx,json,md}" . 2>/dev/null || true

# Check referral ledger CSV for self-referrals (matching IP, domain, or +alias email)
python3 -c "import csv, re, sys; norm=lambda e: re.sub(r'\+[^@]+','',e.lower().strip()); rows=list(csv.DictReader(open(sys.argv[1]))); dupes=[r for r in rows if norm(r.get('referrer_email',''))==norm(r.get('referee_email',''))]; print('Self-referrals:', len(dupes))" <target_file>
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Tie referral reward issuance to settled billing events (not raw signups) and enforce a 30-60 day pending hold past standard refund and dispute windows; instant signup rewards invite self-referral farming and chargeback abuse.
- Issuing uncapped lifetime referral rewards without checking gross margin or coupon-site hijacking turns branded search buyers into subsidized payouts. Cap per-referrer rewards and exclude brand-keyword affiliates.
- Applying percentage-based referral bonuses across multiple currencies without defined rounding and minimum redemption thresholds creates stranded sub-unit balances or repeated micro-payout fees. Round credits consistently to minor currency units and publish clear payout minimums per region.
- Pre-filled social referral posts that omit clear incentive disclosures comply with informal sharing norms but violate endorsement regulations in stricter jurisdictions. Embed plain-language reward disclosures inside default share templates and localize wording per region.
- Relying on a default 24-hour attribution cookie silently drops referral credits for buyers who evaluate a product over several days before signing up, eroding advocate trust. Set explicit multi-week attribution windows and display the exact expiration rule in the referral dashboard.
- **Instant Referral Payouts Without Fraud Velocity Limits**: Issuing cash or credit referral bonuses immediately upon signup without verifying payment clearance, device uniqueness, or per-account velocity caps invites automated self-referral abuse. Delay reward disbursement until a qualifying non-refundable milestone completes and enforce rate limits.
- Auto-populating referral SMS or email boxes with buzzword-heavy ad slogans discourages users from sending links to real friends. Write short natural first-person drafts users can edit effortlessly.
- Releasing cash referral payouts immediately after an initial payment clears leaves no mechanism to claw back rewards if the referred buyer requests a refund or files a chargeback. Hold payouts in pending status until the refund window expires and void them automatically on reversal.
