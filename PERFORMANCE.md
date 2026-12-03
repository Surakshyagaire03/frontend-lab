# PERFORMANCE.md: Assignment 1.6

Method for both runs: production build (`npm run build && npm run preview`), Chrome Incognito, Lighthouse in Mobile mode (Performance, Accessibility, Best Practices, SEO), median of 3 runs. Reports: `lighthouse/before.html` and `lighthouse/after.html`.

## 1. Before / After

| Metric | Before | After | Change |
|---|---|---|---|
| Performance score | 82 | 94 | +12 |
| FCP | 1.8 s | 1.8 s | same |
| LCP | 3.9 s | 3.0 s | -0.9 s |
| TBT | 0 ms | 0 ms | same |
| CLS | 0.131 | 0 | fixed |
| Speed Index | 1.8 s | 1.8 s | same |
| Total transferred | 388 kB | 231 kB | -157 kB |
| JS transferred | 98.8 kB | about 99 kB | same |
| Image transferred | 283 kB | 126.8 kB | -156 kB |

Before: the hero was a 2400px, quality 95 image with no width or height. After: Performance is 94, above the target of 90.

## 2. Change log

| Change | Why | Effect |
|---|---|---|
| Hero resized to 480/800/1200px with `srcSet` and `sizes`, WebP, quality 75 | The original was 2400px at quality 95, much bigger than the screen needs | Image transfer fell from 283 kB to 126.8 kB |
| `width` and `height` on the hero image | The browser can reserve space before the image arrives | CLS from 0.131 to 0 |
| `fetchPriority="high"` on the hero | It is the largest element, so it should download first | LCP improved, from 3.9 s to 3.0 s together with the smaller image |
| `preconnect` to images.unsplash.com | Opens the connection to the image host early | Part of the LCP improvement |
| Skeleton cards on the Users page | Reserves space so the page does not jump when data arrives | Prevents layout shift on /users |
| `serve.js` with `Cache-Control` rules | Hashed assets cached for a year, HTML revalidated | A reload transfers about 0.5 kB instead of 231 kB |

I measured the image changes together, not one at a time, so the per-change effect is a combined effect. The skeleton and the caching headers are not part of the Lighthouse before/after (the skeleton is on /users, and Lighthouse ran on Home and without cache).

Not done: Google Fonts preconnect. The CSS names the Inter font but the app never loads it, so adding a font request would only add cost.

Observation: the image shows two requests of 63.4 kB each in the Network tab, initiated by react-dom-client, so the 126.8 kB figure is two downloads of the same file. I did not find the exact cause.

Note: Unsplash served AVIF to my browser through `auto=format`, so part of the "before" image was already a modern format. Most of the saving comes from the smaller size and lower quality.

## 3. Caching headers

Verified with `curl -I` against `serve.js` on port 4000:

| URL | Cache-Control |
|---|---|
| `/` (index.html) | `no-cache` |
| `/assets/react-vendor-*.js` | `public, max-age=31536000, immutable` |

In DevTools, after a reload the hashed files show `(memory cache)` at 0 ms, and `index.html` returns `304 Not Modified`.

### Header table for a real deployment (Nginx / CDN)

| Resource | Header | Why |
|---|---|---|
| index.html | `Cache-Control: no-cache` | Must be revalidated so it always points to the newest hashed files |
| `/assets/*` hashed JS, CSS, fonts | `public, max-age=31536000, immutable` | The name changes when the content changes |
| Images with hashed names | `public, max-age=31536000, immutable` | Same reason |
| Images with fixed names | `public, max-age=86400` (a day) | They can change without a name change, so use a shorter time |
| API JSON | `no-store` for private data, or `max-age=0` + ETag | Freshness and privacy |
| CDN (shared cache) | `s-maxage` for the edge cache time | Lets the CDN keep a longer copy than the browser |

Purging the CDN on deploy: hashed assets need no purge, because new builds produce new file names. Only `index.html` (and any fixed-name file) must be purged or kept at `no-cache`, using the CDN's purge API or an invalidation of `/index.html` (for example in Cloudflare or CloudFront) as the last step of the deploy.

Comparison with the service-worker strategies from topic 4.5: the browser HTTP cache follows these headers automatically and cannot work offline. A service worker gives code-level control (cache-first for hashed assets, network-first or stale-while-revalidate for HTML and API), and can serve the app offline.

## 4. Remaining Lighthouse opportunities I did not fix

| Item | Why not |
|---|---|
| LCP 3.0 s (target 2.5 s) | Lighthouse simulates a slow mobile network, and the hero image is still the largest element. A smaller hero or a CDN closer to users would help. |
| SEO 83 | The page has no meta description and a generic title. Not part of this topic. |
| Duplicate hero request | Cause not found. |
| `X-Powered-By: Express` header | `serve.js` could call `app.disable('x-powered-by')`. |

## 5. Screenshots

Lighthouse before and after, the Network panel with cached assets, and `curl -I` output are in the submission document. The full reports are in `lighthouse/`.
