# Candidate: Scroll Listener Jank
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Use IntersectionObserver instead of debounced scroll event listeners for performant infinite scrolling and lazy loading.
Source Context: Social media feed
Evidence: The feed stuttered on low-end Android devices because the scroll listener consumed too much main thread time.
