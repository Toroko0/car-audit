# Candidate: Global Max-Length Padding Causing Inference OOM
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Padding every inference batch to the model's global maximum sequence length wastes GPU VRAM and causes out-of-memory crashes when long-tail prompts arrive. Bucket requests by sequence length and enforce a maximum total-tokens-per-batch budget.
Source Context: LLM and transformer inference serving
Evidence: A single max-length request forces an entire batch of short prompts to allocate peak KV-cache memory
