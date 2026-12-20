# Candidate: Eager Third-Party SDK Load
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Delay the initialization of heavy third-party SDKs (like customer support chats) until after the main thread is idle or upon user interaction.
Source Context: Customer support widget integration
Evidence: The support widget parsed 1MB of JavaScript on initial load, degrading the Time to Interactive metric by 2 seconds.
