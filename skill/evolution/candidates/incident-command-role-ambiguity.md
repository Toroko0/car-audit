# Candidate: Incident Command Role Ambiguity
Target: playbooks/operations-and-logistics/workflows-and-processes/sops-and-approval-chains.md
Rule: Responding to major production incidents without explicitly designating a single Incident Commander (IC) leads to conflicting production changes and chaos. Fix: Mandate that the first responder assumes the IC role immediately, delegating investigation tasks while maintaining sole authority over production commands.
Source Context: coordinating an emergency response to a total payment gateway outage.
Evidence: Three different senior engineers simultaneously deploy conflicting patches to production, causing further database lockups and extending the outage by 2 hours.
