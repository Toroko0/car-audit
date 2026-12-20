# Candidate: Legacy Flex Gap Fallback
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Ensure design systems provide margin fallbacks for flexbox gap properties if supporting older browser versions that only support grid gap.
Source Context: Button group component
Evidence: Buttons overlapped entirely on an older version of iOS Safari because the flex gap property was silently ignored.
