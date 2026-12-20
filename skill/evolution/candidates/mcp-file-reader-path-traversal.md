# Candidate: MCP File Reader Path Traversal
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Strictly resolve and validate file paths against designated root directories in Model Context Protocol (MCP) file reader tools to prevent arbitrary file read traversal vulnerabilities.
Source Context: MCP server tool handler serving file content to agent
Evidence: A model-generated tool call requesting `../../etc/passwd` successfully bypassed loose path checks and exposed sensitive system configuration files.
