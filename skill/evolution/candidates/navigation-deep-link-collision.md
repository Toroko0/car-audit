# Candidate: Navigation Deep Link Collision
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Defining identical URI patterns across multiple deep links without explicit ction or mimeType disambiguation causes unpredictable routing. Fix: Ensure deep link URI patterns are globally unique or explicitly disambiguated.
Source Context: Adding universal links for two different marketing pages that share a similar path prefix.
Evidence: Navigation resolves to the wrong destination fragment randomly based on internal graph initialization order.
