---
id: technology/software/infra-and-sre/automated-testing-and-qa
pillar: technology
subdomain: software
tags: [testing, qa, playwright, pytest, ci]
file_types: ["*.test.*", "*.spec.*", "test_*.py", "*_test.go", "playwright.config.*", "vitest.config.*", "jest.config.*"]
---
# Domain Playbook: Automated Testing & QA

*Covers: Unit/integration/E2E test suites, test isolation and determinism, mocking boundaries, contract/snapshot tests, coverage theater, and flaky test elimination.*

## Map

- **Test Pyramid & Cost Surface**: Fast deterministic unit tests -> isolated integration tests (DB/containers) -> critical-path E2E browser/API tests.
- **Isolation & State Boundary**: Per-test DB transactions/schemas, ephemeral ports, temp directories, and clock/RNG seeding.
- **Mocking & Contract Boundary**: In-memory fakes vs wire-level mocks (`msw`/`wiremock`) vs real dependencies; schema parity between mocks and production.
- **CI Signal & Flake Control**: Parallel sharding, deterministic timeouts, artifact capture (traces/screenshots on failure), and zero `sleep()` synchronization.

## Simulate

- **Clean-Room & Randomized Order Run**: Execute the full suite twice with randomized test order (`--randomize` / `pytest-randomly`) and `--runInBand` vs parallel workers; flag any order-dependent or shared-state failure.
- **Time-Zone & DST Boundary Test**: Run suite under `TZ=UTC` and `TZ=America/Los_Angeles` on leap-day / DST transition timestamps; expose hardcoded local-time assumptions.
- **Mock-vs-Real Drift Check**: Compare mocked API/DB fixtures against current OpenAPI/SQL schemas; flag mocks returning outdated fields or skipping error codes (`429`, `503`).
- **Mutation / Negative Control Sanity**: Temporarily invert a critical assertion or introduce an off-by-one bug; verify the test suite actually fails (catching `expect(true).toBe(true)` or swallowed async rejections).

## Typical Failures

| Anti-Pattern | Trigger / Symptom | Failure Mode |
| :--- | :--- | :--- |
| **Fixed `sleep(500)` Synchronization** | Replacing condition polling with arbitrary sleeps | Flaky CI failures under runner CPU load; slow suites |
| **Shared Mutable DB/Global State** | Tests reuse hardcoded IDs or skip cleanup on failure | Passing locally, failing randomly in parallel CI |
| **Over-Mocking Everything** | Mocking the exact function/ORM being tested | 100% coverage with 0% confidence; production SQL/API breaks |
| **Swallowed Async Assertions** | Missing `await` on `expect(...).rejects` or callback errors | Test passes green even when the assertion never ran |
| **E2E Retries Masking Real Bugs** | Setting `retries: 5` on Playwright/Cypress to hide races | Intermittent prod race conditions ship unblocked |

## Edge Cases

- **Wall-Clock Midnight & Month-End Flakes**: Tests using `new Date()` near `23:59 UTC` or `Jan 31 + 1 month` fail once a month/day unless clocks are injected.
- **Port Collisions in Parallel Workers**: Binding fixed port `8080` across parallel test workers causes `EADDRINUSE`; always bind port `0`.
- **Snapshot Bloat & Rubber-Stamping**: Huge UI/JSON snapshots get blindly updated with `-u` without reviewing regressions.
- **Unclosed Timers & DB Pools**: Leaked `setInterval` or connection pools hang Jest/Node processes or force `--forceExit` masking real leaks.

## Personas

- **Flaky-Test Whack-a-Moler**: Re-runs failed CI jobs 3 times instead of fixing shared state or `sleep()` races.
- **100%-Coverage Gamer**: Writes tautological unit tests with mocked DBs and no failure-path assertions.
- **Parallel CI Runner**: Executes 8 shards concurrently on a constrained container with `TZ=UTC` and ephemeral ports.
- **Mutation Skeptic**: Breaks production business logic on purpose to prove tests actually catch regressions.

## Line-Level & Implementation Checks

- **Zero arbitrary sleeps**: Flag `time.sleep(`, `Thread.sleep(`, `waitForTimeout(`, and `setTimeout` used for synchronization; require condition polling (`waitFor`, `expect().toBeVisible()`).
- **Async assertion completeness**: Verify every async test `await`s promises/futures and asserts error paths (`rejects.toThrow`, `pytest.raises`) rather than bare `try/catch` that passes on no-throw.
- **Isolated fixtures & clean teardown**: Confirm tests use `tmp_path` / ephemeral ports / per-test DB rollback and clean up resources in `afterEach`/`finally`.
- **No skipped/focused tests committed**: Flag `.only(`, `it.skip(`, `@pytest.mark.skip` without linked issue, or `continue-on-error: true` on test steps.

## Verification Commands

- `npm test 2>/dev/null || pytest -q 2>/dev/null || go test ./...` — executes unit and integration test suites.
- `rg -n "\.only\(|waitForTimeout\(|time\.sleep\(" tests/ evals/ 2>/dev/null || true` — scans test suites for focused tests and brittle sleep synchronization.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Integration Test Teardown Omission**: Explicitly reset mock timers and clear stubbed network interceptors in `afterEach` test cleanup hooks to prevent test state leakage across test suites.
- **Playwright networkidle Flakes on Pages With Polling or Analytics**: Using `waitForLoadState('networkidle')` in Playwright tests causes intermittent timeouts on pages that open WebSockets, SSE streams, or periodic analytics beacons. Assert on specific DOM locators or `waitForResponse()` for the target API call instead.
- **Node.js require cache ignores test process.env overrides**: Mutating `process.env` in a Node.js test after a module that reads `process.env` at top-level import time has been loaded has no effect because `require` caches exports on first load. Read environment variables lazily inside functions or reset the module cache between tests.
- **Flaky Test Synchronization Prevention**: Flaky UI test assertions without explicit synchronization cause false-positive build failures; enforce deterministic polling primitives.
- **Mock Over Specification Fragility**: Verifying internal private method invocation sequences in unit mocks tightly couples tests to implementation details, causing tests to break during harmless refactoring. Fix: Mock only boundary network or database dependencies and verify state or return values rather than internal execution order.
- **Flaky Test Retries Masking Race Condition**: Avoid configuring blanket CI test retry plugins as a substitute for fixing root-cause non-deterministic timing and concurrency bugs in integration tests.
- Mutating shared static singletons or in-memory caches inside unit tests without teardown cleanup leaks state into subsequent test suites, causing non-deterministic test failures. Fix: Reset all singleton states in @AfterEach or @After teardown blocks or use dependency injection to isolate test instances.
- Configuring CI pipelines to retry failing tests automatically until green without quarantining or tracking flake frequency suppresses genuine race conditions and timing regressions until they hit production. Alert on retry-pass rates and triage every flaky test with an explicit owner.
- When tests snapshot large UI or payload trees, unrelated formatting edits trigger noisy diffs that reviewers blindly regenerate; assert targeted semantic invariants or keep snapshots small and cohesive.
- Writing date-math tests against real current system time introduces intermittent failures near midnight, DST jumps, or month-ends. Inject a controllable fake clock across time-sensitive unit tests.
- Asserting exact equality on IEEE 754 floating-point test results causes brittle failures across CPU architectures or minor rounding differences. Use approximate equality assertions with an explicit tolerance epsilon sized to the domain precision requirement.
- Running automated tests solely under the default UTC container timezone misses off-by-one-hour bugs triggered by daylight-saving transitions and local offsets. Execute date-sensitive suites across explicit UTC and non-UTC timezone configurations with fixed clock inputs.
