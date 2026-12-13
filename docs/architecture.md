# Shareable architecture model

The production work involved Astro, React, TypeScript, and server-side rendering across landing pages. This diagram is an **illustrative model**, not a reproduction of private routing, infrastructure, or repository boundaries.

```mermaid
flowchart LR
  A[Browser request] --> B[Server-rendered Astro page]
  B --> C[HTML content and image references]
  B --> D[Selected React islands]
  C --> E[Browser paints content]
  D --> F[Hydration when needed]
  F --> G[Interactive controls]
```

Astro can send meaningful HTML without shipping JavaScript for every component. React islands provide behavior for UI that needs it. A `client:load` island becomes interactive early but competes for bandwidth and main-thread time during load. `client:idle` delays work until the browser has a suitable idle period; `client:visible` waits for an island to approach the viewport. The latter two can improve initial resource scheduling, but they can delay interaction if chosen for a control a user needs immediately. Server-side rendering does not eliminate the cost of client hydration.

In a composed frontend, the critical rendering path can involve page HTML, styles, images, fonts, and hydrated code. Changes should be evaluated at the user-visible route, with realistic devices and field data, because optimizing one bundle or component does not guarantee a better page-level Core Web Vital.

The [hydration example](../examples/hydration/README.md) demonstrates the directives without using private components.
