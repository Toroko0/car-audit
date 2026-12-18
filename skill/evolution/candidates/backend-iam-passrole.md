# Candidate: Unrestricted PassRole Privilege
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Restrict iam:PassRole permissions strictly to specific target roles; otherwise, attackers can attach admin roles to compute instances they control.
Source Context: EC2 instance profile configuration
Evidence: A developer with read-only access escalated to Administrator by launching an EC2 instance and passing it the Admin role.
