# Candidate: No-Code Automation Trigger Loops Amplify API Quota Burn
Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Wiring bidirectional sync automations between two tools without loop-prevention markers causes updates written by the automation to re-trigger the opposite workflow indefinitely, exhausting task quotas and rate limits. Filter out updates originating from the service account and attach an idempotency tag to every automated write.
Source Context: no-code workflow integration platform
Evidence: Two connected tables updating the same modified-timestamp field ping-pong thousands of duplicate task executions until quota exhaustion halts both flows.
