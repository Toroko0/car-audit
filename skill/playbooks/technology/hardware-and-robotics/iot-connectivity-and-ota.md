---
id: technology/hardware-and-robotics/iot-connectivity-and-ota
pillar: technology
subdomain: hardware-and-robotics
tags: [iot, ota, mqtt, battery-budget, fleet-management]
file_types: ["*.c", "*.cpp", "*.rs", "*.json", "*.bin"]
---
# Domain Playbook: IoT Connectivity and OTA

*Covers: A/B atomic OTA updates, signature verification, rollback protection, intermittent connectivity, backoff storms, and battery math.*

## Map
- **Flash Partition & Bootloader**: Map immutable primary bootloader, Slot A / Slot B app partitions, scratch/config NVS, and anti-rollback fuses.
- **Cryptographic Trust Chain**: Verify signed firmware images (ECDSA/Ed25519), per-device TLS/mTLS certs, and cert rotation path before expiry.
- **Connectivity & Retry State Machine**: Trace Wi-Fi/BLE/LTE/LoRa connect, MQTT QoS/keepalive, jittered exponential backoff, and offline ring buffer.
- **Rollout & Staged Canary Plan**: Map cohort rings (1% lab -> 5% canary -> 25% -> 100%) and automated health abort gates.
- **Power & Duty-Cycle Profile**: Document sleep current, active TX current, wake frequency, and battery chemistry derating over temperature.

## Simulate
- **Battery Life Math**: Compute `I_avg = (I_sleep * t_sleep + I_rx * t_rx + I_tx * t_tx) / T_cycle`; verify `Battery_mAh * 0.8_derating / I_avg >= target_months`. One 30s reconnect loop per hour can cut 3-year battery life to 3 weeks!
- **Mid-OTA Power Pull Test**: Cut device power at 10%, 50%, and 99% flash write, and again before post-boot health confirmation; bootloader must auto-revert to previous valid slot.
- **Thundering Herd Backoff Sizing**: Simulate 10,000 devices losing broker/AP simultaneously; without full-jitter exponential backoff (`rand(0, min(cap, base * 2^attempt))`), reconnect flood melts broker.
- **Signature & Downgrade Rejection**: Flash corrupted bit-flip image and older signed v1.0 image onto v1.2 device; bootloader must reject both.
- **Offline Buffer & Clock Skew**: Disconnect device for 72h; verify flash wear-leveling ring buffer preserves critical telemetry without bricking NVS or dropping unsynced timestamps.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Single-slot in-place OTA | Overwriting active flash directly from cloud stream | Power drop or Wi-Fi glitch permanently bricks remote fleet |
| Auto-confirm boot without self-test | New firmware marks slot valid in `main()` line 1 | Buggy firmware boots, crashes before connecting, never rolls back |
| Shared static API key in firmware | Single hardcoded secret extracted from 1 device binary | Attacker spoofs or hijacks entire deployed fleet |
| Deterministic retry interval | `retry_every(5s)` across 50,000 IoT nodes | Synchronized reconnect storm keeps servers down indefinitely |
| Unbounded MQTT/HTTP retry on dead cell | Modem stays at 400mA TX searching for signal for 6 hours | Drains primary battery cell dead in days during outage |
| Flash NVS write on every sensor tick | Writing config/counter to flash every 10s | Exceeds 100K erase cycles in ~11 days, corrupting storage |

## Edge Cases
- **Bootloader vs app schema mismatch**: v2 firmware migrates NVS schema, crashes, rolls back to v1 firmware which cannot parse v2 NVS.
- **Certificate expiry brick**: Device clocks reset to 1970 on battery swap, failing TLS cert date validation so device can never reach NTP or OTA server.
- **Cellular/LoRaWAN payload MTU overflow**: Firmware adds 10-byte telemetry field exceeding LoRa DR0 51-byte payload limit, silently dropping packets.
- **Flash write stalls RTOS/BLE stack**: Internal flash page erase stalls CPU for 50-100ms, dropping BLE supervision timeout.

## Personas
- **Power-Cord Puller**: Unplugs the device randomly during OTA download, flash swap, and first-boot verification.
- **Fleet Storm Simulator**: Restarts the MQTT broker with 10,000 simulated clients connected to expose missing jitter.
- **Expired-Cert Time-Traveler**: Sets RTC to 1970-01-01 or 2038-01-20 to test TLS + OTA recovery bootstrap.
- **Cold-Climate Battery Skeptic**: Derates Li-SOCl2 / LiPo capacity by 35% at -20C and measures peak modem TX brownout dips.

## Line-Level & Implementation Checks
- **Signature & anti-rollback verification before slot swap**: Check OTA updater verifies cryptographic signature (ECDSA/Ed25519) over the entire image *and* checks `new_version > current_rollback_counter` before marking the inactive slot bootable.
- **Post-boot self-test before confirm**: Verify `esp_ota_mark_app_valid_cancel_rollback()` (or slot-confirm call) executes *only after* network/MQTT connect and health check pass, never at line 1 of `main()`.
- **Full-jitter backoff & retry cap**: Check reconnect loops compute `delay = random(0, min(max_delay, base * 2^attempt))` and enter deep-sleep backoff on prolonged outage instead of spinning at 400mA TX.
- **Flash wear-leveling guard**: Confirm sensor/state persistence batches writes or uses wear-leveled NVS/ring buffers rather than writing raw flash pages on every loop tick.

## Verification Commands
- `pytest -q tests/ota/` — runs signature-tamper, downgrade-rejection, and jittered-backoff unit tests.
- `cppcheck --enable=warning src/` / `cargo test` — validates firmware OTA state-machine and partition-parser safety.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **IoT MQTT QoS 0 Drops Critical Events During Cellular Handoffs**: Publishing critical device alerts or state transitions over MQTT with `QoS 0` silently loses messages whenever cellular or Wi-Fi links briefly drop. Use `QoS 1` with an offline flash ring-buffer for critical telemetry.
- With bootloader application rollback enabled, run boot self-tests whenever the running partition state is `ESP_OTA_IMG_PENDING_VERIFY` and call `esp_ota_mark_app_valid_cancel_rollback()` only after critical checks pass; omitting confirmation causes silent rollback on the next reboot or power loss.
- **IoT Device Without RTC or NTP Sync Fails TLS Certificate Checks**: Booting an IoT MCU without a battery-backed RTC or pre-TLS NTP time sync leaves the system clock at `1970-01-01`, causing all TLS `notBefore` certificate checks to fail. Sync time via SNTP before opening TLS connections.
- Deploying smart sensors publishing to anonymous plaintext MQTT port 1883 lets any host on the local network sniff telemetry or inject spoofed actuator commands. Enable TLS on port 8883 with unique per-device client credentials and topic-scoped ACL rules.
- Flashing identical pre-shared TLS or MQTT credentials across all shipped IoT units allows a single extracted device key to impersonate or intercept the entire fleet. Provision unique per-device certificates during manufacturing and enforce revocation support in the broker.
- Use collision-resistant SHA-256 digests paired with asymmetric digital signatures when authenticating OTA firmware images inside embedded bootloaders. Legacy checksums like CRC32 or MD5 detect accidental corruption only—not tampering.
- Enforce cryptographic firmware signature verification inside the immutable bootloader before booting any downloaded OTA image. Unverified binaries allow compromised update servers or local tampering to install persistent malicious firmware.
- For remote IoT deployments, use dual-bank A-B firmware partitions with a bootloader trial-boot counter and automatic rollback. In-place single-slot flashing leaves devices unrecoverable if power drops or a corrupt image boots without verifying network connectivity.
- Point embedded IoT firmware at versioned DNS hostnames rather than hardcoded raw IP addresses inside flash memory. Hardcoded IPs permanently strand deployed fleets whenever cloud load balancers or regions rotate.
- Pinning a single short-lived leaf TLS certificate inside device firmware bricks fleet connectivity the day that server certificate rotates; trust a root CA bundle with dual-root rotation support and OTA certificate update hooks.
