# Candidate: Wildcard IAM Admin Privilege Bloat
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Attaching wildcard * action permissions to IAM service execution roles allows compromised workloads to access and destroy arbitrary cloud infrastructure. Fix: Scope IAM policies strictly to the exact API actions and specific Resource ARNs required by the application.
Source Context: writing Terraform IaC policies for a lambda function processing S3 uploads.
Evidence: An attacker exploits a Remote Code Execution (RCE) in a microservice and uses its wildcard IAM role to delete production RDS database snapshots.
