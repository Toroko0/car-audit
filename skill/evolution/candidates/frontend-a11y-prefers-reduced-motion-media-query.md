# Candidate: Autoplay Animation Prefers-Reduced-Motion Media Query Omission

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Running auto-playing CSS keyframe animations without respecting user prefers-reduced-motion settings triggers vestibular motion distress. Wrap decorative animations in prefers-reduced-motion no-preference media queries.
Source Context: UI component library animation and motion tokens
Evidence: Parallax hero animation caused nausea for users with vestibular disorders because motion query was missing.
