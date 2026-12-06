---
id: technology/ai-and-prompts/rag-and-context-engineering
pillar: technology
subdomain: ai-and-prompts
tags: [rag, retrieval, chunking, embeddings, context-engineering]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
