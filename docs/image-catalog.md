# Image catalog (shipped)

Curated assets live in `public/images/`. Raw WordPress uploads remain in gitignored `website-media/`.

## Brand logo (only set in use)

| Path | Alt / use | Notes |
| --- | --- | --- |
| `/images/brand/logo.png` | Grow Green Weed Control logo | Owner-supplied Full-Glow transparent (canonical header/footer) |
| `/images/brand/logo-full-glow.png` | Full-Glow logo | Same asset, explicit filename |
| `/images/brand/logo-160.png` … `logo-640.png` | Sized logo copies | Same Full-Glow source |
| `/images/brand/favicon.png` | Favicon (180), full logo on transparent | Tab / apple-touch icon |
| `/images/brand/favicon-32.png` | Favicon 32×32, full logo on transparent | Tab icon |
| `/images/brand/favicon-48.png` | Favicon 48×48, full logo on transparent | Tab icon |

Older logo variants (`logo-mark`, `logo-words`, `/images/logos/*`, campaign logo copies) were removed. Do not reintroduce them.

## Mascots (only set in use)

All paths under `/images/mascot/`. Original owner art — do not redraw or distort.

| Path | Typical use |
| --- | --- |
| `backpack-sprayer.png` | Homepage hero, contact hero, campaign |
| `thumbs-up.png` | Cards, brand strip, service form companion |
| `waving.png` | Trust / welcome moments |
| `pointing.png` | CTAs / “you’re next” |
| `spray-wand.png` | Service pages (treatment) |
| `spreader.png` | Fertilization / program pages |
| `checklist.png` | Estimate / soil / plan checklists |
| `five-stars.png` | Reviews / Google listing |
| `thinking.png` | FAQ / help |
| `firefighter.png` | Careers / firefighter-owned identity |
| `watering.png` | Lawn care / aftercare |
| `bed-spot-treat.png` (+ `*-216/320/480.webp`) | Flower bed program — spot-treating weeds near ornamentals |
| `fire-ants.png` | Fire ant service |
| `mushroom-weed.png` | Weed / disease storytelling |
| `lush-lawn.png` | Results / coverage |
| `lawn-app.png` | Customer portal / account |
| `aerator.png` | Aeration services |
| `weed-hero.png` | Weed control hero moments |
| `appointment.png` | Scheduling / reminders |
| `hooray.png` | Success / celebration |
| `angry.png` | Problem / pest moments |
| `oh-no.png` | Problem awareness |
| `exhausted.png` | DIY fatigue storytelling |
| `tears.png` | Dramatic “before” humor (use sparingly) |

## Photography & other media

| Path | Alt / use | Notes |
| --- | --- | --- |
| `/images/home/hero-lawn.webp` | Homepage hero lawn + yard sign | From WP `2025/10/Untitled-design.jpg` |
| `src/assets/home/lush-green-front-lawn-landscaped-beds.jpg` | Homepage program card lawn photo; also the lawn-service page featured photo | Crop of WP `2025/10/Grow-Green-Weed-Control-Cover.jpg`; Astro `<Picture>` emits AVIF/WebP. Alt describes the visible lawn only. Homepage logo overlay uses `/images/brand/logo.png` with `alt=""`. |
| `src/assets/lawn-program/white-house-front-lawn.jpg` | Lawn service gallery | From WP `2025/11/carter-plantation-lawn-springfield-la-grow-green-weed-control.jpg`. Alt describes the visible lawn and house only. |
| `src/assets/lawn-program/porch-house-front-lawn.jpg` | Lawn service gallery | From WP `2025/11/lawn-treatment-walker-grow-green-weed-control.jpg`. |
| `src/assets/lawn-program/brick-home-side-lawn.jpg` | Lawn service gallery | From WP `2025/11/lawn-fertilization-ascension-grow-green-weed-control.jpg`. |
| `src/assets/lawn-program/dense-lawn-beside-walk.jpg` | Lawn service gallery | From WP `2025/11/lawn-treatment-gonzales-grow-green-weed-control.jpg`. |
| `src/assets/lawn-program/side-lawn-beside-driveway.jpg` | Lawn service local section | From WP `2025/10/randyfrontafter.jpg`. Filename is not used as a result claim. |
| `src/assets/lawn-program/striped-lawn-with-drain.jpg` | Lawn service local section | From WP `2025/11/lawn-treatment-denham-springs-grow-green-weed-control.jpg`. |
| `src/assets/lawn-program/lawn-with-treatment-hose.jpg` | Lawn service process section | Lawn-and-hose crop of WP `2025/11/lawn-fertilization-gonzales-grow-green-weed-control.jpg`; truck omitted. |
| `/images/home/video-poster.webp` | Dereck intro video poster | From WP `2025/10/video_thumb_00_01.jpg` |
| `/videos/dereck-intro.mp4` | Owner intro video | From WP `2025/10/Hello-Im-Dereck-with-Grow-Green-Weed-Control-1.mp4` |
| `/videos/core-aeration.mp4` | Core aeration field explainer | From desktop `GrowGreen_Aeration_Facebook_Ad.mp4`; web-encoded 720×900 H.264 (~6 MB), `preload=metadata`; burnt-in captions (no separate VTT track) |
| `/images/services/core-aeration-video-poster.webp` | Core aeration video poster | Frame from same source showing soil plugs after core pull |
| `/videos/grow-green-trust-ad.mp4` | Owner trust ad (Dereck) | From desktop `GrowGreen_Trust_Ad_Smooth_Feed_4x5.mp4`; web-encoded 720×900 H.264 (~5.7 MB), `preload=metadata`; burnt-in captions; used on St. Tammany / Tangipahoa / Jefferson parish hubs |
| `/images/parishes/grow-green-trust-ad-poster.webp` | Trust-ad video poster | Frame from same source (~640×800 WebP) |
| `/images/services/zoysia.webp` | Zoysia lawn service card | From WP `2022/09/zoysia.jpg` |
| `/images/about/owner-family.jpg` (+ webp/sizes) | Owner Dereck Palermo with his son beside the branded truck | From WP 2026/04 upload; still used on About, tree/shrub, fungus, and insects pages |
| `/images/about/owner-with-son-ballfield.jpg` (+ webp/avif/sizes) | Owner Dereck with his son at a ball field | Owner photo, Dec 2026. Full portrait plus 4:5 `*-portrait-*` crops for service-page cards. Used on homepage, services hub, core aeration, liquid aeration, soil sample, and mosquito/flea/tick |
| `/images/home/community-trunk-or-treat.jpg` (+ webp/avif/sizes) | Grow Green community booth at a trunk-or-treat event | Owner photo, Dec 2026. Homepage family/community section |
| `/images/home/community-tent-booth.jpg` (+ webp/avif/sizes) | Grow Green tent booth with branded canopy and handmade wooden trees | Owner photo, Dec 2026. Homepage family/community section |
| `/images/hero/lawn-hero.jpg` (+ webp) | Supporting lawn photography | From WP `lawn-treatment-ascension-parish-scaled.jpg` — not labeled as a specific customer property |
| `/images/hero/cover.webp` | Homepage hero background | Authentic lush lawn + yard sign |
| `/images/services/*.webp` | Service card photography | Ant mound, mosquito, soil sampling, core aeration |
| `/images/services/lawn-insects-damage-*.webp` | Lawn insects hero / damage example | Owner photo: brown turf patch beside sidewalk; do not invent pest ID in alt |
| `/images/services/lawn-fungus-large-patch*.webp` | Lawn fungus hero, Large Patch card, hub | Owner photo: circular yellow-brown patch in St. Augustine; labeled large patch |
| `/images/services/flower-beds/*` | Flower bed weed-control page photography | Owner bed photos; SEO slugs + alt in page; `-480/-640/-960.webp` + `-960.jpg`; shared card at `/images/services/flower-bed-card.webp` |
| ~~`/images/services/flower-bed.*`~~ | Removed | Legacy flower-bed hero/card set deleted Nov 2026 |
| `/images/about/kyle-tree-shrub-care.webp` (+ size ladder) | Legacy dormant-season tech/trailer photo | Kept for archival / optional reuse; superseded for hubs by action spray photo |
| `/images/services/tree-shrub-care/technician-spraying-ornamental-tree-shrubs-*.webp` (+ `-768.jpg`, `-card.webp`) | Tree & shrub action photography | Owner photo: technician spraying ornamental shrubs/tree; SEO slug; alt/caption in page + `manifest.json` |
| `/images/services/tree-shrub-care-card.webp` | Tree & shrub hub/card thumb | 720×540 cover crop of the action spray photo |
| `/images/about/kyle-robison.webp` | Kyle Robison, lead technician | Team portrait for About |
| `/images/about/gavin-broussard.webp` | Gavin Broussard, technician | Team portrait for About |
| `/images/about/moses-sunseri.webp` | Moses Sunseri, office administrator | Team portrait for About |
| `/images/about/chase-specialty-tech.webp` | Chase, specialty technician | Team portrait for About |
| `/images/about/stuart-technician.webp` | Stuart, technician | Team portrait for About |
| `/images/hero/truck.jpg` (+ webp) | Company truck | From WP `F250-2018-Pickup-Truck-Side-View.jpg` |
| `/images/hero/cover.jpg` | Cover / social imagery | From WP `Grow-Green-Weed-Control-Cover.jpg` |
| `/images/campaigns/facebook-nov/lawn-sign.jpg` | Lawn + yard sign | Campaign photography |
| `/images/campaigns/facebook-nov/community.jpeg` | Community / firefighter event | From WP `IMG_4748.jpeg` |
| `/images/campaigns/facebook-nov/truck.jpg` | Branded F-250 side view | From WP 2026/11 truck upload |
| `/images/service-areas/prairieville.webp` | Grow Green team and mascot at a Prairieville community event | Owner photo; also `.jpg` + 640/960/1280 webp |
| `/images/service-areas/grow-green-*-{nn}.webp` | Owner lawn / truck / property photos for local pages | SEO filenames; `-480.webp` companions; legacy `pool-{nn}.webp` copies kept |
| `/images/parishes/*-{640,960,1280}.webp` (+ `-1280.jpg`) | Parish hub heroes/gallery | Owner lawn/treatment photos; SEO filenames; alt/captions in `src/data/parish-media.ts` + `manifest.json` — do not invent city claims in alt text |
| `/images/brand/logo-64.webp` / `logo-128.webp` / `logo-192.webp` | Header/footer logo ladder | Replaces shipping full `logo.png` in chrome |
| `/images/mascot/*-216.webp` / `*-240.webp` / `*-320.webp` / `*-480.webp` | Display-sized mascot WebPs | Prefer over full PNGs above the fold |
| `/images/home/hero-lawn-{640,960,1280,1600}.webp` | Homepage / lawn-service hero ladder | CSS/`picture` select by viewport |
| `/images/blog/*-640.webp` | Blog hero / card thumbnails | One per published post |
| `/images/blog/inline/*.{webp,jpg,png}` | Original WP inline article photos | Restored via `npm run media:curate-blog`; mapped in `src/data/blog-inline-images.ts` |
| `/images/blog/woolly-aphids-on-crepe-myrtle-baton-rouge-640.webp` | Woolly aphid blog hero | Owner photo; curated via `scripts/curate-woolly-aphid-blog-photos.mjs` |
| `/images/blog/inline/woolly-aphid-*.{webp,jpg}` + `crepe-myrtle-after-tree-shrub-treatment.*` | Woolly aphid / sooty mold / after shots | Owner Burbank-area crepe myrtle photos embedded in curated article HTML |
| `/images/blog/january-lawn-care-south-louisiana-640.webp` | January lawn care blog hero | Crop of dormant winter lawn + Grow Green yard sign from `/images/hero/lawn-hero.jpg`; curated via `scripts/curate-january-lawn-care-blog-photos.mjs` |
| `/images/blog/inline/january-*.{webp,jpg}` | January lawn care article photos | Dormant lawn, soil probe, soil cores, winter treatment visit, burweed, and dense spring-goal turf; SEO filenames; alt/captions in the curated article HTML |
| `/images/services/plant-disease/sooty-mold-crepe-myrtle-720.webp` | Plant disease symptom card | Cropped from owner sooty-mold inline photo |
| `/images/services/plant-disease/woolly-aphid-bark-720.webp` | Plant disease symptom card | Cropped from owner woolly-aphid bark photo |
| `/images/services/plant-disease/crepe-myrtle-after-care-720.webp` | Plant disease local band | Cropped from owner after-treatment crepe myrtle photo |
| `/images/services/plant-disease/leaf-damage-example-{640,960}.webp` (+ `-960.jpg`) | Illustrative leaf-damage photo tip | From WP Fotolia archive; illustrative only—not a customer diagnosis |
| `/fonts/nunito-sans-latin.woff2` | Self-hosted Nunito Sans | Preloaded; replaces Google Fonts CSS request |

Machine-readable export: `docs/image-catalog.generated.json` (may lag until regenerated).

## Service-area photos

Assignments live in `src/data/service-area-images.ts` (merged onto every city page via `getServiceAreaPage`).

**SEO / optimization fields**

| Field | Behavior |
| --- | --- |
| Filename | `grow-green-lawn-care-*`, `grow-green-home-lawn-*`, `grow-green-service-truck-*` |
| `alt` | Unique per photo — describes what is visible (never invents a city location) |
| `caption` / `title` | Page-local service copy naming the city (service area, not “photo taken in”) |
| `width` / `height` | Intrinsic pixel size (sources are 480×640; Prairieville community is 1024×768) |
| `srcset` / `sizes` | Full + 480w (or 640w for Prairieville) |
| `og:image` | Primary gallery photo |
| JSON-LD | `ImageGallery` + `ImageObject` (`caption`, `description`, dims) |

### Dec 2026 expansion photos

The 16 expansion cities reuse the stock pool (`index % pool.length`) until real local photos are added. Real photos go in `public/images/service-areas/local/` and are registered in `src/data/service-area-local-photos.ts`; see `docs/service-area-photo-requests.md` and `scripts/process-local-service-area-photos.mjs`.

**Update (2026-12-16):** 34 owner-supplied local photos (480x640 webp + 640w) now live in `public/images/service-areas/local/` and are registered per page in `src/data/service-area-local-photos.ts` (2 per expansion page; 3 for Harahan and Holden). Alt text describes only what is visible. Captions use generic wording (no customer locations claimed).
