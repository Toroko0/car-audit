# Candidate: Unquantized Model CPU Latency
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Serving raw 32-bit floating point (FP32) transformer models on CPU inference servers causes high latency and memory saturation. Fix: Quantize model weights to INT8 or INT4 precision and compile computational graphs with ONNX Runtime or OpenVINO prior to deployment.
Source Context: deploying a local text classification transformer model on cloud CPU instances.
Evidence: API inference latency averages 1.2 seconds per request, consuming 100% CPU utilization on 8-core instances until INT8 quantization is applied.
