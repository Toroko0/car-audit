# Candidate: Zigbee Router Hop Saturation
Target: playbooks/technology/hardware-and-robotics/_index.md
Rule: Pairing over 30 Zigbee smart home end-devices directly to a single cheap coordinator USB dongle without dedicated mains-powered router nodes causes packet routing saturation. Fix: Deploy dedicated mains-powered Zigbee repeater/router devices every 10 meters to distribute mesh routing paths.
Source Context: deploying a large-scale Zigbee sensor mesh across a multi-story office building.
Evidence: Motion sensors on the third floor fail to trigger lights because the central coordinator drops packets under heavy mesh hop traffic.
