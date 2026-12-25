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
- Publishing Acceptable Use rules without a dedicated monitored abuse email or intake form lets phishing and spam reports bounce into generic sales queues; display a clearly monitored abuse address on policy and trust pages.
- Describing API access as unlimited inside marketing terms leaves zero contractual backing to throttle runaway customer scripts hammering shared production pools. Pair fair-use throughput caps inside terms with explicit temporary suspension rights for traffic harming platform stability.
- Define concrete prohibited behaviors, graduated enforcement steps, and notice-plus-appeal timelines inside published Terms and Acceptable Use policies. Vague catch-all suspension clauses expose platforms to disputes during edge-case account terminations.
- Publishing generic terms prohibiting only illegal activity leaves trust-and-safety teams powerless to suspend abusive scraping, spam relays, or resource-exhaustion bots operating in legal gray zones. Enumerate concrete prohibited behaviors, rate-limit abuse remedies, and swift account-suspension rights inside a dedicated acceptable-use policy.
- Burying Terms of Service links passively inside page footers without requiring an explicit unchecked action or clear clickwrap notice next to signup buttons weakens contract clarity and auditability. Use prominent clickwrap acceptance with timestamped version logging at account creation.
- Changing material Terms of Service clauses silently without emailing active users or recording acceptance timestamps weakens enforceability during disputes; publish versioned changelogs with advance notice and log consent timestamp per version.
- Overwriting hosted terms pages without versioning accepted clauses per account leaves companies unable to prove which agreement governed a disputed transaction. Store immutable policy versions and acceptance timestamps.
- Writing legal acceptable-use terms without pairing them to concrete rate limits, suspension hooks, and abuse-report routing leaves legal clauses toothless during live abuse spikes. Map key AUP rules to automated guardrails.
- Format published Terms, Privacy, and Acceptable Use pages as clean semantic HTML with readable font sizes, heading anchors, and print support—never scanned PDFs or tiny modal boxes. Unreadable terms hurt transparency and compliance.
- Maintain an archived revision changelog with effective dates and notify active customers ahead of material Terms of Service edits. Silent retroactive page swaps undermine enforceability and spark community distrust.
- When modifying acceptable-use or pricing terms without notifying existing customers, surprise changes erode trust and weaken enforceability; date every revision, summarize material deltas, and email users ahead of the effective date.
- Allowing user uploads without a published notice-and-takedown contact and repeat-infringer workflow exposes platforms to avoidable legal liability. Publish clear takedown intake instructions and SLA tracking.

- When an acceptable use policy specifies only a monthly request quota without a per-second burst ceiling, legitimate batch clients trip automated abuse suspension during peak traffic. Pair every aggregate quota with explicit burst rate windows and a grace warning before account termination.
- Suspending an account immediately under an acceptable-use policy without defining a time-bound appeal review and data-preservation state risks irreversible data deletion for false-positive flags. Hold suspended account data in quarantine during an explicit appeal window before permanent termination.
- Hiding critical usage prohibitions inside long blocks of legal prose trains users to click accept blindly, leading to unintentional abuse flags and avoidable disputes. Surface a concise plain-language summary of top prohibited actions directly above the acceptance control.
- When updated terms specify a 30-day opt-out deadline anchored to publication date instead of user notice receipt, delayed emails shrink or eliminate the customer window. Anchor opt-out clocks to recorded delivery timestamps with archived receipts.
- When subscription terms enable auto-renewal by default without stating the exact advance cancellation deadline and self-serve method, disputed charges escalate to chargebacks and regulatory complaints. State renewal cadence, notice lead time, and cancellation mechanics prominently beside checkout consent.
- Purging workspace records immediately at the end of a billing cycle with no documented export grace period leaves departing customers locked out of required business records and sparks billing disputes. Define an explicit post-cancellation data export window in the terms and send automated reminders before deletion.
- When Terms of Service omit a narrowly scoped operational license for user-generated uploads, platforms lack explicit permission to transcode, thumbnail, cache, and distribute submitted content. Add a limited non-exclusive hosting license tied to active service use.
- Granting a broad perpetual license to user-generated content in the Terms of Service directly conflicts with erasure commitments promised in the Privacy Policy. Narrow the content license strictly to operating the service and align post-termination deletion windows across both documents.
- Deploying one global Terms of Service template with a blanket home-country governing law clause overlooks mandatory consumer protection and notice rules in other regions. Maintain jurisdiction-specific addenda and have qualified counsel review international consumer clauses before launch.
- Stating a vague 30-day post-termination data retrieval window without specifying calendar days, UTC cutoff time, or archival fees leaves customers losing records early during disputes. Define exact UTC expiration timestamps in termination notices and separate read-only export access from hard deletion.
- Unqualified modification clauses let fee or quota changes take effect without customer acknowledgment. Define a fixed advance notice period and direct email notification requirement for material policy or pricing edits.
- Publishing a policy change effective on a calendar date without an explicit UTC timestamp creates premature enforcement disputes for customers in western timezones. Specify both the exact UTC timestamp and minimum advance notice days in every policy update notice.
