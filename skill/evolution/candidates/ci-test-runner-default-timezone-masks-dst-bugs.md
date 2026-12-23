# Candidate: CI Default UTC Timezone Masks Local Daylight-Saving Bugs

Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Running automated tests solely under the default UTC container timezone misses off-by-one-hour bugs triggered by daylight-saving transitions and local offsets. Execute date-sensitive suites across explicit UTC and non-UTC timezone configurations with fixed clock inputs.
Source Context: Continuous integration pipelines executing date and calendar test suites.
Evidence: Standardized language and runtime documentation highlights timezone-aware datetime handling as essential to prevent silent boundary regressions.
