export type BreadcrumbItem = {
  name: string;
  /** Absolute or site-relative path; normalized to absolute for JSON-LD. */
  path: string;
};

const SITE_ORIGIN = "https://growgreenweedcontrol.com";

export function absoluteSiteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_ORIGIN}${normalized}`;
}

/** Schema.org BreadcrumbList for JSON-LD. */
export function breadcrumbListJsonLd(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteSiteUrl(item.path),
    })),
  };
}

/** Home → Services → service page. */
export function serviceBreadcrumbs(name: string, path: string): BreadcrumbItem[] {
  return [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
    { name: name, path },
  ];
}

/** Home → Service Areas → city. */
export function cityHubBreadcrumbs(cityName: string, slug: string): BreadcrumbItem[] {
  return [
    { name: "Home", path: "/" },
    { name: "Service Areas", path: "/service-areas/" },
    { name: cityName, path: `/service-areas/${slug}/` },
  ];
}

/** Home → Service Areas (or parish label) → geo/parish page. */
export function geoBreadcrumbs(pageName: string, path: string): BreadcrumbItem[] {
  return [
    { name: "Home", path: "/" },
    { name: "Service Areas", path: "/service-areas/" },
    { name: pageName, path },
  ];
}

/**
 * Collapse whitespace and ensure brand suffix for geo seoTitle values.
 * Does not invent marketing claims — formatting only.
 */
export function normalizeGeoSeoTitle(title: string, brand = "Grow Green Weed Control"): string {
  const collapsed = title.replace(/\s+/g, " ").trim();
  if (!collapsed) return `${brand}`;
  const brandPattern = new RegExp(`\\|\\s*${brand.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "i");
  if (brandPattern.test(collapsed)) return collapsed;
  if (collapsed.toLowerCase().endsWith(brand.toLowerCase())) return collapsed;
  return `${collapsed} | ${brand}`;
}
