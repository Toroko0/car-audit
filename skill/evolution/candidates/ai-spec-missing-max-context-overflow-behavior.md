# Candidate: Omitting exact truncation or rejection behavior at model context window limits

Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Specs that describe normal document sizes without defining what happens at maximum context capacity cause silent tail truncation or abrupt request failures on large inputs. Specify exact token ceiling, overflow strategy such as chunking or rejection, and user-facing error semantics.
Source Context: Technical specification for an automated document summarization service
Evidence: AI risk guidance emphasizes documenting operational limits and failure modes across input boundaries.
