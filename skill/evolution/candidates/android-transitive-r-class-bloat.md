# Candidate: Android Gradle Builds Leave Non-Transitive R Classes Disabled
Target: playbooks/technology/software/mobile/android-build-and-gradle.md
Rule: Enable non-transitive R classes and keep resource shrinking active on large multi-module Android builds to prevent duplicate symbol bloat and slow incremental compilation. Transitive R generation recompiles downstream modules needlessly.
Source Context: Multi-module mobile project experiencing sluggish incremental builds after adding string resources
Evidence: Enabling non-transitive R generation cut clean rebuild time and APK resource table footprint noticeably.
