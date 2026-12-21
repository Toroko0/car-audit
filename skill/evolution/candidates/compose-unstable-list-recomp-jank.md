# Candidate: Android Compose UI Uses Unstable Collections Triggering Excess Recomps
Target: playbooks/technology/software/mobile/compose-ui-and-state.md
Rule: Expose immutable list wrappers or stable key lambdas inside Jetpack Compose LazyColumn and state classes to avoid unnecessary full-list recompositions. Passing raw mutable collections prevents the Compose compiler from skipping unchanged rows.
Source Context: Mobile feed screen dropping scroll frames after updating one unread counter badge
Evidence: Providing stable item keys and immutable state snapshots restored smooth scrolling frame rates.
