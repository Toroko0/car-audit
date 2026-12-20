# Candidate: Unclosed gRPC Streams
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Always ensure both the client and server explicitly close bidirectional or server-side gRPC streams to free up HTTP/2 connections.
Source Context: Long-lived gRPC streaming
Evidence: The microservice ran out of file descriptors because clients disconnected abruptly without the server closing the stream.
