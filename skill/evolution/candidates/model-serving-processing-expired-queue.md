# Candidate: Model Serving Queue Accepting Expired Requests
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Executing queued inference jobs after upstream HTTP clients already aborted burns scarce GPU compute and prolongs outage recovery. Propagate request deadlines and shed expired items before batch execution.
Source Context: Real-time GPU inference queue resilience
Evidence: Brief traffic spike leaves inference workers busy serving stale requests nobody waits for.
