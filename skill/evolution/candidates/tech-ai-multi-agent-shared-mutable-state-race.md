# Candidate: Multi-Agent Workers Editing Same Workspace Without Isolation
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: When parallel subagents write to the same working directory concurrently without branch or workspace isolation, git index locks fail and edits overwrite each other; assign disjoint file ownership or isolated worktrees per worker.
Source Context: Parallel agent orchestration audit
Evidence: Concurrent workers hit git index lock errors and clobbered shared configuration files.
