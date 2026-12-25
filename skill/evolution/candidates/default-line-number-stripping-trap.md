# Candidate: Default Obfuscation Stripping Stack Lines

Target: playbooks/technology/software/mobile/proguard-r8-rules.md
Rule: Aggressive shrinking can silently drop source file and line-number attributes needed for crash triage. Explicitly retain line-number metadata and archive mapping files with every release build artifact.
Source Context: Release engineering reviews of obfuscated mobile binaries with unreadable production stack traces.
Evidence: Restoring line-number preservation enabled exact frame symbolication during post-release triage.
