# Candidate: Unsanitized dangerouslySetInnerHTML
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Always pass user-generated HTML through a strict sanitizer (like DOMPurify) before injecting it into React using dangerouslySetInnerHTML.
Source Context: Rendering rich text blog posts
Evidence: An attacker executed a persistent XSS script by embedding a `<img src=x onerror=alert(1)>` tag in their profile bio.
