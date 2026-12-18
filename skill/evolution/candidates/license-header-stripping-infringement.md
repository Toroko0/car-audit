# Candidate: License Header Stripping Infringement
Target: playbooks/operations-and-logistics/workflows-and-processes/sops-and-approval-chains.md
Rule: Copying open-source library source code directly into commercial repositories while stripping original copyright and license headers violates MIT/BSD license terms. Fix: Retain all original copyright and license header notices in vendored source files or maintain an automated THIRD_PARTY_NOTICES attribution file.
Source Context: vendoring open-source utility classes into a proprietary backend codebase.
Evidence: Legal audit flags copyright infringement due to missing MIT license headers in 15 copied utility source files.
