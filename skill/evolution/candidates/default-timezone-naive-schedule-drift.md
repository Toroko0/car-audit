# Candidate: Timezone-Naive Scheduled Triggers Shifting on DST Changes

Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: When a recurring automation stores only a local clock hour without an explicit IANA timezone identifier, daylight saving transitions silently shift execution by an hour and fire alerts outside business hours. Pin every scheduled trigger to an explicit region timezone or UTC offset with documented rules.
Source Context: Operations workflow sending daily morning dispatch summaries across regional branches
Evidence: Floating local timestamps behave inconsistently across seasonal clock transitions and cross-region servers.
