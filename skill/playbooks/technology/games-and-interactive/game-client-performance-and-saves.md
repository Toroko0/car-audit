---
id: technology/games-and-interactive/game-client-performance-and-saves
pillar: technology
subdomain: games-and-interactive
tags: ["game-performance", "gc-stutter", "save-integrity", "audio-mixing", "focus-loss"]
file_types: ["*.cs", "*.cpp", "*.gd", "*.ts", "*.json", "*.save", "*save*", "*audio*", "*pool*"]
---
# Domain Playbook: Game Client Performance & Save Integrity

*Covers: Per-frame GC allocation discipline, object pooling, audio voice-count capping and mixing, atomic save-file swaps with rolling backups, save schema migration, and automatic pause/mute on OS window focus loss.*

## Map
- Inspect per-frame update loops (`Update`, `FixedUpdate`, `_process`, `requestAnimationFrame`) for allocations, LINQ, string formatting, and reflection.
- Inventory object pools for projectiles, VFX particles, decals, and floating damage text.
- Trace save/load serialization, checkpoint autosave triggers, cloud-sync conflict rules, and backup slot rotation.
- Check audio mixer buses, per-group voice limits, cooldown timers, and OS application focus/suspend lifecycle handlers.

## Simulate
1. **Peak Combat Wave Allocation Spike**:
   - Spawn 50+ simultaneous enemies, projectiles, and hit-sparks. Per-frame temporary object or string allocations trigger garbage collection pauses that drop frames by 30–50ms right during critical dodges.
2. **Power Loss / Force-Quit Mid-Autosave**:
   - Kill the process abruptly while writing a checkpoint. Direct overwrites truncate or corrupt the live save file, erasing hours of player progression with no recovery slot.
3. **Rapid Multi-Hit Audio Burst**:
   - Trigger 20 metallic impacts on the same frame. Uncapped simultaneous playback sums waveforms into harsh digital clipping and distorts mixer output.
4. **System Dialog / Alt-Tab Focus Loss**:
   - Simulate an OS notification stealing window focus during an active single-player fight. Without blur auto-pause, the avatar keeps taking lethal damage off-screen while looping SFX play continuously.

## Line-Level & Implementation Checks
- **Zero-Alloc Hot Loops**: Confirm per-frame update hooks reuse pre-allocated arrays/builders and pull short-lived entities from bounded object pools instead of instantiating/destroying continuously.
- **Atomic Save Swap & Rolling Backup**: Verify saves write to a temp file in the same directory, flush/fsync bytes, validate checksum/header, rename atomically over the active slot, and retain at least one prior backup.
- **Audio Voice Limits & Cooldowns**: Check every high-frequency SFX group enforces a max concurrent voice cap, minimum re-trigger cooldown (e.g., 30–60ms), subtle pitch randomization, and master limiter/compressor.
- **Focus-Loss Lifecycle Hook**: Confirm single-player simulations listen to window blur/suspend events to pause timers, release stuck held keys, and duck/mute looping audio cleanly.

## Verification Commands
```bash
# Scan hot game loops and save routines for risky direct overwrites or obvious per-frame allocs
rg -ni "(WriteAllText|WriteAllBytes|fopen\([^)]*\"w\"|new List<|new Dictionary<|String\.Format)" *save* *loop* *update* *game* *.cs *.gd 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Per-frame heap allocations** | Fresh lists, closures, or strings created inside `Update` | Periodic GC collections cause visible 30–50ms frame hitches |
| **Direct live-save overwrite** | Game writes progress directly onto the primary save file | Crash or power loss mid-flush destroys hours of player progress |
| **Uncapped overlapping SFX voices** | Rapid multi-hit combat spawns unlimited identical clips | Summed waveforms clip harshly and cause painful audio distortion |
| **No auto-pause on focus loss** | Single-player simulation keeps running when window loses focus | Notifications or alt-tabs kill the player unattended off-screen |
| **Missing save schema versioning** | Patches load older save structs without migration defaults | Game updates crash or wipe inventory on returning players |
| **Stuck input keys on blur** | Key-up events missed when window loses OS focus | Character runs infinitely into hazards upon returning to game |

## Edge Cases
- **Cross-Device Cloud Save Clobber**: When a player plays offline on a handheld and later launches on desktop, naive timestamp-only cloud sync can overwrite newer local progress with an older server snapshot.
- **Low-Disk-Space Silent Save Failure**: Calling save writes without checking disk quota or handling I/O exceptions displays a reassuring "Saved!" icon even though zero bytes were persisted.
- **Audio Device Hot-Swap**: Unplugging Bluetooth headphones mid-session without handling output-device change events leaves the client permanently muted or crashes the audio thread.
- **Shader Compilation First-Encounter Stutter**: Compiling shaders lazily on the first frame an effect appears causes massive hitching in combat; pre-warm/cache pipelines during loading screens.

## Personas
- **Player**: Expects smooth frame pacing, zero lost save files after crashes, clean non-clipping audio, and safe auto-pausing when interrupted.
- **Engine / Performance Engineer**: Tracks frame-time percentiles (`p95`/`p99`), GC allocation rates, object pool sizes, and shader pre-warming coverage.
- **QA / Stability Tester**: Runs power-kill save tests, high-load combat soak tests, alt-tab/focus-loss drills, and audio stress tests.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When per-frame update loops allocate fresh objects or formatted strings, periodic garbage collection causes jarring frame hitches; pre-allocate reusable buffers and pool short-lived effects.
- When writing player progress straight over the live save file, any crash mid-flush destroys hours of gameplay; write to a temporary file, flush completely, and swap atomically while keeping one rolling backup copy.
- When rapid multi-hit events spawn unlimited copies of the same sound effect simultaneously, summed waveforms clip harshly; enforce a voice-count cap and slight cooldown per sound group.
- When single-player games ignore OS focus-loss events, background notifications or accidental task switches leave avatars taking lethal damage unattended; automatically pause simulation and mute looping SFX on blur.
- When save files omit a schema version header and migration path, patches that add or reorder fields crash on load or silently wipe returning players' inventories; embed an integer schema version and run tested forward migrations with a pre-migration backup.
- When cross-device cloud saves resolve conflicts solely by local wall-clock timestamps, skewed device clocks or offline play let an older snapshot clobber newer progress; track monotonic sequence counters or content hashes and prompt the player on divergent branches.
- When audio engines cache a single output device handle without subscribing to device-change events, unplugging Bluetooth headphones mid-session leaves the client permanently silent or crashes playback; rebind audio streams gracefully on hot-swap and surface a fallback device notice.
- When games compile graphics shaders lazily on the first frame an effect spawns, sudden combat stutters disrupt timing and player feel; pre-warm and cache shader pipelines during loading screens or title-screen idle frames.
- When save-game routines ignore disk-space errors or swallow I/O exceptions, the UI flashes a false saved confirmation while persisting zero bytes; surface explicit failure warnings, preserve the previous valid save, and verify non-empty checksummed output before committing.
