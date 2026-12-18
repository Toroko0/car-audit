# Candidate: Unawaited Async Promise Leak
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Ensure all asynchronous background tasks are awaited before returning from the serverless handler, as the runtime immediately freezes execution.
Source Context: Node.js serverless handler
Evidence: Analytics events were sporadically lost because the function returned HTTP 200 before the HTTP request to the analytics provider finished.
