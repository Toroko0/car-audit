# Candidate: Unsanitized Content-Disposition filename enables path traversal

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Writing uploaded multipart filenames to disk or reflecting user-supplied filenames into `Content-Disposition` headers without sanitization enables `../` path traversal or header injection. Strip directory paths with `basename`, apply a strict character allowlist, or use UUID filenames.
Source Context: Backend file upload and download endpoint handling user-provided filenames
Evidence: Unvalidated `../` sequences or quotes and newlines in filenames escape target storage directories or inject arbitrary response headers.
