---
id: technology/hardware-and-robotics/bom-and-dfm-manufacturing-part-2
pillar: technology
subdomain: hardware-and-robotics
tags: ["hardware-and-robotics", "edge-cases", "audit", "part-2", "overflow"]
file_types: ["*.ts", "*.tsx", "*.js", "*.css"]
---
# Domain Playbook: Bom And Dfm Manufacturing (Part 2)

*Covers: Additional edge cases overflowed from `bom-and-dfm-manufacturing.md`.*

## Map
- Identify modules, entry points, and configuration relevant to bom and dfm manufacturing (part 2).

## Simulate
- Trace failure states, boundary inputs, concurrency races, and lifecycle interruptions.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Unhandled boundary state | Missing guard or cleanup | Runtime crash or stale state |

## Edge Cases
- Verify error handling, resource cleanup, and version/platform compatibility gates.

## Personas
- **End User**: Expects reliable, responsive behavior without silent failures or crashes.

## Line-Level & Implementation Checks
- Check guards, nullability, bounds, thread affinity, and cleanup in `finally`/teardown hooks.

## Verification Commands
```bash
npm test
```

## Learned Edge Cases
- Putting tented or open vias inside surface-mount component pads pulls molten solder away from leads during reflow and creates intermittent opens. Keep vias outside pads or specify filled and capped via-in-pad.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Delivering multi-board SMD production panels without three asymmetric global fiducial markers forces pick-and-place optical cameras to align manually, causing rotated or shifted fine-pitch IC placements. Place clean unmasked fiducials on panel rails and near fine-pitch packages.
- Placing pin-one dots and diode cathode bars inside the component courtyard conceals them during post-reflow visual inspection. Position polarity markings clearly outside the assembled part outline.
- Routing fast digital traces across a cutout in the adjacent reference ground plane forces large return loops that elevate crosstalk and radiated emissions. Maintain continuous reference planes beneath high-speed nets.
- Removing accessible test pads for main voltage rails, reset, and serial debug pins complicates automated bed-of-nails testing and board diagnostics. Reserve labeled test points before final layout lock.
- Using an unsegmented solid stencil opening on large QFN thermal pads floats the package on excess molten solder and leaves open outer leads. Window-pane large thermal pads to roughly 60 percent paste coverage.
- Assembling high-vibration motor brackets with bare metal-on-metal bolts allows repeated cyclic loads to loosen fasteners mid-run. Specify torque values plus medium-strength threadlocker on mechanical drawings.
- Driving screws straight into bare 3D-printed or molded plastic bosses strips threads quickly on serviceable access panels. Use heat-set brass inserts or captive nuts for any panel opened more than once.
- Running stiff low-strand cables tightly across moving robot arms fractures conductors inside intact insulation after modest duty cycles. Use high-flex stranded wire with generous strain-relief loops.
- Specifying one thick stencil aperture ratio across both bulky connectors and fine-pitch QFN leads deposits excess paste that bridges pins during reflow. Apply step stencils or reduced aperture masks per footprint class.
- Using the exact same connector size and color for neighboring high-voltage and logic harnesses guarantees assembly swaps during scaling. Differentiate pin counts, keys, or colors on every adjacent harness.

