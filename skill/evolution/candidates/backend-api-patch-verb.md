# Candidate: Destructive PATCH Mutation
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Ensure PATCH endpoints properly differentiate between null explicit values and undefined missing fields during partial updates.
Source Context: User profile settings update
Evidence: Sending a partial JSON payload accidentally cleared omitted fields to null in the database.
