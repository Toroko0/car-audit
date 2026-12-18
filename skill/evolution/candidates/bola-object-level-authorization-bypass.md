# Candidate: BOLA Object Level Authorization Bypass

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Verifying user authentication tokens without checking if the authenticated user owns the specific object id requested in URL parameters triggers Broken Object Level Authorization (BOLA/IDOR).
Source Context: Serving document API endpoints to registered users.
Evidence: A logged-in user changes document ID parameters in API requests and accesses another user's private medical record.
