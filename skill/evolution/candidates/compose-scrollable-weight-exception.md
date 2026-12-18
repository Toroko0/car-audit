# Candidate: Compose Scrollable Weight Exception
Target: playbooks/technology/software/native-and-cross-platform.md
Rule: Using Modifier.weight inside a scrollable layout (like LazyColumn or Column(Modifier.verticalScroll())) throws an exception or causes infinite measurement. Fix: Use illParentMaxHeight in LazyColumn or specify exact heights instead of weights.
Source Context: Building a dynamic list where one item expands to fill the remaining screen space.
Evidence: java.lang.IllegalStateException: Vertically scrollable component was measured with an infinity maximum height constraints, which is disallowed.
