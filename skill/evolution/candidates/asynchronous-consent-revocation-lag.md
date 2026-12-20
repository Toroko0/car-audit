# Candidate: Asynchronous Consent Revocation Lag
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Delaying user consent opt-out synchronization across downstream marketing data pipelines leads to illegal communications after opt-out requests. Fix: Publish user consent revocation events immediately to an event bus and enforce real-time consent state checks prior to sending marketing messages.
Source Context: processing user email unsubscribes in a customer data platform (CDP).
Evidence: Users receive promotional marketing emails 48 hours after clicking 'Unsubscribe', generating user privacy complaints and regulatory fines.
