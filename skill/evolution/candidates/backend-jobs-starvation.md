# Candidate: Job Queue Starvation
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Segregate fast, latency-sensitive background jobs into a high-priority queue away from slow, long-running batch jobs.
Source Context: Background worker queues
Evidence: Password reset emails took 30 minutes to send because they were stuck behind a massive video transcoding job.
