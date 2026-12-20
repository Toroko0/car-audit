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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Client SOW Missing Deemed-Acceptance Timeout Clause**: When a statement of work ties milestone invoicing to client sign-off without a deemed-acceptance window, silent non-response blocks billing indefinitely; include a 10-business-day review window with automatic acceptance absent written defects.
- **Fixed-Fee SOW With Unlimited Revision Clauses**: Signing a fixed-fee Statement of Work with open-ended deliverables or unlimited revisions exposes delivery teams to unbounded scope creep and negative margins. Cap revision rounds explicitly and route additional changes through a priced change order.
- **Client SOW Missing Explicit Change-Request Procedure**: Signing fixed-price statements of work without a formal written change-order clause and clear acceptance-testing timelines traps delivery teams in uncompensated scope expansion and open-ended sign-off delays. Define deemed-acceptance windows and written pricing approval gates for every change request.
- Signing broad work-for-hire clauses without carving out pre-existing frameworks, internal libraries, and generic tooling risks inadvertently transferring ownership of reusable agency assets to a single client. Enumerate background IP explicitly and grant clients a perpetual license for embedded components.

