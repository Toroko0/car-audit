---
id: technology/hardware-and-robotics/iot-connectivity-and-ota
pillar: technology
subdomain: hardware-and-robotics
tags: [iot, ota, mqtt, battery-budget, fleet-management]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
