# Candidate: Unversioned Branching Save Files Breaking After Story Patches

Target: playbooks/creative-and-media/narrative-and-worldbuilding/interactive-fiction-and-branching.md
Rule: When an interactive narrative releases new chapters that rename internal choice flags without a save-file version number, existing readers hit dead ends or broken endings upon resuming mid-story. Version every save schema and map deprecated flags to safe defaults during chapter load.
Source Context: Interactive fiction studio shipping episodic content updates to existing player saves
Evidence: Unversioned state identifiers fail silently or throw missing-key errors when story graphs evolve.
