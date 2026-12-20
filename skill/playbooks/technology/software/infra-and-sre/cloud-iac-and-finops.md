---
id: technology/software/infra-and-sre/cloud-iac-and-finops
pillar: technology
subdomain: software
tags: [terraform, iac, cloud, finops, iam]
file_types: ["*.tf", "*.tfvars", "*.hcl", "*terragrunt*", "*pulumi*", "*cdk*"]
---
# Domain Playbook: Cloud IaC & FinOps

*Covers: Terraform/OpenTofu/Pulumi/CDK infrastructure-as-code, remote state locking, least-privilege IAM, network blast radius, drift detection, and cloud cost/FinOps controls.*

## Map

- **State & Drift Boundary**: Remote state backends (S3+DynamoDB, GCS, Terraform Cloud), state encryption, locking, and live cloud vs IaC drift.
- **Identity & Network Perimeter**: IAM roles/policies, OIDC federation, VPC subnets, security groups (`0.0.0.0/0`), KMS keys, and private endpoints.
- **Resource Lifecycle & Blast Radius**: `prevent_destroy` on stateful resources (RDS, S3, KMS), `create_before_destroy`, and environment isolation (dev/staging/prod).
- **FinOps & Tagging Surface**: Autoscaling ceilings, NAT gateway/egress traps, unattached volumes/IPs, log retention TTLs, and cost-allocation tags.

## Simulate

- **Zero-Downtime Plan & Destroy Check**: Run `terraform plan` on a stateful module edit (e.g., RDS subnet/parameter change); verify it does not plan `-/+ destroy and recreate` without `prevent_destroy` or maintenance window.
- **Public Exposure & Wildcard IAM Probe**: Inspect all security groups, S3 bucket policies, and IAM roles for `0.0.0.0/0` ingress on non-edge ports (`22`, `3389`, `5432`) and `Action: "*"` / `Resource: "*"`.
- **NAT Egress & Log Explosion Math**: Estimate monthly cost of cross-AZ traffic, NAT gateway per-GB fees (`$0.045/GB`), and unbounded CloudWatch/BigQuery log retention (`never expire`).
- **State Lock & Concurrency Test**: Simulate two concurrent CI `apply` runs; verify state locking rejects the second writer cleanly without state corruption.

## Typical Failures

| Anti-Pattern | Trigger / Symptom | Failure Mode |
| :--- | :--- | :--- |
| **Missing `prevent_destroy` on DB/Buckets** | Refactoring module path or renaming TF resource | Accidental `terraform apply` drops production database or bucket |
| **Local or Unencrypted `tfstate`** | Storing `.tfstate` in git or unencrypted bucket | Plaintext DB passwords and API keys leaked in state file |
| **Wildcard IAM (`*:*`) & Long-Lived Keys** | Convenience role for CI/CD or app workloads | Compromised pod/runner gains full AWS/GCP account admin |
| **Unbounded Autoscaling / Log Retention** | Traffic spike, DDoS, or infinite retry loop | Runaway cloud bill (`$10k+` overnight) from logs, NAT, or GPUs |
| **Hardcoded Cross-AZ / Public Egress** | S3/DynamoDB traffic routed through NAT Gateway | Unexpected `$0.045/GB` data processing charges instead of VPC endpoint |

## Edge Cases

- **Terraform `moved` Block Omission**: Renaming a resource block without a `moved { from = ... to = ... }` block destroys and recreates live infrastructure.
- **Provider Version Drift**: Unpinned `required_providers` (`>= 4.0`) pulls a breaking major provider release in CI and alters default resource attributes.
- **Orphaned EBS Volumes & Snapshots**: Terminating instances or Kubernetes PVCs with `Retain` policy leaves unattached disks billing indefinitely.
- **Cross-Account `AssumeRole` Without `ExternalId`**: Confused deputy vulnerability allows a third-party SaaS to assume a customer's IAM role.

## Personas

- **Accidental Destroyer**: Renames a Terraform module during cleanup and nearly wipes the production RDS cluster.
- **Cloud Cost Spike Hunter**: Traces why NAT Gateway, CloudWatch Logs, and idle GPU nodes consume 60% of the monthly bill.
- **IAM Least-Privilege Auditor**: Hunts for `AdministratorAccess`, `iam:PassRole` on `*`, and static `AWS_ACCESS_KEY_ID` secrets in CI.
- **Drift Detective**: Compares `terraform plan` against live console hotfixes made during last week's outage.

## Line-Level & Implementation Checks

- **State & provider pinning**: Verify `backend` uses encrypted remote state with locking, and `required_providers` pins constrained versions (`~> X.Y`).
- **Stateful resource guards**: Confirm databases, KMS keys, and primary storage buckets set `lifecycle { prevent_destroy = true }` and explicit backup retention.
- **Network & IAM least privilege**: Flag `0.0.0.0/0` ingress on non-HTTP/HTTPS ports, public S3 ACLs, `Action = "*"`, and static IAM user keys where OIDC (`sts:AssumeRoleWithWebIdentity`) should be used.
- **FinOps ceilings & TTLs**: Check log groups set explicit `retention_in_days`, ASGs/node pools set `max_size`, and S3/GCS buckets configure lifecycle expiration/tiering rules.

## Verification Commands

- `terraform fmt -check -recursive && terraform validate` — verifies IaC formatting and syntax validity.
- `tfsec . 2>/dev/null || checkov -d . 2>/dev/null || true` — scans Terraform/IaC for public exposure, unencrypted state, and IAM wildcards.
- `infracost breakdown --path . 2>/dev/null || true` — estimates monthly cloud cost impact of IaC changes.

## Learned Edge Cases

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **AWS EBS Unencrypted Root Volume**: Explicitly enable encryption (`encrypted = true`) on all EBS block storage volumes and RDS databases defined in cloud templates to comply with data-at-rest security standards.
- **Missing IaC State Lock**: Configure robust remote state locking (e.g., DynamoDB for Terraform) to prevent CI/CD pipelines from corrupting infrastructure state during concurrent runs.
- **API Gateway Hard Timeout**: Decouple long-running operations using asynchronous queues or webhooks instead of waiting synchronously against hard API Gateway timeouts.
- **Serverless Payload Size Limit**: Exclude massive development dependencies and large binary assets from serverless deployment bundles to stay under platform limits.
- **NAT Gateway Cost Explosion**: Route traffic to managed cloud services (like S3 or DynamoDB) through VPC Endpoints instead of NAT Gateways to avoid exorbitant data processing fees.
- **Idle Public IPv4 Charges**: Release unattached Elastic IPs and consolidate public-facing services behind shared Application Load Balancers to minimize public IPv4 holding costs.
- **Permissive S3 CORS**: Restrict S3 CORS configurations to exact known domains (no wildcard Origins) to prevent cross-site data exfiltration directly from the browser.
- **Object Ownership Override**: Enable "Bucket owner enforced" in S3 Object Ownership settings to disable legacy ACLs and prevent cross-account uploaders from retaining object control.
- **Accidental Deletion via Versioning**: Combine S3 Object Versioning with MFA Delete or strict IAM policies to protect critical data backups against compromised credentials.
- **Cross-AZ Data Transfer**: Align highly chatty microservices (like web nodes and their caching layer) in the same Availability Zone where possible to mitigate cross-AZ data transfer costs.
- **Massive NAT Gateway Costs**: Use VPC Endpoints (PrivateLink) for high-bandwidth traffic between private subnets and managed cloud services (like S3/DynamoDB) to bypass expensive NAT Gateway data processing fees.
- **Orphaned Cloud Volumes**: Implement automated lifecycle policies or IaC deletion rules to purge unattached EBS volumes and abandoned snapshots after instance termination.
- Restrict IAM roles to specific resource ARNs rather than using wildcards (*) to adhere to the principle of least privilege.
- Use Provisioned Concurrency or keep-warm pings for latency-sensitive serverless functions that connect to relational databases.
- Enforce Block Public Access at the account level and explicitly disable public ACLs in Infrastructure as Code definitions.
- Use condition keys like aws:SourceArn or aws:SourceAccount in IAM trust policies to prevent cross-service confused deputy attacks.
- Use customer-managed policies attached to roles instead of inline policies to ensure reusability, versioning, and centralized auditing.
- Restrict iam:PassRole permissions strictly to specific target roles; otherwise, attackers can attach admin roles to compute instances they control.
- Ensure all asynchronous background tasks are awaited before returning from the serverless handler, as the runtime immediately freezes execution.
- Include all relevant headers (like Authorization) in the Serverless API Gateway authorizer cache key to prevent cross-user token leakage.
- Set reserved concurrency on highly-scaled serverless functions to prevent them from consuming the entire regional account limit and starving other services.
- Allocate additional memory to serverless functions that perform heavy CPU computation, as cloud providers typically scale CPU power proportionally to allocated memory.
- Defer heavy SDK imports or database connection initializations until they are actually needed inside the handler, rather than blocking the global boot phase.
- Ensure custom serverless authorizers explicitly validate the JWT signature and expiration, not just decode the payload.
- Clear heavily appended arrays or large objects stored in the global scope of serverless functions, as the runtime reuses the execution context across invocations.
- Handle spillover latency gracefully when request bursts exceed Provisioned Concurrency, as the excess requests will suffer standard cold starts.
- Scope serverless IAM resource policies exactly to the invoked function ARN, restricting cross-account execution.
- Explicitly delete temporary files written to the /tmp directory at the end of a serverless invocation to prevent space exhaustion on subsequent warm runs.
- Avoid placing serverless functions inside a VPC unless strictly necessary for accessing private resources, as VPC ENI initialization drastically inflates cold start times.
- Close database connections gracefully or use a serverless connection proxy (e.g., RDS Proxy) to prevent zombie connections when environments are frozen.
- Use Bucket Keys when enabling KMS encryption on S3 to reduce cryptographic API calls and prevent KMS rate limit throttling.
- Enable default encryption on all EBS block storage volumes defined in cloud templates.
- Enforce remote state backend locking to prevent concurrent applies from corrupting state files.
- Configure lifecycle prevent destroy rules on production databases and storage buckets.
- Provision free VPC Gateway Endpoints for S3 and DynamoDB in private subnets rather than routing storage traffic through NAT Gateways, because NAT data-processing charges multiply rapidly on ETL and container-image pulls.
- Generating temporary STS AssumeRole credentials without configuring strict session duration limits allows compromised tokens to linger and be re-used by attackers. Fix: Enforce a maximum 1-hour session duration (DurationSeconds=3600) and require external ID checks on all cross-account AssumeRole trusts.
- Unbounded cloud infrastructure auto-scaling without budget alarms causes cost overruns; require explicit resource reservation limits.
- Configuring Terraform S3 remote backend without a dynamodb_table lock specification enables concurrent state modifications. Specify dynamodb_table in Terraform backend configuration to enforce state locking.
- Configuring a Kubernetes liveness probe to query downstream database endpoints causes widespread pod restarts when the database experiences transient slowdowns. Fix: Restrict liveness probes strictly to internal in-memory health checks (/healthz/liveness) and use readiness probes for downstream dependency checks.
- Routing massive internal VPC data transfers (like daily S3 backups) through a public NAT Gateway incurs exorbitant data processing fees per GB. Fix: Provision VPC Endpoints (PrivateLink) to keep internal cloud traffic entirely on the private backbone, bypassing NAT gateways.
- Setting a container memory limit equal to the JVM maximum heap size (-Xmx) causes Linux kernel OOMKilled crashes because it excludes off-heap native memory overhead. Fix: Configure container memory limits at least 25% higher than the maximum JVM heap size to accommodate Metaspace and thread stacks.
- Terminating compute instances without explicitly flagging their attached secondary storage volumes for deletion leaves them accumulating silent monthly storage charges indefinitely.
- Assuming immediate global consistency for S3 metadata updates after PUT requests leads to `NoSuchKey` errors in rapid workflows -> Design idempotent fallback handlers for object retrieval.
- Issuing long-lived static IAM user access keys for automated CI/CD pipelines instead of temporary short-lived OIDC role assumptions leads to credential leakage in logs. Fix: Decommission static IAM user keys and use GitHub Actions OIDC federated role assumption (ws-actions/configure-aws-credentials).
- Setting `lifecycle { create_before_destroy = true }` on a Terraform resource with a static `name` fails during replacement because the new resource cannot share the existing name. Use `name_prefix` instead of `name` so Terraform generates a unique suffix.
- Defining production RDS, Cloud SQL, or S3 state buckets in Terraform without `lifecycle { prevent_destroy = true }` allows an accidental rename or refactor to plan and execute a full database deletion. Guard all stateful production resources with `prevent_destroy = true`.
- Running `terraform apply` across CI jobs or engineers without a remote backend that supports state locking causes concurrent writes that corrupt state and duplicate or orphan resources. Configure a remote backend with locking enabled.
- Always configure `lifecycle { prevent_destroy = true }` on production stateful cloud infrastructure such as databases and storage buckets to prevent accidental deletion during refactoring.
- Enforce remote state backend locking (such as DynamoDB lock tables) on all shared infrastructure-as-code workspaces to prevent concurrent applies from corrupting state files.
- Storing `terraform.tfstate` in an S3 or GCS bucket without object versioning enabled leaves no rollback path if a bad `state rm` or manual edit corrupts the state file. Enable bucket versioning and server-side KMS encryption on all state backends.

