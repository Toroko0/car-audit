# Candidate: Last-Mile Geocoding Failure
Target: playbooks/operations-and-logistics/supply-and-delivery/_index.md
Rule: Automatically routing delivery drivers to the geographic center of a zip code when a specific street address fails to parse results in abandoned deliveries. Fix: Implement a strict fallback mechanism that either requests a manual drop-pin from the customer or flags the package for human dispatch review.
Source Context: dispatching a fleet of local food delivery drivers using automated API geocoding.
Evidence: Drivers are consistently routed to a random intersection in the middle of town for new housing developments that aren't yet mapped.
