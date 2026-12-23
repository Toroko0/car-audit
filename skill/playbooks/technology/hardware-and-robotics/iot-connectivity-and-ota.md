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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Hardcoded Leaf TLS Pinning Bricking IoT Fleet**: Hardcoding a short-lived leaf or intermediate TLS certificate in embedded flash without an OTA trust-store update path severs cloud connectivity upon certificate rotation. Pin a long-lived root CA bundle and include trust-store updates in OTA payloads.
- **Cellular IoT PSM Deep Sleep Drops Server-Initiated Downlinks**: Enabling LTE-M/NB-IoT Power Saving Mode (PSM) with multi-hour sleep intervals makes devices unreachable for server-initiated commands until their next uplink wake-up. Queue downlink commands in the broker/shadow and deliver them on the device's next check-in window.
- **IoT Devices Sharing Static Default Factory Credentials**: Shipping connected hardware fleets with one shared hardcoded password or symmetric key lets compromise of a single unit expose every deployed device over the network. Provision unique per-device certificates during manufacturing and rotate credentials via authenticated OTA channels.
- **IoT MQTT QoS 0 Drops Critical Events During Cellular Handoffs**: Publishing critical device alerts or state transitions over MQTT with `QoS 0` silently loses messages whenever cellular or Wi-Fi links briefly drop. Use `QoS 1` with an offline flash ring-buffer for critical telemetry.
- **Add Exponential Backoff and Jitter to IoT Reconnects**: Apply truncated exponential backoff with randomized jitter to MQTT and HTTPS reconnect loops rather than retrying on a fixed interval, because synchronized fleet reconnects after a broker or cellular outage create a thundering herd that prolongs downtime.
- **IoT Device Without RTC or NTP Sync Fails TLS Certificate Checks**: Booting an IoT MCU without a battery-backed RTC or pre-TLS NTP time sync leaves the system clock at `1970-01-01`, causing all TLS `notBefore` certificate checks to fail. Sync time via SNTP before opening TLS connections.
- **Single-Bank OTA Firmware Update Bricks on Brownout**: Overwriting the active firmware image in place during over-the-air updates leaves devices unbootable if power drops or flash write fails mid-transfer. Use dual-bank A/B partitions with atomic bootloader swap and automatic rollback when the new image fails its self-test.
- **IoT Firmware Without Anti-Rollback Counter Allows Downgrade Exploits**: Deploying signed OTA firmware without incrementing a hardware monotonic security-version counter (eFuse) allows attackers with physical flash access to downgrade devices to an older signed image with known CVEs. Enforce anti-rollback security-version checks in the bootloader.
- **Single-Partition IoT OTA Update Bricks Devices on Power Loss**: Flashing an OTA firmware image directly over the active boot partition without an A/B dual-slot bootloader leaves devices permanently bricked if power drops mid-write. Use dual-slot A/B partitioning with automatic rollback on failed boot health checks.
- **IoT Bootloader Accepts Unsigned OTA Firmware Images**: Downloading OTA firmware over HTTPS without verifying an asymmetric cryptographic signature (ECDSA/Ed25519) in the bootloader allows compromised CDNs or local MITM proxies to flash arbitrary firmware. Enforce secure-boot signature verification before booting new images.
- **Provision Unique Per-Device Credentials for IoT Fleets**: Provision unique per-device X.509 certificates or hardware-backed keys (secure element or TPM) rather than flashing a shared static symmetric key or wildcard certificate across the fleet, because a single physical flash dump otherwise compromises every device.
- Hardcoding a short-lived server leaf certificate instead of a long-lived Root CA bundle in IoT device flash bricks the entire fleet's cloud connectivity when the server certificate rotates. Pin the Root CA bundle and support OTA CA rotation.
- Use dual-bank (A/B) flash partitioning with a bootloader watchdog rollback timer that requires explicit post-boot application health confirmation, because single-bank in-place updates or unconfirmed boots brick remote devices on power loss or regression.
- When an embedded device writes OTA firmware updates in-place over the active boot partition without A/B slots and a watchdog-verified rollback flag, power loss bricks deployed units; use dual-bank A/B partitions with automatic boot-health fallback.
- Streaming sensor readings directly over MQTT or HTTP with zero local ring buffer silently loses critical field telemetry whenever cellular towers drop temporarily. Persist timestamped batches to non-volatile flash ring buffers with backoff replay once connectivity returns.
- Pinning a single short-lived leaf TLS certificate inside device firmware bricks fleet connectivity the day that server certificate rotates; trust a root CA bundle with dual-root rotation support and OTA certificate update hooks.
- Flashing identical pre-shared TLS or MQTT credentials across all shipped IoT units allows a single extracted device key to impersonate or intercept the entire fleet. Provision unique per-device certificates during manufacturing and enforce revocation support in the broker.
- Point embedded IoT firmware at versioned DNS hostnames rather than hardcoded raw IP addresses inside flash memory. Hardcoded IPs permanently strand deployed fleets whenever cloud load balancers or regions rotate.
- Deploying smart sensors publishing to anonymous plaintext MQTT port 1883 lets any host on the local network sniff telemetry or inject spoofed actuator commands. Enable TLS on port 8883 with unique per-device client credentials and topic-scoped ACL rules.
- Writing over-the-air firmware updates in place onto the active flash slot bricks field devices if power drops or boot fails mid-update; maintain dual A-B image slots with atomic swap and automatic rollback if the new image fails health checks.
- Flashing a single active partition over the air without dual-bank A/B slots and boot-health rollback turns a dropped packet or bad config into a permanently bricked field unit. Use signed dual-bank updates with automatic watchdog rollback if the new image fails self-test.
- Stagger fleet-wide certificate rotations and reconnection backoffs with randomized jitter across IoT devices. Synchronized midnight expiry or fixed retry intervals saturate broker handshakes and keep devices offline in a self-inflicted storm.
- Configuring thousands of field sensors to reconnect on a fixed interval immediately after an MQTT broker restart triggers a thundering-herd storm that knocks the broker offline again; apply exponential backoff with randomized jitter on reconnects.
- Enforce cryptographic firmware signature verification inside the immutable bootloader before booting any downloaded OTA image. Unverified binaries allow compromised update servers or local tampering to install persistent malicious firmware.
- For remote IoT deployments, use dual-bank A-B firmware partitions with a bootloader trial-boot counter and automatic rollback. In-place single-slot flashing leaves devices unrecoverable if power drops or a corrupt image boots without verifying network connectivity.
- Use collision-resistant SHA-256 digests paired with asymmetric digital signatures when authenticating OTA firmware images inside embedded bootloaders. Legacy checksums like CRC32 or MD5 detect accidental corruption only—not tampering.

- With bootloader application rollback enabled, run boot self-tests whenever the running partition state is `ESP_OTA_IMG_PENDING_VERIFY` and call `esp_ota_mark_app_valid_cancel_rollback()` only after critical checks pass; omitting confirmation causes silent rollback on the next reboot or power loss.
