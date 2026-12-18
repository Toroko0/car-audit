# Candidate: Missing .dockerignore copies host native binaries into container

Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Running `COPY . .` in a Dockerfile without excluding `node_modules` or `venv` in `.dockerignore` copies host OS native addons into the Linux container, causing `invalid ELF header` or `Exec format error`. Add `node_modules` and `venv` to `.dockerignore`.
Source Context: Container image build for a Node.js or Python service with native extensions
Evidence: Host-compiled binaries for macOS or Windows are ABI-incompatible with Linux containers when copied via `COPY . .`.
