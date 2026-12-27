---
id: business-and-finance/legal-and-risk/sows-and-client-contracts
pillar: business-and-finance
subdomain: legal-and-risk
tags: [sow, client-contracts, scope-creep, milestones, acceptance]
file_types: ["*.docx", "*sow*", "*contract*"]
---
# Domain Playbook: SOWs & Client Contracts

*Covers: Structural clarity, scope boundaries, and delivery-risk audits of Statements of Work (SOWs), agency/consulting retainers, and custom implementation contracts (not formal legal advice; escalate liability/IP/dispute clauses to qualified counsel).*

## Map
1. **Deliverable & Exclusion Boundary**: Verify every deliverable has explicit quantity, format, acceptance standard, and an **Out-of-Scope / Assumptions** section.
2. **Client Dependency & Feedback SLAs**: List what the client must supply (API keys, SME time, copy, UAT sign-off) and what happens to timeline/fees if client delays `> 5` business days.
3. **Acceptance Criteria & Deemed Acceptance**: Trace review windows (`e.g., 5-10 business days`), revision round caps (`e.g., 2 rounds`), and automatic acceptance if client goes silent.
4. **Payment Milestones & Change Order Trigger**: Link billing to calendar or objective delivery milestones — never 100% contingent on subjective "final client satisfaction."

## Simulate
1. **Infinite Revision Loop Test**: Read the acceptance clause as a hostile/indecisive client: if wording says *"subject to Client's sole satisfaction"* with unlimited revisions and final `50%` payment held until completion, vendor can work infinitely for half pay!
2. **Client-Caused Delay Stress**: Simulate client taking `4 weeks` instead of `48 hours` to grant staging credentials on a fixed-fee, fixed-deadline SOW; verify SOW explicitly triggers timeline shift and/or standby retainer fee.
3. **Scope Creep Boundary Check**: Pick 3 ambiguous phrases ("integrate with client ERP", "optimize performance", "ongoing support") and test whether they imply `8 hours` or `200 hours` of work; require concrete endpoint/metric definitions.
4. **Pre-Existing IP & Background Tools Check**: Confirm vendor retains reusable internal libraries/templates rather than inadvertently assigning all underlying frameworks as "Work Made for Hire" exclusively to one client.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Subjective "Satisfaction" Holdback | Final 40-50% payment tied to vague approval | Client delays sign-off indefinitely to extract free features |
| Zero Revision Cap | "Includes revisions until approved" | 2-week design/build balloons into 4 months; margin negative |
| Missing Client Responsibility Matrix | SOW lacks client response SLAs or data inputs | Client misses deadlines yet blames vendor for late launch |
| Fixed-Fee on Unscoped Discovery | Quoting $50k fixed price on legacy undocumented API | Unforeseen complexity eats 3x budgeted engineering hours |
| Accidental Background IP Transfer | Blanket "all deliverables & tools" IP assignment | Vendor legally barred from reusing own core scripts/boilerplate |
| Verbal Change Requests Without CO | PM says "sure, we'll squeeze that in" via Slack | Unbilled scope creep erodes gross margin below 20% |

## Edge Cases
- **Third-Party Vendor Blockers**: SOW promises launch by June 1, which depends on an external payment gateway or App Store approval outside vendor control; carve out external review delays explicitly.
- **Termination-for-Convenience Windfall**: Client terminates fixed-fee milestone project mid-sprint; verify SOW pays pro-rata work-in-progress plus non-cancellable commitments, not $0 until milestone finish.
- **Personnel Non-Solicit / Key-Person Lock**: Naming specific engineers as mandatory without replacement rights traps vendor if someone quits or goes on leave.
- **Expense & Travel Pre-Approval Caps**: Unbounded T&E reimbursement clauses cause disputes over flights/software licenses unless capped or pre-approved in writing.

## Personas
- **Indecisive Client Stakeholder**: Demands "just one more tweak" across 11 rounds while withholding final milestone payment.
- **Over-Eager Agency Account Lead**: Signs vague "full integration" SOW copy to hit Q1 quota, dumping 300 unpriced hours on delivery.
- **Scope-Creep Product Manager**: Slips new integrations into weekly standups without issuing written Change Orders.
- **Commercial Contracts Counsel**: Escalates indemnity, consequential damages waivers, and IP ownership clauses for formal review.

## Line-Level & Implementation Checks
- **Subjective Approval & Holdback Trap**: Flag any payment milestone conditioned on `"Client's sole satisfaction"` or `"final approval"` lacking objective acceptance criteria and a `5-10 business day` deemed-accepted clause.
- **Revision Round Cap**: Verify design/build deliverables specify an explicit revision cap (e.g., `2 rounds`) with excess rounds billed via Change Order.
- **Calendar Days vs. Business Days Consistency**: Audit all review, notice, and delivery timelines for unambiguous `"business days"` vs. `"calendar days"` definitions.
- **Client Dependency & Timeline Shift**: Check the Client Responsibilities table for explicit delivery SLAs (`<= 5 business days` for credentials/SME review) and automatic milestone date shifts if client delays.
- **Background IP Carve-Out**: Verify IP ownership clauses explicitly exclude vendor's pre-existing tools, frameworks, and reusable templates from `"Work Made for Hire"` assignment.
- **Vague Scope Verbs & TBD Placeholders**: Flag unquantified scope phrases (`"integrate with ERP"`, `"optimize performance"`, `"ongoing support"`, `[TBD]`, `$XX`) lacking endpoint counts or hour caps.

## Verification Commands
```bash
# Scan SOW drafts for subjective acceptance wording, vague scope verbs, or TBD placeholders
rg -ni "sole satisfaction|unlimited revisions|work made for hire|TBD|TODO|\[\s*\]|\$XX" --glob "*.{md,txt}" . 2>/dev/null || true

# Check for ambiguous 'days' without 'business' or 'calendar' qualifier in SOW markdown/text
rg -n "\b\d+\s+days\b" --glob "*.{md,txt}" . | rg -v "business days|calendar days" 2>/dev/null || true

# Extract and inspect payment milestone percentages from SOW text/PDF to verify sum = 100%
python3 -c "import re, sys; txt=open(sys.argv[1]).read(); pcts=[int(x) for x in re.findall(r'(\d+)%\s+(?:upon|at|of|milestone)', txt, re.I)]; print('Milestone % found:', pcts, 'Sum:', sum(pcts))" <target_file>
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Allowing unused monthly retainer hours to accumulate indefinitely lets clients cash in three months of banked effort inside one sprint and overload delivery teams. Cap rollover hours at twenty percent with a single-month expiration window inside the master agreement.
- Signing a fixed-price statement of work with vague deliverable boundaries forces agencies to perform uncompensated revisions whenever client stakeholders add requirements mid-project. Enumerate concrete deliverables, revision caps, out-of-scope exclusions, and a written change-order pricing workflow.
- Engaging independent contractors without signed present-tense IP assignment language creates ownership clouds over contributed code and design assets. Execute clean IP assignment agreements before work starts.
- Writing vague milestone descriptions like deliver working portal leaves final invoice release exposed to endless subjective tweaks; attach objective pass-fail acceptance criteria and a ten-business-day deemed-acceptance window to each milestone.
- Statements of work with default auto-renewal clauses lock budgets when cancellation windows pass unnoticed. Set a calendar alert thirty days before the opt-out deadline and require written renewal confirmation.
- Explicitly separate pre-existing vendor tools, reusable libraries, and templates as background IP licensed to the client while assigning custom deliverables cleanly. Blanket work-made-for-hire clauses accidentally transfer ownership of your core toolkit.
