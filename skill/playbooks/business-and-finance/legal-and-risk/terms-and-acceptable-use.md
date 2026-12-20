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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Retroactive Terms of Service Modifications Without Notice**: Modifying Terms of Service silently or applying changes retroactively to pending disputes risks judicial invalidation of the updated terms. Provide 30 days advance notice for material updates and apply changes prospectively only.
