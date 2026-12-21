# Candidate: Android Gradle Build Disabling Configuration Cache
Target: playbooks/technology/software/mobile/android-build-and-gradle.md
Rule: Injecting current build timestamps or git hashes directly into BuildConfig fields on every task busts incremental caching and forces unnecessary full recompiles. Compute dynamic metadata only for release variants.
Source Context: Android Gradle build performance tuning
Evidence: Clean one-line debug edits trigger multi-minute resource and dex rebuilds on developer laptops.
