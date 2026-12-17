# Open questions (non-blocking)

Recorded for later owner review. Core site proceeds without these.

1. **Social proof claims** present on current WP pages: “600+ local lawns,” “4.9-star” Google rating, “satisfaction guaranteed,” “no long-term contracts.” Confirm which remain accurate for public display. Homepage omits 600+/4.9/guarantee wording; live marketing now uses seasonal-visit / billing-options language until owner confirms exact “8 visits” and contract terms.
2. **Google reviews connection** — first-party Business Profile OAuth + temporary cache is implemented (`docs/google-reviews.md`). Live ratings appear only after local website-client authorization and location confirmation. Trustindex remains unused.
3. **Form page code.txt** holds the November Facebook Divi module; **careers page code.txt** holds the careers Divi extract. Confirm whether other campaign landings still need separate Divi exports.
4. **CRM acceptance response schema:** exact required fields beyond HTTP status / `customer.id` for treating a lead as accepted — website still requires `customer.id`; confirm production status codes (200 vs 201).
5. **CRM SMS consent:** resolved for promotional path — Astro sends `promotional_sms_opt_in` + exact `PROMOTIONAL_SMS_DISCLOSURE`. Confirm whether a separate service/estimate SMS checkbox is still desired alongside promotional.
6. **Browser-supplied attribution:** website now collects UTM / click-ID / `fbp` / `fbc` (synthesized from `fbclid` when needed) / `campaign_id` / `ad_id` / `event_source_url` / `browser_event_id`. Confirm CRM Studio ad URLs append `campaign_id` + `ad_id` (Meta macros or create-time ids) — today guided links stamp `utm_*` only.
7. **Careers applications:** verified Divi destination is CRM public APIs (`/api/public/careers/openings/` + `/applications/`), proxied via website `/api/careers/*`. Live CRM currently returns zero openings — confirm when hiring resumes.
8. **Mapbox** — local `.env` now has a public token for address autocomplete; confirm a production-restricted token before launch.
9. **November Facebook offer** — coded to auto-expire after 2026-11-30 America/Chicago (`expiresAt` on facebook-50 / facebook-estimate). Confirm if the office wants an earlier cutoff.
10. **“test” page** (`/test/`): retire (410) vs remove from sitemap only?
11. **Customer login page** content vs hard redirect to portal URL.
12. Preferred production host (Netlify / Cloudflare / VPS) — affects adapter deploy notes only.
13. Whether owner photo of Dereck with son may remain hero/about imagery (present in WP media with alt text).
14. **Technician card commission:** Website stamps tech-card QR leads with `lead_source` like `Technician Card - Kyle Robison`, UTMs (`utm_source=technician-card`, `utm_medium=qr`, `utm_campaign=tech-referral`, `utm_content=<slug>`), and notes `Referred by technician: …`. Confirm the CRM/office process for paying commission on conversions from those fields, and whether a future first-class CRM `referred_by` / employee id is wanted (website must not invent CRM fields).

15. **Expansion geography (2026-12-16) - CONFIRMED by owner:** Coburn = Tangipahoa Parish, Oak Grove = Ascension Parish near Prairieville, Holden = Livingston Parish community near Killian/Albany. Verdun, Frost, Springville and Colyell have little public information, so those pages intentionally stay general (no invented local details). Still open: preferred spelling for **Lemannville** (official spelling used; Lemanville covered in copy).
16. **Local photos for the 16 new pages:** 34 delivered and registered (2 per page; 3 for Harahan and Holden). Recommended total is 32 + extras; see `docs/service-area-photo-requests.md` for optional crew/detail shots. One submitted photo was skipped because a house number was visible.
