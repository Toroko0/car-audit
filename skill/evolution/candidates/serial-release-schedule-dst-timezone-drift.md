# Candidate: Serialized Release Schedule Timezone Drift Across Regions

Target: playbooks/creative-and-media/narrative-and-worldbuilding/serialized-fiction-and-webnovels.md
Rule: Scheduling recurring chapter drops using a single local clock without UTC normalization shifts publish times by one hour for international readers when daylight saving rules differ. Anchor release automation to UTC timestamps and verify local display offsets for primary reader regions before each season change.
Source Context: Multi-region serialized publishing calendar serving international subscribers
Evidence: W3C timezone guidance notes that local civil times diverge across regions due to differing daylight saving transition dates.
