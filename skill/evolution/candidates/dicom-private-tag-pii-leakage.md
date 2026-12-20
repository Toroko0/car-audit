# Candidate: DICOM Private Tag PII Leakage
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Anonymizing DICOM medical images by stripping standard public metadata tags while ignoring vendor-specific private tags ((0029,xx)) leaks patient PII. Fix: Use strict DICOM PS 3.15 Annex E anonymization profiles that strip all un-sanitized private tags by default.
Source Context: building an anonymized medical image dataset pipeline for AI model training.
Evidence: Privacy audit discovers patient full names and medical record numbers embedded inside proprietary scanner metadata tags in the anonymized dataset.
