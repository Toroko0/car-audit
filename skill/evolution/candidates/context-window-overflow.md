# Candidate: Context Window Overflow
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Submitting an unsliced conversation history that exceeds the model context window results in a fatal API rejection. Fix: Implement token counting and semantic chunking to prune older messages before API submission.
Source Context: maintaining a long running chat session with a user.
Evidence: HTTP 400 Bad Request - This model's maximum context length is 8192 tokens.
