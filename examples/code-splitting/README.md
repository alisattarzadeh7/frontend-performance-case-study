# Code splitting

[`OptionalDetails.tsx`](OptionalDetails.tsx) is loaded only after the user requests it. This keeps optional UI code out of the initial component import graph. The button exposes its loading state and handles a failed chunk request. The first click may wait for a network round trip, so use this pattern for optional content, not a primary control that must respond instantly. See the [rendered route](../../src/pages/frontend-performance-case-study.astro).
