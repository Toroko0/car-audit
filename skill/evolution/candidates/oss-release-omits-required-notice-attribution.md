# Candidate: OSS Outbound Release Omits Third-Party NOTICE Attribution File
Target: playbooks/business-and-finance/legal-and-risk/open-source-licensing-and-governance.md
Rule: Publishing binaries or container distributions incorporating permissive Apache-2.0 or BSD dependencies without shipping aggregated LICENSE and NOTICE attribution files violates redistribution terms silently. Automate notice generation during release builds and verify bundled files before tagging.
Source Context: Commercial software release packaging open-source dependencies
Evidence: Pre-release compliance scans flag distributed archives missing required upstream copyright and Apache NOTICE disclosures.
