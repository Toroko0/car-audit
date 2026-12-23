# Candidate: R8 Rule Disabling Optimization Splits Over Multi-DEX Threshold

Target: playbooks/technology/software/mobile/proguard-r8-rules.md
Rule: Applying broad package-wide keep rules prevents R8 from shrinking unused transitive dependencies, pushing legacy single-DEX or tight main-DEX builds over the 65536 method reference boundary and breaking app startup. Scope keep rules strictly to annotated entrypoints and inspect method counts in the generated mapping report.
Source Context: Android release build using R8 shrinking near the DEX method reference ceiling.
Evidence: Overly broad wildcard keep rules preserve thousands of unreachable library methods, crossing the 65536 reference limit during DEX compilation.
