# Candidate: Embedded DMA Buffer Missing Cache Maintenance
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Accessing DMA receive buffers on CPUs with data caching without invalidating cache lines reads stale memory instead of freshly arrived peripheral bytes. Align DMA buffers to cache lines and flush or invalidate explicitly.
Source Context: Embedded microcontroller DMA driver development
Evidence: SPI sensor frames appear corrupted intermittently only after enabling L1 data cache.
