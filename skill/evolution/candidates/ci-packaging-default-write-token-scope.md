# Candidate: Packaging workflows omitting token permission blocks inherit overly broad default write access

Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Omitting an explicit permissions block in automated packaging workflows lets the default repository token inherit write access across unrelated scopes. Declare a read-only top-level permissions block and grant package write scope strictly on the final publish job.
Source Context: Software release pipeline building and publishing versioned packages automatically
Evidence: GitHub Actions automatic token authentication guidance documents that repositories without explicit workflow permissions can grant broad default scopes unless restricted.
