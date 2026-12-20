# Candidate: Unbounded Auto-Scaling Drain
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Configuring an auto-scaling group without a hard, validated upper limit allows application infinite loops or layer 7 DDoS attacks to endlessly spin up expensive compute instances. Fix: Always set a strict max_size limit on auto-scaling groups and configure decoupled billing anomaly alarms.
Source Context: deploying a new microservice designed to scale with unpredictable viral user traffic.
Evidence: A bug in a queue consumer causes it to constantly crash and retry, spinning up 500 max-size instances over the weekend.
