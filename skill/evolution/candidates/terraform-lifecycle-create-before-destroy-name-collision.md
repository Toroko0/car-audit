# Candidate: Terraform create_before_destroy collides with static resource name

Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Setting `lifecycle { create_before_destroy = true }` on a Terraform resource with a static `name` fails during replacement because the new resource cannot share the existing name. Use `name_prefix` instead of `name` so Terraform generates a unique suffix.
Source Context: Infrastructure-as-Code deployment replacing a cloud load balancer or security group
Evidence: Terraform apply fails with a duplicate resource name error when `create_before_destroy` attempts to provision the replacement before destroying the old resource.
