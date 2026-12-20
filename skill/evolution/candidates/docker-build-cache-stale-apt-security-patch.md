# Candidate: Cached Container Package Layers Skip Upstream Security Patches
Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Rebuilding Docker images with aggressive layer caching on OS package installation commands preserves outdated base libraries containing known vulnerabilities across releases. Periodically rebuild images without layer cache and pin base image digests updated by automated scanners.
Source Context: Automated container image build pipeline and vulnerability scanning
Evidence: Deployed release images carry patched app code alongside unpatched OS libraries cached from a months-old build layer.
