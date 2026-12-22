# Candidate: Block-Buffered CLI Stdout Stalls Downstream Piped Consumers
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Writing streaming logs to stdout without flushing behaves as line-buffered on a terminal but switches to block-buffered when piped, stalling downstream readers until the buffer fills. Flush stdout explicitly after each emitted record or use line-buffered output mode for streaming commands.
Source Context: command-line utility streaming output into pipes
Evidence: Piping a progress-emitting CLI into a line consumer hung silently for minutes until the 4 KB buffer filled, then flushed all lines in a single burst.
