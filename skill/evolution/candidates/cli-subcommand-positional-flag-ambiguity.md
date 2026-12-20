# Candidate: CLI Subcommand Positional Flag Ambiguity

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: When designing CLI subcommands, parsing positional arguments that resemble flags without requiring explicit option termination markers causes command-line option parsers to misinterpret positional values as root CLI flags.
Source Context: Command-line developer tool argument parser engine
Evidence: Command line parser misidentified positional target tag parameter `-v` as root verbose option flag during deployment subcommand execution.
