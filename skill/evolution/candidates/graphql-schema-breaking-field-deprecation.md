# Candidate: GraphQL Schema Breaking Field Deprecation
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Deleting deprecated fields from a GraphQL schema without monitoring active field usage in telemetry breaks older mobile client versions that haven't updated yet. Fix: Annotate fields with @deprecated(reason: "...") and track query field telemetry for 90 days prior to actual field removal.
Source Context: refactoring a GraphQL schema field from user_name to username.
Evidence: 10,000 mobile app users experience immediate crash screens on startup because the server removed user_name without a grace period.
