# Candidate: Uneven Round-Robin
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Use least-connections or exponentially weighted moving average (EWMA) routing instead of round-robin for workloads with varying response times.
Source Context: Internal gRPC load balancing
Evidence: Round-robin sent fast requests and slow requests equally, causing long queues on instances handling complex tasks.
