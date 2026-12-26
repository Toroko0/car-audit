---
id: business-and-finance/legal-and-risk/terms-and-acceptable-use
pillar: business-and-finance
subdomain: legal-and-risk
tags: [terms-of-service, acceptable-use, liability, abuse, contract-clarity]
file_types: ["*.html", "*.docx", "*.tsx", "*terms*", "*tos*", "*aup*"]
---
# Domain Playbook: Terms & Acceptable Use

*Covers: Structural clarity and operational enforceability audits of Terms of Service (ToS), Acceptable Use Policies (AUP), and clickwrap flows (not formal legal advice; escalate enforceability and statutory terms to qualified counsel).*

## Map
1. **Assent & Record Trail**: Verify clickwrap capture (explicit checkbox + timestamp + policy version hash + user/IP log) vs. weak browsewrap footer links.
2. **Scope of Rights & Restrictions**: Check license grant, reverse-engineering/scraping boundaries, automated bot/rate abuse rules, and prohibited high-risk verticals.
3. **Suspension & Termination Mechanics**: Map exact notice windows, immediate suspension triggers (security threat, non-payment, AUP breach), and post-termination data export windows.
4. **Liability, Indemnity & Dispute Routing**: Audit cap alignment (`12 months fees paid` vs. uncapped), SLA credit exclusivity, and governing law/arbitration consistency across order forms.

## Simulate
1. **Abuse Enforcement Trace**: Simulate a customer running crypto-mining, spam relays, or credential-stuffing from your hosted tier; verify AUP explicitly authorizes immediate suspension *without* 30-day cure wait so infra isn't held hostage.
2. **Clickwrap vs. Signed MSA Precedence Check**: Simulate an enterprise customer signing a custom MSA while a new teammate clicks updated online ToS during invite signup; verify precedence clause specifies signed MSA governs over clickwrap.
3. **Unilateral Change-Notice Stress**: Check how fee increases or material ToS changes are communicated; silent "we may change terms anytime by updating this URL" fails fairness/enforceability checks — verify `30-day` email notice + opt-out path.
4. **Auto-Renewal Transparency Audit**: Verify annual/monthly auto-renewal terms, exact cancellation deadline, and fee amounts appear conspicuously near checkout CTA (avoiding hidden 60-day buried opt-out traps).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Browsewrap-Only Footer Link | No active checkbox at signup/checkout | Weak contract assent evidence when disputes or abuse arise |
| Missing Immediate Security Suspend | Every breach requires 30-day cure notice | Vendor unable to cut off active DDoS/phishing tenant legally |
| Clickwrap Overwrites Signed MSA | Updated online terms override negotiated MSA | Enterprise legal rejects onboarding or voids negotiated caps |
| Contradictory Order-Form Hierarchy | Order Form, ToS, SLA, DPA state conflicting rules | Ambiguity on liability cap, refund rights, and governing law |
| Vague "High-Risk Use" Omission | SaaS embedded in medical/aviation safety systems | Unintended catastrophic liability exposure without disclaimer |
| Silent Material Terms Changes | Changing pricing/AI training terms with zero email | Triggers customer backlash, chargebacks, and regulator scrutiny |

## Edge Cases
- **User-Generated Content / Marketplace Takedowns**: Hosting third-party user content without operational notice-and-takedown workflow creates unstaffed abuse escalation queues.
- **Consumer vs. B2B Mixed Tiers**: Selling same self-serve product to EU/UK consumers and B2B corporations requires counsel review for mandatory consumer statutory cooling-off/warranty rules that cannot be waived.
- **Beta / Preview Feature Disclaimers**: Exposing alpha features under standard production SLA/uptime promises triggers SLA credit claims on experimental endpoints.
- **Sanctions & Export-Control Screening**: Offering global self-serve APIs without IP/billing screening against restricted jurisdictions exposes payment processor freezes.

## Personas
- **Abusive Free-Tier Tenant**: Exploits missing AUP rate/scraping clauses to run malicious traffic through your domain.
- **Enterprise Redline Counsel**: Checks precedence order between MSA, DPA, SLA, and clickwrap ToS before signing.
- **Disputed Chargeback Customer**: Claims they never saw auto-renewal terms buried three clicks deep in a footer link.
- **Qualified Legal Escalation Gate**: Flags consumer-protection waivers, indemnification language, and jurisdiction clauses for attorney review.

## Line-Level & Implementation Checks
- **Clickwrap Assent & Audit Log**: Inspect signup/checkout UI components to verify an unchecked-by-default explicit checkbox (`"I agree to the Terms of Service"`) logs `user_id`, `timestamp`, `ip_address`, and `tos_version`.
- **MSA vs. Online ToS Precedence**: Check ToS order-of-precedence clause explicitly states that a mutually executed MSA/Order Form supersedes online clickwrap terms.
- **Immediate Security Suspension Right**: Verify AUP/Suspension clauses allow immediate suspension without a 30-day cure period for active DDoS, phishing, crypto-mining, or credential-stuffing abuse.
- **Liability Cap vs. Indemnity Carve-Out Alignment**: Check Limitation of Liability (`12 months fees paid`) against indemnity and confidentiality carve-outs for contradictory uncapped obligations.
- **Material Change Notice Window**: Verify unilateral ToS/pricing amendment clauses require `>= 30 days` prior email notice and an opt-out/termination right before changes take effect.
- **Auto-Renewal Disclosure Proximity**: Inspect checkout/billing UI and ToS for conspicuous auto-renewal cadence, amount, and cancellation deadline near the final payment CTA.

## Verification Commands
```bash
# Check signup/checkout TSX/HTML components for active clickwrap checkbox and auto-renewal disclosure
rg -n "Terms of Service|auto-renew|cancel anytime|defaultChecked|tos_version|TBD|TODO" --glob "*.{tsx,html,md}" . 2>/dev/null || true

# Scan ToS/AUP markdown for contradictory governing law, liability cap, or cure-period clauses
rg -ni "governing law|limitation of liability|12 months|30 days|immediate suspension|supersede" --glob "*.{md,txt}" . 2>/dev/null || true
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Publishing a policy change effective on a calendar date without an explicit UTC timestamp creates premature enforcement disputes for customers in western timezones. Specify both the exact UTC timestamp and minimum advance notice days in every policy update notice.
- Maintain an archived revision changelog with effective dates and notify active customers ahead of material Terms of Service edits. Silent retroactive page swaps undermine enforceability and spark community distrust.
- Define concrete prohibited behaviors, graduated enforcement steps, and notice-plus-appeal timelines inside published Terms and Acceptable Use policies. Vague catch-all suspension clauses expose platforms to disputes during edge-case account terminations.
- Allowing user uploads without a published notice-and-takedown contact and repeat-infringer workflow exposes platforms to avoidable legal liability. Publish clear takedown intake instructions and SLA tracking.
- Changing material Terms of Service clauses silently without emailing active users or recording acceptance timestamps weakens enforceability during disputes; publish versioned changelogs with advance notice and log consent timestamp per version.
- Granting a broad perpetual license to user-generated content in the Terms of Service directly conflicts with erasure commitments promised in the Privacy Policy. Narrow the content license strictly to operating the service and align post-termination deletion windows across both documents.
- When modifying acceptable-use or pricing terms without notifying existing customers, surprise changes erode trust and weaken enforceability; date every revision, summarize material deltas, and email users ahead of the effective date.
