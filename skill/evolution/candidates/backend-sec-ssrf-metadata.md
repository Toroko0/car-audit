# Candidate: Cloud Metadata SSRF
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Require IMDSv2 (metadata tokens) on cloud compute instances and block unauthenticated requests to 169.254.169.254 to mitigate SSRF credentials theft.
Source Context: EC2 instance configuration
Evidence: An attacker used a PDF generation feature to fetch the local cloud metadata endpoint and stole production AWS keys.
