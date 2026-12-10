---
id: technology/software/mobile/android-embedded-runtimes
pillar: technology
subdomain: mobile
title: Android Embedded Runtimes & Hybrid Bridges
tags:
  - chaquopy
  - jni
  - python
  - sandbox
  - security
file_types:
  - "*.py"
  - "*.whl"
  - "*.kts"
---

# Domain Playbook: Android Embedded Runtimes & Hybrid Bridges

*Covers: Security, lifecycle management, and architectural hardening for mobile apps embedding interpreted runtimes (such as Python via Chaquopy, JavaScript V8, or Lua) and JNI/Bridge layers.*

---

## Map
1. **Bridge Boundary & Marshaling**: Defines data conversion between native Java/Kotlin and guest runtimes (Python/JS). Prevents memory leaks and unmarshaled exception crashes.
2. **Dynamic Asset Provenance**: Manages downloading, unpacking, and loading of remote extension packages (wheels, scripts, bytecode).
3. **Sandbox & Privilege Separation**: Ensures guest scripts execute with restricted permissions, lacking direct access to private cryptographic keys or unsecured IPC channels.
4. **Lifecycle & Process Persistence**: Coordinates background execution, cancellation propagation, and safe resource cleanup during Android OS process death or configuration changes.

---

## Simulate
1. **Compromised Mirror / MITM Attack**: Simulate a compromised PyPI mirror or CDN serving a modified `.whl` package; verify SHA-256 hash validation rejects installation.
2. **Path Traversal (Zip Slip) Extraction**: Test malicious archive extractions containing `../` entries; verify canonical path checks throw `SecurityException`.
3. **Memory Pressure & Process Rebirth**: Simulate OS-initiated process death (`am kill`) while guest scripts are actively running; verify atomic state markers prevent startup crash loops.

---

## Typical Failures & Anti-Patterns
| Anti-Pattern | Trigger / Symptom | Failure Mode |
| :--- | :--- | :--- |
| **Unverified Wheel Installation** | Installing downloaded `.whl` files without SHA-256 checks | Remote code execution (RCE) via compromised package repositories. |
| **Path Traversal in Extractor** | Unzipping asset archives without canonical path validation | Overwriting core application binaries or private app databases. |
| **Non-Atomic Update Flag** | Marking update active before unzipping completes | App crash loops on startup if network drops mid-extraction. |
| **Leaked JNI Global References** | Retaining global refs across native-to-managed callback loops | Out-of-memory crashes (`JNI local/global reference table overflow`). |

---

## Edge Cases
* **Coroutines Cancellation Interruption**: Guest runtime calls suspended in IO must respect Kotlin `Job` cancellation without leaving orphaned file locks or half-written temporary files.
* **ProGuard Obfuscation of Bridge Signatures**: Aggressive minification stripping methods called across the JNI/Python bridge (`-keep` rule omission).

---

## Personas
1. **Novice Integrator**: Adds third-party Python packages without locking down network permissions or verifying checksums.
2. **Adversarial Attacker**: Exploits loose URL validation or unverified package downloads to inject malicious scripts into the sandbox.

---

## Learned Edge Cases
* Always wrap multi-file extractions in `use {}` blocks and perform atomic `File.renameTo()` for active version pointers.
* Ensure JNI callback objects passed to guest runtimes are explicitly preserved via ProGuard `-keep` rules to prevent `NoSuchMethodError`.

---

## Line-Level & Implementation Checks
1. **SHA-256 Verification**: Ensure download validation checks digest equality before unzipping.
2. **Canonical Path Guard**: Validate `targetCanonicalPath + File.separator` before writing extracted files.
3. **ProGuard Keep Rules**: Verify explicit `-keep` directives for all classes interacting across JNI or script bridges.

---

## Verification Commands
```bash
# Verify ProGuard keep rules cover bridge entry points
rg -n "-keep class" app/proguard-rules.pro

# Scan Gradle configuration for secure repository and packaging flags
rg -n "chaquopy|packaging" app/build.gradle.kts
```
