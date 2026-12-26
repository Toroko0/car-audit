---
id: technology/hardware-and-robotics/robotics-control-and-safety
pillar: technology
subdomain: hardware-and-robotics
tags: [robotics, control-loops, safety, e-stop, sensor-fusion]
file_types: ["*.cpp", "*.hpp", "*.urdf", "*.xacro", "*.launch.py", "*.yaml"]
---
# Domain Playbook: Robotics Control and Safety

*Covers: Hardware e-stop paths, actuator/kinematic limits, control loop determinism, sensor dropout fail-safes, and physical hazard envelopes.*

## Map
- **Safety & E-Stop Architecture**: Trace physical Emergency Stop chain (hardware relay/STO cutting motor power independent of MCU/ROS software).
- **Control Loop & Watchdog Hierarchy**: Map high-rate inner torque/velocity loop (1kHz+) vs outer planner/perception loop (10-50Hz) and heartbeat timeouts.
- **Sensor & State Estimation Stack**: Audit encoders, IMU, LiDAR/vision, covariance bounds, and divergence detection between redundant sensors.
- **Kinematic, Dynamic & Power Limits**: Document joint hard-stops, soft limits, max torque/current, payload mass/CoG, and braking distance.
- **Operator & Environment Interface**: Map Safe Torque Off (STO), manual jog speed caps, warning indicators, and collision/zone boundaries.

## Simulate
- **Stopping Distance vs Sensor Range**: Compute `d_stop = v * t_latency + v^2 / (2 * a_brake)`; require `d_stop * 1.5_safety_factor <= min_obstacle_detection_range` at max speed and max downhill payload.
- **Comms & Planner Heartbeat Loss**: Kill ROS/companion computer or drop Wi-Fi mid-motion; low-level motor controller must enter zero-velocity / safe brake within `<= 100-200ms`.
- **Single-Sensor Dropout / Spoof**: Zero out wheel encoder or inject 180-degree IMU jump; EKF/controller must detect innovation spike and halt instead of spinning wildly.
- **Control Loop Jitter & Anti-Windup**: Inject 3x step disturbance + actuator saturation; confirm PID integrator anti-windup prevents massive overshoot/oscillation.
- **Hardware E-Stop Independence**: Freeze main CPU in infinite loop (`while(1);` with interrupts disabled) and press E-Stop; actuator power must drop unconditionally in hardware.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Software-only E-Stop | E-stop button read by Linux/ROS Python node | Frozen OS or crashed process leaves high-torque actuators energized |
| Missing motor command timeout | Motor driver holds last velocity (`1.5 m/s`) forever | Wi-Fi drop sends robot driving full speed through wall |
| Integrator windup on stall | Wheel/arm blocked against obstacle while PID ramps I-term | When obstacle clears, actuator slams at 100% torque |
| Unfiltered derivative kick | Step change in setpoint differentiated directly | Violent torque spikes strip gears or trip overcurrent faults |
| Single-encoder blind trust | Wheel slips on wet floor; odometry reports robot still | Controller adds power blindly or mislocalizes into hazard zone |
| Frame/handedness sign flip | ENU vs NED or CW vs CCW encoder sign mismatch | Positive feedback loop accelerates robot into physical hard stop |

## Edge Cases
- **Regenerative braking over-voltage**: Heavy arm/rover decelerating downhill pumps energy back into battery/PSU, blowing motor driver FETs unless brake resistor or clamp exists.
- **Startup homing collision**: Robot boots with joint already past limit switch and homes in wrong direction toward mechanical crash.
- **Payload shift / CoG change**: Mobile manipulator picks up 10kg load, changing inertia 4x and destabilizing unloaded PID gains.
- **LiDAR glass / black-surface blindness**: Transparent doors or matte-black obstacles vanish from optical rangefinders without ultrasonic/bumper backup.

## Personas
- **Frozen-OS E-Stop Tester**: Halts the high-level planner via `SIGSTOP` mid-move to prove hardware STO and low-level timeouts actually stop motion.
- **Slippery-Floor Saboteur**: Lifts drive wheels or spills water to break naive wheel odometry vs IMU fusion.
- **Coordinate-Frame Auditor**: Checks right-hand rule, radians vs degrees, and URDF joint axes at every TF/CAN-bus boundary.
- **Downhill Regen Stress-Tester**: Commands max-speed emergency brake with full payload to catch DC bus overvoltage trips.

## Line-Level & Implementation Checks
- **Command-timeout watchdog on motor drivers**: Verify low-level motor controllers check `(now - last_cmd_ts) > CMD_TIMEOUT_MS` (e.g., `100-200ms`) and command zero velocity/torque on comms loss.
- **PID anti-windup & derivative-on-measurement**: Check PID implementations clamp the integral accumulator (`i_term = clamp(i_term, -max_i, max_i)`) and differentiate measurement (`-kd * d(measured)/dt`) rather than setpoint step.
- **Joint limits & NaN/Inf input guards**: Verify kinematic/controller outputs check `std::isfinite(cmd)` and clamp against URDF/firmware `min_pos`/`max_pos`/`max_vel`/`max_torque` before writing to actuators.
- **Coordinate-frame & unit consistency**: Check URDF/TF transforms and CAN/serial parsers explicitly document radians vs degrees, meters vs mm, and ENU vs NED sign conventions.

## Verification Commands
- `ctest --output-on-failure` / `pytest -q tests/control/` — runs PID anti-windup, timeout-halt, and NaN-guard unit tests.
- `check_urdf robot.urdf` — validates URDF XML syntax, joint limits, and kinematic tree connectivity.
- `clang-tidy src/*.cpp` / `ruff check .` — checks C++/Python control-loop safety and lint rules.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Override the default infinite `deadline`, `liveliness_lease_duration`, and `lifespan` QoS policies on sensor and control topics so missed updates, hung publishers, or stale queued commands trigger fault handling instead of driving actuators with outdated data.
- Pair collaborative or industrial robot workcells with physical safety interlocks or rated light curtains that force safe-stop torque-off whenever a human enters the motion envelope. Relying on floor paint lines alone fails during accidental trips or distraction.
- Executing planned arm trajectories immediately after power-up using incremental encoders without running a homing sequence leaves joint offsets drifted after any manual bump while powered off; enforce a mandatory safe-home check before enabling motion.
- Switching brushed motors, solenoids, or relays directly from MOSFET stages without flyback diodes or TVS clamping lets turn-off voltage spikes reset nearby microcontrollers or destroy driver stages. Fit appropriately rated flyback protection close to inductive loads.
- Embedding factory IMU or encoder zero-offsets directly inside firmware source code causes subtle heading drift or joint-limit crashes whenever field technicians replace a sensor module. Store per-unit calibration parameters in versioned non-volatile storage and validate checksums at boot.
- Wire every physical emergency stop button through a hardwired safety relay or power-cut circuit independent of the main microcontroller or control loop. Software-polled stops cannot halt actuators when the compute node hangs, crashes, or saturates its bus.
- Commanding robotic actuators near peak holding torque beyond their rated intermittent duty cycle drives coil temperatures past insulation limits and triggers silent demagnetization. Enforce software current derating windows and thermal cutoffs based on continuous torque ratings.
- Clearing a hardware emergency stop without flushing buffered actuator setpoints causes motors to lunge toward pre-fault targets silently on re-enable. Flush all motion queues, require zero-velocity confirmation, and enforce an explicit manual re-arm transition after every fault reset.
- Using power-to-engage holding brakes on vertical robotic joints leaves heavy arms free to drop under gravity during sudden power loss or emergency-stop disconnects. Specify normally closed spring-applied brakes that engage automatically when power is removed and verify holding torque margin above maximum payload.
