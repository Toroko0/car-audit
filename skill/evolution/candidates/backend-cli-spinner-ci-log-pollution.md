# Candidate: Terminal Progress Spinner Raw Control Code CI Log Pollution

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Animated CLI spinners updating progress with carriage returns generate thousands of cluttered duplicate log lines in CI execution logs. Disable animated spinners and fall back to periodic static log lines when CI=true.
Source Context: CLI progress bar renderer and terminal animation engine
Evidence: CI log file grew to 10MB due to 50,000 progress spinner frame re-paints.
