# Candidate: R8 Shrinking Strips Reflective DTO Fields
Target: playbooks/technology/software/mobile/proguard-r8-rules.md
Rule: Enabling R8 full mode without keep rules for reflection-parsed DTOs renames or removes fields in release builds while debug builds pass. Add targeted keep annotations and smoke-test the shrunk release binary.
Source Context: Android release build minification setup
Evidence: Production app deserializes API responses as empty objects after enabling R8 optimization.
