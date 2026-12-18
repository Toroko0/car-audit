# Candidate: Redundant Font Downloads
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Coordinate `@font-face` declarations at the host shell level rather than burying them inside microfrontends to prevent redundant 5MB font downloads.
Source Context: Microfrontend typography loading
Evidence: The page loaded "Roboto" three separate times because three different microfrontends independently declared and fetched the font.
