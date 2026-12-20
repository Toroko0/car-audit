# Candidate: Sticky Session Imbalance
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Avoid sticky sessions (session affinity) in load balancers; they defeat auto-scaling and cause severe traffic imbalances.
Source Context: Ingress controller configuration
Evidence: One pod ran at 100% CPU while 9 others sat idle because a few massive enterprise clients were stickied to it.
