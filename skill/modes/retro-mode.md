# Retro Mode — Learning & GitHub-Direct Contributions

Triggered when a user wants to record a missed bug/false positive, promote a rule, approve `S-` IDs, or reply `contribute` after an audit. Governed by `evolution/promotion-policy.md`.

## 1. Local Capture vs. Upstream Contribution

1. **Local Rule Tracking (Optional Workspace):** Log recurring misses or false positives to `evolution/candidate-rules.md` (`<= 30` entries). Promote into `## Learned Edge Cases` (`<= 12` bullets per leaf) once recurrence/severity meets `evolution/promotion-policy.md`.
2. **Upstream Contribution (`contribute` / `S-` IDs):** Package the generalized edge case, false-positive fix, or Topic-Gap leaf (`S-A`) for `Toroko0/car-audit` without requiring local cloning.

## 2. Mandatory Privacy & Secret Scrubbing Gate

Before drafting any PR, branch commit, or shareable URL, run this gate verbatim:

1. **Strip private identifiers:** Remove all user/author names, company/org/project/repo names, internal domain names, API endpoints, local disk paths, customer data, and proprietary business logic. Replace with neutral examples (`example.com`, `localhost`, generic nouns).
2. **Strip credentials:** Verify zero API keys, PATs, bearer tokens, AWS keys, or private keys appear in the draft.
3. **Human Confirmation Stop:** Display the **exact target repo path(s)** and **complete sanitized diff or new leaf file** to the user, then **STOP and wait for explicit confirmation** (`"confirm"`, `"push"`, or `"open PR"`) before executing any remote write or PR creation.

## 3. Topic-Gap Scaffolding (`S-A`)

When an audit hits a Topic Gap (missing leaf playbook):
1. Choose the matching pillar and subdomain (`playbooks/<pillar>/<subdomain>/<new-leaf>.md`).
2. Scaffold a leaf (`<= 180` lines) with YAML frontmatter (`id`, `pillar`, `subdomain`, `tags` [5 lowercase tags]), `# Domain Playbook: <Title>`, `*Covers: ...*`, and all 6 H2 headings: `## Map`, `## Simulate`, `## Typical Failures` (`| Anti-Pattern | Symptom / Trigger | Failure Mode |`), `## Edge Cases`, `## Personas`, `## Learned Edge Cases`.
3. Register the new leaf in its folder's `_index.md` (`<= 60` lines, zero orphans).
4. Remind the contributor (or CI) to run `car-audit index` to refresh `skill/tree.json` and `llms.txt`, plus `car-audit lint`.

## 4. Three Remote GitHub Submission Channels (Zero Local Files Required)

After explicit user confirmation under Section 2, pick the highest-capability channel available:

- **Channel 1 — Direct Repo Write (`Toroko0/car-audit` via GitHub MCP or `gh`):**
  1. Create branch `learn/<slug>` (or `feat/playbook-<slug>`) from `main`.
  2. Commit sanitized leaf update (or new leaf + updated `_index.md`) and `evolution/changelog.md` entry.
  3. Open a Pull Request to `Toroko0/car-audit:main` (or push directly only if the repo owner explicitly instructs).
- **Channel 2 — External Contributor Fork (GitHub MCP or `gh` CLI):**
  1. Fork `Toroko0/car-audit` to the user's GitHub account and create branch `learn/<slug>` from `main`.
  2. Push the sanitized diff/new leaf (+ `_index.md` if Topic Gap) to the fork branch.
  3. Open a cross-repo Pull Request against `Toroko0/car-audit:main` summarizing the generalized pattern.
- **Channel 3 — Browser-Only / Read-Only Chat (Zero GitHub Tools):**
  Generate ready-to-click pre-filled GitHub URLs plus copyable sanitized Markdown:
  - **Learned Edge Case Issue:** `https://github.com/Toroko0/car-audit/issues/new?template=learned-edge-case.yml&title=<url-encoded-title>`
  - **New Leaf Playbook Issue:** `https://github.com/Toroko0/car-audit/issues/new?template=new-leaf-playbook.yml&title=<url-encoded-title>`
  - **GitHub Web Editor (New Leaf):** `https://github.com/Toroko0/car-audit/new/main/skill/playbooks/<pillar>/<subdomain>`