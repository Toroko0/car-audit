# Candidate: Parallel Test Suite Port Collision Cliff

Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Binding parallel integration test servers to hardcoded or leaked ports triggers intermittent address-in-use failures once concurrent workers saturate local ephemeral ranges. Bind test listeners to port zero for dynamic allocation and close handles in teardown.
Source Context: parallel automated integration testing with local HTTP servers
Evidence: Networking runtime documentation specifies dynamic port zero binding to prevent port collisions across concurrent server instances.
