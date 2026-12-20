# Candidate: Under-Provisioned Memory/CPU
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Allocate additional memory to serverless functions that perform heavy CPU computation, as cloud providers typically scale CPU power proportionally to allocated memory.
Source Context: Serverless PDF generation
Evidence: Generating the PDF took 20 seconds at 512MB RAM, but dropping memory to save costs actually increased the bill due to 60-second execution times.
