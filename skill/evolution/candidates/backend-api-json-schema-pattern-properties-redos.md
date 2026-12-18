# Candidate: JSON Schema PatternProperties ReDoS Catastrophic Backtracking

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Unanchored complex regular expressions in JSON Schema patternProperties trigger catastrophic backtracking CPU spikes on untrusted property names. Anchor regular expressions with ^ and $ and set strict regex execution timeouts.
Source Context: JSON Schema validator checking dynamic payload property keys
Evidence: Malicious payload property key causing exponential regex evaluation hung the API worker thread.
