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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Unchecked ANSI Escape Sequences in Log Files**: Emitting ANSI color codes when stdout is redirected to non TTY pipes pollutes log files with raw escape sequences -> Check isatty or respect NO COLOR environment variable before rendering color codes.
- **Non-Atomic File Overwrite Interrupt Config Truncation**: Overwriting configuration files directly using open and write calls leaves zero-byte truncated files if the CLI process is interrupted mid-write. Write to a hidden temporary file in the target directory and execute an atomic rename.
- **Windows CRLF Line Ending Parser Tokenization Failure**: Splitting config files or stdin buffers strictly on \n leaves trailing \r carriage returns on Windows CRLF inputs, breaking string equality checks. Normalize line endings using regex before tokenizing lines.
- **CLI Developer Tool Interactive STDIN Deadlock**: Invoking external developer tool CLI subcommands in automated scripts without redirecting STDIN causes commands to hang indefinitely waiting for interactive user prompts. Pass non-interactive flags or attach null STDIN pipes.
- **Double Dash Positional Argument Parsing**: Failing to parse double dash delimiters in CLI tools causes positional arguments starting with hyphens to be parsed as options -> Stop flag parsing immediately when encountering standalone double dash.
- **CLI Configuration Precedence Flag Environment Variable Inversion**: Overriding explicit CLI flags with environment variables or config files violates standard configuration precedence contracts CLI flag > env var > config file. Enforce explicit precedence evaluation order in argument parsers.
- **Escape Untrusted Terminal Control Characters**: Escape or remove untrusted terminal control characters before displaying user-controlled text; ANSI cursor and color sequences can hide or falsify surrounding CLI output.
- **CLI Exit Code Zero Status Masking Lint Check Failure**: Exiting with status code 0 after printing linting or validation errors tricks CI pipelines into passing failing builds. Exit with code 1 for validation failures and code 2 for CLI usage errors.
- **CLI Glob Pattern Dotfile Involuntary File Matching Leak**: Matching project files with glob star patterns without explicit dotfile exclusions matches hidden files into deployment artifacts. Set dot false explicitly in CLI file discovery globs.
- **User Home Directory Config File Permission Denied Fallback**: Attempting to write CLI user configuration files to home directory in read-only container environments crashes the tool with EACCES permission denied errors. Fall back to XDG_CONFIG_HOME or system temporary directories.
- **NO_COLOR Environment Variable ANSI Color Code Suppression**: Printing ANSI color escape codes when NO_COLOR is set or when stdout is redirected to a file litters log files with raw escape characters. Disable ANSI styling when NO_COLOR environment variable is present or stdout is not a TTY.
- **CLI Non Interactive Stdout Buffer Stall**: Relying on default stdout buffering when running CLI tools inside non-interactive pipes delays stream logs until buffer fills -> Explicitly flush stdout or check isatty to force line buffering mode.
- Prompting for interactive user input when stdin is not a TTY or when CI=true causes CI automation pipelines to hang until execution timeouts. Detect TTY status and require explicit --non-interactive or --yes flags.
- Write CLI intermediate files to `os.tmpdir()` or another explicit temporary directory and clean them in `finally`; writing into the current working directory dirties user repositories and can fail on read-only mounts.
- Do not accept passwords or API keys as command-line flags because process listings and shell history can expose them; read secrets from a protected file, standard input, or a credential store.
- Logging raw process command line arguments in debug or crash reports exposes sensitive tokens passed via --token or --password flags. Redact sensitive flag values prior to logging CLI command lines.
- Failing to forward SIGINT and SIGTERM OS signals to spawned sub-processes leaves background child processes running after CLI termination. Register process signal listeners and kill child process groups explicitly.
- Masking process signal exit codes by always returning exit status 1 prevents CI runners from distinguishing signals -> Return 128 plus signal number when CLI process terminates due to SIGINT or SIGTERM.
- Animated CLI spinners updating progress with carriage returns generate thousands of cluttered duplicate log lines in CI execution logs. Disable animated spinners and fall back to periodic static log lines when CI=true.
- Emitting human-readable diagnostic logs or progress spinners to stdout corrupts machine-readable JSON pipelines when piped to parsers. Direct all progress spinners, warnings, and diagnostic logs exclusively to stderr.
- Following symbolic links without tracking visited inode realpaths in recursive file discovery tools causes infinite recursion loops. Track visited canonical file paths or require an explicit --follow-symlinks flag.
- Sanitize user input before printing to stdout in CLI tools. Avoid terminal escape sequence injection.
- Executing child process binary paths containing spaces without explicit quote encapsulation truncates the command path at the first space. Wrap binary paths in quotes or pass arguments as array lists to child process APIs.
- Passing Windows paths ending in backslashes before trailing double quotes escapes the ending quote and breaks CLI argument parsers. Normalize paths to forward slashes or strip trailing backslashes before quoting arguments.
- Piping a failing command into `tee` or `grep` in Bash without `set -o pipefail` returns exit code `0` from the downstream command, silently passing failed builds or tests. Enable `set -euo pipefail` at the top of scripts or check `PIPESTATUS`.
- Bash `set -e` (`errexit`) is ignored for any function or command invoked inside an `if` condition, `while` test, or `&&`/`||` list, allowing intermediate errors inside the function to pass silently. Check return codes explicitly instead of relying on `set -e` in conditionals.
- Strip or sanitize user-provided strings before rendering them to stdout in a terminal to prevent ANSI escape sequence injection attacks that can overwrite prior lines, obscure warnings, or spoof prompts.
- Initializing CLI developer configuration files containing credentials with default umask permissions exposes sensitive auth tokens to local unprivileged users; enforce strict user-only read permissions.
- Overwriting developer tool configuration files directly rather than using atomic temporary write-and-rename patterns truncates state files to zero bytes if the process receives SIGINT mid-write.
- Parsing project configuration files or template scripts without normalizing CRLF line endings causes string matching, regex validation, and script interpreter shebang execution to fail on Windows environments.
- Never accept sensitive credentials (passwords, API keys) as command-line arguments (`argv`), because these arguments are globally visible to all users on the same multi-tenant host via the `ps` or `htop` process list. Use STDIN, a configuration file, or secure interactive prompts instead.
- When building command-line developer tools, attempting to read interactive user prompts without checking TTY status causes non-interactive automated scripts to hang indefinitely; fallback to default flags when stdin is piped.
- Printing spinners, banners, or human-readable status messages to stdout when outputting JSON or piped data corrupts downstream parsers like jq. Emit machine-readable results exclusively on stdout and route diagnostics, warnings, and progress indicators to stderr while respecting non-TTY detection.
- Executing CLI subcommands within shell pipelines without pipefail configuration masks non-zero exit codes from failed upstream commands, causing continuous integration pipelines to report false-positive success.
- Spawning background worker subprocesses in CLI tools without registering termination signal traps leaves orphaned child processes running on host ports and consuming system resources after parent process exits.
- Emitting ANSI color escape codes into stdout streams when output is redirected to downstream commands or files corrupts machine-readable pipelines; inspect TTY state and NO_COLOR environment variable before emitting ANSI control sequences.
- When designing CLI subcommands, parsing positional arguments that resemble flags without requiring explicit option termination markers causes command-line option parsers to misinterpret positional values as root CLI flags.
- Executing recursive directory file scans in CLI tools without ignoring dependency trees, build outputs, or symlinks causes severe execution stalls and memory exhaustion on large codebases.
- Enabling verbose debug output in CLI developer tools without applying regex redaction filters dumps authentication tokens and environment secrets into terminal logs and CI trace artifacts.
- Defining a Python function with a mutable default argument (`def f(items=[])`) evaluates the default once at function definition time and shares it across all calls. Default to `None` and allocate a fresh object inside the function body.
- Container processes running as non-root users failing to write to host-mounted Docker volumes due to UID/GID mismatch -> Align container user ID with host user permissions or use named volumes.
- Running CI/CD checkout steps without recursive submodule initialization leaves submodules in detached HEAD states causing build script failures -> Execute `git submodule update --init --recursive` in release pipelines.
- Passing build secrets via `ARG` instead of `RUN --mount=type=secret` caches sensitive tokens in intermediate image layers -> Use BuildKit secret mounts.
- Spawning worker goroutines without listening to `ctx.Done()` channels leaks background routines when parent HTTP requests cancel -> Pass `context.Context` to all worker loops.
- Rendering interactive confirmation prompts in a CLI without checking TTY availability or offering a non-interactive flag hangs automated pipelines until timeout. Detect non-TTY stdin and exit with a clear error unless an explicit confirmation flag is supplied.
- When wrapping or spawning a child process from a CLI tool, stream the output via `spawn` rather than capturing it entirely in memory via `exec` to prevent `RangeError: maxBuffer exceeded` crashes on unexpectedly large outputs.
- Spawning child build servers or background watchers from a CLI wrapper without forwarding SIGINT and SIGTERM leaves orphaned processes holding open ports and file locks after Ctrl-C. Trap termination signals, forward graceful shutdown to child process groups, and exit with conventional status codes.
- Emitting raw ANSI color and progress-spinner escape sequences unconditionally breaks downstream log parsers and produces unreadable CI output when stdout is redirected to files. Check terminal interactivity with isatty and honor the standard NO_COLOR environment variable before emitting escape codes.
- Writing colored ANSI escape codes unconditionally corrupts stdout when users redirect output to files or pipe into jq. Check TTY status and honor the NO_COLOR environment variable automatically.
- Waiting for interactive confirmation prompts when standard input is not a TTY causes automated scripts and pipelines to hang indefinitely; detect non-interactive streams and fail fast with a clear flag hint unless a yes flag is passed.

