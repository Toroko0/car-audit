# Candidate: FileProvider Path Traversal
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Exposing the root directory <root-path path="/" /> in FileProvider XML configuration allows external apps to access private app data via directory traversal. Fix: Restrict <paths> to specific necessary subdirectories like <files-path> or <cache-path>.
Source Context: Setting up a FileProvider to share generated PDF reports or camera captures with other apps.
Evidence: A malicious app can construct a URI that resolves to /data/data/com.example.app/databases/ to steal private SQLite databases.
