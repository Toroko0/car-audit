# Candidate: Message Deduplication Key Redis Expiry Race Condition

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Setting short TTLs on consumer message deduplication Redis keys allows late redeliveries of slow jobs to execute a second time. Match deduplication key TTLs to the maximum message redelivery window.
Source Context: Async message consumer deduplication handler
Evidence: Slow job taking 6 minutes completed after its 5-minute Redis deduplication key expired, causing duplicate execution on redelivery.
