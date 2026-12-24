# Candidate: R8 Release Builds Stripping SourceFile and LineNumberTable Attributes

Target: playbooks/technology/software/mobile/proguard-r8-rules.md
Rule: When R8 builds omit explicit attribute keep rules for SourceFile and LineNumberTable, production crash stack traces lose line numbers and become difficult to symbolicate even with mapping files. Preserve SourceFile and LineNumberTable attributes and renamesourcefileattribute in release rules.
Source Context: Mobile engineering team configuring R8 minification for production release builds
Evidence: Android build documentation specifies keeping line-number metadata to preserve actionable stack traces after shrinking
