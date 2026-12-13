# Interaction responsiveness

[`SearchableList.tsx`](SearchableList.tsx) uses React's `useDeferredValue` to let a text input update before a lower-priority list render catches up. The example uses a bounded in-memory data set to keep it runnable. Deferral is useful when profiling shows list rendering interferes with typing, but it does not make an expensive synchronous calculation disappear and does not guarantee a better INP. For large computation, reduce the work or move suitable work to a worker, then measure input delay, handler time, and presentation delay.
