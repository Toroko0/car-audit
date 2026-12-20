# Candidate: Orphaned EBS Volume Accumulation

Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Terminating compute instances without explicitly flagging their attached secondary storage volumes for deletion leaves them accumulating silent monthly storage charges indefinitely.
Source Context: Running continuous integration pipelines that dynamically spin up and destroy testing environments.
Evidence: The FinOps audit reveals 2000 unattached 100GB EBS volumes costing thousands of dollars per month for deleted environments.
