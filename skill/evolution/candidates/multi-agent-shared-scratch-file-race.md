# Candidate: Multi-Agent Workers Writing Same Scratch File
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Dispatching parallel subagents that save outputs to one shared filename creates silent last-writer-wins overwrites. Scope every worker output path with a unique task or conversation identifier.
Source Context: Parallel multi-agent orchestration workspace
Evidence: Aggregator reads only the final worker's output after earlier siblings wrote to the same path.
