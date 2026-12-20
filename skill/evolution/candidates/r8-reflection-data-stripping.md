# Candidate: R8 Reflection Data Stripping
Target: playbooks/technology/software/mobile/proguard-r8-rules.md
Rule: R8 strips data class fields accessed only via reflection by JSON serializers, causing silent empty API responses. Fix: Apply @Keep annotation to the data class or add a -keepclassmembers rule for models.
Source Context: Network response parsing after enabling minification in release builds.
Evidence: API returns 200 OK but the parsed Kotlin object has null fields because R8 renamed or removed them.
