---
id: knowledge-and-communication/learning-and-habits/pkm-and-second-brains
pillar: knowledge-and-communication
subdomain: learning-and-habits
tags: [pkm, note-taking, second-brain, knowledge-management, synthesis]
---
# Domain Playbook: PKM and Second Brains
*Covers: Obsidian/Notion/Logseq vaults, Zettelkasten workflows, PARA/Johnny.Decimal taxonomies, capture-to-output pipelines.*

## Map
- **Output-Driven Purpose**: Define what concrete outputs the vault must accelerate (articles, decisions, code reuse, client delivery) rather than hoarding links.
- **Capture-to-Triage Funnel**: Trace how raw inputs (clips, meeting notes, highlights) move from Inbox -> Processed/Synthesized -> Archived within a fixed SLA.
- **Retrieval Architecture**: Verify notes are findable via 2 independent paths (descriptive title + concise index/MOC or search-friendly tags), not fragile deep nesting.
- **Distillation & Own-Words Rule**: Check whether saved sources are summarized in 3-5 own-word takeaways + context tags, or dumped verbatim as unread PDFs.
- **Maintenance & Pruning Cadence**: Verify weekly/monthly triage time stays `< 10%` of total creative/work output time.

## Simulate
1. **30-Second Retrieval Test**: Pick 5 realistic prompts ("What did we decide on vendor pricing in Q2?", "Best retry pattern note?"). Time locating the authoritative answer in the vault; fail if search takes `> 30 seconds` or returns 12 conflicting duplicates.
2. **Capture-vs-Output Ratio**: Compare weekly notes captured/clipped vs. notes synthesized into original writing/decisions (`Output_Notes / Captured_Items`). Flag pure collector setups (`< 10%` synthesis rate and growing `> 50` untriaged inbox items).
3. **10x Scale & 2-Year Cold-Read Stress**: Simulate `3,000+` notes and returning to a project note 18 months later. Flag ambiguous filenames (`Meeting Notes.md`, `Ideas.md`), unlinked orphans, and overly clever custom metadata schemas requiring manual upkeep on every note.
4. **Tool-Migration / Lock-In Check**: Test what happens if the primary app shuts down or changes pricing tomorrow: are notes plain Markdown/portable files with standard links, or trapped in proprietary database blocks?
5. **Maintenance Overhead Cap**: Sum weekly gardening time (tagging, plugin tweaking, folder reorganizing). Flag systems demanding `> 45 min/week` of meta-work before producing real output.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Collector's Fallacy | 2,000 clipped articles & unread PDFs in inbox | Confuses bookmarking with knowing; search becomes noisy |
| Plugin & Graph Obsession | Spends weekends tweaking themes/DATAVIEW queries | Zero finished articles/projects shipped from the vault |
| Deep Folder Labyrinth | 6-level nested taxonomy (`Work/Proj/2025/Q3/...`) | Cognitive friction blocks capture; notes get lost across categories |
| Duplicate Source of Truth | Tasks live in 3 apps + daily notes + project docs | Missed commitments and constant syncing anxiety |
| Tag Explosion | 400 tags (`#ai`, `#AI`, `#artificial-intel`, `#to-read`) | Tags stop filtering reliably and become dead weight |
| Verbatim Highlight Dump | Pastes 3,000-word Kindle highlights with zero summary | Unusable 6 months later without re-reading the whole book |

## Edge Cases
- **Work vs. Personal Boundary Leak**: Confidential employer/client PII or proprietary architecture notes stored inside personal cloud-synced vaults violating company security rules.
- **Daily-Note Graveyard**: Important recurring reference facts stay trapped inside `2026-03-14.md` daily logs without ever being extracted to durable topic pages.
- **Over-Engineered Atomic Zettels**: Splitting a simple 20-line checklist into 8 tiny hyper-linked notes destroys readability for operational workflows.
- **Solo Vault vs. Team Wiki Mismatch**: Team SOPs live in one engineer's personal Obsidian setup instead of a shared searchable team repository.

## Personas
- **Productivity-Porn Tinkerer**: Rebuilds their entire PKM system from scratch every 4 months instead of shipping work.
- **Overwhelmed Researcher / Writer**: Has 1,400 highlights across 4 tools and still starts every blank draft from Google search.
- **Strict Minimalist Searcher**: Only needs fast flat capture + 4 PARA buckets + reliable global search; rejects complex YAML frontmatter.
- **Compliance-Bound Enterprise Employee**: Needs clean separation between personal learning notes and company-confidential artifacts.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
