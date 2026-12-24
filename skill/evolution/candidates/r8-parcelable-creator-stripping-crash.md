# Candidate: R8 Parcelable Creator Field Stripping

Target: playbooks/technology/software/mobile/proguard-r8-rules.md
Rule: Release shrinking in strict R8 mode strips or renames static Parcelable CREATOR fields when referenced only by framework deserialization, crashing apps during background process restoration. Keep Parcelable CREATOR members explicitly and smoke-test release builds with background process death enabled.
Source Context: Android application release pipeline using minified bytecode shrinking
Evidence: Verified against official Android R8 shrinking and Parcelable behavior.
