# Candidate: A/B Experiment Missing Bot Traffic Filtering
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Counting headless crawlers and uptime monitors inside experiment session totals injects noise that masks genuine user behavior shifts. Exclude verified bot user agents consistently before computing variant metrics.
Source Context: Web split-test telemetry filtering review
Evidence: Apparent landing-page drop resolves once automated search-bot bursts are removed from logs.
