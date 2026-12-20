# Candidate: Missing Re-render on Ref Change
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Remember that mutating `ref.current` does not trigger a React re-render. Use state (`useState`) if the UI needs to update in response to the value change.
Source Context: Form validation logic
Evidence: The error message never appeared on screen because the validation status was tracked in a ref instead of component state.
