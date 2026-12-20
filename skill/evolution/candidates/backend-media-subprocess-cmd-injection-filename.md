# Candidate: Subprocess Command Shell String Argument Execution Vulnerability

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Invoking media CLI tools using shell string interpolation allows arbitrary command execution via filenames containing shell metacharacters. Pass arguments as strict string arrays to subprocess execution APIs.
Source Context: Media processing subprocess execution wrapper
Evidence: Uploaded filename containing shell metacharacters executed arbitrary commands on worker host.
