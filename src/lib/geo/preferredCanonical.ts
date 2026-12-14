import { serviceAreas, serviceAreaHubs } from "../../data/service-areas";
import type { GeoPage } from "../../data/geo-pages.generated";

/** Normalize path to leading + trailing slash form used across the site. */
export function normalizeSitePath(path: string): string {
  const trimmed = path.trim();
  if (!trimmed || trimmed === "/") return "/";
  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

/**
 * Specialty city×service landings that intentionally keep their own canonical
 * (not folded into the city hub). Fire ants is the only current example.
 */
function isSpecialtyGeoPath(path: string): boolean {
  return normalizeSitePath(path).includes("fire-ant");
}

/**
 * Legacy geo / parish paths → preferred organic canonical.
 *
 * City treatment / fertilization / weed-control duplicates → `/service-areas/{slug}/`.
 * Parish relatedUrls (e.g. Ascension fert / weed) → primary parish hub existingUrl.
 * Specialty (fire-ant) and primary parish hubs stay self-canonical (not listed here).
 */
function buildLegacyPreferredCanonicalMap(): Map<string, string> {
  const map = new Map<string, string>();

  for (const area of serviceAreas) {
    const preferred = `/service-areas/${area.slug}/`;
    const legacy = [area.existingUrl, ...(area.relatedUrls ?? [])].filter(
      (u): u is string => Boolean(u),
    );
    for (const url of legacy) {
      if (isSpecialtyGeoPath(url)) continue;
      map.set(normalizeSitePath(url), preferred);
    }
  }

  for (const hub of serviceAreaHubs) {
    const primary = hub.existingUrl ? normalizeSitePath(hub.existingUrl) : null;
    if (!primary) continue;
    for (const url of hub.relatedUrls ?? []) {
      map.set(normalizeSitePath(url), primary);
    }
  }

  return map;
}

const legacyPreferredCanonical = buildLegacyPreferredCanonicalMap();

/** Preferred organic canonical for a geo/parish page path (always normalized). */
export function preferredCanonicalForGeoPath(path: string): string {
  const normalized = normalizeSitePath(path);
  return legacyPreferredCanonical.get(normalized) ?? normalized;
}

/** Preferred organic canonical for a resolved geo page. */
export function preferredCanonicalForGeoPage(page: Pick<GeoPage, "path">): string {
  return preferredCanonicalForGeoPath(page.path);
}

/** True when this geo URL should appear in the sitemap (it is its own preferred canonical). */
export function geoPathIsSitemapCanonical(path: string): boolean {
  const normalized = normalizeSitePath(path);
  return preferredCanonicalForGeoPath(normalized) === normalized;
}

/** All legacy → preferred mappings (for tests / docs). */
export function legacyGeoCanonicalEntries(): Array<{ from: string; to: string }> {
  return [...legacyPreferredCanonical.entries()]
    .map(([from, to]) => ({ from, to }))
    .sort((a, b) => a.from.localeCompare(b.from));
}
