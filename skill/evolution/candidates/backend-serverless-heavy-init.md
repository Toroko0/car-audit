# Candidate: Heavy Global Initialization
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Defer heavy SDK imports or database connection initializations until they are actually needed inside the handler, rather than blocking the global boot phase.
Source Context: Node.js serverless architecture
Evidence: The function took 4 seconds to cold start because it synchronously imported a massive PDF generation library in the global scope.
