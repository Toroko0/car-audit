# Candidate: VLAN Trunk MTU Mismatch Silently Drops Jumbo Frame Traffic
Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Enabling MTU 9000 jumbo frames on host NICs while leaving an intermediate switch trunk port at MTU 1500 lets small ICMP pings succeed while large TCP or storage packets drop silently. Audit end-to-end MTU across every switch hop and test with do-not-fragment large pings.
Source Context: Local virtualization cluster running iSCSI or NFS storage over VLAN trunks
Evidence: Storage mounts hang during bulk reads even though standard 64-byte pings pass with zero loss across the VLAN interface.
