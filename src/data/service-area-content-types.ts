export type ServiceAreaSection = {
  heading: string;
  paragraphs: string[];
};

/** Local-page photo with SEO/accessibility fields. */
export type ServiceAreaImage = {
  src: string;
  alt: string;
  /** Visible caption — page-local, claims-safe (does not invent photo location). */
  caption: string;
  width: number;
  height: number;
  srcSet?: string;
  sizes?: string;
};

/** City-specific FAQ (rendered on the page and in FAQPage JSON-LD ahead of the shared FAQs). */
export type ServiceAreaFaq = {
  q: string;
  a: string;
};

/** Short, extractable fact row for the "At a glance" block (also helps AI answer engines). */
export type ServiceAreaFact = {
  label: string;
  value: string;
};

export type ServiceAreaContent = {
  headline: string;
  metaDescription: string;
  intro: string;
  sections: ServiceAreaSection[];
  /** Optional at-a-glance facts (parish, local setting, what we emphasize here). */
  facts?: ServiceAreaFact[];
  /** Optional city-specific FAQs; shown before the shared FAQs. */
  faqs?: ServiceAreaFaq[];
  /** Optional internal links to the service pages / guides that matter most for this community. */
  relatedLinks?: { label: string; href: string }[];
  /** Preferred nearby area slugs; falls back to parish/region clustering. */
  nearbySlugs?: string[];
  /** Primary photo (first gallery image). Prefer `images` when multiple. */
  image?: ServiceAreaImage;
  /** One or more local/service photos for the page gallery. */
  images?: ServiceAreaImage[];
};
