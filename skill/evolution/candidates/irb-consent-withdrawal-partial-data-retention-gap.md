# Candidate: Participant Withdrawal Leaving Cached Study Data Active

Target: playbooks/knowledge-and-communication/education-and-academia/lab-protocols-and-ethics-irb.md
Rule: When a human-subjects participant withdraws mid-study, removing them from the recruitment roster without triggering downstream deletion leaves identifiable records inside backups and analysis tables. Define a documented withdrawal rollback procedure that purges or de-identifies linked records across every storage tier within a fixed window.
Source Context: Academic human-subjects research governance and participant withdrawal workflows
Evidence: Federal human-subjects protection regulations require informed consent procedures to describe how subjects may discontinue participation and what happens to collected data.
