# Candidate: MDX Unescaped Bracket Crash
Target: playbooks/knowledge-and-communication/writing-and-comms/_index.md
Rule: Using unescaped angle brackets (< or >) outside of fenced code blocks in MDX (Markdown + JSX) documentation causes the parser to interpret them as malformed React components. Fix: Always escape raw angle brackets as &lt; and &gt; or strictly enclose them within backticks.
Source Context: writing a tutorial on generic types (List<String>) for the developer documentation site.
Evidence: The documentation site build fails in CI with a SyntaxError: Expected corresponding JSX closing tag error.
