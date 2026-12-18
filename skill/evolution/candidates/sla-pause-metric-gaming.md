# Candidate: SLA Pause Metric Gaming
Target: playbooks/operations-and-logistics/workflows-and-processes/sops-and-approval-chains.md
Rule: Allowing support agents to switch ticket status to 'Waiting on Customer' to pause the internal SLA breach timer without actually answering the customer's question games metrics and degrades CSAT. Fix: Audit 'Waiting on Customer' status changes using automated QA sampling and require a mandatory public comment before pausing SLA clocks.
Source Context: monitoring SLA compliance metrics across a global support team.
Evidence: Team SLA compliance metrics report 99% success, but customer satisfaction (CSAT) drops by 40% because agents set tickets to 'Waiting' by asking trivial questions.
