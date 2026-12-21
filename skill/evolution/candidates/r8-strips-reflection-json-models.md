# Candidate: R8 ProGuard Rules Strip Reflection-Loaded Serialization Models in Release
Target: playbooks/technology/software/mobile/proguard-r8-rules.md
Rule: Keep explicit R8 consumer rules on reflection-serialized DTO classes or prefer compile-time code-generated serializers, and test release-minified builds against live endpoints before rollout. Debug builds skip shrinking and mask missing keep rules completely.
Source Context: Android app passing debug tests yet crashing with null fields on minified release builds
Evidence: Shrinking renamed JSON model fields silently in production APKs; adding compile-time serialization and smoke-testing minified builds caught issues pre-release.
