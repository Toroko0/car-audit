# Candidate: Exposed External Ports Missing ESD Clamping
Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md
Rule: Routing external cable connectors straight to sensitive silicon pins exposes boards to latent static damage from everyday user touch. Place TVS diode arrays close to every exposed port entry.
Source Context: Consumer hardware ESD reliability review
Evidence: Field return rates spike in dry winter climates due to dead external sensor ports.
