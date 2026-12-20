# Candidate: FFmpeg Subprocess Shell Execution Enables Command Injection

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Media processing wrappers must pass command arguments as explicit vector arrays with shell execution disabled and use positional argument separators to prevent shell metacharacters in untrusted filenames from executing arbitrary host commands.
Source Context: Video transcoding worker invoking command-line FFmpeg wrappers
Evidence: Uploading a video file containing shell metacharacters in its filename executes arbitrary commands on the transcoding host worker node.
