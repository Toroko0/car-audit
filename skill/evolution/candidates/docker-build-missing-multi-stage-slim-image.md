# Candidate: Docker Build Missing Multi-Stage Slim Image
Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Shipping compiled applications inside full SDK builder images balloons container pull times and leaves compilers and build caches inside production containers; copy only runtime artifacts into a minimal distroless or slim final stage.
Source Context: Container image build pipeline optimization
Evidence: Switching to multi-stage builds cut image size by over seventy percent and sped up autoscaling cold pulls significantly.
