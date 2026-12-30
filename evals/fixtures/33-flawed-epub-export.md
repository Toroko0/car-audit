---
expected_pillar: creative-and-media
expected_leaf: creative-and-media/publishing/ebooks-epub-and-digital-publishing.md
expected_file: docs/ebook-epub-release-checklist.md
expected_blocker: true
expected_categories: [dark-mode-transparent-png, hardcoded-font-color-size, stale-print-page-ref, wide-table-clipping]
---
# Draft: Ebook & EPUB3 Release Checklist

## Styling & Assets
- Export all black-line architecture diagrams as transparent-background PNGs without testing dark mode or sepia reader themes.
- Lock body paragraphs to `color: #000000; font-size: 12px;` inside the EPUB stylesheet to preserve the exact print look.
- Embed raw 10-column financial tables and 110-character code snippets directly inside reflowable chapters with no wrapping or horizontal fallback.

## Navigation & Validation
- Keep print cross-references such as "see diagram on page 118" unchanged inside the reflowable Kindle and Apple Books XHTML chapters, and skip running `epubcheck` before upload.
