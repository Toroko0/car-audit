# Candidate: IndexedDB Blob In-Place Overwrite and In-Flight Prune Race

Target: playbooks/technology/software/frontend/browser-apis-and-storage.md
Rule: Never overwrite an existing IndexedDB blob key in place when snapshots or duplicated records can share the ID (mint immutable IDs on new uploads), and exclude in-flight blob IDs written before parent state commits from delayed orphan-blob pruning.
Source Context: Local-first personal finance web app storing attachment blobs in IndexedDB alongside rolling deep-cloned snapshots.
Evidence: Replacing an attachment on a duplicated record overwrote the shared blob ID in place (corrupting both the duplicate and snapshots), and a delayed orphan-prune timer firing during a multi-file async save deleted newly written blobs not yet referenced in active state.
