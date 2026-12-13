# Investigation workflow

The supplied evidence verifies the before/after mobile p75 values and trend screenshots. It does **not** include trace files, profiler captures, specific bottleneck attribution, or a full experiment log. The workflow below describes a practical way to investigate and validate similar pages; it should not be read as a claim that every step was recorded for this initiative.

1. **Establish the field baseline.** Inspect route-level mobile LCP, INP, and CLS in CrUX and, when available, first-party RUM. Record the URL, time window, sample eligibility, device segment, and release timing. Avoid comparing a rolling CrUX window with a single-day lab run.
2. **Reproduce representative scenarios.** Use Lighthouse for a consistent initial load diagnosis, then test on real or realistically throttled mobile hardware. A Lighthouse score is a diagnostic summary, not a production p75 result. Lighthouse's Total Blocking Time is a lab proxy; it is not INP.
3. **Record Chrome DevTools Performance traces.** Capture cold and warm loads plus an interaction that users actually perform. Inspect the LCP element and its resource discovery, request timing, style/layout work, long tasks, and layout-shift clusters. Use the Network panel to validate critical image and script timing.
4. **Profile JavaScript.** Inspect Bottom-Up and Call Tree views for expensive parsing, hydration, handlers, and repeated rendering. Compare production builds and test whether a proposed split merely moves work into a later interaction.
5. **Add targeted instrumentation.** `PerformanceObserver` can collect `largest-contentful-paint`, `layout-shift`, and supported `event` entries in compatible browsers. The [`web-vitals` library](https://github.com/GoogleChrome/web-vitals) provides a more robust way to calculate reportable Web Vitals, including INP lifecycle handling. Avoid hand-computing final INP from a single event entry.
6. **Validate and monitor.** Re-run representative traces, check functionality and accessibility, then follow mobile field trends over enough time for the data window to reflect the release. Segment when possible and watch for regressions on lower-end devices.

An observation suggests a hypothesis, not proof of cause. For example, a long hydration task near an interaction warrants profiling and a controlled change; it does not by itself prove that hydration caused the aggregate INP change.

References: [Chrome DevTools Performance panel](https://developer.chrome.com/docs/devtools/performance), [web.dev INP investigation](https://web.dev/articles/optimize-inp), and [Web Vitals definitions](https://web.dev/articles/vitals).
