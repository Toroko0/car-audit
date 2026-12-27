---
id: technology/hardware-and-robotics/pcb-power-and-thermal
pillar: technology
subdomain: hardware-and-robotics
tags: [pcb, power-integrity, thermal, esd, emc]
file_types: ["*.kicad_pcb", "*.kicad_sch", "*.sch", "*.brd"]
---
# Domain Playbook: PCB Power and Thermal

*Covers: Power tree budgeting, rail sequencing, voltage drop/trace width, thermal derating, ESD/surge protection, and EMC/signal integrity.*

## Map
- **Power Tree & Sequencing**: Map input source (USB-C PD/battery/24V) -> protection -> buck/LDO regulators -> loads with enable/power-good order.
- **Current Density & Return Paths**: Trace high-current loops (`SW` node, motor/heater paths), ground plane splits, and via stitching.
- **Thermal Dissipation Budget**: Identify peak dissipation devices (MOSFETs, LDOs, drivers, SoCs), copper area, airflow, and max ambient `T_amb`.
- **Protection & Robustness**: Check reverse-polarity, over-voltage/inrush limiting, TVS/ESD diodes at every external connector, and fuse/PTC rating.
- **Signal Integrity & Clearances**: Inspect differential impedance, crystal routing, analog/digital isolation, and mains creepage/clearance.

## Simulate
- **Thermal Junction Math**: Compute `T_j = T_amb_max + (P_diss * R_thetaJA)`; require `T_j <= 0.85 * T_j_max` (e.g., <= 105C on 125C-rated part) at worst-case `T_amb = 50C` inside sealed enclosure.
- **LDO vs Buck Dissipation Trap**: Dropping 24V -> 3.3V at 300mA via LDO dissipates `(24 - 3.3) * 0.3 = 6.21W` (guaranteed thermal shutdown on SOT-223); flag any LDO > 0.5W.
- **Trace Width & Voltage Drop (IPC-2152)**: For peak current `I_max` on 1oz/2oz copper, verify temperature rise <= 10-20C and IR drop across sense/power traces <= 2% of rail voltage.
- **Capacitor DC Bias Derating**: Check MLCC Class II (X5R/X7R) effective capacitance at operating DC voltage (0402 10uF/6.3V at 5V can lose 70-80% capacitance!).
- **Inrush & Hot-Plug Transient**: Simulate plugging live 24V cable into low-ESR ceramic input bank; check LC ringing (`V_peak` up to `2 * V_in`) vs regulator `Abs Max` rating.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Ignoring MLCC DC bias loss | 10uF 6.3V 0402 cap on 5V rail drops to ~2uF effective | Buck converter oscillates or browns out under load step |
| Slot/split under high-speed trace | Signal crosses split ground plane between analog/digital | Massive EMI radiation and corrupted SPI/USB/Ethernet frames |
| Missing ESD at external ports | Exposed USB/UART/button pins connected straight to MCU | First winter static zap destroys MCU GPIO or latches rail |
| LDO thermal runaway | High Vin-Vout delta in small SMD package without thermal vias | Regulator hits 150C, cycles thermal shutdown repeatedly |
| Unchecked power-up rail order | 3.3V IO driven before 1.2V core rail stabilizes | Latch-up current damages FPGA/SoC I/O banks |
| Swapped TX/RX or footprint pinout | Schematic symbol matches datasheet, PCB footprint mirrored | Rev 1 boards require dead-bug jumper rework on every unit |

## Edge Cases
- **USB-C CC pin / PD negotiation omission**: Leaving CC1/CC2 floating on USB-C receptacle yields 0V VBUS from USB-C-to-C chargers.
- **Back-feeding unpowered MCU**: UART/I2C pull-up on powered sensor drives 3.3V through ESD clamp diodes into an "off" MCU rail.
- **Inductor saturation at peak ripple**: Nominal DC current passes, but startup/short-circuit ripple saturates ferrite core, spiking MOSFET current.
- **High-voltage creepage violation**: Silkscreen/solder mask cannot substitute for PCB air clearance; dust/humidity bridges narrow mains gaps.

## Personas
- **Worst-Case Ambient Tester**: Evaluates every watt of heat inside a fanless black plastic enclosure sitting in 45C sunlight.
- **Static-Zap Field User**: Touches exposed metal housing and plugs USB cables on dry carpet before checking ESD diode placement.
- **Footprint & Pin-1 Skeptic**: Verifies every non-standard SOT/QFN pin numbering and connector orientation against physical 3D step + datasheet.
- **Transient & Inrush Prober**: Hot-plugs long inductive power leads and trips shorts to test TVS clamping and fuse clearing.

## Line-Level & Implementation Checks
- **Absolute-maximum & derating margin**: Verify every regulator, MOSFET, and capacitor voltage/current/power rating in the schematic/BOM has >= 20% voltage derating (and accounts for MLCC DC-bias loss at `V_op`).
- **ESD & reverse-polarity placement**: Check every external connector net (USB, UART, CAN, power input) passes through a TVS/ESD diode or reverse-polarity FET before reaching MCU/IC pins.
- **Continuous ground return & crystal isolation**: Inspect PCB layers so no high-speed differential/SPI trace crosses a ground-plane split and crystal traces stay short with a guard ring.
- **LDO thermal dissipation guard**: Flag any linear regulator with `(Vin_max - Vout) * I_load > 0.5W` lacking dedicated thermal vias or a buck converter replacement.

## Verification Commands
- `kicad-cli sch erc --exit-code-violations schematic.kicad_sch` — runs Electrical Rules Check for floating pins, power-flag errors, and pin-direction conflicts.
- `kicad-cli pcb drc --exit-code-violations board.kicad_pcb` — verifies trace-width/clearance, copper-to-edge, and creepage rules.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Dropping a core logic rail before disabling external interface buffers lets high peripheral signals forward-bias ESD clamp diodes, latching dead rails at partial voltage and corrupting brownout resets. Enforce reverse power-down sequencing or add isolated buffers.
- Placing bypass capacitors far from IC power pins or routing them through long shared traces adds parasitic inductance that degrades high-frequency transient decoupling; place capacitors adjacent to each supply pin with short wide connections directly to plane vias.
- Place a reverse-biased flyback diode or TVS clamp directly across every relay coil, solenoid, or DC motor driver output. Unclamped inductive kickback spikes destroy switching transistors and reset nearby microcontrollers.
- Routing high-speed signal traces directly across splits in the underlying reference ground plane forces return currents on long detours, causing EMI radiation and ringing; keep reference planes continuous beneath fast signals or stitch planes closely.
- Route labeled, accessible copper test pads for every power rail, ground reference, reset line, and debug UART or I2C bus before finalizing PCB layout. Omitting test points turns routine board bring-up into fragile wire-soldering on tiny IC pins.
- Route high-speed clocks, SPI, and differential pairs continuously over an unbroken solid reference ground plane rather than crossing plane splits. Interrupted return paths widen loop areas and trigger radiated EMI failures.
- Evaluating power regulators strictly against room-temperature bench ratings ignores internal heat buildup inside sealed enclosures, pushing junction temperatures past safe limits under continuous load. Derate current capacity against worst-case internal ambient temperature and validate with enclosed soak testing.
- **Exposed Connector Pins Missing TVS ESD Protection**: Routing external USB, UART, or tactile switch traces directly to microcontroller pins without TVS ESD diodes leaves hardware vulnerable to static discharge latch-up. Place low-capacitance TVS protection arrays immediately at every external connector.
- Routing multi-ampere motor or heater rails on default narrow signal traces causes excessive resistive voltage drop and delamination heat rise during sustained loads. Calculate minimum copper trace width and weight from IPC-2152 thermal rise tables with generous margin for enclosed housings.
- Routing high-speed USB, Ethernet, or MIPI differential pairs with mismatched trace lengths introduces intra-pair skew that degrades signal integrity and raises radiated EMI failures during compliance testing. Add serpentine length-matching tuning within specified mil tolerances alongside continuous ground reference planes.
