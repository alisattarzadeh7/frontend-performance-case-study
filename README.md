# Frontend performance engineering case study

Production landing pages must load quickly and stay responsive on real phones, even when they combine server-rendered content, media, and interactive React UI. This case study documents a performance initiative I led across multiple landing pages using Astro, React, TypeScript, and server-side rendering. It focuses on investigation, architectural choices, tradeoffs, and measured outcomes.

## Verified result

The values below are **mobile p75 measurements for one representative production page**. They do not describe every landing page, and the measurements alone do not isolate the effect of any single change.

| Core Web Vital                  | Before |  After |          Change |
| ------------------------------- | -----: | -----: | --------------: |
| Largest Contentful Paint (LCP)  |  4.6 s |  1.5 s |       67% lower |
| Interaction to Next Paint (INP) | 822 ms | 180 ms |       78% lower |
| Cumulative Layout Shift (CLS)   |   0.33 |   0.00 | Reduced to 0.00 |

Similar positive trends were observed across multiple landing pages. No traffic, conversion, or business impact is claimed here.

## Field evidence

The supplied [mobile Core Web Vitals trend screenshot](assets/core-web-vitals-results.png) shows a representative landing-page trend through **December 5, 2026**. A [second supplied view](assets/core-web-vitals-results-detail.png) provides another view. Their visible tooltips show selected p75 points; **the screenshots do not independently establish the full before/after table above**. The table is based on the separately supplied verified measurements. Neither screenshot identifies its URL in the provided crop, so neither is assigned to a specific page here.

![Mobile Core Web Vitals trend through December 5, 2026](assets/core-web-vitals-results.png)

![Second supplied mobile Core Web Vitals trend view](assets/core-web-vitals-results-detail.png)

Public examples of the type of landing page discussed: [accommodation landing page](https://www.alibaba.ir/accommodation/shomal-villa) and a [phone CrUX visualization for a hotel landing page](https://cruxvis.withgoogle.com/#/?view=cwvsummary&url=https%3A%2F%2Fwww.alibaba.ir%2Fhotel%2Fir-tehran&identifier=url&device=PHONE&periodStart=0&periodEnd=-1&display=p75s). These links are examples, not a claim that either supplied screenshot or the table was recorded for those exact URLs.

## Engineering work

The initiative examined large JavaScript bundles, hydration overhead, main-thread blocking, rendering bottlenecks, image loading, animation cost, and low-end mobile constraints. Work included code splitting, more selective hydration, image delivery and loading changes, shorter synchronous work, rendering improvements, and interaction and animation tuning. These are categories of work across the initiative, not independently proven root causes or per-technique effect sizes.

- [Investigation workflow](docs/investigation.md) — field signals, traces, profiling, and validation.
- [Optimization decisions](docs/optimizations.md) — mechanisms, tradeoffs, and failure modes.
- [Results and measurement limits](docs/results.md) — definitions and evidence boundaries.
- [Architecture](docs/architecture.md) — a shareable Astro SSR and React islands model.
- [Runnable examples](examples/README.md) — independently recreated patterns.

## Architecture and lessons

Astro can render the page shell and content as HTML while React islands provide selected interactions. SSR helps make content available before client JavaScript finishes, but the client still pays for any hydrated islands. The right boundary depends on when an interaction must work. See the [architecture note](docs/architecture.md).

Lab traces help explain a bottleneck; field data shows what real users experience. The 75th percentile matters because an average can hide slower visits. JavaScript transfer size is only part of the cost: parse, compile, hydration, and execution compete for limited mobile CPU time. Deferring hydration can protect initial rendering, but must not delay an essential control. Performance work therefore needs continuing mobile field monitoring after release.

## Explore locally

Use Node.js 20.3+ and pnpm 12 for this Astro 5 example site.

```bash
pnpm install
pnpm dev
```

Open `/frontend-performance-case-study/`. Run `pnpm check`, `pnpm build`, and `pnpm format:check` before publishing. The site and snippets use no private packages or business data.

The portfolio demo builds as a static site; the production architecture discussed above used server-side rendering. No private infrastructure is recreated here.

> This repository contains independently recreated educational examples informed by professional experience. It does not contain proprietary source code or disclose internal implementation details.
