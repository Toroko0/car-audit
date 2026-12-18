# Candidate: Translation Key Sync Drift
Target: playbooks/knowledge-and-communication/writing-and-comms/_index.md
Rule: Updating source English strings in a repository without enforcing a synchronous block on deployment until the localization (i18n) platform returns all translations causes UI key drift. Fix: Implement a pre-deploy CI/CD check that requires 100% key parity across all supported Tier 1 languages.
Source Context: deploying a minor UI text update to the checkout flow.
Evidence: International users see raw localization keys like checkout.button.confirm instead of translated text on the live site.
