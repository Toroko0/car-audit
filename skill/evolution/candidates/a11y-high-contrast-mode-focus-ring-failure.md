# Candidate: Windows High Contrast Mode Custom Focus Ring Failure

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Replacing native browser focus outlines with CSS box-shadow styles renders focus rings invisible in Windows High Contrast Mode because forced colors mode strips box shadows; pair custom focus styles with transparent outline declarations.
Source Context: Accessible design system interactive button element
Evidence: Keyboard user in High Contrast Mode could not locate focus ring on primary buttons because box-shadow styles were discarded by browser forced colors engine.
