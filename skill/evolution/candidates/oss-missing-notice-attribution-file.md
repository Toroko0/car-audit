# Candidate: Missing Third-Party License Attribution File
Target: playbooks/business-and-finance/legal-and-risk/open-source-licensing-and-governance.md
Rule: When shipping bundled client apps without generating an updated third-party notices file, even permissive licenses can fall out of compliance; automate notice bundle generation inside the release build.
Source Context: Customer security questionnaire requesting open-source attribution documentation before purchase
Evidence: Adding an automated notice generator to CI produced accurate attribution on every release.