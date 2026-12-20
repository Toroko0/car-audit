# Candidate: CSS 100vw includes vertical scrollbar and causes horizontal overflow

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Setting `width: 100vw` on a full-bleed element when the page has a vertical scrollbar includes the scrollbar width, making the element wider than the viewport and triggering horizontal scroll. Use `width: 100%` instead of `100vw`.
Source Context: Full-width hero banner or section in a desktop web layout
Evidence: Per CSS Values and Units, `100vw` equals the initial containing block width including classic scrollbars, unlike `width: 100%`.
