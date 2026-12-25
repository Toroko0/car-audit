# Candidate: HTML Newsletter Campaigns Omitting Plain-Text Part

Target: playbooks/creative-and-media/publishing/newsletters-and-editorial-calendars.md
Rule: When email campaigns ship only heavy HTML markup with an empty or auto-garbled plain-text part, spam filters penalize deliverability and text-only readers see broken messages. Generate and inspect a clean plain-text alternative for every scheduled issue before final send.
Source Context: bulk email publishing pre-send quality check
Evidence: Accessibility and email standards recommend multipart MIME messages with readable plain-text fallbacks for assistive tools and strict inbox filters.
