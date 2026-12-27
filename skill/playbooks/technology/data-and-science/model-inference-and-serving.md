---
id: technology/data-and-science/model-inference-and-serving
pillar: technology
subdomain: data-and-science
tags: [inference, serving, latency, quantization, gpu-ops]
file_types: ["*.py", "*.yaml", "*.yml", "Dockerfile", "*.onnx", "*.safetensors"]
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

## Line-Level & Implementation Checks
- **Bounded batch & token limits**: Verify serving configs enforce both `max_batch_size` and `max_num_batched_tokens` / `max_input_len` so a single oversized prompt cannot OOM the batch.
- **Disconnect & cancellation propagation**: Check async inference handlers listen for `request.is_disconnected()` / `asyncio.CancelledError` and abort GPU generation rather than running zombie work.
- **Tensor/stream resource cleanup**: Confirm inference workers wrap `torch.no_grad()` / `torch.inference_mode()` and close CUDA/HTTP client pools cleanly on shutdown.
- **Pinned artifact & tokenizer digests**: Verify `Dockerfile` and model loader configs pin exact model revision SHA, tokenizer version, and CUDA/runtime image digest.

## Verification Commands
- `pytest -q tests/serving/` — runs batching-limit, cancellation, and fallback-path tests.
- `yamllint config/` — validates serving deployment and autoscaler YAML manifests.
- `hadolint Dockerfile` — checks inference container image best practices and pinned base tags.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Fixed-Batch Inference Server OOMs on Long-Sequence Inputs**: Serving transformer models with a fixed `max_batch_size` without capping total tokens per batch allows a batch of maximum-length sequences to exceed GPU VRAM and crash with OOM. Enforce a token-budget cap (`max_batch_tokens`) and dynamic batching.
- **Unbounded Inference Queue Depth Causes P99 Latency Cascading Timeouts**: Allowing an inference server's GPU request queue to grow unboundedly under traffic spikes forces new requests to wait past client timeouts, wasting GPU cycles on already-abandoned requests. Set a strict `max_queue_size` and return `429`/`503` early with `Retry-After`.
- **Unbounded LLM KV-Cache Allocation Causes Inference OOM**: Serving LLMs with `max_model_len` set to the full theoretical context without reserving KV-cache headroom allows concurrent long prompts to exhaust GPU VRAM mid-generation. Configure PagedAttention / explicit `gpu_memory_utilization` caps and `max_num_batched_tokens`.
- **FP16 Inference Overflows Into NaN Logits on Large Activations**: Casting transformer inference to `float16` (max ~65,504) without `bfloat16` or dynamic loss/activation scaling overflows attention scores into `Inf`/`NaN` on outlier inputs. Prefer `bfloat16` on Ampere+ GPUs or fall back to `float32` for sensitive layers.
- Failing to attach TTL freshness bounds to online feature vectors causes inference services to score silently on stale historical values after pipeline outages. Track feature age metrics and fall back explicitly when expired.
- **Bound Dynamic Batching Queue Delay and Batch Size**: Configure both a strict maximum queue-wait timeout (`max_batch_delay`) and a hard `max_batch_size` on dynamic inference batchers, because unbounded batching stalls low-traffic requests waiting for a full batch and causes p99 latency spikes.
- Executing queued inference jobs after upstream HTTP clients already aborted burns scarce GPU compute and prolongs outage recovery. Propagate request deadlines and shed expired items before batch execution.
- Validate tensor shapes, data types, and value ranges at the serving gateway and return sanitized 4xx error codes with request IDs rather than raw framework tracebacks. Unbounded inputs crash GPU workers and leak internal path details.
- Marking GPU inference replicas ready as soon as the HTTP port opens allows load balancers to route live traffic before CUDA kernels and lazy caches compile, causing p99 latency spikes on every scale-out event. Run a synthetic warmup inference call before flipping readiness probes green.
- Allowing runaway generation prompts or stalled decode loops to run without strict server-side timeouts saturates GPU worker slots and starves healthy traffic during peak demand. Enforce explicit max-token limits and request deadline cancellation across every inference gateway.
