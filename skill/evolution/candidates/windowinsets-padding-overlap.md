# Candidate: WindowInsets Padding Overlap
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Applying WindowInsets padding (e.g., systemBarsPadding()) multiple times in nested Compose layouts causes excessive padding and UI truncation. Fix: Consume insets via consumeWindowInsets() after applying them at the screen level, or use Scaffold's contentPadding.
Source Context: Applying systemBarsPadding on a parent Box and again on a child LazyColumn.
Evidence: The child list has double the necessary top padding, pushing content off-screen on devices with notches.
