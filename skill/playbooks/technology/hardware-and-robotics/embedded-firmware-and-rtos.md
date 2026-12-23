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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Disabled Brown-Out Detector Corrupts MCU Flash on Battery Sag**: Disabling the microcontroller's hardware Brown-Out Detector (`BOD`) to save microamps allows the CPU to execute erratic instructions and corrupt internal flash/EEPROM when battery voltage sags below spec. Enable `BOD` above the minimum flash-write voltage.
- **Floating CMOS GPIO Input Triggers Spurious Interrupts and Current Draw**: Leaving unused or open-drain MCU GPIO inputs floating without an internal or external pull-up/pull-down resistor allows electromagnetic noise to toggle the input buffer, causing spurious interrupts and excess sleep-mode current. Configure explicit pulls or analog-input mode on unused pins.
- **Dynamic malloc/free in Long-Running Firmware Causes Heap Fragmentation**: Repeatedly calling `malloc()` and `free()` for variable-sized packets inside a 24/7 embedded MCU without an MMU fragments the heap until allocations fail despite plenty of total free RAM. Use fixed-size static memory pools (`osPool` / `k_mem_slab`) instead.
- **SPI CPOL/CPHA Mode Mismatch Bit-Shifts Sensor Data**: Initializing an MCU SPI peripheral with the wrong clock polarity (`CPOL`) or phase (`CPHA`) shifts sampled MISO bits by half a clock cycle, producing garbled or 1-bit-shifted sensor readings. Verify the target IC's datasheet timing diagram and set matching SPI Mode 0-3.
- **Large Stack Buffers in RTOS Tasks Cause Silent Stack Overflow**: Allocating large temporary arrays (e.g., `uint8_t buf[2048]`) on the stack inside a fixed-size RTOS task corrupts adjacent task TCBs and triggers hard faults. Allocate large buffers statically or from a bounded pool, and enable stack high-water-mark checks.
- **High-Baud UART Drops Bytes Without DMA or Ring-Buffer Flow Control**: Reading high-speed UART (115200+ baud) byte-by-byte in a polling loop or small FIFO without DMA/ring-buffer buffering or RTS/CTS flow control drops bytes during flash writes or ISR bursts. Use DMA circular-buffer RX with idle-line interrupts.
- **ETCS Balise Telegram CRC Noise Corruption**: On-board European Train Control System receivers must discard corrupted telegrams without dropping Movement Authority state.
- **Kick Hardware Watchdogs From Task Health Checks, Not ISRs**: Feed the hardware watchdog only after verifying that critical RTOS tasks have checked in during the current epoch, rather than kicking it unconditionally inside a periodic timer ISR, because ISR-based kicking masks deadlocked application tasks and prevents automatic recovery.
- **Blocking Calls or Heap Allocation Inside Hardware ISRs**: Invoking printf, dynamic heap allocation, or blocking mutexes inside an interrupt service routine deadlocks the RTOS scheduler and breaks real-time timing. Keep ISRs minimal and defer processing to a worker task via a lock-free queue.
- **Unattended Firmware Missing Hardware Watchdog**: Deploying unattended embedded firmware without an enabled hardware watchdog timer leaves remote devices permanently frozen after rare I2C bus lockups or EMI faults. Enable an independent hardware watchdog fed only when all critical tasks complete healthy iterations.
- **I2C Bus Hangs Without External Pull-Up Resistors**: Relying on weak internal MCU GPIO pull-ups (20-50 kOhm) for an I2C bus with multiple sensors or long traces rounds off rising edges and causes `NACK` or bus lockups at 400 kHz. Add external 2.2-4.7 kOhm pull-up resistors on `SDA` and `SCL`.
- Axle counter clearing protocols must require physical interlocking sweep confirmation before supervisor reset logic executes.
- Track circuit occupancy verification must incorporate wheel flange contact monitoring to prevent false clear signals.
- Enable FPU hardware support and RTOS FPU context-saving (`configENABLE_FPU`) across all tasks and ISRs that perform floating-point math, because unstacked FPU registers are silently corrupted during preemptive context switches.
- Defer work from interrupt service routines to a RTOS task via `FromISR` queues or task notifications rather than calling `malloc`, `printf`, or blocking mutexes inside the ISR, because non-reentrant heap or blocking calls cause deadlocks and watchdog resets.
- Guarding shared hardware resources with a plain binary semaphore instead of a priority-inheriting mutex lets a medium-priority task preempt the lock holder and starve a high-priority control task indefinitely. Use mutexes with priority inheritance for all cross-priority critical sections.
- Sharing a binary semaphore between a low-priority logging task and a high-priority control task allows medium-priority tasks to preempt the lock holder indefinitely (priority inversion). Use a mutex with priority inheritance enabled (`xSemaphoreCreateMutex`).
- When configuring RTOS task stack sizes, failing to account for nested interrupt service routine stack allocation context causes silent memory corruption during high-frequency interrupt preemption; size task stacks for worst-case nested ISR depth.
- Sizing RTOS task stacks by guessing without measuring high-water mark usage causes silent memory corruption of neighboring task control blocks when printf formatting or nested interrupts fire. Enable hardware stack-overflow detection hooks and measure worst-case high-water marks under peak load before freezing firmware.
- When an interrupt service routine invokes dynamic heap allocation or blocking mutexes, priority inversion and heap corruption crash the RTOS deterministically; keep ISRs minimal and defer work to pre-allocated static queues.
- Leaving the independent hardware watchdog disabled during slow peripheral initialization lets a hung I2C sensor or bus deadlock leave remote devices frozen permanently until physically power-cycled. Enable the watchdog early and gate periodic kicks on verified subsystem health checks.
- Accessing DMA receive buffers on CPUs with data caching without invalidating cache lines reads stale memory instead of freshly arrived peripheral bytes. Align DMA buffers to cache lines and flush or invalidate explicitly.
- Leaving unused microcontroller GPIO pins floating as high-impedance inputs causes erratic interrupt storms and excess sleep-mode current draw; configure unused pins with internal pull-downs or analog-input mode during boot initialization.
- Leaving unused or switch-driven MCU inputs floating lets static and board noise toggle logic states unpredictably and raise sleep current. Configure internal or external pull-up or pull-down resistors on every input.
- Running UART printf formatting straight inside interrupt service routines stretches execution latency and deadlocks mutex-protected drivers. Push compact event structs into a lock-free ring buffer logged by a low-priority task.
- Replace busy-wait millisecond delays inside real-time tasks with non-blocking RTOS timers or event queues so lower-priority communications and safety checks stay responsive. Blocking loops starve watchdogs and drop incoming serial frames.
- Kicking the hardware watchdog timer inside an interrupt service routine masks hung application tasks because interrupts keep firing. Gate watchdog feeds on health flags updated by all critical worker tasks.
- Rebooting an embedded controller mid-transaction leaves slave peripherals pulling SDA low indefinitely so future reads time out. Bit-bang up to nine SCL pulses with a stop condition during driver init recovery.
- Guard multi-byte variables shared between interrupt service routines and main-loop code with volatile qualifiers plus atomic snapshots or critical sections. Unprotected reads can observe torn half-updated values mid-interrupt.
- Reading tactile push-button edges directly inside raw pin interrupts counts rapid mechanical contact chatter as dozens of separate clicks per press. Apply hardware RC debouncing or software dead-time filtering of ten to fifty milliseconds before queuing input events.
- Leaving an active-low hardware reset or interrupt input pin floating without an external pull-up or pull-down resistor lets EMI and humidity induce spurious resets in field deployments. Fit explicit pull resistors and verify clean edge behavior with an oscilloscope.
- Leaving unpopulated GPIO inputs floating without internal pull-up or pull-down resistors lets ambient electromagnetic noise oscillate voltage across logic thresholds, spiking sleep current and triggering spurious interrupts. Configure every unused pin as pulled input or driven low output during initialization.
- Kicking a hardware watchdog timer from a single low-priority background thread allows high-priority control tasks to hang permanently while the watchdog happily stays fed. Require every critical task to report an individual heartbeat flag checked by a supervisor before resetting the watchdog.
- Powering high-inrush actuators and logic rails from one loosely decoupled supply lets stall spikes dip MCU voltage below brownout threshold. Isolate actuator rails and size bulk capacitance for worst-case stall draw.
- Calling a standard blocking mutex or delay API from an interrupt service routine stalls the scheduler or faults the processor because ISRs cannot sleep. Use non-blocking FromISR queue or semaphore primitives and defer heavy processing to a high-priority task.
- Guarding shared buses with non-inheriting semaphores allows unrelated medium-priority tasks to preempt low-priority lock holders and starve urgent control loops. Use priority-inheritance mutexes for shared hardware resources.
- Using plain binary semaphores or non-inheriting mutexes to share resources across task priorities allows medium-priority jobs to starve real-time tasks waiting on a low-priority lock holder; enable priority inheritance mutexes and bound critical section duration.
- Enable RTOS stack-overflow detection hooks and log stack high-water marks during stress tests across every real-time task. Silent stack overflows corrupt adjacent task memory and trigger elusive intermittent crashes.
- Disabling RTOS stack-overflow detection hooks leaves rare logging or TLS call chains silently overwriting neighboring task control blocks. Enable overflow hooks in production and audit high-water marks in QA.
- Never feed the hardware watchdog timer directly inside an unconditional idle task or timer interrupt. Require every critical worker task to check in a health bit before refreshing the watchdog so a deadlocked control task triggers a real recovery reset.
- Kicking a hardware watchdog timer unconditionally inside a low-priority timer interrupt or idle hook prevents automatic resets even when the main sensor or actuator control task deadlocks. Gate watchdog kicks on verified heartbeat flags from every critical task.
- Handling only receive-ready bits inside UART interrupts lets one bursty line error stall future serial reception permanently. Check and clear overrun, framing, and parity flags on every ISR entry.
- Starting a short watchdog timeout prior to variable-length flash recovery or wireless pairing triggers continuous cold-boot reset loops. Feed during boot phases or arm tight timeouts after init completes.
- Kicking the hardware watchdog timer inside a periodic ISR masks deadlocked main application loops because interrupts continue firing even when worker threads hang; feed the watchdog only after all critical tasks report fresh heartbeat flags.

- Ensure every Cortex-M interrupt calling a `FromISR` API has a hardware priority numerically greater than or equal to `configMAX_SYSCALL_INTERRUPT_PRIORITY`, and never set that macro to `0`; higher-urgency interrupts bypass `BASEPRI` masking and can corrupt kernel state.
