# Candidate: Outbound Cold Email Personalization Uses Broken Merge Variables
Target: playbooks/business-and-finance/growth-and-sales/outbound-and-cold-outreach.md
Rule: Launching bulk outbound sequences without dry-run validation and fallback values for blank enrichment fields ships literal template tokens or awkward empty salutations that instantly mark messages as automated spam. Validate every contact row and preview sample renders before sending.
Source Context: Automated outbound sales sequence pre-launch QA checklist
Evidence: Hundreds of prospect emails send with raw placeholder brackets in the opening line due to missing company-name enrichment fields.
