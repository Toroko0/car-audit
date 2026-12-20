# Candidate: Unrevoked Video Object URLs
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Always call URL.revokeObjectURL() when dynamically created media blobs are no longer needed to prevent severe memory leaks.
Source Context: Video recording and preview
Evidence: Recording multiple short video clips consumed gigabytes of RAM because the temporary object URLs were never freed.
