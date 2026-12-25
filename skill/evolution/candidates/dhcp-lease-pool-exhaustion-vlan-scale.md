# Candidate: Oversized Lease Duration Exhausts Small Subnet Address Pools

Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Assigning seven-day lease durations on a compact guest or smart-device subnet containing fewer than fifty usable addresses exhausts available leases when ephemeral devices reconnect frequently. Use a wider prefix or shorten lease durations to two hours on high-churn VLANs.
Source Context: Local segmented home network subnet design and address allocation policy
Evidence: A standard slash-twenty-eight subnet yields only fourteen usable host addresses before accounting for the gateway and reserved entries.
