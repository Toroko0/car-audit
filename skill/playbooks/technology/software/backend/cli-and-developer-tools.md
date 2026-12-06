---
id: technology/software/backend/cli-and-developer-tools
pillar: technology
subdomain: software
tags: [cli, dx, exit-codes, tty, packaging]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
