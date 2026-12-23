---
id: technology/software/infra-and-sre/observability-and-alerting
pillar: technology
subdomain: software
tags: [observability, slo, prometheus, tracing, alerting]
file_types: ["*.yml", "*.yaml", "*.json", "*.promql", "*.tf", "*.go"]
---
# Domain Playbook: Observability & Alerting

*Covers: Structured logging, Prometheus/OpenTelemetry metrics, distributed tracing, SLO error-budget burn-rate alerts, and PII scrubbing.*

## Map
- **Three signals aligned**: Logs (structured JSON with `trace_id`, `request_id`, `tenant_id`), Metrics (RED/USE histograms), and Traces (propagated `traceparent`).
- **SLO & error budget model**: User-facing SLI (`good_events / valid_events`), target (e.g., `99.9%` over 30d = `43.2 min` budget), and multi-window burn-rate alerts.
- **Cardinality discipline**: Bounded metric label values (route template `/users/:id`, status class `5xx`) — never raw `user_id` or URLs.
- **Privacy & secret scrubbing**: Redaction filter at logger/OTel collector boundary stripping `Authorization`, cookies, PANs, passwords, and tokens.
- **Alert routing & ownership**: Actionable pages (symptom + runbook link) vs ticket/Slack warnings vs dashboard-only metrics.

## Simulate
- **End-to-end `trace_id` correlation trace**: Trigger one failed checkout request across API gateway -> worker queue -> DB; verify a single `trace_id` links HTTP access log, async consumer span, and DB error log without gaps.
- **Cardinality explosion math**: Check every Prometheus/OTel metric label; adding `user_id` (`100k` users) x `route` (`50`) x `status` (`5`) = `25,000,000` active time series, crashing TSDB memory. Verify `route` uses normalized template and high-cardinality IDs stay in logs/traces only.
- **SLO burn-rate alert simulation**: At `99.9%` monthly SLO, a `14.4x` burn rate (`1.44%` error rate) consumes `2%` of the 30-day budget in `1 hour` (`5 min` + `1h` dual-window page); verify low-traffic endpoints (`< 10 req/min`) don't false-page on a single stray `500`.
- **Log scrubbing verification**: Submit a request with `Authorization: Bearer ...` and JSON `{"password":"secret","ssn":"123-45-6789"}`; inspect actual emitted log line to confirm `[REDACTED]` replacement before log shipping.
- **Dead-man's-switch / meta-monitoring check**: Kill the metrics scraper or alertmanager receiver; verify external heartbeat or watchdog alert notifies within `<= 5 min`.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Unbounded metric labels (`user_id`, `email`, raw URL) | Traffic or bot crawl hits unique URLs | Prometheus/Datadog OOM crash or 10x surprise metrics bill |
| Paging on cause metrics (`CPU > 75%`) | Batch job or GC spikes CPU for 3 minutes | Alert fatigue; on-call ignores real user-facing outages |
| Missing `trace_id` propagation across queues | Async job fails silently 10 minutes later | Operators cannot connect failed background job to user request |
| Logging full request headers/bodies unredacted | Validation error or debug mode triggers | Passwords, JWTs, and PII stored plaintext in log aggregators |
| Calculating averages instead of p95/p99 histograms | 95% of requests fast; 5% take 12 seconds | Mean latency looks green (`180ms`) while users suffer timeouts |
| Alerts without runbook or owner | 3 AM page reads `"HighErrorRate"` only | 20 minutes wasted guessing impact, dashboard, and mitigation |
| Synchronous blocking log/trace flush in request path | Log collector or OTel endpoint stalls | App request latency spikes or app crashes when telemetry slows |

## Edge Cases
- **Low-traffic SLO false positives**: On an endpoint getting 2 requests/hour, 1 error = `50%` error rate; require minimum request-volume gate or synthetic probe before paging.
- **Tail sampling dropping rare errors**: Uniform `1%` head-based trace sampling drops 99% of `500` errors and slow outliers; sample `100%` of errors/slow traces at collector or keep structured error logs.
- **Histogram bucket mismatch**: Default `[0.005..10s]` buckets give poor resolution for a `20-60s` LLM/batch endpoint or a `1-5ms` Redis cache.
- **Clock drift across services in trace waterfall**: Negative span durations in Jaeger/Tempo indicate unsynchronized NTP across hosts.
- **Silent swallowed exceptions (`catch (e) {}`)**: Metrics stay `200 OK` while core side effects silently fail; always increment explicit error counter and log context.

## Personas
- **Unbounded Crawler Bot**: Hits 50,000 randomized 404 paths (`/item/rand-99182`) to test metric label cardinality.
- **3 AM Sleep-Deprived On-Call**: Receives an alert with zero dashboard link, zero runbook, and no distinction between a 1-user glitch and full outage.
- **PII Compliance Auditor**: Greps centralized logs for `password`, `token`, `Bearer`, and credit-card patterns.
- **Async Queue Mystery**: Investigates a missing order that passed API `202 Accepted` and failed inside a worker 4 minutes later.

## Line-Level & Implementation Checks
- **Bounded metric label cardinality**: Inspect every `counter.inc({...})` / `histogram.observe({...})` call to ensure labels use normalized route templates (`/users/:id`), status classes, and never raw `user_id`, `email`, or full URLs.
- **PII & secret redaction in loggers**: Verify structured logger configs (`pino`, `winston`, `structlog`, OTel collector) define `redact` paths for `authorization`, `cookie`, `password`, `token`, and `ssn`.
- **Exception & `trace_id` propagation**: Check `catch` blocks never silently swallow errors without incrementing an error counter and logging `trace_id`/`request_id`, and async queue producers inject `traceparent`.
- **Alert runbook & min-volume gates**: Verify Prometheus/alert rules include `annotations.runbook_url` and guard rate divisions with `> min_rps` so low-traffic endpoints don't false-page.

## Verification Commands
- `promtool check rules alerts/*.yml` — validates PromQL syntax, label names, and alert rule schemas.
- `yamllint observability/` — checks OTel collector, Prometheus, and Alertmanager YAML configs.
- `pytest -q tests/telemetry/` / `npm test` — verifies log redaction filters and `trace_id` propagation across async boundaries.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Broken Trace Context Propagation**: Explicitly inject and extract trace context headers (e.g., W3C Traceparent) when publishing and consuming asynchronous messages from queues.
- **Synchronous I/O Logging**: Use asynchronous logging appenders that write to a memory buffer before flushing to disk or network, preventing disk I/O from blocking the main application thread.
- **Unbounded Log Volume**: Implement dynamic log level controls (e.g., via feature flags) to allow downgrading verbose DEBUG logs to WARN globally without requiring a deployment.
- **Split Multiline Stack Traces**: Configure log forwarders (like Fluentd/Promtail) to detect and group multiline Java/Python stack traces into a single log entry.
- **Unclosed Tracing Spans**: Always close telemetry spans in a `finally` block to ensure they are recorded and do not leak memory if the business logic throws an exception.
- **100% Trace Sampling Exhaustion**: Use probabilistic sampling or tail-based sampling for distributed tracing in high-throughput environments to prevent overwhelming the telemetry backend.
- **Alert Fatigue on Non-Actionable Errors**: Route expected client errors like 400 Bad Request or 401 Unauthorized to informational dashboards, not paging alerts.
- **High Cardinality Metric Explosion**: Never use unbounded values like user IDs, email addresses, or full URLs as metric labels or tags to prevent time-series database crashes.
- **Production Debug Flag Left On**: Enforce environment-specific configurations that strictly disable framework debug modes (e.g., Django DEBUG, Laravel APP_DEBUG) in production.
- **Unstructured Log Parsing Failures**: Output application logs in structured JSON format to ensure telemetry parsers can reliably extract trace IDs and metadata.
- **PII in URL Paths**: Avoid designing REST APIs that place Personally Identifiable Information (PII) like emails or SSNs directly in the URL path, as URLs are logged globally.
- **Stack Trace Variable Leak**: Ensure global exception handlers sanitize or suppress local variable dumps in stack traces sent to error tracking tools (e.g., Sentry) to prevent secret leakage.
- High-cardinality alert metrics without deduplication create alert fatigue; enforce symptom-based SLO alerting thresholds.
- Exporting Prometheus metrics with unbounded dynamic labels like user IDs or request IPs causes TSDB memory exhaustion. Relabel or drop high-cardinality labels before metric ingestion.
- Avoid using high-cardinality values as metric labels to prevent time-series database OOM.
- Implement automated log masking to sanitize sensitive tokens from structured log payloads.
- Explicitly propagate W3C trace context headers across asynchronous message queues.
- Explicitly propagate W3C trace context headers across asynchronous message queues and inter-service HTTP calls to maintain end-to-end distributed tracing visibility.
- Recording large HTTP request/response bodies or SQL result sets as OpenTelemetry span attributes inflates collector memory and drops spans. Cap attribute lengths, sample traces at head/tail, and keep large payloads out of spans.
- Never use high-cardinality values (such as raw user IDs, email addresses, or unconstrained UUIDs) as Prometheus metric label keys to prevent time-series database memory exhaustion.
- Never attach unbounded values such as `user_id`, `request_id`, or unparameterized URL paths as Prometheus metric labels, because each unique label combination creates a new time series and causes cardinality explosion and OOM crashes.
- Using Prometheus's default `[0.005..10]` histogram buckets for sub-100ms or multi-second batch SLOs puts all observations into one bucket, making `histogram_quantile(0.99, ...)` linear-interpolation inaccurate. Define custom buckets bracketing your exact SLO thresholds.
- Attaching unbounded values such as user IDs, request IDs, or raw URL paths as Prometheus metric labels causes time-series cardinality explosion and collector OOM crashes. Restrict metric labels to bounded enums and record high-cardinality IDs in logs or traces.
- Implement automated middleware log masking to sanitize sensitive personal data, authorization tokens, and credentials from structured log payloads before emission.
- Paging on average request duration lets five percent of requests stall for seconds while the global mean barely moves, blinding on-call teams to real customer pain. Track and alert on high-percentile latency distributions (p95 and p99) segmented by critical endpoint and error class.
- Attaching unbounded values such as user IDs, email addresses, or trace IDs as metric labels multiplies series counts and crashes monitoring backends. Restrict metric labels to low-cardinality enums and put IDs in logs.
- Never attach unbounded identifiers such as user IDs, request IDs, or raw URLs as Prometheus or metrics labels. High-cardinality label combinations multiply active time series exponentially and crash telemetry storage nodes.
- When every downstream service pages independently on the same upstream failure, alert storms obscure the primary incident; route pages on user-facing SLO symptoms and group or inhibit derivative alerts.
- Firing on-call paging alerts immediately on a single scraped sample without a pending duration window causes alert flapping during brief self-healing spikes and erodes responder trust. Configure an explicit sustained duration clause before transitioning alerts from pending to firing.

- Never attach unbounded values such as user IDs, email addresses, request IDs, or raw unnormalized URL paths as time-series metric labels; emit those fields in structured logs or traces so the metric store index does not exhaust memory.
