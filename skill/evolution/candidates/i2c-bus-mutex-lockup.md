# Candidate: I2C Bus Mutex Lockup
Target: playbooks/technology/hardware-and-robotics/_index.md
Rule: Polling multiple I2C sensors simultaneously across different freeRTOS tasks without a hardware mutex causes clock stretching collisions and permanently locks the SDA line low. Fix: Wrap all I2C read/write transactions in a global Mutex or semaphore to enforce serial bus access.
Source Context: reading temperature and IMU data concurrently on an ESP32 microcontroller.
Evidence: The device freezes randomly after several hours because the I2C peripheral state machine is stalled waiting for an ACK.
