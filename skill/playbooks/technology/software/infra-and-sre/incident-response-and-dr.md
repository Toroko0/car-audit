---
id: technology/software/infra-and-sre/incident-response-and-dr
pillar: technology
subdomain: software
tags: [incident-response, disaster-recovery, runbooks, failover, postmortem]
---
# Domain Playbook: Incident Response & DR

*Covers: Severity classification, incident command, runbooks, regional/AZ failover, split-brain prevention, status comms, and blameless postmortems.*

## Map
- **Command & roles**: Incident Commander (IC), Ops/Tech Lead, Comms Lead, and explicit escalation tree with backup rotations.
- **Severity matrix**: Sev1 (full outage/data loss/security breach -> 15m SLA), Sev2 (degraded core flow -> 30m), Sev3 (minor/workaround).
- **Mitigation & failover topology**: Feature-flag kill switches, traffic shifting (DNS/LB), read-only degraded mode, and primary->DR promotion.
- **Runbook prerequisites**: Copy-pasteable commands, blast-radius warnings, verification queries, and rollback steps.
- **Post-incident loop**: Timeline reconstruction -> 5-Whys systemic causes -> tracked action items with owners and due dates -> regression test/eval.

## Simulate
- **Primary-region / primary-DB loss trace**: Assume `us-east-1` (or primary DB + CI/CD runner + Slack/IdP) is down simultaneously; verify operators can still access runbooks, authenticate via break-glass IAM, and execute failover without circular dependencies.
- **Split-brain fencing check**: During automatic or manual failover to standby DB, verify old primary is fenced/demoted (`STONITH` / read-only) *before* standby accepts writes so dual-writes cannot diverge.
- **RTO / RPO tabletop math**: Sum actual step durations: `detection (3m) + page/ack (5m) + diagnosis (7m) + DNS TTL propagation (5m) + DB promotion & cache warm (12m) = 32m`; compare against promised `RTO <= 15m` SLA to expose optimistic fantasy.
- **Stale runbook validation**: Walk every command in the top-3 Sev1 runbooks against current staging cluster/names; flag hardcoded deprecated CLI flags, dead dashboard links, or missing IAM roles.
- **Thundering-herd recovery test**: After a `30 min` outage, restore service while queued mobile retries and cron backlogs hit simultaneously; verify load shedding / rate limiting protects cold caches and DB.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Circular DR dependency | Outage hits SSO/VPN/GitHub/Slack | On-call locked out of runbooks, cloud console, and deploy tools |
| Paper-only DR ("never tested failover") | Real regional outage strikes | Missing secrets, un-provisioned quotas, or split-brain corruption |
| High DNS TTL (`3600s+`) on failover record | Traffic shifted to DR region | Clients keep hitting dead IP for an hour despite healthy standby |
| Hero-dependent tribal knowledge | Only one senior engineer knows fix | 2-hour delay when that person is flying or asleep |
| Unfenced DB promotion | Network partition heals after failover | Both nodes accept writes -> catastrophic silent data divergence |
| Blameful postmortem ("engineer forgot") | Action item says "be more careful" | Identical outage repeats 3 months later under same system trap |
| No public status comms fallback | Main site and status page share same infra | Customers flood support because status page is also offline |

## Edge Cases
- **Cloud quota & IP exhaustion in DR region**: Standby region passes small smoke test, then fails under 100% prod traffic due to default vCPU/EIP/NAT limits.
- **Replica lag data loss vs RPO breach**: Asynchronous standby lags `45s` under heavy write load; forced promotion loses 45s of committed transactions—document explicit RPO trade-off and reconciliation script.
- **Certificate & webhook allowlist drift in DR**: Partner webhooks reject DR region IP addresses or expired TLS certs not rotated in dormant DR environment.
- **Degraded "read-only" mode traps**: Auth login or session refresh writes `last_login_at` to primary DB, accidentally locking out read-only users when primary is down.
- **Post-incident alert storm**: Monitoring stays silent or floods Slack with 5,000 alerts during recovery, masking a secondary failure.

## Personas
- **Circular Lockout Outage**: Takes down the identity provider (SSO) and primary VPC at the exact same moment.
- **2-Month-Old Runbook**: Points to renamed Kubernetes namespaces, expired tokens, and deprecated Terraform workspaces.
- **Split-Brain Network Partition**: Cuts link between Primary and Standby for 90 seconds while both think the other is dead.
- **Quota-Capped Standby Region**: Boots 5 test pods fine, then hits AWS/GCP vCPU limit at 25% of production traffic.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*