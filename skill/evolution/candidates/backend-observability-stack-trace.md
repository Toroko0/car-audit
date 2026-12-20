# Candidate: Stack Trace Variable Leak
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Ensure global exception handlers sanitize or suppress local variable dumps in stack traces sent to error tracking tools (e.g., Sentry) to prevent secret leakage.
Source Context: Error tracking integration
Evidence: Sentry captured an unhandled exception in the payment module, inadvertently logging the customer’s raw credit card number from local memory.
