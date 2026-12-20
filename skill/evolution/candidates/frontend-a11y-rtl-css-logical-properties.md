# Candidate: RTL Layout Bidirectional Flip Physical CSS Property Misalignment

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Using physical CSS properties like margin-left instead of logical properties like margin-inline-start breaks layout alignment in Right-to-Left locales. Use CSS logical properties across design system component styles.
Source Context: Design system CSS layout stylesheet and component library
Evidence: Switching language to Arabic dir=rtl caused button icons to overlap text because margin-right did not mirror.
