# Candidate: Debug Logs Retaining Raw Personal Data Indefinitely
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: When error handlers log full request payloads verbatim, emails and identifiers leak into long-retention log archives outside erasure workflows; redact sensitive fields before logging and cap debug log retention tightly.
Source Context: Privacy readiness scan uncovering customer email addresses inside routine trace logs
Evidence: Adding structured field redaction and 30-day log expiry aligned logging with privacy policy.