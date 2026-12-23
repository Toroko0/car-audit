# Candidate: Silent Password Truncation at Legacy Portals

Target: playbooks/health-and-lifestyle/personal-ops/personal-security-and-password-hygiene.md
Rule: Generating 64-character random passwords for legacy portals that silently truncate input at 16 or 20 characters creates login mismatches and false entropy assumptions. Test accepted password length during setup and record the site limit inside the vault entry.
Source Context: personal password manager enrollment on legacy financial portals
Evidence: Consumer fraud-prevention guidance stresses unique, properly verified authentication credentials across online financial accounts.
