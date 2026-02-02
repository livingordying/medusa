## 2025-05-22 - N+1 Batching for Variant Images
**Learning:** In `ProductModuleService`, product listing and retrieval methods suffered from an N+1 query problem when loading variant images. Each product in a list triggered a separate database query to fetch its variant-image relations.

**Action:** Implement batch fetching for relations. Collect all variant IDs from the entire batch of products, perform a single query to fetch all relevant `ProductVariantProductImage` relations, and then distribute them to the products in memory using efficient lookup structures (Maps and Sets). This pattern can be applied to other modules fetching many-to-many or one-to-many relations manually.
