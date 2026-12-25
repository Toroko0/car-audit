# Candidate: Broadcast Ending Early Before Stream Buffer Flushes

Target: playbooks/operations-and-logistics/events-and-travel/livestreamed-and-hybrid-events.md
Rule: When operators stop the encoder the instant the speaker says goodbye, platform latency buffers clip the closing remarks and final call to action for remote viewers. Hold a static end-card slide on air for thirty seconds after wrap before terminating the live feed.
Source Context: hybrid conference broadcast run-of-show timing
Evidence: Live-streaming latency behavior requires an intentional tail buffer so downstream viewers receive the final segment before stream teardown.
