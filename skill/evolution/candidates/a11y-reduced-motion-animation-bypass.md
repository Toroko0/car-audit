# Candidate: CSS Keyframe Animation Reduced Motion Preference Bypass

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Triggering UI state transitions via CSS keyframe animations without checking prefers-reduced-motion media features causes vestibular discomfort; wrap movement animations inside prefers-reduced-motion no-preference media queries or provide static fade fallbacks.
Source Context: Accessible UI component library transition engine
Evidence: User with vestibular motion sensitivity experienced dizziness when carousel auto-played sliding transition despite OS level reduced motion setting.
