---
id: technology/hardware-and-robotics/robotics-control-and-safety
pillar: technology
subdomain: hardware-and-robotics
tags: [robotics, control-loops, safety, e-stop, sensor-fusion]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
