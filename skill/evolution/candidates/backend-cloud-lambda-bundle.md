# Candidate: Serverless Payload Size Limit
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Exclude massive development dependencies and large binary assets from serverless deployment bundles to stay under platform limits.
Source Context: Serverless function deployment script
Evidence: Deployment failed because the bundled zip file exceeded the 250MB unzipped platform limit due to a machine learning model.
