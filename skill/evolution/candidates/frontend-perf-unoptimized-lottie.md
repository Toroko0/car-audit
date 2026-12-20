# Candidate: Massive Lottie JSON
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Optimize and minify Lottie JSON files, and defer their initialization until after the main thread is idle.
Source Context: Hero section animation
Evidence: Parsing a 4MB Lottie JSON file blocked the main thread for 800ms, making the page unresponsive.
