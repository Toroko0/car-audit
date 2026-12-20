# Candidate: SVG Image Upload Inline Script Execution XSS Vulnerability

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Serving SVG files directly from the primary web domain without sanitizing inline script tags enables Cross-Site Scripting. Sanitize SVG files or serve user uploads from an isolated sandbox domain.
Source Context: User file upload image processing handler
Evidence: Uploading an SVG containing inline script tags executed JavaScript in victim browser.
