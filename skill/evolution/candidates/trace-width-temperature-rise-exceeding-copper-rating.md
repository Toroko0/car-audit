# Candidate: Power Trace Width Exceeding Thermal Rise Budget on Inner Copper Layers

Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Sizing high-current power traces using outer-layer copper charts causes inner buried layers to overheat and delaminate because dielectric insulation traps heat more effectively than air. Always calculate inner-layer trace widths separately using conservative temperature-rise limits and thicker copper or polygon pours where needed.
Source Context: Multi-layer printed circuit board power distribution layout and thermal budgeting
Evidence: Engineering thermal dissipation principles confirm that internal copper conductors enclosed in laminate have substantially lower convective cooling than external surface traces.
