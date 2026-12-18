# Candidate: CSS Variable Contamination
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Prefix CSS custom properties (e.g., `--mfe-auth-primary`) in Microfrontends to prevent them from silently overwriting the host application's design tokens.
Source Context: Microfrontend stylesheet injection
Evidence: Loading the legacy billing microfrontend redefined `--font-sans`, changing the font family for the entire host dashboard.
