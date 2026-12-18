# Candidate: CLS on Dynamic Font Loading Without Fallback Size

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Loading custom web fonts without declaring properly sized fallback fonts causes text to visually jump when the font swaps, destroying Cumulative Layout Shift scores.
Source Context: Typography Loading
Evidence: A page initially rendering in Arial swaps to a custom web font that has wider glyphs, pushing all subsequent content down and causing a severe layout shift.
