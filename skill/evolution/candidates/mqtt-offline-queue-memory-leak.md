# Candidate: MQTT Offline Queue Memory Leak
Target: playbooks/technology/hardware-and-robotics/_index.md
Rule: Configuring local MQTT IoT gateway clients to buffer telemetry messages in an un-bounded in-memory queue during internet outages triggers out-of-memory crashes. Fix: Enable disk-backed persistent storage queues with strict maximum message retention limits (max_queued_messages=1000) on edge gateways.
Source Context: writing an MQTT edge gateway client for remote environmental monitoring sensors.
Evidence: The gateway crashes and reboots after 6 hours of internet disruption because 500,000 buffered telemetry messages consume all available RAM.
