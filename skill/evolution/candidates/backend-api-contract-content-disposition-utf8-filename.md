# Candidate: Content Disposition Filename Encoding Corruption
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Including non-ASCII characters in Content-Disposition filenames without RFC 5987 encoding corrupts upload names -> Use filename* parameter with UTF-8 byte directives.
Source Context: File upload API contract handling multi-language document attachments
Evidence: Standard HTTP multipart parsers reject or mangle raw non-ASCII header strings missing filename* UTF-8 directives
