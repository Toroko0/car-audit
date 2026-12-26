# Candidate: AGP 9 Optimization Block Detection and npm Build-Plugin Misclassification

Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Audit AGP 9 `optimization { enable = true; packageScope = ... }` alongside legacy `isMinifyEnabled = true` when checking release shrinking/signing, and flag build-only tools (e.g., bundler and CSS plugins) placed in `dependencies` instead of `devDependencies` because they inflate production `npm audit` exposure.
Source Context: Hybrid Android + Vite/TypeScript repository with Gradle-invoked web asset bundling.
Evidence: `vite`, `@vitejs/plugin-react`, and `@tailwindcss/vite` resided in `dependencies`, causing `prod: 207` vs `dev: 2` audit classification and surfacing dev-server advisories as production dependencies until moved to `devDependencies`.
