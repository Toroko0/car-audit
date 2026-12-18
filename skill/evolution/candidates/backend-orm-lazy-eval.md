# Candidate: Accidental Lazy Evaluation
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Force evaluation of ORM querysets inside the transactional boundary before passing them to background workers or views.
Source Context: Background job dispatching
Evidence: The background worker threw a database session closed error because the queryset was lazily evaluated outside the transaction context.
