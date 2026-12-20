# Candidate: SameSite=None cookie without Secure is rejected by browsers

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Emitting `Set-Cookie` with `SameSite=None` without the `Secure` attribute causes modern browsers to silently reject the cookie, breaking cross-site OAuth or embedded iframe sessions. Always pair `SameSite=None` with `Secure` over HTTPS.
Source Context: Cross-site authentication callback or embedded widget session cookie
Evidence: Per the Fetch and HTTP State Management specifications, `SameSite=None` cookies are ignored unless `Secure` is present.
