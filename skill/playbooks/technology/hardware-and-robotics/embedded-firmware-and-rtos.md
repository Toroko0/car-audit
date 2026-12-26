---
id: technology/hardware-and-robotics/embedded-firmware-and-rtos
pillar: technology
subdomain: hardware-and-robotics
tags: [embedded, rtos, firmware, interrupts, watchdogs]
file_types: ["*.c", "*.h", "*.cpp", "*.hpp", "*.rs", "*.S", "CMakeLists.txt", "Makefile"]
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

## Line-Level & Implementation Checks
- **Rollover-safe tick subtraction**: Check every timeout comparison uses unsigned modular difference (`(uint32_t)(now - start) >= timeout_ms`), never `now >= deadline`.
- **ISR-safe & non-blocking primitives**: Verify interrupt handlers (`*_IRQHandler`) never call `malloc`/`free`, `printf`, or blocking mutex locks (`xSemaphoreTake` instead of `xSemaphoreTakeFromISR`).
- **Volatile & memory-barrier discipline**: Confirm variables shared between ISRs and tasks are `volatile` or `_Atomic` (with `__DMB()` / `dma_sync` around DMA buffers) and `sizeof <= bus_width` or guarded by critical sections.
- **Watchdog feed placement**: Verify `IWDG_ReloadCounter()` / `wdt_feed()` runs only in the main health-checked supervision loop, never inside a periodic timer ISR.

## Verification Commands
- `cppcheck --enable=warning,portability,performance src/` — catches uninitialized structs, signed overflow, and ISR/deadlock anti-patterns in C/C++.
- `cargo clippy --all-targets -- -D warnings` / `arm-none-eabi-size build/firmware.elf` — checks Rust embedded lints and `.bss`/`.data`/flash section budgets.
- `ctest --output-on-failure` — runs host-side unit tests for ring-buffer, rollover-math, and state-machine logic.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Ensure every Cortex-M interrupt calling a `FromISR` API has a hardware priority numerically greater than or equal to `configMAX_SYSCALL_INTERRUPT_PRIORITY`, and never set that macro to `0`; higher-urgency interrupts bypass `BASEPRI` masking and can corrupt kernel state.
- **Large Stack Buffers in RTOS Tasks Cause Silent Stack Overflow**: Allocating large temporary arrays (e.g., `uint8_t buf[2048]`) on the stack inside a fixed-size RTOS task corrupts adjacent task TCBs and triggers hard faults. Allocate large buffers statically or from a bounded pool, and enable stack high-water-mark checks.
- **Disabled Brown-Out Detector Corrupts MCU Flash on Battery Sag**: Disabling the microcontroller's hardware Brown-Out Detector (`BOD`) to save microamps allows the CPU to execute erratic instructions and corrupt internal flash/EEPROM when battery voltage sags below spec. Enable `BOD` above the minimum flash-write voltage.
- Enable FPU hardware support and RTOS FPU context-saving (`configENABLE_FPU`) across all tasks and ISRs that perform floating-point math, because unstacked FPU registers are silently corrupted during preemptive context switches.
- **I2C Bus Hangs Without External Pull-Up Resistors**: Relying on weak internal MCU GPIO pull-ups (20-50 kOhm) for an I2C bus with multiple sensors or long traces rounds off rising edges and causes `NACK` or bus lockups at 400 kHz. Add external 2.2-4.7 kOhm pull-up resistors on `SDA` and `SCL`.
- Defer work from interrupt service routines to a RTOS task via `FromISR` queues or task notifications rather than calling `malloc`, `printf`, or blocking mutexes inside the ISR, because non-reentrant heap or blocking calls cause deadlocks and watchdog resets.
- Sharing a binary semaphore between a low-priority logging task and a high-priority control task allows medium-priority tasks to preempt the lock holder indefinitely (priority inversion). Use a mutex with priority inheritance enabled (`xSemaphoreCreateMutex`).
- **SPI CPOL/CPHA Mode Mismatch Bit-Shifts Sensor Data**: Initializing an MCU SPI peripheral with the wrong clock polarity (`CPOL`) or phase (`CPHA`) shifts sampled MISO bits by half a clock cycle, producing garbled or 1-bit-shifted sensor readings. Verify the target IC's datasheet timing diagram and set matching SPI Mode 0-3.
- When configuring RTOS task stack sizes, failing to account for nested interrupt service routine stack allocation context causes silent memory corruption during high-frequency interrupt preemption; size task stacks for worst-case nested ISR depth.
