# Candidate: CLS Unsized Media Layout Shift
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Always specify explicit `width` and `height` attributes or CSS aspect-ratio rules on images, videos, and dynamic embeds to reserve space and prevent Cumulative Layout Shift (CLS) during page loading.
Source Context: Article feed rendering user-uploaded images and banners
Evidence: The page experienced severe layout shifting (CLS score > 0.4) as large promotional banners loaded asynchronously and pushed article text down halfway through user reading.