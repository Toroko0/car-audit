# Candidate: Unbounded Message Prefetch
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Set a sensible prefetch count on message consumers to prevent a single slow worker from hoarding thousands of unacknowledged messages.
Source Context: Background job processing queue
Evidence: One stuck worker grabbed 10,000 pending emails, starving the other 20 idle workers.
