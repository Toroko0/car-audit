# Candidate: Render Blocking Font Flash
Target: playbooks/technology/software/frontend/web-performance.md
Rule: Loading custom web fonts without ont-display: swap or proper preloading blocks text rendering while font files download, stalling Largest Contentful Paint (LCP). Fix: Add <link rel="preload" as="font"> tags in <head> and declare ont-display: swap in @font-face rules to render fallback system fonts immediately.
Source Context: optimizing page load speed for a digital news publication.
Evidence: LCP is delayed by 3.2 seconds because text content remains invisible (Flash of Invisible Text) while waiting for external WOFF2 fonts to fetch.
