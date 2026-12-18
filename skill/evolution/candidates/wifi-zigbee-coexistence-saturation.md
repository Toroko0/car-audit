# Candidate: WiFi Zigbee Coexistence Saturation
Target: playbooks/technology/hardware-and-robotics/_index.md
Rule: Operating Zigbee networks on Channel 11 while 2.4GHz Wi-Fi operates on Channel 1 creates severe RF co-channel interference that drops smart home control packets. Fix: Map Zigbee channels to non-overlapping Wi-Fi guard bands (e.g., set Zigbee to Channel 25 when Wi-Fi uses Channel 1 or 6).
Source Context: configuring wireless smart home protocols in a high-density apartment complex.
Evidence: Smart switches fail to respond during 4K video streaming over 2.4GHz Wi-Fi due to RF signal saturation on overlapping frequencies.
