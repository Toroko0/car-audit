# Candidate: OS Command Injection
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Never construct shell commands using string concatenation. Use native execution APIs (e.g., execFile) that separate the executable from its arguments.
Source Context: Image processing utility wrapper
Evidence: Passing an uploaded filename like `image.jpg; rm -rf /` to the ImageMagick wrapper erased the local storage drive.
