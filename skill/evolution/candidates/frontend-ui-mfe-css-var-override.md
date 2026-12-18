# Candidate: CSS Variable Overrides
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Prefix CSS custom properties (variables) specific to a microfrontend to prevent them from inadvertently overriding the host design system.
Source Context: Microfrontend stylesheet injection
Evidence: Loading the legacy dashboard microfrontend redefined the --primary-color variable, turning the entire host application header green.
