# Candidate: React Controlled Input IME Bug
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Do not aggressively strip characters or format inputs on every keystroke, as it breaks IME (Input Method Editor) composition for languages like Japanese/Chinese.
Source Context: Credit card formatting input
Evidence: Users trying to type in Pinyin found their characters instantly deleted by the formatter before they could confirm the Chinese character.
