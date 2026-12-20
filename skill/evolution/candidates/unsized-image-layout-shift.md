# Candidate: Unsized Image Layout Shift
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Omitting explicit width and height attributes on HTML <img> elements forces the browser to re-layout content after images load, causing severe Cumulative Layout Shift (CLS). Fix: Always specify aspect ratio or explicit width and height attributes on image tags so the browser reserves space in the layout prior to image download.
Source Context: optimizing an image-heavy e-commerce product catalog page.
Evidence: Google PageSpeed Insights reports a CLS score of 0.45 because hero images expand dynamically, pushing body text down mid-scroll.
