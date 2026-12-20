# Candidate: Application vs Activity Context
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Passing an Activity Context to a long-lived singleton (like a database client or repository) causes a memory leak of the Activity. Fix: Always use context.applicationContext when providing context to application-scoped dependencies.
Source Context: Initializing a Room database or networking client in a dependency injection module using the current Activity context.
Evidence: Activity remains in memory after finish() because the singleton holds a static reference to its Context.
