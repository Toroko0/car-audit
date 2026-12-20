# Candidate: gRPC FieldMask Omission Triggers Full Entity Overwrite

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Processing gRPC Update requests without enforcing google.protobuf.FieldMask validation causes unpopulated primitive fields in proto3 to zero-initialize and overwrite existing database state with default values.
Source Context: Protocol Buffer gRPC service update mutation handler
Evidence: Database fields reset to empty string and 0 when client sends partial update request without field mask
