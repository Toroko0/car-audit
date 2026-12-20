# Candidate: DataStore Synchronous Main Thread Read
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Using 
Source Context: Reading a user theme preference from DataStore synchronously before setting the content view in an Activity.
Evidence: StrictMode disk read violation on the main thread and potential ANR during app startup.
