# Candidate: Cursor Decoding Exception
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Wrap base64 cursor decoding in a try-catch block and return a 400 Bad Request rather than throwing a 500 Internal Server Error.
Source Context: Cursor-based listing API
Evidence: Fuzzing the API with malformed base64 strings in the cursor parameter triggered unhandled exceptions and alert fatigue.
