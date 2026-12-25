---
id: technology/software/infra-and-sre/incident-response-and-dr
pillar: technology
subdomain: software
tags: [incident-response, disaster-recovery, runbooks, failover, postmortem]
file_types: ["*runbook*", "*postmortem*", "*.sh", "*.tf"]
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

## Line-Level & Implementation Checks
- **Safe shell defaults & dry-run flags**: Verify DR/failover scripts start with `set -euo pipefail`, quote all `$VAR` expansions, and require explicit `--confirm` / `--target` flags before destructive promotion or fencing.
- **Runbook command & variable parity**: Check every copy-pasteable command in runbooks for placeholder variables (`<CLUSTER>`, `<REGION>`), current CLI flags, and an explicit rollback/verification query.
- **DNS TTL & fencing order**: Confirm Terraform/DNS DR configs set low failover TTL (`<= 60s`) and failover scripts fence/demote the old primary *before* promoting the standby.
- **Break-glass independence**: Verify DR runbooks and break-glass IAM configs do not depend on the primary SSO/IdP or primary region's CI runner to execute.

## Verification Commands
- `shellcheck dr-scripts/*.sh` — validates failover/recovery shell scripts for quoting and error handling.
- `terraform validate` — checks DR region IaC modules, quota variables, and DNS/RDS failover blocks.
- `npx markdownlint-cli2 "runbooks/**/*.md"` — verifies runbook markdown structure and code-block formatting.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Disaster Recovery Backup Restore Drill**: Conduct automated monthly disaster recovery restore drills into isolated staging environments to verify database snapshot integrity and validate actual recovery time objectives.
- **Verify Backups With Automated Restore Drills**: Schedule automated restore-and-query verification drills into an isolated environment rather than relying solely on backup job exit codes, because missing WAL archives, expired KMS keys, or silent dump corruption otherwise surface only during a live disaster.
- **Inc Resp DR Backup Restore Drill**: Conduct automated monthly disaster recovery restore drills to verify snapshot integrity.
- **Inc Resp Out Of Band Comms**: Maintain independent out-of-band communication channels separate from corporate IT systems.
- **Inc Resp Postmortem Deadline**: Assign explicit single owners and strict completion deadlines to all postmortem items.
- **Incident Out-Of-Band Communication Channel**: Maintain an independent out-of-band communication and video bridging platform separate from primary corporate IT systems to ensure unhindered command operations during severe infrastructure outages.
- **Deployment Rollout Lacks Automated Rollback Trigger on Error-Rate Spike**: Deploying canary or rolling releases without automated rollback thresholds on 5xx error rate or p99 latency forces manual intervention while customer errors accumulate. Configure automated canary rollback gates on SLO burn alerts.
- **Paging Alerts Without Actionable Runbook Links Cause Burnout**: Sending on-call pages for noisy symptom alerts (e.g., high CPU) without a linked runbook or customer-impact SLO condition causes alert fatigue and slow incident triage. Page only on actionable SLO burn and attach a runbook URL to every alert.
- **Incident Postmortem Without Assigned Action Owners Repeats Outages**: Writing a blameless postmortem with generic recommendations ("improve monitoring") but no single-threaded owner, tracking ticket, or due date allows the exact same root cause to recur months later. Assign a named owner and tracked ticket to every P0/P1 remediation item.
- **Disaster Recovery Restoration Drill Enforcement**: Untested disaster recovery backup restoration protocols lead to unrecoverable data corruption during outages; enforce automated quarterly restore drills.
- **SRE Disaster Recovery Unverified Backup Restoration**: Performing automated database backups without running scheduled automated restore verification tests leads to unrecoverable backup corruption. Implement automated monthly backup restoration drills in sandbox environments.
- **Postmortem Action Item Ownership Deadline**: Assign explicit single-owner accountability and strict completion deadlines to all postmortem remediation tasks within 48 hours to prevent recurring operational outages.
- Relying only on failure-event alerts leaves silent scheduler crashes or stopped backup daemons invisible indefinitely because no failure fires. Pair backup jobs with a heartbeat dead-man switch checking recent success timestamps.
- Keep read-only break-glass recovery credentials and offline infrastructure runbooks independent of primary SSO and corporate chat providers. Outages taking down identity systems simultaneously lock responders out of recovery consoles.
- Requiring responders to connect through a VPN or jump host located inside the primary cloud region blocks failover execution whenever that region experiences an outage. Provision independent out-of-band administrative access paths inside the secondary recovery region.
- When the engineer debugging an outage also handles executive and customer status updates, constant context switching stalls mitigation; assign a separate communications scribe to post updates on a fixed cadence.
- Writing thorough incident timelines with unassigned generic follow-ups such as improve monitoring ensures remediation tasks sink quietly behind feature sprints and identical outages recur months later. Assign one owner, ticket link, and priority due date to every high-impact corrective action item.
- Switching traffic back to a restored primary region immediately after health checks pass discards transactions accepted by the standby during the outage window. Re-sync the recovered node as a replica first and verify zero replication lag before executing a planned reverse cutover.
- Routing disaster-recovery traffic from a regulated region to a backup cluster in another jurisdiction triggers silent compliance breaches during real outages. Pin failover targets inside approved regulatory zones and verify residency tags automatically during restore drills.
- Discovering a multi-week silent degradation or intrusion after hot log retention expires destroys the earliest root-cause evidence needed for recovery. Tier security and audit logs into immutable cold storage exceeding expected mean time to detect.
- Leaving a new alerting policy on a single-responder default silently drops critical pages whenever that engineer is unreachable or asleep, turning minor degradations into prolonged outages. Require a mandatory secondary escalation tier and automated timeout fallback on every production paging rule.
- Defining on-call handoff schedules in local wall-clock time skips or duplicates paging windows during daylight saving transitions, creating brief unowned incident gaps. Store all rotation handoff timestamps in UTC and audit schedule continuity across seasonal transition dates.
- When DNS or load-balancer failover checks default to a shallow static endpoint, broken database connections or dead dependencies still return healthy status and block automatic traffic drain. Wire readiness probes to critical dependency reachability with bounded timeouts and test failover under injected failure.
- When an incident team switches traffic back to the primary region before replaying and reconciling all writes committed to the standby cluster, recent user transactions vanish silently. Freeze failback until delta replication reaches zero lag, verify checksum parity, and document a clear abort threshold.
- Default backup expiration rules quietly delete snapshots needed for post-incident root-cause analysis. Apply an immutable retention hold to affected volumes immediately upon declaring an active incident.
- Backup restore drills that pass at ten gigabytes silently breach the four-hour recovery objective once production data crosses a terabyte threshold. Re-measure full restore throughput quarterly as storage grows and shard or parallelize recovery pipelines early.
