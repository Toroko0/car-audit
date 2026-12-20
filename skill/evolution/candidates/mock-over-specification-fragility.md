# Candidate: Mock Over Specification Fragility
Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Verifying internal private method invocation sequences in unit mocks tightly couples tests to implementation details, causing tests to break during harmless refactoring. Fix: Mock only boundary network or database dependencies and verify state or return values rather than internal execution order.
Source Context: unit testing a payment processing service logic.
Evidence: Refactoring an internal helper method from private to internal breaks 40 unit tests despite the API contract and output remaining identical.
