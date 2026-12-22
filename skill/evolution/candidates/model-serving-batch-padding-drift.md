# Candidate: Model Serving Batch Padding Drift
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Dynamic request batching that pads sequences with zeros without passing explicit attention masks causes logits for identical inputs to vary with batch composition; always forward exact mask tensors and verify batch-size invariance in tests.
Source Context: High-throughput sequence model inference server
Evidence: Identical prompts returned noticeably different confidence scores depending on the length of neighboring requests in the same dynamic batch.
