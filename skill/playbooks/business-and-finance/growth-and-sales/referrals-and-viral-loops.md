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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Two-Sided Referral Rewards Exploited by Self-Referrals**: Granting two-sided cash or credit referral bonuses upon email signup without verifying distinct payment instruments invites self-referral farming. Gate referral reward payouts on settled paid invoices and unique billing methods.
- **Referral Prompts Buried Deep in Account Settings**: Hiding referral invite links inside nested billing or profile settings misses peak user enthusiasm and yields negligible viral sharing. Surface referral prompts immediately after a user completes a high-satisfaction milestone.
- **Instant Referral Payouts Without Fraud Velocity Limits**: Issuing cash or credit referral bonuses immediately upon signup without verifying payment clearance, device uniqueness, or per-account velocity caps invites automated self-referral abuse. Delay reward disbursement until a qualifying non-refundable milestone completes and enforce rate limits.
- **Referral Loop Self Referral IP Fingerprint Fraud**: When rewarding double-sided user referral programs, validating invite redemptions solely by email address allows users to self-refer using email aliases; check IP, device fingerprint, and payment method heuristics before unlocking referral rewards.
- Advertising give-and-get referral bonuses without stating minimum spend thresholds, eligible plan tiers, or payout delays upfront creates disappointed advocates who stop sharing links. Display exact qualifying terms concisely directly beside the share button and send automated milestone status updates.

