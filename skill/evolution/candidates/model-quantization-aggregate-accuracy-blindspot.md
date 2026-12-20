# Candidate: Model Quantization Evaluated Only on Aggregate Accuracy
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Validating INT8 or FP8 quantized models solely on top-line average benchmark scores hides severe regressions on rare long-tail classes, numeric reasoning, or safety refusals. Run slice-level regression suites covering edge-case cohorts before promoting quantized weights to production serving.
Source Context: production llm quantization rollout
Evidence: Aggregate accuracy drops less than one percent while specialized formatting and safety edge cases degrade sharply after naive post-training quantization.
