# Candidate: Magic Byte Spoofing
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Verify file contents using magic numbers (file signatures) instead of relying solely on the user-provided Content-Type header or extension.
Source Context: Profile picture upload
Evidence: A user uploaded a PHP webshell by renaming it to image.png and setting the content type to image/png.
