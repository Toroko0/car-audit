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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Storing `terraform.tfstate` in an S3 or GCS bucket without object versioning enabled leaves no rollback path if a bad `state rm` or manual edit corrupts the state file. Enable bucket versioning and server-side KMS encryption on all state backends.
- Setting `lifecycle { create_before_destroy = true }` on a Terraform resource with a static `name` fails during replacement because the new resource cannot share the existing name. Use `name_prefix` instead of `name` so Terraform generates a unique suffix.
- Assuming immediate global consistency for S3 metadata updates after PUT requests leads to `NoSuchKey` errors in rapid workflows -> Design idempotent fallback handlers for object retrieval.
- Running `terraform apply` across CI jobs or engineers without a remote backend that supports state locking causes concurrent writes that corrupt state and duplicate or orphan resources. Configure a remote backend with locking enabled.
- Attaching wildcard * action permissions to IAM service execution roles allows compromised workloads to access and destroy arbitrary cloud infrastructure. Fix: Scope IAM policies strictly to the exact API actions and specific Resource ARNs required by the application.
- Defining production RDS, Cloud SQL, or S3 state buckets in Terraform without `lifecycle { prevent_destroy = true }` allows an accidental rename or refactor to plan and execute a full database deletion. Guard all stateful production resources with `prevent_destroy = true`.
- Routing massive internal VPC data transfers (like daily S3 backups) through a public NAT Gateway incurs exorbitant data processing fees per GB. Fix: Provision VPC Endpoints (PrivateLink) to keep internal cloud traffic entirely on the private backbone, bypassing NAT gateways.
- Issuing long-lived static IAM user access keys for automated CI/CD pipelines instead of temporary short-lived OIDC role assumptions leads to credential leakage in logs. Fix: Decommission static IAM user keys and use GitHub Actions OIDC federated role assumption (aws-actions/configure-aws-credentials).
- **AWS EBS Unencrypted Root Volume**: Explicitly enable encryption (`encrypted = true`) on all EBS block storage volumes and RDS databases defined in cloud templates to comply with data-at-rest security standards.
- Generating temporary STS AssumeRole credentials without configuring strict session duration limits allows compromised tokens to linger and be re-used by attackers. Fix: Enforce a maximum 1-hour session duration (DurationSeconds=3600) and require external ID checks on all cross-account AssumeRole trusts.
- **Permissive S3 CORS**: Restrict S3 CORS configurations to exact known domains (no wildcard Origins) to prevent cross-site data exfiltration directly from the browser.
- **Object Ownership Override**: Enable "Bucket owner enforced" in S3 Object Ownership settings to disable legacy ACLs and prevent cross-account uploaders from retaining object control.
