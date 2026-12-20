# Candidate: Timezone-Agnostic SLA Violation
Target: playbooks/operations-and-logistics/workflows-and-processes/sops-and-approval-chains.md
Rule: Calculating Service Level Agreement (SLA) deadlines using local server time causes false breaches during daylight saving transitions. Fix: Normalize all workflow timestamps to UTC before evaluating SLA durations and deadlines.
Source Context: tracking ticket resolution times for a global support team.
Evidence: Reports show a spike in SLA violations exactly when the server clock shifts for daylight saving time.
