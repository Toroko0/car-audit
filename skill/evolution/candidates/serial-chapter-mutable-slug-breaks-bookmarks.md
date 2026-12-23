# Candidate: Using mutable chapter titles as default episode URLs breaks reader bookmarks on edits

Target: playbooks/creative-and-media/narrative-and-worldbuilding/serialized-fiction-and-webnovels.md
Rule: Allowing publishing platforms to generate episode links solely from editable chapter titles causes broken reader bookmarks and dead referrals whenever an arc is renumbered or retitled. Assign a permanent numeric episode identifier in the URL and add redirects whenever titles change.
Source Context: Independent serialized fiction platform publishing multi-arc weekly chapters
Evidence: W3C URI design guidance notes that cool URIs do not change and tying identifiers to mutable titles breaks long-term links.
