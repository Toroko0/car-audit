# Candidate: CLI Recursive Directory Walker Symlink Loop Hang

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Following symbolic links without tracking visited inode realpaths in recursive file discovery tools causes infinite recursion loops. Track visited canonical file paths or require an explicit --follow-symlinks flag.
Source Context: CLI static analysis file tree walker
Evidence: Traversing directory containing a circular symlink hung CLI process in infinite call stack loop.
