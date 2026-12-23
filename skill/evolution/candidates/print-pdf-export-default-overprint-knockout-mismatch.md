# Candidate: PDF Export Default Drops White Text Set to Overprint

Target: playbooks/creative-and-media/visual-and-design/packaging-and-print-production.md
Rule: Exporting press-ready layouts with unverified default transparency settings leaves white knock-out text accidentally flagged as overprint, causing it to disappear completely on the printed sheet. Run an automated preflight check for white-on-overprint objects before releasing files to print.
Source Context: Commercial print packaging preflight review for layered vector typography.
Evidence: Press RIP engines silently omit white elements marked with the overprint attribute during plate separation.
