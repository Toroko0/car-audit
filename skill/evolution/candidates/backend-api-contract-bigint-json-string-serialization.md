# Candidate: BigInt JSON Number Precision Loss
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Serializing 64 bit integer IDs as raw JSON numbers causes truncation in JavaScript client applications -> Format 64 bit integer IDs as string types in JSON API schemas.
Source Context: Financial transaction ledger API returning 64 bit sequence numbers
Evidence: IEEE 754 floating point representation in web clients truncates 64 bit integer values exceeding Number MAX_SAFE_INTEGER
