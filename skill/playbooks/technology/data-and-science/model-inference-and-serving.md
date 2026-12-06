---
id: technology/data-and-science/model-inference-and-serving
pillar: technology
subdomain: data-and-science
tags: [inference, serving, latency, quantization, gpu-ops]
---
# Domain Playbook: Model Inference and Serving

*Covers: Tail latency SLOs, dynamic batching, KV-cache/VRAM sizing, quantization parity, autoscaling cold starts, and canary rollouts.*

## Map
- **Serving Topology & Budget**: Map client -> gateway -> preprocessor -> model runtime (Triton/vLLM/ONNX) -> postprocessor and per-hop latency budgets.
- **Compute & Memory Profile**: Distinguish compute-bound prefill/dense layers from memory-bandwidth-bound autoregressive decode.
- **Batching & Queueing Policy**: Inspect `max_batch_size`, `max_queue_delay_ms`, timeout propagation, and request cancellation propagation.
- **Precision & Model Artifacts**: Check FP16/BF16/INT8/INT4 quantization calibration datasets and tokenizer/preprocessing version locks.
- **Rollout, Fallback & Observability**: Verify shadow/canary traffic splits, circuit breaker fallback (smaller model or rule heuristic), and OOM alerts.

## Simulate
- **VRAM & KV-Cache Sizing Math**: Verify `weights_bytes + (concurrency * context_len * kv_bytes_per_token) + activation_overhead <= 0.85 * GPU_VRAM`; flag if OOM occurs at peak context.
- **Little's Law Queueing Check**: At peak arrival rate `lambda` req/s and service time `W` s, confirm `lambda * W < worker_replicas * batch_efficiency`, and queue wait stays within p99 SLO.
- **Quantization Accuracy Parity**: Run eval set on quantized vs FP16 weights; require <= 1% relative metric drop and test worst-case long-tail inputs.
- **Cold-Start & Scale-to-Zero Test**: Measure container pull + weights load + CUDA warmup seconds; if > 30s during burst, require warm standby or pre-baked weight volume.
- **Timeout Cascade Simulation**: Inject 10s model stall; confirm gateway cancels downstream inference work instead of burning GPU on abandoned HTTP requests.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Mean latency sizing | Capacity planned on avg 50ms instead of p99 400ms | Burst traffic triggers queue spiral and cascading timeouts |
| Unbounded dynamic batching | `max_batch_size` without `max_input_tokens` or timeout | One max-length prompt OOMs entire batch of 16 requests |
| Uncalibrated INT8/INT4 | Post-training quant without domain calibration data | Silent perplexity spike or broken rare-token formatting |
| Zombie GPU work on disconnect | Client times out at 5s; inference keeps running 45s | GPU saturated by dead requests during traffic spikes |
| Unpinned runtime/CUDA/tokenizer | Serving image pulls `latest` tokenizer or kernel | Subtle token ID drift degrades accuracy with zero model changes |
| Missing degraded fallback | Single GPU pool outage returns HTTP 500 across product | Total user-facing outage instead of fast heuristic/cached fallback |

## Edge Cases
- **Variable input length stragglers**: One 32K-token request blocks 31 short 200-token requests in naive static batching (needs continuous batching).
- **Autoscaler metric lag**: Scaling on CPU% while GPU VRAM/queue depth hits 100% never triggers new pods.
- **Warmup JIT compilation spike**: First 5 requests trigger TorchInductor/TensorRT compilation (30s+), failing readiness probes or first users.
- **Shadow traffic side effects**: Shadow deployment writes predictions to live metrics/feature store, polluting production feedback loops.

## Personas
- **Burst Traffic Simulator**: Fires 5x normal RPS with skewed long-context payloads to trigger KV-cache OOMs and queue timeouts.
- **Precision Skeptic**: Compares quantized vs baseline outputs on edge cases (numbers, non-English, structured JSON).
- **Scale-from-Zero Operator**: Deploys a fresh pod under load to measure true cold-start readiness time.
- **Timeout Propagator**: Drops client TCP connections mid-stream to verify GPU compute aborts cleanly.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
