# Candidate: Recursive PDF Object References Trigger Infinite Parser Loops

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Document parsing pipelines extracting text or metadata from PDF files must maintain a visited set of indirect object identifiers and set strict recursion limits to prevent circular dictionary object references from hanging the parser.
Source Context: Automated document indexing and preview generation pipeline
Evidence: PDF documents containing self-referencing indirect object catalogs lock worker CPU threads in infinite recursion loops.
