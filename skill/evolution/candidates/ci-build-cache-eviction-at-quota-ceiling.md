# Candidate: CI Build Cache Silent Eviction at Repository Quota Ceiling

Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: When branch-scoped artifact caches hit the repository storage quota ceiling, least-recently-used eviction silently drops main-branch dependency caches and causes sudden multi-minute build-time spikes across pull requests. Scope cache keys tightly by lockfile hash, prune obsolete branch caches, and monitor cache hit rates.
Source Context: Automated continuous integration build pipeline serving multiple concurrent feature branches on shared cache storage.
Evidence: Official repository caching documentation explains that exceeding storage limits triggers automatic eviction of older cache entries.
