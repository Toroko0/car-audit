---
id: technology/hardware-and-robotics/bom-and-dfm-manufacturing
pillar: technology
subdomain: hardware-and-robotics
tags: [bom, dfm, dfa, manufacturing, supply-chain]
---
# Domain Playbook: BOM and DFM Manufacturing

*Covers: Multi-source BOM resilience, lifecycle/NRND screening, DFM/DFA tolerances, panelization, test jigs, and yield planning.*

## Map
- **BOM Completeness & Alternates**: Verify MPN, manufacturer, package, tolerance/voltage rating, RoHS/REACH status, and approved alternates (AML) for every line.
- **Lifecycle & Lead-Time Risk**: Screen for NRND, EOL, single-source ASICs/connectors, and > 16-week lead times.
- **PCB Fab & Assembly Rules (DFM/DFA)**: Check min trace/space, drill aspect ratio, annular ring, tombstoning symmetry, and fiducials/keepouts.
- **Mechanical & Tolerance Stack-Up**: Trace PCB-to-enclosure fastener tolerances, connector protrusion, and thermal pad compression gaps.
- **Factory Test & Programming Plan**: Verify SWD/JTAG pogo-pad access, barcode/MAC serialization, ICT/functional test jig coverage, and target yield.

## Simulate
- **Worst-Case Tolerance Stack-Up**: Sum min/max tolerances across PCB thickness (`+/-10%`), connector height, standoff, and enclosure (`+/-0.2mm`); verify zero interference and >= 0.3mm clearance.
- **Single-Source Exposure Score**: Compute `% of BOM lines with 0 drop-in alternates`; require alternates for 100% of passives/discretes and stocked safety buffers for single-source MCUs/sensors.
- **Unit Cost & Yield Sensitivity**: Model COGS at `100`, `1,000`, and `10,000` units including `3-5%` EVT/DVT scrap, assembly setup NRE, and factory test cycle time (`<= 45s/board` target).
- **Reflow & Hand-Solder Access Check**: Flag 0201 passives or 0.4mm-pitch BGAs on low-volume hand/prototype runs, or tall electrolytic caps blocking adjacent wave/rework access.
- **Golden Board & Fixture Coverage**: Verify factory test rig tests 100% of external I/O, power rails, flash ID, and calibration within automated pass/fail bounds.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Single-source obscure connector/IC | Distributor stock hits 0 during pilot build | Production line halts 26 weeks or forces emergency PCB respin |
| Missing test points on nets | Programming/UART requires soldering wires to 0.5mm pins | Factory flashing takes 8 minutes/unit instead of 10 seconds |
| Asymmetric thermal pad on 0402 | One pad ties to solid ground plane, other to thin trace | "Tombstoning" during reflow leaves 15% open solder joints |
| No BOM-to-Gerber/PnP parity | Schematic updated without regenerating Pick-and-Place/BOM | 500 boards populated with wrong resistor values or rotated diodes |
| Unbounded enclosure tolerance | Nominal CAD fits with 0.05mm gap around USB port | 20% of units bind or cannot plug USB cable in assembly |
| Mixing leaded/lead-free or RoHS | Prototype parts violate target market compliance | Entire finished batch rejected by customs or enterprise buyer |

## Edge Cases
- **Moisture Sensitivity Level (MSL 3+)**: Unbaked hygroscopic QFN/BGA parts "popcorn" crack during lead-free 260C reflow.
- **V-score / mouse-bite near MLCCs**: Depaneling flex cracks brittle ceramic capacitors placed < 2mm from board edge, causing latent field shorts.
- **Silkscreen over pads / missing polarity**: Diode/tantalum polarity mark covered by component body causes reverse-population failures at CM.
- **Firmware factory calibration lock**: Factory test jig writes calibration constants to flash sector erased during first customer OTA.

## Personas
- **Contract Manufacturer (CM) DFM Reviewer**: Rejects missing fiducials, insufficient solder mask dam, and ambiguous BOM descriptions (`"10uF cap"` without voltage/dielectric).
- **Supply-Chain Shortage Auditor**: Checks distributor stock across >= 2 suppliers for every active component before releasing Gerbers.
- **Factory Test Engineer**: Refuses any board lacking 1.0mm+ pogo test pads for power rails, reset, SWD/JTAG, and UART logs.
- **Assembly Line Operator**: Catches rotated connectors, unkeyed harnesses that plug in backwards, and hidden screws blocked by tall parts.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
