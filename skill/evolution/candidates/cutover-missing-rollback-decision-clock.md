# Candidate: System Cutovers Missing Explicit Rollback Go-No-Go Timestamps
Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Define a hard go-no-go rollback checkpoint timestamp in every maintenance window before beginning irreversible schema or DNS cutovers. Open-ended troubleshooting drags outages past agreed windows until teams lose daylight to restore the legacy system safely.
Source Context: Weekend platform cutover lacking a pre-agreed abort deadline for failed verification checks
Evidence: Engineers kept patching a stalled migration for four extra hours, leaving insufficient time to reverse data changes before Monday traffic; enforcing a fixed halfway abort clock protected recovery time in subsequent migrations.
