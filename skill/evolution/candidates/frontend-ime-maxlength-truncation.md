# Candidate: IME MaxLength Truncation
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Be cautious with strict `maxLength` attributes on inputs, as IME users may temporarily exceed the length during the composition phase before committing the final character.
Source Context: Twitter-style character limit input
Evidence: A Korean user could not finish typing their last syllable because the intermediate phonetic characters hit the strict 140 character limit.
