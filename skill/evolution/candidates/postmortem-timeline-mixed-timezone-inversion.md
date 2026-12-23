# Candidate: Postmortem Timeline Mixed Timezone Inversion

Target: playbooks/knowledge-and-communication/writing-and-comms/runbooks-and-postmortems.md
Rule: When distributed on-call responders paste chat logs and alert screenshots into a postmortem timeline using mixed local time zones without UTC normalization, causal event order appears inverted across regions. Record every timeline entry in ISO UTC with explicit offset.
Source Context: Generic distributed software incident postmortem drafting workflow
Evidence: Observed in cross-region outage reviews where unnormalized local timestamps misplaced mitigation actions ahead of initial alert triggers.
