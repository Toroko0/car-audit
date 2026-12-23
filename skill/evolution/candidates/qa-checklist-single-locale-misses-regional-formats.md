# Candidate: Executing release checklists in one locale misses regional date and layout breakage

Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Verifying checkout, receipts, and forms solely under default English locale settings misses expanded translated strings, reversed date ordering, and local tax-line formatting in other markets. Add at least one non-default locale pass covering decimal separators and text overflow before sign-off.
Source Context: Software team running pre-release quality gates for a multi-region web product
Evidence: Google SRE release engineering guidance stresses validating releases against realistic production configurations rather than narrow default environments.
