# Candidate: Uncontrolled to Controlled Component Transition

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: When passing a state variable to the value prop of an input element, ensure the initial state is strictly initialized to an empty string rather than undefined or null; otherwise, React will treat the input as an uncontrolled component initially and throw an error when it later switches to controlled upon the first state update.
Source Context: React form input handling component
Evidence: User interaction with a form field crashed the application with a Warning A component is changing an uncontrolled input to be controlled error because the form's initial state object lacked a defined key for that field.
