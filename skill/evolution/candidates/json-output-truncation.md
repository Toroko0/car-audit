# Candidate: JSON Output Truncation
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Generating large structured outputs without handling maximum token limits causes silent JSON truncation and parsing crashes. Fix: Use streaming parsers that tolerate partial JSON or implement a retry loop with pagination.
Source Context: extracting structured entities from a long document using a language model.
Evidence: SyntaxError: Unexpected end of JSON input at position 4096.
