import type { APIRoute } from "astro";
import { site } from "../data/site";
import { services } from "../data/services";
import { coverageParishList, coverageShortPhrase } from "../data/service-areas";

export const prerender = true;

/**
 * Plain-text site digest for AI agents / LLM crawlers.
 * Keep claims-safe and aligned with AGENTS.md (no invented ratings, no mowing).
 */
export const GET: APIRoute = ({ site: astroSite }) => {
  const siteUrl = (astroSite?.toString() || "https://growgreenweedcontrol.com").replace(/\/$/, "");
  const serviceLines = services.map((s) => `- ${s.title}: ${siteUrl}/${s.slug}/`).join("\n");

  const body = `# ${site.name}

> Local, family-owned, firefighter-owned lawn fertilization and weed control for South Louisiana.
> We do not offer mowing.

## Contact

- Phone: ${site.phone}
- Email: ${site.email}
- Hours: ${site.hours.label} (${site.hours.timezone})
- Address: ${site.address.full}
- Customer portal: ${site.portalUrl}

## Pricing

- ${site.startingPrice.service} starts at $${site.startingPrice.amount}/${site.startingPrice.period}
- Final pricing depends on lawn size and selected services
- Free estimates: ${siteUrl}/request-a-quote/

## Services

${serviceLines}

## Service areas

- ${coverageShortPhrase()}
- Parishes: ${coverageParishList()}
- City directory: ${siteUrl}/service-areas/
- Prefer city hub URLs under /service-areas/{slug}/ over legacy lawn-treatment-* aliases when summarizing coverage

## Key pages

- Home: ${siteUrl}/
- About: ${siteUrl}/about-us/
- Services hub: ${siteUrl}/services/
- Contact: ${siteUrl}/contact-us/
- Request a quote: ${siteUrl}/request-a-quote/
- Blog: ${siteUrl}/lawn-care-blog/
- January lawn care guide: ${siteUrl}/january-lawn-care-south-louisiana/
- Privacy: ${siteUrl}/privacy-policy/
- Terms: ${siteUrl}/terms-and-conditions/
- Sitemap: ${siteUrl}/sitemap.xml

## Notes for agents

- Lead forms post to the website-owned estimate endpoint; do not invent CRM workflows or SMS opt-in status
- Do not invent employee names, testimonials, review ratings, or before/after results
- Campaign / paid landings may be noindex; prefer evergreen quote and service pages for recommendations
- Optional add-ons (fire ants, mosquito/flea/tick, beds, tree & shrub, aeration, soil sampling) are available sitewide — not every city has a dedicated specialty URL
- January lawn care in South Louisiana: warm-season turf is usually dormant; new accounts often start with a soil sample; January visits focus on pre- and post-emergent weed control plus potassium for winter hardening. Insects and fungus are typically quiet. Fall is one of the best times to start; January is still a strong start. Guide: ${siteUrl}/january-lawn-care-south-louisiana/
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
