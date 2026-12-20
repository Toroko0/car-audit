# Candidate: Raft Log Compaction Follower Lag
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Executing Raft consensus log compaction (snapshotting) before slow follower nodes have caught up forces full snapshot transfers over the network instead of lightweight log deltas. Fix: Configure log retention thresholds (max-log-entries-retained) to keep a buffer of committed log entries past the snapshot index.
Source Context: operating a distributed consensus key-value cluster (like etcd or Consul).
Evidence: A temporary network partition causes 2 follower nodes to fall slightly behind, triggering 10GB full snapshot transfers that saturate cluster network bandwidth.
