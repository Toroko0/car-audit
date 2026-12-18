# Candidate: OpenAPI Polymorphic Discriminator Mapping Missing Default Fallback

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Polymorphic OpenAPI schemas using oneOf with discriminator throw unhandled deserialization errors on new API payload types if mapping lacks a fallback or default class. Define an explicit default mapping or catch unknown discriminator values gracefully.
Source Context: OpenAPI polymorphic request body payload deserializer
Evidence: Adding a new event type to a discriminator enum crashed legacy API clients with UnknownDiscriminatorException.
