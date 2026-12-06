---
id: technology/hardware-and-robotics/embedded-firmware-and-rtos
pillar: technology
subdomain: hardware-and-robotics
tags: [embedded, rtos, firmware, interrupts, watchdogs]
---
# Domain Playbook: Embedded Firmware and RTOS

*Covers: Real-time task scheduling, ISR latency bounds, stack/heap determinism, DMA coherency, watchdogs, and brownout recovery.*

## Map
- **MCU Memory & Peripheral Map**: Audit Flash/RAM headroom, linker sections, DMA buffers, and pin mux conflicts.
- **RTOS Task & Priority Tree**: Map every task priority, stack allocation, shared mutex/queue, and critical section duration.
- **ISR & Timing Budget**: Trace interrupt frequency, worst-case ISR execution time, and deferred work queues.
- **Power & Reset Architecture**: Check Brown-Out Reset (BOR) thresholds, hardware/windowed watchdog feeding, and sleep/wake clock re-init.
- **Concurrency & Volatile Safety**: Inspect ISR-to-task shared variables, memory barriers, and non-blocking ring buffers.

## Simulate
- **CPU Utilization & RMA Bound**: Sum worst-case `C_i / T_i` across periodic tasks; verify total utilization <= 69% (`ln(2)`) for Rate-Monotonic guarantees or prove deadline schedulability with worst-case ISR jitter.
- **Stack High-Water Mark Test**: Fill task/ISR stacks with `0xA5` watermark; run worst-case nested interrupt + printf/crypto call path and verify >= 25% free stack margin remains.
- **Flash/RAM Budget Check**: Confirm static `.bss + .data + max_stack <= 80%` RAM (0 runtime `malloc` post-boot in safety-critical loops) and Flash allows >= 20% growth or dual OTA slots.
- **32-Bit Tick Wraparound Math**: At 1kHz tick, `uint32_t` wraps in 49.7 days (`~49.7d`); at 1MHz microsecond timer, wraps in 71.5 minutes! Audit every `(now - start >= timeout)` for unsigned modular subtraction.
- **Watchdog & Brownout Fault Injection**: Force a deadlocked high-priority task and dip VDD below BOR threshold; confirm watchdog resets cleanly within SLA (`<= 2s`) to known-safe GPIO state.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Dynamic `malloc` in control loop | Long-running device crashes after 11 days | Heap fragmentation causes silent `NULL` allocation and hard fault |
| Priority inversion | Low-prio task holds SPI mutex needed by high-prio task | Missed real-time deadline or watchdog reset until priority inheritance enabled |
| Heavy work or `printf` in ISR | UART/float formatting inside interrupt handler | Drops neighboring interrupts, corrupts comms, or deadlocks mutex |
| Signed timestamp comparison | `if (now > deadline)` across 49-day/71-min rollover | Timers freeze permanently or trigger instantaneously after wraparound |
| Missing `volatile` / atomic read | 64-bit counter or flag shared between ISR and main loop | Compiler optimizes check away or reads torn half-updated integer |
| Watchdog fed inside timer ISR | Main application thread hangs while SysTick ISR keeps running | Watchdog stays fed forever on a completely deadlocked system |

## Edge Cases
- **DMA cache coherency**: Cortex-M7/A-series D-cache serves stale RAM to CPU after DMA RX unless buffer is aligned and invalidated.
- **I2C bus lockup mid-byte**: MCU resets while slave holds SDA low; init sequence must clock 9 SCL pulses to release bus before starting I2C.
- **Clock switch / PLL wake failure**: Device wakes from deep sleep on external crystal that fails in cold weather without internal RC fallback.
- **Uninitialized GPIO float at boot**: Motor/heater MOSFET floats high for 50ms during bootloader before firmware configures pull-downs.

## Personas
- **49-Day Rollover Tester**: Fast-forwards system tick counter to `0xFFFFFF00` to break naive timeout comparisons.
- **DMA Tear Hunter**: Fires concurrent high-rate ADC DMA and SPI interrupts to expose missing memory barriers and cache invalidations.
- **Cold-Boot Power Glitcher**: Bounces supply voltage rapidly around BOR threshold to catch corrupted EEPROM/flash state and floating pins.
- **Stack-Overflow Fuzzer**: Triggers deepest call chain + worst-case nested interrupts simultaneously.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
