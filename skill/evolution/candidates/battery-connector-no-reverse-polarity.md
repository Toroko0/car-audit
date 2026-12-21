# Candidate: Battery Connector Missing Reverse Polarity Protection
Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md
Rule: Shipping unkeyed battery terminals without reverse-polarity diode or P-MOSFET protection turns one reversed plug event into permanent board destruction. Add keyed connectors and low-loss reverse protection.
Source Context: Portable hardware power input design
Evidence: Two prototype boards burn regulators during lab bench testing after reversed lead attachment.
