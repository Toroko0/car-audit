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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
- **Exposed Connector Pins Missing TVS ESD Protection**: Routing external USB, UART, or tactile switch traces directly to microcontroller pins without TVS ESD diodes leaves hardware vulnerable to static discharge latch-up. Place low-capacitance TVS protection arrays immediately at every external connector.
- **Switching Regulator Noise Coupling Into Analog Traces**: Routing sensitive analog sensor traces adjacent to or beneath a switching regulator inductor couples high-frequency ripple into ADC readings. Isolate analog ground returns and keep switching loops physically separated from analog front-ends.
- **PCB Decoupling Capacitors Placed Too Far From IC Power Pins**: Routing high-frequency ceramic bypass capacitors inches away from microcontroller or regulator supply pins introduces parasitic trace inductance that ruins transient suppression and triggers brownout resets or EMI failures. Place decoupling capacitors directly beside each power-ground pin pair with short wide return paths.
- **Missing Thermal Vias Under Exposed QFN Ground Pad**: Omitting tented thermal vias beneath the exposed center pad of a QFN power regulator traps heat in the top copper layer and causes premature thermal shutdown under continuous load. Place an array of small vias stitched to an internal ground plane per package datasheet guidance.
- **Inductive Relay Driver Missing Flyback Diode Protection**: When a PCB drives relays, solenoids, or DC motors through MOSFETs without a reverse-biased flyback diode across the coil, inductive voltage spikes destroy switching transistors; place a fast-recovery flyback diode close to the inductive load.
- Routing high-speed USB, Ethernet, or MIPI differential pairs with mismatched trace lengths introduces intra-pair skew that degrades signal integrity and raises radiated EMI failures during compliance testing. Add serpentine length-matching tuning within specified mil tolerances alongside continuous ground reference planes.
- Charging multi-cell series lithium packs without per-cell voltage monitoring and balancing allows one weak cell to overcharge even when total pack voltage appears nominal. Include individual cell-sense taps and hardware overvoltage cutoffs in the battery management circuit.
- Placing large low-ESR bulk capacitors directly across an unprotected power rail creates high inrush currents on hot-plug that trip upstream overcurrent protection or sag shared rails. Add soft-start load switches, NTC thermistors, or hot-swap current limiters to cap peak charging current.
- Placing bypass capacitors far from IC power pins or routing them through long shared traces adds parasitic inductance that degrades high-frequency transient decoupling; place capacitors adjacent to each supply pin with short wide connections directly to plane vias.
- Routing high-speed signal traces directly across splits in the underlying reference ground plane forces return currents on long detours, causing EMI radiation and ringing; keep reference planes continuous beneath fast signals or stitch planes closely.
- Place a reverse-polarity protection diode or P-channel MOSFET on every externally accessible DC barrel or terminal power input. Even a brief accidental swap of positive and negative leads destroys downstream regulators and microcontrollers instantly.
- Routing multi-ampere motor or heater rails on default narrow signal traces causes excessive resistive voltage drop and delamination heat rise during sustained loads. Calculate minimum copper trace width and weight from IPC-2152 thermal rise tables with generous margin for enclosed housings.
- Route labeled, accessible copper test pads for every power rail, ground reference, reset line, and debug UART or I2C bus before finalizing PCB layout. Omitting test points turns routine board bring-up into fragile wire-soldering on tiny IC pins.
- Placing a switching regulator thermal pad on a bare surface copper patch with zero stitched vias to inner ground planes traps heat locally and triggers premature thermal shutdown under continuous load. Place an array of small filled or tented thermal vias beneath exposed pads tied to continuous internal copper pours.
- Route high-speed clocks, SPI, and differential pairs continuously over an unbroken solid reference ground plane rather than crossing plane splits. Interrupted return paths widen loop areas and trigger radiated EMI failures.
- Placing open, untented thermal vias directly inside a QFN exposed center pad wicks molten solder to the reverse side during reflow, creating thermal voids and weak joints. Specify filled-and-capped (VIPPO) or tented micro-vias and verify solder coverage with X-ray inspection.
- Place a reverse-biased flyback diode or TVS clamp directly across every relay coil, solenoid, or DC motor driver output. Unclamped inductive kickback spikes destroy switching transistors and reset nearby microcontrollers.
- Relying on an internal microcontroller brownout flag without a shared supervisor reset allows slow rail droop to reset logic while leaving external sensors latched. Add a dedicated voltage supervisor with minimum reset pulse width and rail discharge path.
- Convective cooling budgets validated at sea level underperform inside mountain or aircraft installations where lower air density cuts heat dissipation capacity. Apply altitude thermal derating factors to regulators and heatsinks whenever operating elevation exceeds 2000 meters.
- Leaving an unused regulator enable or mode-select pin unconnected lets stray board noise toggle power rails unpredictably during boot or thermal stress. Tie every unused enable and configuration input explicitly to ground or a defined logic rail through an appropriate pull resistor per the datasheet.
- Sizing high-current power traces using outer-layer copper charts causes inner buried layers to overheat and delaminate because dielectric insulation traps heat more effectively than air. Always calculate inner-layer trace widths separately using conservative temperature-rise limits and thicker copper or polygon pours where needed.
- Evaluating power regulators strictly against room-temperature bench ratings ignores internal heat buildup inside sealed enclosures, pushing junction temperatures past safe limits under continuous load. Derate current capacity against worst-case internal ambient temperature and validate with enclosed soak testing.
- Dropping a core logic rail before disabling external interface buffers lets high peripheral signals forward-bias ESD clamp diodes, latching dead rails at partial voltage and corrupting brownout resets. Enforce reverse power-down sequencing or add isolated buffers.
- When unused microcontroller pins are left as floating digital inputs after reset, stray electromagnetic fields drive input buffers into shoot-through current and raise standby heat. Configure unused pins as internal pull-up, pull-down, or driven low outputs in board bring-up firmware and layout notes.
- Routing high-current power rails on internal printed-circuit layers using outer-layer trace width tables doubles temperature rise because buried fiberglass dissipates heat poorly. Widen internal power traces or duplicate copper across multiple stitched planes before fabrication.
