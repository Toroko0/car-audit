# Candidate: Newsletter DKIM Alignment Drop After Domain Change
Target: playbooks/creative-and-media/publishing/newsletters-and-editorial-calendars.md
Rule: Changing the newsletter From domain without updating DKIM signing domain alignment fails DMARC checks and triggers silent spam filtering. Verify SPF, DKIM d=, and DMARC alignment with a seed test before full send.
Source Context: Editorial newsletter sender domain migration
Evidence: Open rates collapse after rebrand even though SPF passes for the legacy return-path domain.
