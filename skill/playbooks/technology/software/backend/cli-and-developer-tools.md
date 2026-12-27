---
id: technology/software/backend/cli-and-developer-tools
pillar: technology
subdomain: software
tags: [cli, dx, exit-codes, tty, packaging]
file_types: ["*.py", "*.ts", "*.js", "*.go", "*.rs", "*.sh", "Makefile"]
---
# Domain Playbook: CLI & Developer Tools

*Covers: Command-line interfaces, SDKs, build/lint tools, argument parsing, stdout/stderr separation, interactive vs CI modes, and cross-OS behavior.*

## Map
- **Invocation surface**: Subcommands, positional args, flags, env vars, config files, and explicit precedence (`CLI flag > env var > project config > user config > default`).
- **Stream & exit contract**: Machine-readable output on `stdout`, diagnostics/spinners/errors on `stderr`, and semantic exit codes (`0` ok, `1` runtime/check fail, `2` usage/invalid args).
- **TTY vs non-TTY mode**: Interactive prompts, ANSI colors, and progress bars disabled automatically when `!stdout.isTTY` or `CI=true` or `NO_COLOR` is set.
- **Filesystem & path layer**: CWD resolution, symlink handling, atomic temp-file + rename writes, and Windows/POSIX separator portability.
- **Distribution & upgrade**: Node/Python/Go binary packaging, `PATH` shims, lockfiles, and backward-compatible CLI flags.

## Simulate
- **Pipe & CI simulation**: Run the CLI piped (`cmd --json | jq .` and `CI=true cmd < /dev/null`); verify zero ANSI escape codes in `stdout`, zero hanging interactive prompts, and clean non-zero exit on failure.
- **Interrupted write trace**: Simulate `SIGINT` (`Ctrl-C`) or disk-full mid-write; confirm writes go to a temp file in the target directory and `rename()` atomically rather than truncating the user's config file to 0 bytes.
- **Cross-OS path & line-ending check**: Test regexes and file walkers against `\r\n` (CRLF), spaces in paths (`C:\Program Files\...`), and `path.sep` (`\` vs `/`).
- **Zero-install / clean-env run**: Run in a clean directory with no config file, no network, and missing optional tools; verify actionable error message naming the exact flag, file, or prerequisite missing.
- **Exit code & `--help` contract**: Verify invalid flags exit `2` (never `0`), `--version` and `--help` exit `0`, and `--dry-run` performs zero mutations.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Mixing logs into `stdout` | Progress spinner or warning printed to `stdout` | Breaks `cmd --json | jq` and downstream CI scripts |
| Hanging on stdin prompt in CI | Missing `--yes`/`--non-interactive` fallback | CI pipeline hangs until 60-minute job timeout |
| Swallowing errors with exit `0` | Exception caught and logged without `process.exit(1)` | CI reports green pass despite failed build/lint/deploy |
| Hardcoded `/` paths or `\n` splits | Run on Windows PowerShell or CRLF files | Regex misses frontmatter; path joins fail silently |
| In-place file truncation on write | Crash or Ctrl-C during `writeFileSync` | User's config/state file wiped to 0 bytes |
| Ambiguous flag precedence | Env var silently overrides explicit CLI flag | Operator runs `--dry-run` or `--target` and hits wrong env |
| Unbounded recursive directory walk | CLI traverses `node_modules` or `.git` | Minutes-long stalls, OOM, or false-positive file matches |

## Edge Cases
- **Arguments starting with `-` or spaces**: Filenames with spaces or leading dashes break unquoted shell templates and naive `argv` parsers; support `--` end-of-options marker.
- **Ctrl-C cleanup of child processes/temp dirs**: Trap `SIGINT`/`SIGTERM` to kill spawned subprocesses and remove temp files before exiting (`130`/`143`).
- **Secret exposure in `ps` / shell history**: Never require secrets solely as `--token=xyz` CLI flags; accept `ENV_VAR` or `--token-stdin` / file path.
- **Unicode & narrow terminals**: Wrap/truncate tables cleanly or provide `--plain`/`--json` so 80-col terminals don't scramble output.
- **Stale cache / global vs local binary mismatch**: Print resolved binary version and active config path in `--verbose` or `doctor` output.

## Personas
- **Headless CI Runner**: Executes with `CI=true`, no TTY, `/dev/null` on stdin, strict `set -e`, and pipes `stdout` to a JSON parser.
- **Windows Developer**: Runs from a directory containing spaces (`My Projects`), CRLF line endings, and PowerShell 5.1.
- **Impatient Ctrl-C User**: Hits `Ctrl-C` 200ms into a config migration expecting zero corrupted files or orphaned lockfiles.
- **Scripted Automation Caller**: Relies on stable exit codes (`0` vs `1` vs `2`) and `--json` schema across minor versions.

## Line-Level & Implementation Checks
- **Stream separation (`stdout` vs `stderr`)**: Verify machine-readable output (`--json`, primary results) writes to `stdout`, while logs, warnings, and spinners write strictly to `stderr` (`console.error` / `sys.stderr`).
- **Atomic file writes & handle cleanup**: Check config/state writes write to a sibling `.tmp` file, `fsync`/`flush`, and `rename()`/`os.replace()` atomically; wrap file/socket opens in `with` / `try...finally` / `defer`.
- **Safe subprocess & path handling**: Confirm `subprocess.run([...], check=True)` avoids `shell=True`, handles `SIGINT`/`SIGTERM` child cleanup, and normalizes `\r\n` + `path.sep` across OSes.
- **Non-interactive CI & exit codes**: Verify prompts check `process.stdout.isTTY && !process.env.CI`, invalid args exit `2`, and caught errors never exit `0`.

## Verification Commands
- `pytest -q tests/cli/` / `npm test` / `cargo test` — runs piped `--json`, non-TTY CI, CRLF, and exit-code contract tests.
- `shellcheck *.sh` / `ruff check .` — validates shell/Python wrapper scripts for quoting and error-handling bugs.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Passing build secrets via `ARG` instead of `RUN --mount=type=secret` caches sensitive tokens in intermediate image layers -> Use BuildKit secret mounts.
- Running CI/CD checkout steps without recursive submodule initialization leaves submodules in detached HEAD states causing build script failures -> Execute `git submodule update --init --recursive` in release pipelines.
- Spawning worker goroutines without listening to `ctx.Done()` channels leaks background routines when parent HTTP requests cancel -> Pass `context.Context` to all worker loops.
- Piping a failing command into `tee` or `grep` in Bash without `set -o pipefail` returns exit code `0` from the downstream command, silently passing failed builds or tests. Enable `set -euo pipefail` at the top of scripts or check `PIPESTATUS`.
- When wrapping or spawning a child process from a CLI tool, stream the output via `spawn` rather than capturing it entirely in memory via `exec` to prevent `RangeError: maxBuffer exceeded` crashes on unexpectedly large outputs.
- Defining a Python function with a mutable default argument (`def f(items=[])`) evaluates the default once at function definition time and shares it across all calls. Default to `None` and allocate a fresh object inside the function body.
- Write CLI intermediate files to `os.tmpdir()` or another explicit temporary directory and clean them in `finally`; writing into the current working directory dirties user repositories and can fail on read-only mounts.
- **CLI Non Interactive Stdout Buffer Stall**: Relying on default stdout buffering when running CLI tools inside non-interactive pipes delays stream logs until buffer fills -> Explicitly flush stdout or check isatty to force line buffering mode.
- Never accept sensitive credentials (passwords, API keys) as command-line arguments (`argv`), because these arguments are globally visible to all users on the same multi-tenant host via the `ps` or `htop` process list. Use STDIN, a configuration file, or secure interactive prompts instead.
- Masking process signal exit codes by always returning exit status 1 prevents CI runners from distinguishing signals -> Return 128 plus signal number when CLI process terminates due to SIGINT or SIGTERM.
- Sanitize user input before printing to stdout in CLI tools. Avoid terminal escape sequence injection.
