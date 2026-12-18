# Candidate: BLE Default MTU Size Truncation
Target: playbooks/technology/software/mobile/android.md
Rule: Transmitting large sensor data packets over Bluetooth Low Energy (BLE) without negotiating an expanded Attribue Protocol (ATT) MTU size truncates payloads to the default 23 bytes. Fix: Request a higher MTU size (equestMtu(512)) immediately upon BLE connection establishment before initiating GATT data transfers.
Source Context: streaming continuous ECG sensor data over BLE from a chest strap.
Evidence: Health data streams crash with parsing errors because high-resolution ECG packets are silently truncated at byte 23.
