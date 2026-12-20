# Candidate: Multi-Time-Zone Travel Calendar Omits Explicit Offset Labels
Target: playbooks/operations-and-logistics/events-and-travel/complex-travel-itineraries.md
Rule: Copying raw flight or meeting start times into shared itineraries without explicit timezone identifiers confuses remote coordinators and drivers during daylight-saving transitions. Attach canonical IANA timezone codes to every departure, arrival, and pickup entry.
Source Context: International executive travel itinerary coordination sheet
Evidence: Airport car pickups arrive an hour early after calendar entries dropped the destination timezone offset across a flight boundary.
