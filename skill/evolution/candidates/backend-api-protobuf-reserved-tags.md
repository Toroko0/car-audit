# Candidate: Protobuf Tag Number Reuse Binary Deserialization Corruption

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Reusing deleted tag numbers in Protobuf wire definitions silently misinterprets field values in legacy clients reading cached binary payloads. Mark deleted tags as reserved in proto definitions.
Source Context: gRPC and Protobuf schema evolution rules
Evidence: Reusing field tag 3 caused boolean flag to be parsed as integer ID by older microservice instances.
