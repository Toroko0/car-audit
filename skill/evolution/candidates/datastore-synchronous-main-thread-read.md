# Candidate: DataStore Synchronous Main Thread Read
Target: playbooks/technology/software/databases-and-schemas.md
Rule: Using unBlocking to read from DataStore synchronously on the main thread blocks UI rendering and causes ANRs. Fix: Always collect DataStore preferences asynchronously using Kotlin Flows on a background dispatcher.
Source Context: Reading a user theme preference from DataStore synchronously before setting the content view in an Activity.
Evidence: StrictMode disk read violation on the main thread and potential ANR during app startup.
