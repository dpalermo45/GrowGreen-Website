/** Match the landing page to the city in the ad. Only known campaign tags map to an area. */
export type FacebookAdArea = {
  key: string;
  /** Used in "Serving {label}" and body copy. */
  label: string;
  towns: string;
  cityExample: string;
  zipExample: string;
};

const AREAS = {
  ascension: {
    key: "ascension",
    label: "Ascension Parish",
    towns: "Gonzales, Prairieville, St. Amant",
    cityExample: "Gonzales",
    zipExample: "70737",
  },
  livingston: {
    key: "livingston",
    label: "Denham Springs, Walker & Watson",
    towns: "Denham Springs, Walker, Watson",
    cityExample: "Denham Springs",
    zipExample: "70726",
  },
  northshore: {
    key: "northshore",
    label: "the Northshore",
    towns: "Covington, Mandeville, Madisonville",
    cityExample: "Covington",
    zipExample: "70433",
  },
  kenner: {
    key: "kenner",
    label: "Kenner & Metairie",
    towns: "Kenner, Metairie",
    cityExample: "Metairie",
    zipExample: "70001",
  },
  westBatonRouge: {
    key: "west-baton-rouge",
    label: "West Baton Rouge",
    towns: "Addis, Brusly, Port Allen",
    cityExample: "Port Allen",
    zipExample: "70767",
  },
} as const satisfies Record<string, FacebookAdArea>;

/** Tags on the live winter ads, so those ads need no edits. */
const AD_TAGS: Record<string, FacebookAdArea> = {
  w26_530: AREAS.ascension,
  w26_236: AREAS.livingston,
  w26_237: AREAS.livingston,
  w26_238: AREAS.livingston,
  w26_235: AREAS.northshore,
  w26_297: AREAS.kenner,
  w26_232: AREAS.westBatonRouge,
};

/**
 * Campaign names that cover one area. Broad campaigns, such as the core service
 * area or both river markets, are left out so nobody sees the wrong city.
 */
const CAMPAIGN_PATTERNS: Array<[RegExp, FacebookAdArea]> = [
  [/^winter26_ascension(_|$)/, AREAS.ascension],
  [/^winter26_livingston(_|$)/, AREAS.livingston],
  [/^winter26_west_baton_rouge(_|$)/, AREAS.westBatonRouge],
  [/(^|_)(northshore|covington_mandeville)(_|$)/, AREAS.northshore],
  [/(^|_)kenner(_and)?_metairie(_|$)/, AREAS.kenner],
];

export function resolveFacebookAdArea(params: URLSearchParams): FacebookAdArea | null {
  const tag = (params.get("utm_content") || "").trim().toLowerCase();
  if (Object.hasOwn(AD_TAGS, tag)) return AD_TAGS[tag];
  const campaign = (params.get("utm_campaign") || "").trim().toLowerCase().slice(0, 200);
  return CAMPAIGN_PATTERNS.find(([pattern]) => pattern.test(campaign))?.[1] ?? null;
}
