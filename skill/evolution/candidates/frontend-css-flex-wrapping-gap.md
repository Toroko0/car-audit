# Candidate: Flex Wrap Gap Fallback
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Use the standard `gap` property for flexbox layouts, but be mindful of wrapping behavior; ensure containers allow wrapping (`flex-wrap: wrap`) to prevent horizontal overflow.
Source Context: Tag pill list container
Evidence: A list of 20 category tags overflowed the mobile screen horizontally because `flex-wrap` was omitted.
