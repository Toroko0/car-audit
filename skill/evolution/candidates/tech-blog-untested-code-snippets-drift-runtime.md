# Candidate: Technical Blog Code Snippets Unverified Against Current Runtime Fail
Target: playbooks/creative-and-media/publishing/technical-blogs-and-devrel.md
Rule: Publishing developer tutorial snippets copied from scratch notes without executing them against a clean pinned runtime ships broken imports and deprecated flags. Run tutorial code blocks inside automated checks or record exact tested runtime versions at the top of each post.
Source Context: Developer advocacy blog and technical tutorial publishing checklist
Evidence: Readers following a freshly published guide hit syntax and dependency errors because renamed package options were edited manually in the draft.
