# Candidate: Room Database Main Thread ANR
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Executing Room database queries synchronously on the main thread causes Application Not Responding (ANR) errors. Fix: Use Kotlin coroutines (suspend functions) or Flow to observe database changes on a background dispatcher.
Source Context: Fetching user profile data synchronously during Activity initialization.
Evidence: Direct ANR trace pointing to Room SQLite execution or IllegalStateException if allowMainThreadQueries is not set.
