# Candidate: Double Dash Positional Argument Parsing
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Failing to parse double dash delimiters in CLI tools causes positional arguments starting with hyphens to be parsed as options -> Stop flag parsing immediately when encountering standalone double dash.
Source Context: Command line utility accepting arbitrary user arguments or file paths
Evidence: Invoking tool with file name starting with hyphen throws invalid option error instead of treating argument as positional path
