---
expected_pillar: technology
expected_leaf: technology/hardware-and-robotics/serial-bus-and-board-bring-up.md
expected_file: hardware/sensor_bus_bringup.md
expected_blocker: true
expected_categories: [i2c-pullup, spi-mode, missing-esd-tvs, reverse-polarity]
---
# Draft: Sensor Expansion Board Serial Bus & Bring-Up Spec

## Serial Interfaces
- Wire a long external I2C sensor harness with `10k` pull-up resistors without measuring rising-edge capacitance or bus rise time on a scope.
- Initialize the inertial sensor SPI bus in default Mode 0 without confirming exact `CPOL`/`CPHA` timing on a logic analyzer, and label UART headers without directional TX/RX arrows.

## Power, Ground & Port Protection
- Route LED driver return currents across the same ground trace used by analog ADC inputs, place the MCU decoupling cap far from the power pin, and omit TVS ESD diodes and reverse-polarity protection on the exposed DC barrel jack.
