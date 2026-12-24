# Candidate: Shift Handover Truncating Critical Log Attachments

Target: playbooks/operations-and-logistics/workflows-and-processes/knowledge-base-and-handovers.md
Rule: Pasting large diagnostic logs or screenshots directly into shift handover tickets silently hits platform character or attachment caps and drops trailing error context. Store bulky artifacts in a durable ticket-linked repository and include only the summary, root timestamp, and direct artifact identifier in the handover note.
Source Context: 24-hour operations center shift transition documentation review
Evidence: Reliability engineering practices require concise, durable handover links so incoming responders do not lose truncated diagnostic evidence.
