# Candidate: Suspense Fallback UI Flash
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use `startTransition` for non-urgent UI updates to keep the current UI visible while the next view prepares, preventing jarring flashes of loading skeletons.
Source Context: Tab switching component
Evidence: Switching between cached tabs caused a frustrating 50ms flicker of the loading skeleton on every click.
