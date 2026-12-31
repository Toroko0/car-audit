---
id: technology/hardware-and-robotics/serial-bus-and-board-bring-up
pillar: technology
subdomain: hardware-and-robotics
tags: [i2c, spi, uart, esd-tvs, signal-integrity]
file_types: ["*.kicad_sch", "*.kicad_pcb", "*.c", "*.h", "*.md", "*bringup*", "*schematic*", "*pinout*", "*bus*"]
---

# Domain Playbook: Serial Bus & Board Bring-Up

*Covers: First-power-on board bring-up, I2C pull-up sizing and rise-time limits, SPI CPOL/CPHA mode matching, UART directional header labeling, local decoupling capacitor placement, analog vs. high-current ground return separation, floating CMOS input termination, exposed-connector ESD/TVS diodes, and DC input reverse-polarity protection.*

## Map
- **Scope Boundary**: Board-level signal integrity, serial bus bring-up, and IO entry protection—distinct from bulk power-rail thermal budgets (`pcb-power-and-thermal.md`), RTOS task scheduling (`embedded-firmware-and-rtos.md`), and production DFM/yield (`bom-and-dfm-manufacturing.md`).
- **Serial Bus Electricals & Framing**: I2C pull-up resistor sizing vs. cable capacitance, bus-lockup recovery (`9-clock` clear), SPI `CPOL`/`CPHA` mode and chip-select timing, UART baud drift, logic-level shifting (`3.3V` vs. `5V`), and directional TX/RX silkscreen arrows.
- **Decoupling & Return Paths**: Bypass capacitor proximity (`<= 2mm`) to IC power/ground pin pairs, short wide ground vias, and separation of high-current actuator/LED return paths from sensitive ADC/analog ground references.
- **IO Hygiene & Termination**: Pull-up/pull-down termination on unused CMOS inputs and interrupt lines, open-drain vs. push-pull contention checks, and boot-strap pin loading during reset.
- **Port Protection & First-Power Safety**: Low-capacitance TVS/ESD diodes beside exposed user connectors, reverse-polarity protection (P-FET or Schottky) on external DC barrel jacks, and current-limited bench bring-up sequencing.

## Simulate
1. **Long-Cable I2C Sensor Dropouts**:
   - Extend a sensor harness using oversized `10k` pull-up resistors. Combined trace and wire capacitance stretches rising edges past specification limits, producing sporadic bus timeouts and corrupted reads.
2. **SPI Mode Mismatch on Sensor Bring-Up**:
   - Initialize an SPI bus in default Mode 0 when the peripheral expects Mode 3. Clock-edge sampling shifts returned bytes intermittently, yielding unstable chip-ID reads until checked on a logic analyzer.
3. **Actuator Return Noise Corrupting ADC Readings**:
   - Route motor or high-brightness LED driver return current across the same narrow ground trace feeding an analog sensor. Switching IR drops inject periodic spikes straight into ADC measurements.
4. **Borrowed Reverse-Polarity Adapter / Static Shock**:
   - Plug an unmarked center-negative wall adapter into a bare barrel jack or touch an exposed charging port on dry carpet. Without reverse-polarity and ESD/TVS stages at the entry boundary, silicon fails instantly or resets unpredictably.

## Line-Level & Implementation Checks
- **I2C/SPI/UART Bus Verification**: Confirm pull-ups match measured bus capacitance and target speed (`100k`/`400k`/`1M`), verify exact `CPOL`/`CPHA` mode against datasheet timing diagrams, and label PCB headers with explicit inbound/outbound TX/RX arrows.
- **Bypass Cap & Ground Star Review**: Check every IC power pin has its smallest ceramic decoupling capacitor placed directly adjacent with short vias to ground, and high-current return paths join analog ground only at a single low-impedance star point.
- **Unused Pin Termination**: Verify spare CMOS GPIOs, resets, and interrupt inputs are tied to a defined rail or configured with internal pull-up/pull-down resistors in firmware before sleep profiling.
- **Connector Boundary Protection**: Confirm exposed external ports, metal buttons, and DC barrel inputs carry adjacent low-capacitance TVS arrays and reverse-polarity protection prior to sensitive downstream silicon.

## Verification Commands
```bash
# Scan schematics, bring-up notes, and firmware init code for unverified bus modes or missing termination notes
rg -ni "(TBD|TODO|mode 0\?|10k pull|no tvs|no esd|no diode|floating|swap tx)" *bringup* *schematic* *pinout* *bus* *.c *.h *.md 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Weak I2C pull-ups on long harnesses** | `10k` pull-ups with long wires or many nodes | Rounded rising edges violate `t_r` and cause sporadic timeouts |
| **Unverified SPI CPOL/CPHA mode** | Default mode 0 assumed without scope check | Intermittent 1-bit shift and garbled register/chip-ID reads |
| **Ambiguous UART TX/RX silkscreen** | Pin headers lack directional flow arrows | Repeated crossover wiring mistakes during board bring-up |
| **Distant decoupling capacitor** | Bypass cap routed far from IC supply pin | Trace inductance causes rail dips during switching bursts |
| **Shared noisy analog/power ground** | Motor or LED returns cross sensor ground | IR voltage drops inject repeatable spikes into ADC data |
| **Unprotected external port / DC jack** | No TVS diode or reverse-polarity guard | Static shock resets MCU or wrong wall brick kills board |

## Edge Cases
- **I2C Stuck-Low Bus Lockup After Mid-Byte Reset**: Resetting the MCU mid-transaction leaves a slave holding `SDA` low indefinitely; bit-bang up to 9 `SCL` pulses followed by a `STOP` condition before initializing the hardware I2C peripheral.
- **5V-to-3.3V Phantom Back-Powering via ESD Clamps**: Driving an unpowered `3.3V` rail's IO pin from an active `5V` or awake UART line back-powers the MCU through internal clamp diodes, causing partial latch-up or failed brownout resets.
- **Bootstrap Pin Strapping Conflict at Reset**: Hanging a sensor pull-down, status LED, or test fixture probe onto an MCU boot-mode pin silently flips flash/bootloader mode during power-on reset.
- **Oscilloscope Ground-Clip Shorting Floating Rails**: Clipping a mains-referenced scope probe ground lead onto a non-isolated node shorts the circuit straight to earth ground; verify isolation or use differential probes on power stages.

## Personas
- **Hardware / PCB Engineer**: Needs clean decoupling placement, separated ground returns, directional silkscreen labels, and port-level ESD/reverse-polarity protection before fab release.
- **Firmware Bring-Up Engineer**: Needs verified SPI modes, measurable I2C rise times, deterministic pin strapping, and internal pull-ups/downs for unused inputs during initial bench tests.
- **Lab / Field Technician**: Needs unmistakable header wiring labels and ruggedized external connectors that survive everyday static discharge and borrowed power adapters.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When long I2C harnesses use oversized pull-up resistors, bus capacitance stretches rising edges past protocol timing limits; measure rise time on a scope and tune pull-up values for actual trace and cable capacitance.
- When initializing SPI peripherals without verifying exact CPOL and CPHA mode against the sensor timing diagram, returned bytes shift by one bit intermittently; confirm clock idle edge on a logic analyzer during bring-up.
- When PCB silkscreen labels serial pins without indicating direction relative to the board, bring-up technicians regularly swap TX and RX wires; label arrows alongside pin names showing outbound and inbound flow.
- When external ports or metal buttons route straight to microcontroller pins, everyday static shocks corrupt state or kill IO banks; place low-capacitance TVS diodes right beside the connector entry.
- When placing bypass capacitors far from an IC power and ground pin pair, trace inductance defeats high-frequency decoupling; place the smallest ceramic cap directly adjacent to the pins with short wide vias to the ground plane.
- When unused CMOS or interrupt pins float unattached, ambient noise toggles input buffers erratically and inflates sleep current; enable internal pull-ups or tie unused inputs cleanly to a defined rail.
- When motor or LED driver return paths traverse sensitive sensor ground traces, IR voltage drops corrupt ADC measurements; separate high-current and analog return paths to join cleanly at a single star ground point.
- When external DC adapters plug into boards lacking reverse-polarity guards, one mismatched center-negative brick kills sensitive silicon instantly; add a low-drop P-channel MOSFET or Schottky protection stage right at the input jack.
- When MCU reset happens mid-byte on an I2C transfer, a slave device can hold `SDA` low indefinitely and wedge the bus across software restarts; bit-bang up to 9 `SCL` clock pulses followed by a `STOP` condition before initializing the hardware I2C peripheral.
