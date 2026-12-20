# Candidate: REST Nested Resource BOLA Mismatch
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: When mutating a nested REST resource, explicitly validate that the child entity belongs to the parent entity in the URL path to prevent Broken Object Level Authorization (BOLA).
Source Context: REST API endpoint updating nested child resources
Evidence: An attacker successfully updated another user's private data by sending `PUT /users/my-id/posts/target-id`, because the backend only authorized `my-id` but queried `target-id` directly without checking the parent relationship.