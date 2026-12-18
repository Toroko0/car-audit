# Candidate: Modal Open Background Content Exposure
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Opening a modal dialog without applying aria hidden true to sibling main content root allows screen readers to navigate background content -> Toggle aria hidden true on main content root node when modal is open.
Source Context: Design system dialog modal component managing accessibility DOM tree state
Evidence: Screen readers continue reading underlying background page content while modal container overlay is active
