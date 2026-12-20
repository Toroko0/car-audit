# Candidate: Saga Lack of Isolation (Dirty Read)
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Use semantic locks or pending states in local databases to prevent other services from reading data that is in the middle of a long-running Saga.
Source Context: Microservices distributed workflow
Evidence: A user cancelled an order that was mid-saga, but the shipping service read the uncommitted state and shipped it anyway.
