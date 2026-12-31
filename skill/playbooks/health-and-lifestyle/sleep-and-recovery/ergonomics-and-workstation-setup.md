---
id: health-and-lifestyle/sleep-and-recovery/ergonomics-and-workstation-setup
pillar: health-and-lifestyle
subdomain: sleep-and-recovery
tags: ["ergonomics", "workstation", "posture", "rsi", "lighting"]
file_types: ["*.md", "*.txt", "*ergonomic*", "*workstation*", "*desk*", "*setup*"]
---
# Domain Playbook: Ergonomics & Workstation Setup

*Covers: Desk and chair geometry, monitor height and viewing distance, keyboard/mouse force and wrist neutrality, lighting and glare control, sit-stand rotation ratios, laptop-travel setups, micro-break cadences, and cumulative repetitive-strain injury (RSI) prevention.*

## Map
- Record primary user anthropometrics or fit checkpoints: neutral elbow height, seated knee angle, eye-level line relative to screen top third, and arm reach to primary input devices.
- Inventory every work location used weekly (main home desk, office hot-desk, couch/bed, travel laptop) and note hours spent in each.
- Capture lighting geometry (window orientation, overhead glare, screen brightness vs. ambient lux), noise floor, and thermal comfort.
- List current discomfort signals (neck stiffness, wrist tingling, eye strain, lower-back fatigue, afternoon headaches) with time-of-day onset.

## Simulate
1. **Six-Hour Laptop-Only Travel Day**:
   - Trace an extended work session using an unmounted laptop on a low hotel desk or café table. Without a separate keyboard/mouse and riser, the screen sits 20–30 cm below eye level and triggers forward-head torque and ulnar wrist deviation by afternoon.
2. **All-Day Standing Overcorrection**:
   - Simulate switching from 8 hours seated to 8 hours rigid standing on a hard floor with no anti-fatigue mat or rotation timer. Static standing transfers load into the lumbar spine, knees, and calves, replacing seated fatigue with venous pooling and heel pain.
3. **Late-Afternoon Backlit Glare & Eye-Strain Spike**:
   - Model direct window reflection or a stark bright monitor in a dark room during the last two hours of work. Unmatched screen-to-ambient luminance forces squinting and leans the torso forward, compounding both eye fatigue and cervical strain.
4. **Dual-Monitor Asymmetric Neck Twist**:
   - Place the primary working window on a side monitor angled 30–40° off-center for an entire sprint. Sustained one-sided cervical rotation produces asymmetric shoulder elevation and tension headaches that stretching alone fails to clear.

## Line-Level & Implementation Checks
- **Primary Screen Eye-Line & Distance**: Verify the top third of the primary monitor sits at eye level, roughly an arm's length (50–70 cm) away, centered straight ahead of the torso—never angled to one side as the default workspace.
- **Neutral Joint Angles**: Confirm shoulders stay relaxed, elbows hover near 90–100°, wrists remain flat (no upward extension or sharp ulnar bend), thighs are roughly horizontal, and feet rest flat on the floor or a firm footrest.
- **Reach-Zone Zoning**: Check that keyboard and pointing device stay directly in front of the torso inside the forearm sweep zone—no reaching past stacked notebooks or raised armrests.
- **Sit-Stand & Micro-Break Cadence**: Verify a scheduled posture switch (e.g., 30–45 min seated / 15–20 min standing) plus 20–20–20 visual breaks and brief tendon/shoulder resets are built into the calendar or timer rather than left to pain cues.

## Verification Commands
```bash
# Scan workstation specs or ergonomic plans for missing risers, external inputs, footrests, or break cadences
rg -ni "(TBD|TODO|laptop only|couch|all day standing|no footrest|glare|tingling|numbness)" *ergonomic* *workstation* *desk* *setup* *.md 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Laptop-only fixed posture** | Working >2 hrs/day directly on an unmounted laptop | Simultaneous neck flexion and wrist extension drive rapid RSI onset |
| **Monitor too low or off-center** | Primary window parked on a side display or laptop screen | Chronic unilateral neck rotation causes asymmetric shoulder tension |
| **Dangling feet / high desk** | Chair raised to reach a non-adjustable desk without a footrest | Posterior thigh pressure and lumbar rounding compress lower back |
| **All-day standing desk binge** | Replacing 8 hrs sitting with 8 hrs static standing | Foot/knee swelling and lumbar fatigue trigger a rebound to sitting |
| **Hard keyboard edge / tilted feet** | Rear keyboard kickstands flipped up with wrists resting on desk edge | Wrist extension compresses carpal tunnel and triggers median-nerve tingling |
| **Zero lighting-contrast matching** | Bright screen in a pitch-dark room or window glare behind monitor | Eye strain forces head lean forward and accelerates afternoon headaches |

## Edge Cases
- **Keyboard Kickstand Trap**: Flipping up the rear feet of a standard flat keyboard tilts the keybed toward the user and forces upward wrist extension all day; fold kickstands flat (or use slight negative tilt) to keep forearms and wrists aligned.
- **Armrest-Desk Height Collision**: Fixed armrests that bump into the desk edge push the chair back 15–25 cm, forcing sustained forward reaching with rounded shoulders; lower or remove blocking armrests so the torso sits close to the desk front.
- **Progressive/Bifocal Eyeglass Head-Tilt**: Users wearing progressive or bifocal lenses tilt their chin up to peer through the bottom reading zone at a standard eye-level monitor; lower the monitor slightly below eye level or use dedicated computer-distance lenses.
- **Red-Flag Neurological Symptoms**: Persistent numbness, tingling into thumb/index/middle or pinky fingers, grip weakness, or radiating arm pain are not mere "setup tweaks"; flag immediately for clinical evaluation rather than experimenting indefinitely with gadgets.

## Personas
- **Remote / Hybrid Knowledge Worker**: Needs repeatable home, office, and travel setups that preserve neutral posture without carrying bulky gear.
- **Heavy Input User (Engineer / Writer / Designer)**: Needs low-force input geometry, shortcut balance, and scheduled micro-breaks to protect hands and vision.
- **Ergonomics / Safety Reviewer**: Checks joint geometry, glare control, rotation ratios, and early escalation of numbness or pain symptoms.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When users work for hours on an unmounted laptop at a café or dining table, the fixed hinge locks eye-line height and keyboard height together and forces both neck flexion and wrist extension; pack a folding riser plus external keyboard and pointing device for any session exceeding two hours.
- When desk workers flip up rear keyboard kickstands to "see the keys better," the upward slope bends wrists back into extension and elevates carpal-tunnel pressure across long typing blocks; keep keyboards flat or slightly negatively tilted with wrists hovering straight.
- When people wearing progressive or bifocal lenses place the monitor top at standard eye level, they instinctively tilt their chin upward to read through the lower lens segment and strain the upper neck; drop screen height slightly for multifocal wearers or fit single-vision computer lenses.
- When tingling, numbness, or grip weakness starts in the fingers or forearms, swapping mouse brands alone delays needed clinical care while nerve irritation worsens; treat neurological symptoms as an escalation trigger for medical or occupational-therapy assessment rather than a furniture tweak.
- When workers place their primary editing window on a side monitor angled 30–40 degrees off-center for full workdays, sustained unilateral neck rotation produces asymmetric shoulder elevation and tension headaches; keep the active primary window straight ahead of the torso and reserve side displays strictly for brief reference glances.
