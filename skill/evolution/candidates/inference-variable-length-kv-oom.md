# Candidate: Unchecked GPU Memory Fragmentation Causes OOM Under Variable Sequence Lengths
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Serving variable-length prompts without capping max context tokens or padding bucket tiers allocates oversized peak KV-cache blocks that trigger sudden out-of-memory crashes during burst traffic. Enforce hard max-token bounds, paged attention or bucketed batching, and monitor peak allocator reserve continuously.
Source Context: LLM inference serving infrastructure
Evidence: A handful of unguarded long-context requests exhausted GPU memory pools and evicted concurrent short-prompt sessions.
