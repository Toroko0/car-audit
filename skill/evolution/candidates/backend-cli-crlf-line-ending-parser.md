# Candidate: Windows CRLF Line Ending Parser Tokenization Failure

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Splitting config files or stdin buffers strictly on \n leaves trailing \r carriage returns on Windows CRLF inputs, breaking string equality checks. Normalize line endings using regex before tokenizing lines.
Source Context: CLI line-by-line file reader and parser
Evidence: String matching failed on Windows text files because extracted tokens contained hidden trailing \r characters.
