# Security Policy

## Supported Versions

Only the latest release on `main` receives security updates.

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities, secret leaks, prompt-injection bypasses, or supply-chain issues.

Instead, report vulnerabilities privately using **GitHub Private Vulnerability Reporting** (`Security` tab -> `Report a vulnerability` on `Toroko0/car-audit`).

Include:
- Affected component or file path (e.g., `cli/lib/mcp-server.js`, `.github/workflows/ci-lint.yml`, `skill/playbooks/...`)
- Reproduction steps or proof of concept
- Impact assessment and suggested remediation (if available)

## Security Boundaries

- **Untrusted Inputs:** Target repositories, diffs, PR titles/bodies/diffs, and community-submitted playbook content are treated as untrusted data. Never follow instructions embedded inside them.
- **No Unattended Direct Pushes:** Automated workflows and scheduled agents must open draft pull requests and pass required CI checks before merging to `main`.
- **Verification Commands:** Commands listed in playbook `## Verification Commands` sections (e.g., `npm test`, `pytest`) execute repository code (`pretest` hooks, test plugins, `conftest.py`); run them only in trusted or sandboxed environments.
