# Candidate: Target Sequence Start Collides With Legacy Primary Keys

Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Resetting auto-increment counters in a replacement database without advancing past the maximum legacy identifier triggers silent write failures or duplicate-key collisions once live traffic ramps up. Seed every target sequence at least ten percent above the peak source ID during cutover preparation.
Source Context: Enterprise ledger platform migration with parallel dual-write cutover phase
Evidence: Signed thirty-two-bit integer sequences cap at 2147483647 and fail immediately on increment when approaching historical high-water marks.
