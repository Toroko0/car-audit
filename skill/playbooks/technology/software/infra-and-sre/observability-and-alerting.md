---
id: technology/software/infra-and-sre/observability-and-alerting
pillar: technology
subdomain: software
tags: [observability, slo, prometheus, tracing, alerting]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*