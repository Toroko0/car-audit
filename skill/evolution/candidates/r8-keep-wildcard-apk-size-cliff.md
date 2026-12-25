# Candidate: Broad R8 Keep Wildcard Silently Disabling Shrinking at Scale

Target: playbooks/technology/software/mobile/proguard-r8-rules.md
Rule: Adding a broad package-level keep rule to bypass a single serialization crash silently retains thousands of unused classes and pushes the release binary over store size limits. Replace wildcard rules with targeted member-level keep annotations and verify shrunk mapping size in CI.
Source Context: Android release build shrinking and obfuscation pipeline
Evidence: Mobile build size regressions appear sharply when overly broad keep rules disable dead-code elimination
