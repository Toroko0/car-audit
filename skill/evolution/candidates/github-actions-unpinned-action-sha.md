# Candidate: Workflow Unpinned Action SHA
Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Pin all workflow third-party action references to immutable full-length commit SHAs instead of floating mutable version tags to prevent supply-chain code injection.
Source Context: Pipeline workflow definition files in source control
Evidence: A third-party pipeline action was compromised when an attacker took over a floating version tag and injected credential-stealing steps into downstream repository builds.
