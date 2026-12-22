# Candidate: Multi-Agent Shared Mutable State Race
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Letting concurrent worker agents write directly to the same scratch file or JSON state blob causes lost updates when runs finish out of order; isolate each agent output to its own keyed record and merge centrally at the coordinator.
Source Context: Parallel multi-agent task orchestration pipeline
Evidence: Two sibling agents overwrote each other's summary section because both appended to one shared markdown artifact concurrently.
