# Candidate: Back Navigation in Multi-Step Flows Discards Draft State

Target: playbooks/creative-and-media/visual-and-design/ui-wireframes-and-user-flows.md
Rule: Specifying multi-step onboarding or checkout flows where pressing the browser or header back button re-initializes the prior step discards valid entries and forces users to re-type data. Define explicit draft-state persistence and step-level rollback rules in the handoff flow diagram.
Source Context: Product design team handing off a four-step user registration wireframe flow to engineering
Evidence: Web history navigation standards distinguish session history traversal from full form reset so client state can be restored predictably.
