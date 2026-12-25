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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Technical Bootcamp Lecture Overload Low-Practice Gap**: Delivering technical workshops with 90 percent lecture slides and minimal hands-on coding causes learner drop-outs. Structure workshops with a 1:2 ratio between concept lectures and hands-on lab exercises.
- **Live Workshop Packing Labs Without Buffer Time**: When a hands-on workshop schedules back-to-back lab exercises without catch-up buffers, one environment setup issue stalls half the cohort for the rest of the day; reserve 20 percent buffer time and provide a pre-configured cloud sandbox fallback.
- Running long hands-on coding exercises continuously without brief group checkpoints leaves slower learners hopelessly behind by the final step; pause every twenty minutes with a quick status check and optional catch-up branch.
- Having attendees install compilers and packages live at the start of a short workshop eats half the instructional time with OS-specific errors; provide pre-built cloud devcontainers or verified offline installers ahead of day one.
- Leading fast-paced live coding labs with no git checkpoint branches drops attendees permanently once a single typo stalls setup. Tag completed milestone branches so anyone can jump forward cleanly.
- Distribute a self-check setup script or pre-built cloud sandbox 48 hours before live technical workshops so attendees verify tooling in advance. Troubleshooting OS-specific install errors live consumes half the instructional session.
- Asking workshop attendees to install SDKs and pull container images live at minute zero derails the opening session across heterogeneous laptops and congested Wi-Fi. Distribute a pre-flight setup test script days ahead and keep a browser-based cloud sandbox ready as an instant fallback.
- Delivering uninterrupted slide lectures longer than an hour without short hands-on recall checks causes cognitive saturation and steep attention drop-off across trainees. Alternate brief explanation segments with immediate guided application exercises.
- Grading cohort labs strictly as solo final submissions lets learners copy working snippets without learning how to read, critique, and debug unfamiliar code. Add short paired code-review rounds using a concise three-point checklist before capstone demos.
- Schedule ten-minute off-screen breaks every sixty to ninety minutes inside full-day intensive workshops. Uninterrupted lecture blocks saturate working memory and drop late-afternoon lab accuracy.
- Run a brief five-minute pre-assessment quiz before live workshops so instructors spot missing prerequisites early and pair learners thoughtfully. Assuming uniform starting knowledge leaves beginners lost within the first hour.
- Asking dozens of workshop laptops to pull large container images over conference Wi-Fi saturates bandwidth and halts instruction. Pre-distribute USB mirrors or instruct downloads ahead of event day.
- Asking attendees to install local toolchains during live instruction derails pacing across mixed operating systems. Distribute pre-built browser sandboxes or require verified pre-work setup checks beforehand.
- Running hands-on coding workshops without pre-tagged checkpoint git branches leaves slow setups or typo bugs permanently behind the instructor and stalls class pacing. Create a numbered branch per exercise milestone so attendees can sync cleanly at any break.
- Mailing software install checklists the evening before a morning workshop gives learners zero time to fix corporate firewall or OS issues. Send pre-work links a week ahead with a brief verification command.

- When an entire cohort runs lab exercises simultaneously through a shared classroom API key, per-minute rate limits block later participants mid-exercise. Issue isolated per-attendee sandbox keys or request a temporary quota bump with a local mock fallback before class starts.
- Scoring bootcamp instructors on same-day lab completion rates pressures facilitators to skip debugging explanations and share copy-paste solutions. Measure training quality with independent checkpoint exercises and delayed recall reviews rather than finish speed.
- Attendees on locked-down corporate laptops hit certificate errors and blocked registry domains when live workshops rely on public package managers behind enterprise TLS proxies. Provide a browser-based cloud sandbox fallback or pre-bundled offline archives tested on managed networks before the session.
- Reusing shared cloud lab environments across consecutive workshop cohorts without automating teardown and token revocation leaves prior database records and expired credentials blocking new exercises. Provision ephemeral per-cohort workspaces and run an automated reset script immediately after each session.
- Sharing live lab instructions solely as flat visual slides or untagged PDF exports excludes learners relying on screen readers, zoom, or keyboard navigation from following step-by-step exercises. Publish tagged accessible handouts with structured headings and text alternatives for every diagram before the session begins.
- Combining dark editor themes with bright overhead venue lighting renders code samples and terminal output illegible from the back rows of live workshops. Switch to a high-contrast light theme and enlarged monospace font during room checks before the session begins.
- Reusing a single shared training account across a full room silently hits concurrent session or seat limits once attendance exceeds the plan tier. Provision per-attendee sandbox credentials ahead of time and load-test the expected peak headcount plus a 20 percent buffer.
- Adding learners beyond what instructors and assistants can assist inside a timed lab leaves stuck participants idle for the entire session. Cap enrollment per facilitator or assign dedicated teaching assistants once hands-on cohort size crosses the support ratio threshold.
- Starting a hybrid technical workshop with conferencing defaults that auto-unmute participant laptops creates disruptive echo and steals instructional time. Configure join-muted defaults, assign one facilitator to monitor chat audio cues, and run a two-minute soundcheck before opening labs.
- Resetting a broken participant environment by re-downloading packages mid-session stalls the entire room when venue bandwidth saturates. Pre-stage tagged local containers or zip snapshots on USB drives so learners recover to the current checkpoint in under two minutes.
- When instructors present code samples using default dark-mode syntax themes on bright conference projectors, participants past the third row cannot read commands and fall behind. Switch live demos to a high-contrast light theme at large font sizes and verify legibility from the back row before starting.
- Scheduling a hands-on coding workshop with more than fifteen learners per roving helper causes stalled debugging queues to consume half the session time. Staff at least one facilitator for every twelve to fifteen participants and prepare copy-paste checkpoint branches between exercises.
