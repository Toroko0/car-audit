# Candidate: PDF Document Page Decompression Bomb CPU Exhaustion

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Processing multi-page PDF documents containing recursive object references or massive stream decompression bombs hangs PDF rendering workers. Enforce maximum page limits and timeout bounds during PDF document parsing.
Source Context: Document processing service PDF thumbnail generator
Evidence: Uploaded 100KB PDF containing recursive object streams hung rendering worker CPU at 100% indefinitely.
