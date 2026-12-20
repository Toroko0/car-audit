# Candidate: Preloading Too Many Fonts
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Limit `<link rel="preload">` to only the most critical, above-the-fold woff2 font files to prevent network congestion that delays JavaScript loading.
Source Context: Global document head
Evidence: The site took 4 seconds to become interactive because the developer preloaded 8 different font weights, starving the network.
