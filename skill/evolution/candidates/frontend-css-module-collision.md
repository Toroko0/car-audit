# Candidate: Microfrontend CSS Collision
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Use CSS Modules, styled-components, or strict naming conventions like BEM to scope styles and prevent cross-app contamination.
Source Context: Microfrontend dashboard container
Evidence: Loading the billing app broke the navigation layout because both apps defined a global `.container` class.
