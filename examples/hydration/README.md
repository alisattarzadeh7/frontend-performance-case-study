# Astro hydration directives

[`HydrationChoices.astro`](HydrationChoices.astro) compares `client:load`, `client:idle`, and `client:visible` using the same small React component. `client:load` is appropriate when interaction is needed early; `client:idle` for less urgent UI; `client:visible` for UI lower in the document. All three send server-rendered HTML first in this example. Deferral can delay the moment a visible control becomes interactive, especially on slow phones, so test actual use rather than assuming a later directive is always better.
