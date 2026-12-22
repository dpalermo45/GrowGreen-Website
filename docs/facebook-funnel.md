# Facebook estimate funnel (website)

Stable URL: `/facebook-estimate-request/`.

Default **off**. Enable only with runtime env `GGWC_FACEBOOK_FUNNEL_ENABLED=true`. Leave unset for local/preview unless you are testing this funnel.

## Query params

| Param | Behavior |
| --- | --- |
| `gg_offer` | Optional opaque UUID. Canonicalized to lowercase. Server looks up the approved offer. |
| `gg_intent=restart` or `estimate` | Tailored **non-promo** CTA. Restart always excludes acquisition discounts. Studio sends either a non-promo intent or an offer UUID. |

`lead_source` remains `Facebook Ad - Estimate Request`. UTMs, `campaign_id`, and `ad_id` stay on the existing attribution path.

## Offer lookup

Website server (never the browser) calls:

`GET {CRM_BASE}/integrations/api/v1/facebook-offers/{uuid}/?campaign_id={campaign_id}&ad_id={ad_id}`

Same CRM base URL + Bearer key as lead intake. `Cache-Control: no-store`. No website offer cache.

Expected JSON strings: `offer_id`, `headline`, `detail`, `cta`, `expires_at`, `source`.

Approved offers replace seasonal landing copy (including the mobile sticky CTA) and show terms + expiry.

Invalid, inactive, expired, or unavailable offers show a clear unavailable message and the evergreen free-estimate page.

## Lead POST

The form may send `facebook_offer_id` only after the page verified the offer. `/api/leads/website/` re-verifies the UUID and forwards it to CRM only when still approved. If a displayed offer becomes unavailable at submission, the server returns 409 and asks the visitor to check the current terms before proceeding. A visit that begins with an invalid offer shows an evergreen form. Live offers require both Meta identifiers. The CRM rechecks the offer against its launch record before binding it to a new lead.

## Local mock

`GGWC_CRM_MODE=mock` (default) never calls CRM.

- Active mock offer: `aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa`
- Inactive mock offer: `bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb`

Example: `/facebook-estimate-request/?gg_offer=aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa` with the flag on.

## Non-goals

- Do not enable this flag on production from this repo change.
- Do not call live CRM from local tests.
- Do not put CRM secrets in the browser.
