# Candidate: Technical Specs Omitting Lease Expiry and Stuck-State Rollback

Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: When async workflow specs omit processing lease timeouts and crash recovery, failed workers leave records stranded in an in-progress state permanently. Define a mandatory lease TTL, atomic compare-and-set transition, and automatic rollback to retryable or dead-letter state.
Source Context: technical specification review for asynchronous job state transitions
Evidence: RFC 2119 normative requirements must unambiguously specify state recovery behavior on timeout
