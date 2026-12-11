# Meta Pixel (website PageView + Lead)

Browser Meta Pixel for the Grow Green marketing site. CRM Conversions API / Subscribe / Purchase remain **out of scope** here.

## Behavior

| Concern | Behavior |
| --- | --- |
| Install location | Shared `src/layouts/BaseLayout.astro` (all public pages) |
| Pixel ID | From `PUBLIC_META_PIXEL_ID` (production value: `1014961828315598`) |
| Local / preview | Leave `PUBLIC_META_PIXEL_ID` empty → no `fbq` script, no noscript pixel |
| Init | Once per browsing context (`window.__ggwcMetaPixelInitialized`) |
| PageView | Once per distinct `pathname + search`; also listens for `astro:page-load` if client navigation is added later |
| Lead | `window.ggwcTrackMetaLead` after confirmed `POST /api/leads/website/` acceptance only |
| Lead `eventID` | Same value as CRM `browser_event_id` / form idempotency key; retries reuse it |
| Lead `eventID` shape | CRM-safe: ≤128 chars, `[A-Za-z0-9\-_:.]+` (matches `normalize_browser_event_id`) |
| Lead params | Empty object `{}` — no names, email, phone, or form contents |
| Attribution | Shared `src/lib/analytics/attribution.ts`: UTM / fbclid / gclid / fbp / fbc / `campaign_id` / `ad_id`; session first-touch; synthesize `fbc` from `fbclid` when `_fbc` cookie missing |
| Consent | Honors `window.__ggwcMarketingConsent === false` (explicit deny). Unset consent allows tracking |
| Duplicate IDs | Do not also paste a Divi/GTM Pixel with a different or same ID |
| Failure isolation | Pixel/consent failures never block lead submit or success UI |

## Lead acceptance (required)

Browser Lead fires only when **all** are true:

1. HTTP response is OK
2. JSON `ok === true`
3. `customer_id` is non-null / non-empty
4. Not honeypot soft-success (`ignored !== true`)
5. Not mock CRM (`mocked !== true`)
6. Pixel available (`fbq`) and marketing consent not denied
7. This `browser_event_id` has not already fired Lead (memory + `sessionStorage`)

Bare HTTP 2xx without a confirmed `customer_id` is **not** a lead.

## Forms covered

| Form | Component | Notes |
| --- | --- | --- |
| Homepage / service / campaign embed | `QuoteForm.astro` | Shared helper after acceptance |
| Request a quote | `RequestQuotePage.astro` | Shared helper after acceptance |
| Facebook November LP | `FacebookNovemberLanding.astro` | Consolidated onto shared helper (no raw `fbq('Lead')`) |

**Not** Lead events: careers applications, button clicks, form views, validation failures, rejected/failed requests, or revisits of retired `/thank-you/` URLs (those redirect home; confirmation is inline on the form page).

## Required production env (Render)

```bash
PUBLIC_META_PIXEL_ID=1014961828315598
```

Already required for PageView. Lead uses the same Pixel; no extra website env vars.

Do **not** set this in local `.env` unless you intentionally want Pixel traffic from localhost.

## Verify after deploy (not claimed until done)

1. Submit a live quote (office-aware): Events Manager shows one `Lead` with `eventID` matching CRM `browser_event_id`.
2. Retry / double-click / refresh after inline success: no second Lead for the same id.
3. Mock/local: no Lead (Pixel off or `mocked: true`).
4. Consent deny (`__ggwcMarketingConsent = false`): submit still succeeds; no Lead.

## Attribution contract (website → CRM → CAPI)

| Field | Website behavior |
| --- | --- |
| `utm_*` | From URL, else session first-touch, else form defaults (door hanger / tech card) |
| `fbclid` / `gclid` | URL or session first-touch |
| `fbp` | `_fbp` cookie (refreshed each capture) |
| `fbc` | `_fbc` cookie, else `fb.1.{ms}.{fbclid}` when `fbclid` present |
| `campaign_id` / `ad_id` | From `campaign_id` / `ad_id` (aliases `campaign.id` / `ad.id`) query params |
| `browser_event_id` | Form idempotency UUID; Pixel `eventID` uses the same value |
| `event_source_url` | Current page URL |

CRM `enqueue_lead_created` reuses `browser_event_id` as CAPI `event_id` for Pixel↔server dedupe. Website never enables CAPI.

## Non-goals (follow-up elsewhere)

- Do not enable CRM `META_CAPI_*` / flip `GGWC_SOCIAL_CAPI_DRY_RUN` from this website change.
- CRM already documents `browser_event_id` dedupe + server CAPI queue — preserve that contract; do not change CRM code here.
- CRM Academy / MCP knowledge updates are proposed in `docs/crm-doc-proposals.md` only — not applied here.
- CRM Studio `default_guided_ad_link_url` currently stamps `utm_*` only — appending `campaign_id={{campaign.id}}&ad_id={{ad.id}}` (or numeric ids at create time) is a CRM-side follow-up.
