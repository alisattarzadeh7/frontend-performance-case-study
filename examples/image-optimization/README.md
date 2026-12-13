# Responsive images

[`ResponsiveImages.astro`](ResponsiveImages.astro) uses local example images generated for this repository. It reserves dimensions, provides width-specific sources, gives the hero eager loading and high fetch priority, and lazy-loads the lower image. In a real page, first confirm which image is actually the LCP element. A blanket rule to preload or eagerly load every image can make contention worse. The illustrative SVG assets make the snippet runnable without a private image CDN; they do not demonstrate compression savings.
