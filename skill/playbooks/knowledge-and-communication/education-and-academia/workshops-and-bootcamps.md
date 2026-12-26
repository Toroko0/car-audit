---
id: knowledge-and-communication/education-and-academia/workshops-and-bootcamps
pillar: knowledge-and-communication
subdomain: education-and-academia
tags: [workshops, bootcamps, facilitation, hands-on-training, cohorts]
file_types: ["*.ipynb", "*.sh", "*.yml", "*.yaml"]
---
# Domain Playbook: Workshops and Bootcamps
*Covers: 90-minute technical workshops, full-day corporate trainings, multi-week intensive bootcamps, and facilitator run-of-show guides.*

## Map
- **Concrete Deliverable Target**: Anchor the workshop in 1 tangible artifact every participant ships or completes before session end.
- **Minute-by-Minute Run-of-Show**: Break timeline into `<= 15-minute` attention blocks alternating explanation, live demo, hands-on lab, and debrief.
- **Environment & Zero-Install Fallback**: Separate local setup prerequisites from an instant cloud/browser sandbox or pre-baked Docker/container fallback.
- **Facilitator-to-Learner Ratio & Stuck-Signal Protocol**: Define helper staffing (`1:10` to `1:15` for hands-on labs), colored sticky/hand-raise triage, and timebox caps for 1-on-1 debugging.
- **Fast-Finisher & Trailing-Learner Bifurcation**: Include stretch bonus steps for early finishers and checkpoint git branches/starter states so lagging learners can resync cleanly.

## Simulate
1. **Setup-Tax Budget**: Sum pre-work + Day-1 install minutes. For a `2-hour` workshop, setup must consume `<= 10 minutes` (`< 8%`); if local installs exceed `15 min`, require pre-session setup verification (`T-48h`) plus browser fallback (`0-min` setup).
2. **Talk-vs-Hands-On Ratio**: Calculate `HandsOn_Min / Total_Active_Min`. Enforce `>= 50%` active learner practice for skills workshops (`>= 60%` for coding/tool bootcamps); flag lecture blocks exceeding `20 consecutive minutes`.
3. **10x Debugging Stall Simulation**: Simulate 4 participants hitting OS/firewall/proxy errors simultaneously during Lab 1. Verify checkpoint snapshots (`step-1-done`, `step-2-done`) exist so nobody falls permanently behind after a single snag.
4. **Buffer & Slip Math**: Allocate `>= 15%` schedule buffer (`9 min/hr` or `1.5 days/2-week bootcamp`) for Q&A overrun, Wi-Fi hiccups, and bio breaks (`10 min` every `75-90 min`).
5. **Retention & Post-Workshop Transfer Check**: Verify participants leave with a 1-page cheat sheet, repository/workbook link, and a `48-hour` micro-practice prompt to prevent 70% decay.

## Line-Level & Implementation Checks
- **Run-of-Show Duration & Block Cap**: Verify minute-by-minute schedule blocks sum exactly to the session duration, include `>= 15%` buffer, place breaks every `75-90 min`, and cap consecutive lecture blocks at `<= 20 min`.
- **Talk-vs-Hands-On Ratio**: Confirm `HandsOn_Min / Total_Active_Min >= 0.50` (`>= 0.60` for coding/tool bootcamps) and every participant ships 1 concrete artifact by session end.
- **Setup-Tax & Sandbox Fallback**: Check that Day-1 local setup takes `<= 10 min` (`< 8%` of 2h workshop) or includes a `T-48h` pre-flight check plus a zero-install browser/container fallback.
- **Checkpoint Reset & Stretch Branches**: Verify every multi-step lab names explicit reset checkpoints (`step-1-done`, `step-2-done`) for trailing learners and stretch tasks for fast finishers.
- **Secret & Rate-Limit Hygiene**: Scan starter scripts, notebooks, and YAML configs for hard-coded personal API keys, unpinned `latest` dependencies, or shared single-key rate-limit bottlenecks.
- **Facilitator Triage Rules**: Confirm helper-to-learner ratio (`1:10` to `1:15`), silent stuck-signal protocol, and a `<= 3 min` timebox on 1-on-1 debugging.

## Verification Commands
```bash
# 1. Check bash setup/lab scripts for syntax errors and leaked API keys
bash -n scripts/*.sh && rg -n -i "sk-[A-Za-z0-9]{16,}|API_KEY\s*=\s*['\"][^'\"]+['\"]|TODO|TBD" *.md *.sh *.yml *.ipynb 2>/dev/null || true

# 2. Verify run-of-show CSV block minutes sum to session total and hands-on >= 50%
python3 -c "import csv; rows=list(csv.DictReader(open('run_of_show.csv'))); tot=sum(int(r['minutes']) for r in rows); ho=sum(int(r['minutes']) for r in rows if r['type']=='hands-on'); print(f'Total={tot}m, HandsOn={ho/tot:.1%}'); assert ho/tot>=0.50"

# 3. Validate starter Jupyter notebooks execute cleanly end-to-end
jupyter nbconvert --to notebook --execute --inplace labs/*.ipynb
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| 45-Minute Setup Burn | Half the room stuck on Python/Node/Docker installs | Session loses momentum before Lab 1 starts |
| Slide Karaoke | 90 minutes of presenter talking over dense slides | Learners disengage; cannot apply concepts next day |
| No Checkpoint Reset | Lab 2 builds strictly on Lab 1 without saved state | One failed step in Lab 1 locks learner out of entire day |
| Venue Wi-Fi / Firewall Trap | 40 learners pull 2 GB image over conference Wi-Fi | Network saturates; workshop grinds to a halt |
| Unbounded 1-on-1 Rabbit Hole | Facilitator spends 12 min debugging one laptop | 29 other participants sit idle and check email |
| Missing Stretch Tasks | Fast cohort finishes in 8 min, waits 15 min | Room energy drops; fast learners tune out |

## Edge Cases
- **Mixed Skill Split (Novice + Senior)**: Room combines beginners needing syntax help with seniors bored by basics; requires tiered lab tracks (`Core` + `Challenge`).
- **Corporate VPN / Locked Laptop**: Participants lack admin rights to install CLI tools or hit external APIs; browser sandbox or pre-approved offline bundle is mandatory.
- **Hybrid / Remote Breakout Drift**: Remote cohort cannot see whiteboard sketches or hear un-mic'd room questions without explicit camera/mic relay and digital whiteboard.
- **Multi-Day Fatigue Curve**: Day 3 of an intensive bootcamp suffers `30%` cognitive drop unless afternoons shift to pair projects/demos rather than heavy theory.
- **Vendor API Rate-Limit / Key Exhaustion**: 30 learners share one demo key and trip IP rate limits during Lab 2 simultaneously.

## Personas
- **Locked-Down Enterprise Attendee**: Cannot `sudo` or run `pip/npm install` freely on work laptop; relies on browser sandbox or offline bundle.
- **Impatient Senior Engineer**: Evaluates pace in the first 10 minutes; leaves mentally if setup drags or exercises feel toy-like.
- **Nervous First-Time Learner**: Hesitates to slow the room down; needs silent stuck-signal protocol and reset checkpoints.
- **Co-Facilitator / TA**: Needs exact expected outputs, common error cheat sheet, and timebox rules to triage efficiently.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Technical Bootcamp Lecture Overload Low-Practice Gap**: Delivering technical workshops with 90 percent lecture slides and minimal hands-on coding causes learner drop-outs. Structure workshops with a 1:2 ratio between concept lectures and hands-on lab exercises.
- Distribute a self-check setup script or pre-built cloud sandbox 48 hours before live technical workshops so attendees verify tooling in advance. Troubleshooting OS-specific install errors live consumes half the instructional session.
- Resetting a broken participant environment by re-downloading packages mid-session stalls the entire room when venue bandwidth saturates. Pre-stage tagged local containers or zip snapshots on USB drives so learners recover to the current checkpoint in under two minutes.
- Reusing a single shared training account across a full room silently hits concurrent session or seat limits once attendance exceeds the plan tier. Provision per-attendee sandbox credentials ahead of time and load-test the expected peak headcount plus a 20 percent buffer.
- Combining dark editor themes with bright overhead venue lighting renders code samples and terminal output illegible from the back rows of live workshops. Switch to a high-contrast light theme and enlarged monospace font during room checks before the session begins.
- Leading fast-paced live coding labs with no git checkpoint branches drops attendees permanently once a single typo stalls setup. Tag completed milestone branches so anyone can jump forward cleanly.
