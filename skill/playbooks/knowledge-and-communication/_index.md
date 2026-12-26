# Knowledge and Communication Playbook Router

Routes writing, education, personal learning, and research audits to the four subdomain routers.

| Subdomain | Scope | Router Path |
|---|---|---|
| Writing & Comms | API docs, RFCs, ADRs, runbooks, exec memos, proposals, high-stakes emails, essays | `playbooks/knowledge-and-communication/writing-and-comms/_index.md` |
| Education & Academia | Syllabi, rubrics, workshops, theses, grants, academic papers, IRB/lab protocols | `playbooks/knowledge-and-communication/education-and-academia/_index.md` |
| Learning & Habits | Exam prep, self-taught roadmaps, languages, SRS/Anki, PKM, mentorship, reading | `playbooks/knowledge-and-communication/learning-and-habits/_index.md` |
| Research & Analysis | User interviews, literature reviews, competitive research, decision matrices, fact-checking, policy, benchmarks | `playbooks/knowledge-and-communication/research-and-analysis/_index.md` |

## Cross-Cutting Routing Notes
- Load **1 primary leaf** matching the artifact's audience and format, plus **1 secondary leaf** when technical or operational scope overlaps:
  - Pair `api-docs-and-readmes.md`, `runbooks-and-postmortems.md`, or `rfcs-and-architecture-adrs.md` with `playbooks/technology/software/` leaves when auditing code, APIs, or production systems.
  - Pair `proposals-and-rfp-responses.md` with `playbooks/business-and-finance/org-and-governance/vendor-selection-and-rfps.md` for procurement/vendor scoring; pair `benchmark-and-methodology-design.md` with `playbooks/technology/ai-and-prompts/llm-evals-and-safety.md` for LLM evals; pair `workshops-and-bootcamps.md` with `playbooks/operations-and-logistics/events-and-travel/workshops-and-offsite-retreats.md` for team offsites.
- If the artifact is generic prose without technical claims, rubrics, or decision criteria, route back to `playbooks/_first-principles-fallback.md`.
