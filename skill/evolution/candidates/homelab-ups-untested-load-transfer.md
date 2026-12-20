# Candidate: Homelab UPS Batteries Never Tested Under Real Load Cutover
Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Assuming a rackmount UPS displaying one hundred percent charge will safely shut down hypervisors ignores degraded lead-acid batteries that collapse immediately under real transfer load. Run scheduled simulated power-loss tests semiannually and track battery replacement dates explicitly.
Source Context: homelab server backup power maintenance
Evidence: Aging UPS units pass float-voltage checks yet drop connected servers abruptly the moment utility power fails.
