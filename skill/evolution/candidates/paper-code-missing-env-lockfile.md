# Candidate: Reproducibility Paper Without Environment Lockfile
Target: playbooks/knowledge-and-communication/education-and-academia/academic-papers-and-rebuttals.md
Rule: When sharing research code without pinned library versions, upstream updates break exact numeric reproduction during peer review; export a complete lockfile or container spec alongside the artifact repository.
Source Context: Reviewer unable to execute artifact scripts due to a breaking dependency release
Evidence: Adding pinned dependency versions allowed reviewers to reproduce headline tables cleanly.