# Candidate: Search Index Missing Stopword and Stemming Check
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Matching search queries strictly on unnormalized exact tokens misses obvious plural, case, and verb-form equivalents. Configure language-aware analyzers with stemming and synonym rules early.
Source Context: Application full-text search relevance tuning
Evidence: Searching for invoices returns zero matches when documents only contain the singular word invoice.
