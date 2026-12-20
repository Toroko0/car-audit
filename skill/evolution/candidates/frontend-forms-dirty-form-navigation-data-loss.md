# Candidate: Multi-Step Form Unsaved Changes Dirty Navigation Data Loss

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Allowing users to navigate away from partially completed multi-step forms without confirmation prompts loses un-saved input data. Implement beforeunload listeners and dirty form state trackers to warn users before page exit.
Source Context: Multi-step checkout form step manager
Evidence: Users accidentally pressing browser back button during step 3 lost all step 1 and step 2 form inputs.
