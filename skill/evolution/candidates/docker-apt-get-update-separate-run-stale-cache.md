# Candidate: Dockerfile apt-get update in separate RUN causes stale cache

Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Splitting `apt-get update` and `apt-get install` into separate `RUN` layers caches the package index independently, causing subsequent package additions to fail with 404 or install stale versions. Chain `apt-get update && apt-get install -y --no-install-recommends ... && rm -rf /var/lib/apt/lists/*` in one `RUN` instruction.
Source Context: Debian or Ubuntu container image build
Evidence: Docker layer caching reuses the cached `apt-get update` layer when only the `apt-get install` line changes, leaving `/var/lib/apt/lists` pointing to removed upstream `.deb` versions.
