# Candidate: GPL Viral Contamination
Target: playbooks/business-and-finance/legal-and-risk/compliance-readiness-soc2-gdpr.md
Rule: Statically linking or directly embedding a GPL-licensed library into a proprietary closed-source application triggers the viral clause, legally requiring the entire project to be open-sourced. Fix: Replace GPL components with permissive licenses (MIT/Apache 2.0) or isolate them behind an API boundary as a separate service.
Source Context: auditing open source dependencies in a commercial SaaS backend before an acquisition.
Evidence: The M&A legal audit fails because a core billing module directly imports a GPLv3 PDF generation library.
