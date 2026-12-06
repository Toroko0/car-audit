---
id: business-and-finance/legal-and-risk/ip-and-ai-data-rights
pillar: business-and-finance
subdomain: legal-and-risk
tags: [ip-rights, ai-governance, data-rights, training-data, indemnity]
---
# Domain Playbook: IP & AI Data Rights

*Covers: Operational and contract-clarity audits of AI training-data rights, model provider terms, customer data isolation, and IP ownership chains (not formal legal advice; escalate copyright, patent, and statutory AI liability to qualified IP counsel).*

## Map
1. **Data Flow & Training Opt-Out Boundary**: Trace customer prompts, uploaded documents, RAG embeddings, fine-tunes, and telemetry across internal storage and upstream LLM/API providers — verify zero-data-retention (ZDR) or explicit non-training flags on paid APIs.
2. **Input vs. Output Ownership**: Separate pre-existing customer data, vendor platform IP/weights, fine-tuned adapters, and generated outputs in contract terms.
3. **Founder & Contractor IP Chain**: Verify executed invention assignment (`PIIA`/`CIIA`) agreements covering all founders, employees, and external contractors who touched code, models, datasets, or brand assets.
4. **Indemnity & Third-Party Dataset Provenance**: Map whether upstream AI vendor IP indemnities pass through to customers, and check licensing of third-party training/eval datasets.

## Simulate
1. **Upstream Training-Leak Audit**: Inspect actual API config and tier used for customer inference (e.g., consumer chat account vs. enterprise zero-retention API endpoint):
   - Flag immediately if enterprise DPA promises *"customer inputs are never used to train models"* while backend calls a free/consumer/logging-enabled upstream endpoint!
2. **Cross-Tenant RAG & Fine-Tune Leakage Test**: Simulate Tenant A uploading confidential contracts for RAG or LoRA fine-tuning, then Tenant B querying similar domain prompts; verify strict tenant namespace isolation (`vector_db` filter + separate adapter weights).
3. **Contractor IP Gap Check**: Trace the earliest 100 commits and brand logo/UI Figma files; did any pre-incorporation freelancer work under an invoice-only email with no signed IP assignment clause?
4. **Contractual Indemnity Asymmetry Check**: Compare customer contract ("Vendor gives unlimited IP indemnity on all AI outputs") against your upstream model provider ("capped at 12 months fees or excluded if prompts modified"); flag unhedged gap for counsel!

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| DPA Promises vs. Upstream Reality | DPA bans model training; dev uses logging API tier | Direct contractual breach on every production inference call |
| Cross-Tenant Fine-Tune Contamination | Training shared base model on all users' inputs | Model memorizes and regurgitates Tenant A secrets to Tenant B |
| Missing Pre-Inc Contractor IP Assign | Freelancer built prototype before company formed | Unclear ownership blocks Series A diligence or acquisition |
| Unbounded AI Output IP Indemnity | Startup offers unlimited indemnity for generative output | Single copyright claim exceeds company cash and insurance |
| Scraping Protected Data for Models | Pulling competitor or paywalled content into RAG/train | High litigation/DMCA/ToS termination risk without clearance |
| Unclear Custom Model Ownership | Client pays for fine-tune; SOW silent on weight owner | Dispute over whether vendor can reuse tuned weights/prompts |

## Edge Cases
- **Shadow AI Tool Usage by Staff**: Employees pasting customer PII or proprietary source code into unapproved consumer chat tools bypasses enterprise ZDR controls entirely.
- **Open-Weights Model License Restrictions**: Deploying `Llama` or `Mistral` variants with monthly active user (`MAU`) thresholds or acceptable-use restrictions requires tracking commercial license caps.
- **Copyrightability of Purely AI-Generated Assets**: Relying on purely machine-generated logos, artwork, or marketing copy without human authorship documentation limits enforceability; escalate to IP counsel.
- **Telemetry & Eval Flywheel Consent**: Saving "failed" customer prompts into human-annotated eval datasets violates strict zero-retention agreements unless explicitly carved out and anonymized with consent.

## Personas
- **Enterprise AI Governance Reviewer**: Demands API-level zero-data-retention proof and sub-processor verification before approving deployment.
- **Diligence IP Attorney**: Checks every early contractor invoice and founder assignment back to Commit #1.
- **Tenant Concerned About Leakage**: Probes whether their proprietary docs improve competitors' responses via shared embeddings or weights.
- **Legal Counsel Escalation Gate**: Assesses copyright, dataset provenance, regulatory AI Act obligations, and indemnity caps.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
