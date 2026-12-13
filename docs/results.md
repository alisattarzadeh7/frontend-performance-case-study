# Results and interpretation

## Verified measurements

These are mobile p75 values supplied for **one representative production landing page**:

| Metric | Before |  After |                     Calculation |
| ------ | -----: | -----: | ------------------------------: |
| LCP    |  4.6 s |  1.5 s | (4.6 − 1.5) / 4.6 = 67.4% lower |
| INP    | 822 ms | 180 ms | (822 − 180) / 822 = 78.1% lower |
| CLS    |   0.33 |   0.00 |                Difference: 0.33 |

The rounded summaries are **67% lower LCP** and **78% lower INP**. Similar positive trends were observed across multiple landing pages, but the exact values above must not be generalized to them. These before/after numbers do not establish causality for individual optimizations. Collection dates, sample counts, segmentation details beyond mobile, and release markers were not supplied; those limits should be resolved before treating the comparison as a controlled study.

## What the metrics mean

- **LCP** measures when the largest content element in the viewport renders. It is a loading metric.
- **INP** summarizes responsiveness across qualifying interactions during a page visit, including input delay, event handling, and presentation delay. It is not simply a click handler duration.
- **CLS** measures unexpected visual movement during a page visit. A reported 0.00 is a rounded measured value, not a promise that no shift can ever occur.
- **p75** is the value at or below which 75% of observed page loads fall. It exposes slower experiences that an average can obscure.
- **Real User Monitoring (RUM)** records actual visits and can segment them by device, route, and release. CrUX is an aggregated field-data source; its rolling windows and eligibility rules differ from a first-party RUM system.
- **Laboratory measurements** are repeatable synthetic runs, useful for diagnosis and regression work. Their device, network, cache, and interaction scripts may differ from field traffic.

Current Core Web Vitals good thresholds at p75 are LCP ≤ 2.5 s, INP ≤ 200 ms, and CLS ≤ 0.1. See [web.dev's Web Vitals guide](https://web.dev/articles/vitals).

## Supplied screenshots

![Supplied mobile Core Web Vitals trend through December 5, 2026](../assets/core-web-vitals-results.png)

The provided screenshot shows a mobile Core Web Vitals trend through December 5, 2026. A second [supplied view](../assets/core-web-vitals-results-detail.png) is also retained. Visible tooltips show selected p75 points, not the complete before/after table. The image crops do not display a source URL; this case study does not assign them to either [public accommodation example](https://www.alibaba.ir/accommodation/shomal-villa) or [public hotel CrUX view](https://cruxvis.withgoogle.com/#/?view=cwvsummary&url=https%3A%2F%2Fwww.alibaba.ir%2Fhotel%2Fir-tehran&identifier=url&device=PHONE&periodStart=0&periodEnd=-1&display=p75s).

For a stronger public evidence trail, add dated exports with URL, device segment, aggregation window, and release annotations if permission to share those details is confirmed. Do not infer business outcomes from these charts.
