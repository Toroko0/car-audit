# Candidate: Stale Read after Write
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Use write-through caching or emit cache invalidation events synchronously with database commits to avoid stale reads.
Source Context: User profile update endpoint
Evidence: Users refreshed the page immediately after saving their profile but saw their old data.
