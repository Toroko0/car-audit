# Candidate: Opaque Pagination Cursor Enumeration
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Encrypt or securely hash pagination cursors rather than returning raw sequential database IDs to prevent attackers from scraping unlisted records via cursor prediction.
Source Context: API returning cursor-based paginated results
Evidence: A competitor scraped unreleased products by decoding Base64 cursors and incrementing the raw integer ID to fetch records that were not yet linked in public feeds.