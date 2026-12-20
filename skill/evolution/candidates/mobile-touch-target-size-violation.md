# Candidate: Mobile Touch Target Size Violation
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Designing interactive mobile buttons or icon links smaller than 48x48 density-independent pixels (dp) causes accidental user touch mis-clicks and accessibility compliance failures. Fix: Enforce a minimum 48x48dp touch target bounding box for all interactive elements using CSS min-width/min-height or transparent padding hit-boxes.
Source Context: designing a mobile-first checkout form for a web application.
Evidence: Mobile users report repeatedly clicking the wrong radio button because the touch target was designed at a tiny 24x24px size.
