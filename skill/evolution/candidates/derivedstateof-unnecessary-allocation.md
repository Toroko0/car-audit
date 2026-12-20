# Candidate: DerivedStateOf Unnecessary Allocation
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Using derivedStateOf for state reads that change at the same rate as the source (e.g., derivedStateOf { state.value }) adds performance overhead without benefit. Fix: Only use derivedStateOf when the derived value changes less frequently than the source state (e.g., list.size > 0).
Source Context: Passing a wrapped primitive state value to a child composable.
Evidence: Recomposition tracing shows identical recomposition counts but higher allocation overhead due to the derived state object.
