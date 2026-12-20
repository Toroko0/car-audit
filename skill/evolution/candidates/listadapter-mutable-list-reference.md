# Candidate: ListAdapter Mutable List Reference
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Passing the identical mutable list instance to ListAdapter.submitList ignores updates because the reference hasn't changed. Fix: Always submit a new shallow copy of the list (e.g., submitList(newList.toList())) when data changes.
Source Context: Updating items in a RecyclerView after a local database modification.
Evidence: UI does not refresh after an item is added to the backing mutable list because DiffUtil sees the same memory reference.
