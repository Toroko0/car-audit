# Candidate: Context-Window Truncation Dropping Embedded Rights Notices

Target: playbooks/business-and-finance/legal-and-risk/ip-and-ai-data-rights.md
Rule: Feeding oversized legal or licensed corpora into a model context window silently drops trailing attribution headers, license restrictions, or opt-out flags once token limits are exceeded. Chunk inputs below safe token ceilings and inject mandatory usage-restriction metadata at the start of every request.
Source Context: Enterprise document analysis workflow processing long third-party agreements through hosted language model endpoints.
Evidence: NIST AI Risk Management Framework highlights preserving data provenance and governance metadata throughout automated processing boundaries.
