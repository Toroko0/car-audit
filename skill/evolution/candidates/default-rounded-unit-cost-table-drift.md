# Candidate: Rounded Line-Item Estimates Causing Total Discrepancy

Target: playbooks/knowledge-and-communication/writing-and-comms/proposals-and-rfp-responses.md
Rule: When spreadsheet pricing tables display rounded currency figures while summing unrounded underlying cells, printed column totals disagree with manual reader checks and raise audit objections during evaluation. Round unit prices explicitly at calculation time or add a transparent rounding footnote below the total.
Source Context: Proposal team exporting cost breakdowns from a spreadsheet into a formal submission packet
Evidence: Binary floating-point formatting differences produce visible rounding gaps between displayed values and computed sums.
