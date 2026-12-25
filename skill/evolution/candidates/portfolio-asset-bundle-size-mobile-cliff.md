# Candidate: Uploading Uncompressed Hero Videos That Stall Mobile Loads

Target: playbooks/creative-and-media/publishing/portfolio-and-case-studies.md
Rule: Embedding multi-megabyte lossless screenshots or auto-playing hero videos causes case study pages to time out on constrained cellular connections. Compress images to modern responsive formats under explicit byte budgets and lazy-load below-the-fold media.
Source Context: Design portfolio review conducted across simulated mobile bandwidth profiles
Evidence: Pages exceeding several megabytes of unoptimized hero media fail first-contentful-paint expectations and cause reviewers to bounce before reading the summary.
