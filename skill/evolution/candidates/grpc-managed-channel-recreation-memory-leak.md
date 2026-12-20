# Candidate: gRPC Managed Channel Recreation Memory Leak

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Instantiating new gRPC ManagedChannel instances per request instead of reusing long-lived singletons exhausts system file descriptors and thread pools; maintain static channel singletons and rely on internal gRPC name resolvers.
Source Context: Microservice client layer with dynamic endpoint resolution
Evidence: Service pod ran out of file descriptors causing process crash after 2 hours because each outgoing gRPC call instantiated a new ManagedChannel object.
