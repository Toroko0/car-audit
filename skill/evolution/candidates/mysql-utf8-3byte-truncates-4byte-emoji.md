# Candidate: MySQL utf8 charset rejects 4-byte emojis and characters

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Configuring MySQL tables or connections with `utf8` (`utf8mb3`) instead of `utf8mb4` restricts storage to 3-byte characters and fails with `Incorrect string value` on emojis or supplementary Unicode characters. Always use `utf8mb4`.
Source Context: Relational database schema storing user-generated text or chat messages
Evidence: MySQL documentation notes `utf8mb3` supports only Basic Multilingual Plane characters, whereas `utf8mb4` supports full 4-byte UTF-8.
