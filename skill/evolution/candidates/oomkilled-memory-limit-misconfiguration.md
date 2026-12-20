# Candidate: OOMKilled Memory Limit Misconfiguration
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Setting a container memory limit equal to the JVM maximum heap size (-Xmx) causes Linux kernel OOMKilled crashes because it excludes off-heap native memory overhead. Fix: Configure container memory limits at least 25% higher than the maximum JVM heap size to accommodate Metaspace and thread stacks.
Source Context: configuring Kubernetes pod resource limits for a Spring Boot microservice.
Evidence: Kubernetes repeatedly terminates the application pod with exit code 137 (OOMKilled) even though heap usage metrics remain below 80%.
