# Candidate: Prompt Engineering Specs Omit Concrete Failure-Mode Examples
Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Include at least three adversarial edge-case inputs and expected refusal or fallback outputs inside every AI feature specification. Happy-path prompt demos hide silent hallucinations on ambiguous or out-of-scope user queries.
Source Context: Internal product spec approving a summarization feature purely on three clean sample documents
Evidence: Ambiguous multi-language inputs produced fabricated citations post-launch; adding explicit adversarial cases to specs caught failure modes before rollout.
