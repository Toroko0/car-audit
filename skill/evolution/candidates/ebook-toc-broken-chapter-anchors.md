# Candidate: Ebook Table of Contents With Broken Anchor Links
Target: playbooks/creative-and-media/publishing/book-launches-and-distribution.md
Rule: When regenerating EPUB files after late chapter renames, stale internal anchors jump readers to the wrong page or nowhere; run automated EPUB validation and click through every TOC entry on a target reader app.
Source Context: Digital book release receiving early reader reviews citing dead chapter navigation links
Evidence: Running epubcheck caught four mismatched heading anchors prior to uploading the corrected build.