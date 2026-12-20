# Candidate: Subprocess Signal Exit Code Masking
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Masking process signal exit codes by always returning exit status 1 prevents CI runners from distinguishing signals -> Return 128 plus signal number when CLI process terminates due to SIGINT or SIGTERM.
Source Context: Command line runner executing child subprocesses inside CI environments
Evidence: CI test orchestrators misclassify process cancellation as test assertion failure due to uniform exit status 1
