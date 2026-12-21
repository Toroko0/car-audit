# Candidate: Model Serving Deploys Quantized Weights Without Accuracy Parity Check
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Run the full golden evaluation suite comparing FP16 baseline outputs against INT8 or INT4 quantized weights before swapping serving artifacts. Lower-precision quantization can degrade rare edge-case reasoning silently despite passing latency benchmarks.
Source Context: Inference team cutting GPU spend via aggressive quantization with latency-only smoke tests
Evidence: Quantized weights introduced subtle formatting errors on edge-case prompts; verifying eval parity caught precision drops before rollout.
