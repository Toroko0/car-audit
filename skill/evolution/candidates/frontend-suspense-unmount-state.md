# Candidate: Suspense Unmounting Local State
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Be aware that falling back to a Suspense boundary completely unmounts the children, destroying their local React state (`useState`) when they remount.
Source Context: Tabbed data view with Suspense
Evidence: The user lost all their partially filled form data because a background data refresh triggered the Suspense fallback.
