# Candidate: Bulk Outage Replies Saturating Outbound Support Queue

Target: playbooks/operations-and-logistics/workflows-and-processes/customer-support-and-escalation.md
Rule: When a regional outage triggers thousands of inbound tickets simultaneously, dispatching individual automated replies without rate throttling exhausts outbound mail quotas and delays urgent security notices. Route mass incidents to a single consolidated status banner and pause non-critical automated ticket acknowledgments.
Source Context: High-volume customer operations center handling sudden multi-region service disruption.
Evidence: Service reliability practices separate mass-incident status communications from individual ticket queues to preserve delivery bandwidth.
