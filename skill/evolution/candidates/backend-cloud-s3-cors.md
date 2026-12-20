# Candidate: Permissive S3 CORS
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Restrict S3 CORS configurations to exact known domains (no wildcard Origins) to prevent cross-site data exfiltration directly from the browser.
Source Context: Direct-to-S3 browser uploads
Evidence: An attacker hosted a malicious site that read sensitive documents directly from the S3 bucket via XHR due to a wildcard CORS policy.
