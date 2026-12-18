# Candidate: Read-Modify-Write Race
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Use atomic increment operations or Lua scripts for caching counters instead of fetching, adding, and writing back locally.
Source Context: Article view counter cache
Evidence: High traffic caused the view counter to drastically undercount due to concurrent read-modify-write race conditions.
