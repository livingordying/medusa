## 2026-02-01 - [Synchronizing fields for shared cache hits]
**Learning:** Consecutive middlewares using `refetchEntity` for the same entity but different field sets result in multiple cache keys and redundant database queries. Synchronizing the fields to a common union allows them to share a single cache entry.
**Action:** Always check for repeated entity fetches in middleware chains and synchronize their field sets and cache options to maximize cache hits.
