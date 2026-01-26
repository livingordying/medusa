# Bolt's Journal

This journal is for CRITICAL learnings only.

## 2024-05-21 - O(N*M) to O(N+M) with Lookup Maps
**Learning:** A common performance bottleneck in the services is iterating and filtering large lists in memory (an O(N*M) pattern). The `getVariantImages` method in the product module was a prime example, iterating through all product images for each variant.
**Action:** When filtering a list within a loop, pre-process the larger list into a lookup map first. This allows for O(1) access, reducing the overall complexity to a much more efficient O(N+M). I will actively look for this anti-pattern in other parts of the codebase.
