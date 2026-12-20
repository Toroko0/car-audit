# Candidate: Kubernetes ConfigMap subPath mount blocks automatic updates

Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Mounting a Kubernetes `ConfigMap` or `Secret` using `volumeMounts[].subPath` prevents `kubelet` from updating the mounted file when the `ConfigMap` changes. Mount the parent directory without `subPath` when live config reloads are required.
Source Context: Kubernetes pod mounting a single configuration file into an existing directory
Evidence: Kubernetes documentation explicitly notes that containers using a `ConfigMap` as a `subPath` volume mount will not receive `ConfigMap` updates.
