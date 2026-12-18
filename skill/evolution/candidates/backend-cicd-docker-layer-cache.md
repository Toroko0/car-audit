# Candidate: Inefficient Docker Layer Caching
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Order Dockerfile instructions from least-frequently changed (dependencies) to most-frequently changed (source code) to maximize layer caching.
Source Context: Container image build step
Evidence: The build took 10 minutes every time because `COPY . .` was executed before `npm install`, invalidating the cache immediately.
