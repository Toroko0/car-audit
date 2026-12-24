# Candidate: Unit Tests Asserting Exact Equality on Floats

Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Asserting exact equality on IEEE 754 floating-point test results causes brittle failures across CPU architectures or minor rounding differences. Use approximate equality assertions with an explicit tolerance epsilon sized to the domain precision requirement.
Source Context: Cross-platform continuous integration suite numeric regression test
Evidence: Official floating-point documentation demonstrates that binary representation rounding makes exact equality checks unreliable for computed decimals.
