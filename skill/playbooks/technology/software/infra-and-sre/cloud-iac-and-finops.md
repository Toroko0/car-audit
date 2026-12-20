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

*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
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
