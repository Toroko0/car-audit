# Candidate: Dockerfile shell-form CMD blocks SIGTERM graceful shutdown

Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Using shell form `CMD app` instead of exec form `CMD ["app"]` in a Dockerfile runs `/bin/sh -c` as PID 1, which does not forward `SIGTERM` to the application and forces a `SIGKILL` after the grace period. Use exec form or `tini` as PID 1.
Source Context: Containerized web server handling rolling deployments or pod termination
Evidence: Docker documentation notes that shell form invokes `/bin/sh -c`, causing `docker stop` and Kubernetes `SIGTERM` signals to be ignored by the child process.
