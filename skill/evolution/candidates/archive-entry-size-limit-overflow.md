# Candidate: Archive Format Entry Size Overflow

Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Standard 32-bit archive headers silently truncate or fail extraction once bundled artifacts cross the four-gigabyte size limit or 65535 entry count. Enable zip64 or pax extended headers explicitly in packaging plugins and verify extraction on oversized synthetic fixtures in CI.
Source Context: Release packaging pipeline for large multi-asset desktop and server bundles
Evidence: Verified against official Python zipfile and packaging format boundary documentation.
