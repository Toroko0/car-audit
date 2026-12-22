# Candidate: CSS Animation Ignoring Reduced Motion Pref
Target: playbooks/technology/software/frontend/css-layout-and-animations.md
Rule: Running aggressive parallax scrolls or looping background animations unconditionally induces discomfort for users sensitive to motion; wrap non-essential motion transitions inside prefers-reduced-motion media queries.
Source Context: Frontend stylesheet animation review
Evidence: Users enabling OS-level reduced-motion settings still saw sliding banners until media-query overrides disabled transforms.
