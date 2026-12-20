# Candidate: OpenAPI OneOf Discriminator Schema Deserialization Failure

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Omitting explicit schema mapping entries in OpenAPI oneOf discriminator definitions causes code generators and SDK validators to fallback to strict structural matching, silently failing or mis-deserializing polymorphic API payloads with overlapping optional properties.
Source Context: Microservice API gateway handling polymorphic event payloads
Evidence: SDK deserialization throws invalid subtype error when receiving valid polymorphic payload with shared base fields
