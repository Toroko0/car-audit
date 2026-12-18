# Candidate: Inefficient Query Planning
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Audit the gateway query plan to ensure fields are fetched from the most optimal subgraph, avoiding bouncing back and forth between services.
Source Context: GraphQL Gateway performance
Evidence: The query took 2 seconds because the gateway requested User data, jumped to Billing for an invoice, then jumped back to User for an email.
