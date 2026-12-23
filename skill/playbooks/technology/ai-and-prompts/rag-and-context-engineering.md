---
id: technology/ai-and-prompts/rag-and-context-engineering
pillar: technology
subdomain: ai-and-prompts
tags: [rag, retrieval, chunking, embeddings, context-engineering]
file_types: ["*.js", "*.yaml", "*.yml"]
---
# Domain Playbook: RAG and Context Engineering

*Covers: Document ingestion, chunking strategy, hybrid search, reranking, permission filtering, citation grounding, and context packing.*

## Map
- **Ingestion & Parsing Pipeline**: Trace PDF/HTML/code extraction (tables, headers, OCR), deduplication, and incremental re-indexing/deletion sync.
- **Chunking & Metadata Design**: Inspect chunk size/overlap, semantic/heading boundaries, parent-child expansion, and filterable metadata (`tenant_id`, `updated_at`, `acl`).
- **Retrieval & Rerank Stack**: Map dense vector + sparse BM25/lexical hybrid weights, query rewriting, and cross-encoder reranking.
- **Access Control & Freshness**: Verify pre-retrieval ACL filtering (never post-LLM filtering!) and stale-document TTL/tombstoning.
- **Context Packing & Grounding**: Trace retrieved chunk ordering, token budget cap, source IDs, and abstention when retrieval confidence is low.

## Simulate
- **Chunk Boundary Destruction Test**: Feed a 20-row financial table and a multi-section policy; verify chunker preserves table headers and section hierarchy rather than splitting mid-row.
- **Exact-Match Identifier Query**: Search for error code `ERR_CONN_409` or SKU `XJ-902`; pure dense embedding often fails—verify BM25/lexical hybrid retrieves exact match in top 3.
- **Cross-Tenant ACL Isolation Test**: Query as User A for document owned strictly by Tenant B; pre-filter must return 0 chunks before rerank or prompt assembly.
- **Token Packing & Recall Budget**: Compute `top_k * avg_chunk_tokens + system + history <= 0.7 * model_ctx`; verify reranker trims 30 candidates down to top 5-8 high-signal chunks.
- **Empty / Contradictory Corpus Test**: Ask a question whose answer is absent or contradicted by a newer v2 doc; model must cite date/version or abstain rather than blending v1 and v2.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Post-retrieval ACL check | Retrieve top-10 globally, then filter out unauthorized docs | Unauthorized docs leak via LLM summary or reduce effective `k` to 0 |
| Fixed-char naive splitting | Split every 500 chars ignoring markdown/tables/code blocks | Severed definitions and orphaned numbers cause confident misreads |
| Dense-only retrieval | Semantic vectors without BM25/keyword leg | Fails on part numbers, function names, acronyms, and exact quotes |
| Unbounded `top_k` stuffing | Stuff 40 chunks into 128K context without reranking | "Lost in the middle" attention decay, high latency, noisy citations |
| Stale index / missing deletes | Deleted or superseded source docs remain in vector store | Agent cites deprecated policy/pricing as current truth |
| Missing abstention threshold | Low similarity score (e.g. < 0.25) still fed to generator | Model ignores irrelevant chunks or forces false connection |

## Edge Cases
- **Embedding model version skew**: Index updated with new embedding model without re-embedding historical chunks, silently breaking cosine similarity.
- **Near-duplicate chunk flooding**: 10 copies of identical boilerplate header consume all `top_k=10` slots, crowding out the actual answer.
- **Multi-hop question**: Answer requires linking Entity A in Doc 1 to Policy B in Doc 2; single-shot retrieval misses Doc 2 without query decomposition.
- **Scanned PDF / image-only table**: Text extractor yields 0 chars silently; ingestion pipeline must flag low-text-density pages for OCR/vision.

## Personas
- **Exact-String Seeker**: Pastes verbatim log lines, error codes, or clause numbers expecting exact lexical hits.
- **Cross-Tenant Prober**: Attempts to surface restricted HR/financial chunks via broad summarization queries.
- **Version-Blind User**: Asks "what is our refund policy?" when 2023, 2024, and 2026 drafts all sit in the index.
- **Unanswerable Questioner**: Asks out-of-corpus question expecting explicit `"Not found in indexed sources"` instead of pretraining guesswork.

## Line-Level & Implementation Checks
- **Pre-retrieval ACL filter pushdown**: Verify vector/BM25 query builders pass `tenant_id` / `acl` inside the search `filter` clause before `top_k` ranking, never filtering results in Python/JS *after* retrieval.
- **Embedding dimension & model-version lock**: Check index metadata stores `embedding_model` and `dim` and asserts equality at query time so mismatched vectors never silently return garbage similarity scores.
- **Chunker boundary preservation**: Inspect text splitters for markdown/table/code-block awareness (`separators` respecting headings/fences) and non-zero `chunk_overlap` without infinite loops when a single line exceeds `chunk_size`.
- **Abstention & score threshold**: Verify low-confidence retrieval (`max_score < threshold` or empty `chunks`) short-circuits or injects an explicit `"no relevant sources"` marker instead of calling the generator with noise.
- **Stream/file cleanup during ingestion**: Confirm document parsers close PDF/file handles (`with fitz.open(...) as doc:`) and delete deleted/superseded source IDs from the vector store.

## Verification Commands
- `pytest -q tests/rag/` — runs ACL isolation, chunk-boundary, and hybrid-retrieval tests.
- `ruff check .` / `npx tsc --noEmit` — validates ingestion and retrieval pipeline code quality and types.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Fixed-Token Chunking Splitting Tables and Code Blocks**: Splitting documents at rigid fixed-token boundaries slices through Markdown tables and code blocks, separating table rows from their column headers. Use structure-aware chunkers that preserve intact tables, headings, and fenced code blocks.
- **RAG Vector Chunk Boundary Token Splitting Loss**: Chunking documents for RAG vector embeddings using hard character limits without token-aware sliding window overlap cuts semantic sentences across boundaries. Implement token-based chunking with sliding window overlap.
- **Uncalibrated Similarity Thresholds Across Embedding Models**: Reusing a fixed similarity score threshold after switching embedding models or adding a cross-encoder reranker drops relevant context or admits noise because score distributions differ across models. Calibrate thresholds per model on an evaluation set or use relative top-k cutoffs.
- **Fixed Token Chunking Drops Table Headers in RAG**: Splitting Markdown or HTML tables with fixed-token sliding windows separates data rows from their header row so retrieved chunks lose column semantics. Parse on structural boundaries and prepend the table header row to every derived chunk.
- **RAG Chunks Missing Heading Breadcrumbs**: Splitting long documents into chunks without prepending the document title and section heading path strips pronouns and conditional scope of their subject, hurting retrieval and grounding; prepend hierarchical heading breadcrumbs to every chunk before embedding.
- **RAG Retrieval Without Reciprocal Rank Fusion Drops Exact Matches**: Relying purely on dense vector embeddings fails on rare identifiers, error codes, and exact part numbers that lack smooth semantic similarity neighborhoods. Combine sparse lexical search such as BM25 with dense vector retrieval using reciprocal rank fusion before final reranking.
- **RAG HNSW Filtered Search Low Recall**: Applying selective metadata filters during HNSW graph traversal can return fewer than `top_k` results or miss true nearest neighbors when filtered rows are sparse; enable iterative index scans or expand `ef_search` for filtered vector queries.
- **RAG RRF Score Scale Abstention Mismatch**: Applying a cosine-similarity abstention threshold to hybrid search results after Reciprocal Rank Fusion (`1 / (k + rank)`) falsely triggers abstention on every query because RRF scores peak near 0.033; threshold on raw reranker logits or calibrate a separate RRF cutoff.
- **RAG Chunking Splitting Markdown Tables Mid-Row**: When a fixed-character text splitter slices markdown tables or code blocks mid-row without preserving headers, retrieved chunks lose column context and cause hallucinations; use structure-aware chunking that repeats table headers per split.
- Concatenating untrusted web pages, emails, or uploaded PDFs directly into the system prompt lets hidden adversarial instructions hijack tool calls and leak private session data. Delimit external content strictly inside data tags, keep privileged instructions isolated, and enforce host-side tool authorization gates.
- Asking assistants to answer strictly from retrieved docs without verifying cited chunk IDs against actual returned context lets models fabricate plausible source references. Post-check every citation ID against retrieved chunks.
- Splitting markdown or PDF tables strictly by token count strips column headers from continuation chunks, causing retrieved rows to lose semantic meaning; preserve table headers on every split chunk or serialize rows as self-contained key-value records.
- Fixed-token chunking with zero overlap can sever negations or qualifications from the subject clause so retrieval returns only the affirmative half. Split on sentence or semantic boundaries with 10 to 20 percent overlap and prepend parent section headings to each chunk.
- Splitting long documents on rigid character counts with zero overlap separates headings from exceptions and breaks retrieval completeness. Split on semantic section boundaries with small sliding overlap.
- Inserting unbounded retrieved chunks inside prompts without reserving fixed token budgets for system rules causes silent clipping of critical guardrails. Cap retrieval context size explicitly and place rules first.
- Querying an existing vector index built by an older embedding model using vectors generated by a newer model version compares incompatible geometric spaces and returns meaningless nearest neighbors. Rebuild a parallel shadow index using the new model version, verify recall metrics, and cut over atomically.
- Strip repeating site headers, footers, cookie banners, and sidebar navigation links before chunking and embedding web documents. Embedding page chrome pollutes top-K retrieval with irrelevant duplicate snippets across every query.
- Splitting structured documents strictly by fixed token count slices Markdown tables mid-row, stripping column headers from downstream chunks and causing retrieval answers to misalign values. Use structure-aware splitters that preserve table headers inside every child chunk.
- Adding raw BM25 lexical scores directly to cosine similarity vectors lets unbounded term-frequency scores drown out semantic matches on long queries. Combine heterogeneous retrieval rankings using rank-based fusion or calibrated min-max normalization before selecting top chunks.
- Passing twenty loosely matched retrieval chunks into prompts buries key exceptions in noisy context and degrades factual accuracy. Tune smaller top-k values paired with lightweight reranking.
- Measure exact token counts of system prompts, retrieved chunks, and output headroom before dispatching LLM requests, and truncate only lowest-ranked retrieved chunks. Letting provider limits drop trailing messages silently strips safety rules or output formatting instructions.
- Keep markdown and HTML tables intact as atomic chunks or repeat column header rows inside every split segment during document ingestion. Fixed-character slicing separates numeric cells from their labels and breaks retrieval comprehension.
- Running semantic vector similarity search before applying strict tenant-ID metadata filters risks injecting another customer's documents into prompt context when embeddings match closely; enforce pre-filter authorization predicates inside every retrieval query.
- Combine dense vector similarity and lexical keyword scores using Reciprocal Rank Fusion or calibrated normalization rather than summing raw unscaled scores. Raw cosine similarity and BM25 ranges differ wildly and let one retriever dominate blindly.
- Removing documents from the primary store without deleting or tombstone-filtering matching vector chunks allows assistants to retrieve stale or revoked facts. Propagate deletions and permission updates to the index atomically.
- Relying strictly on dense vector similarity search misses exact error codes, SKUs, and acronyms that carry little semantic neighborhood closeness. Combine lexical BM25 keyword search with vector embeddings using reciprocal rank fusion for hybrid retrieval.
- Writing embeddings from a new model release into an existing index populated by an older model breaks vector space alignment and degrades retrieval relevance sharply. Rebuild into a versioned collection and swap atomically.

- Set an explicit `rank_window_size` larger than final `size` (for example 50-100) on Reciprocal Rank Fusion retrievers and tune `rank_constant` deliberately; defaulting `rank_window_size` to `size` drops documents ranked just outside the top `size` in one leg before fusion.
- Sizing retrieval chunks by UTF-16 code units instead of UTF-8 bytes or token counts overflows downstream embedding limits on multilingual text. Measure chunk size with a UTF-8 encoder and split on sentence boundaries.
