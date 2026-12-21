# Candidate: A-B Experiment Metrics Omit Guardrail Counters for Latency or Errors
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Pair every primary conversion goal in an online experiment with mandatory guardrail metrics covering error rates, page latency, and unsubscribe or refund spikes. Optimizing conversion alone can ship changes that degrade long-term reliability.
Source Context: Checkout test celebrating higher click-through while ignoring client-side exception spikes
Evidence: Post-launch alerts caught elevated retry errors on older mobile browsers; adding automated guardrail checks halted risky rollouts early.
