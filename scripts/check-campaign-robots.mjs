import fs from "node:fs";

/**
 * Post-build smoke: campaign robots meta + sitemap membership.
 * Expects `dist/client/` from `astro build`.
 */
const checks = [
  {
    slug: "facebook-estimate-request",
    expectRobots: "index, follow",
    expectInSitemap: true,
  },
  {
    slug: "request-an-estimate-facebook-50",
    expectRobots: "noindex, follow",
    expectInSitemap: false,
  },
  {
    slug: "gym-member-lawn-care-special",
    expectRobots: "noindex, follow",
    expectInSitemap: false,
  },
  {
    slug: "nextdoor-estimate-request",
    expectRobots: "noindex, follow",
    expectInSitemap: false,
  },
  {
    slug: "post-card-estimate-request",
    expectRobots: "noindex, follow",
    expectInSitemap: false,
  },
  {
    slug: "trucklead",
    expectRobots: "noindex, follow",
    expectInSitemap: false,
  },
  {
    slug: "lawn-care-blog",
    expectRobots: "index, follow",
    expectInSitemap: true,
  },
];

const geoCanonicalChecks = [
  {
    slug: "lawn-treatments-baton-rouge",
    expectCanonicalIncludes: "/service-areas/baton-rouge/",
    expectInSitemap: false,
  },
  {
    slug: "fire-ant-treatments-baton-rouge",
    expectCanonicalIncludes: "/fire-ant-treatments-baton-rouge/",
    expectInSitemap: true,
  },
];

let failed = 0;
const sm = fs.readFileSync("dist/client/sitemap.xml", "utf8");

for (const c of checks) {
  const html = fs.readFileSync(`dist/client/${c.slug}/index.html`, "utf8");
  const robots = (html.match(/name="robots" content="([^"]+)"/) || [])[1] || "";
  const inSitemap = sm.includes(`/${c.slug}/`);
  const robotsOk = robots === c.expectRobots;
  const sitemapOk = inSitemap === c.expectInSitemap;
  console.log(
    c.slug,
    "robots=",
    robots,
    robotsOk ? "OK" : `EXPECTED ${c.expectRobots}`,
    "| sitemap=",
    inSitemap,
    sitemapOk ? "OK" : `EXPECTED ${c.expectInSitemap}`,
  );
  if (!robotsOk || !sitemapOk) failed += 1;
}

for (const g of geoCanonicalChecks) {
  const html = fs.readFileSync(`dist/client/${g.slug}/index.html`, "utf8");
  const canonical = (html.match(/rel="canonical" href="([^"]+)"/) || [])[1] || "";
  const inSitemap = sm.includes(`/${g.slug}/`);
  const canonicalOk = canonical.includes(g.expectCanonicalIncludes);
  const sitemapOk = inSitemap === g.expectInSitemap;
  console.log(
    g.slug,
    "canonical=",
    canonical,
    canonicalOk ? "OK" : `EXPECTED …${g.expectCanonicalIncludes}`,
    "| sitemap=",
    inSitemap,
    sitemapOk ? "OK" : `EXPECTED ${g.expectInSitemap}`,
  );
  if (!canonicalOk || !sitemapOk) failed += 1;
}

if (failed) {
  console.error(`\n${failed} check(s) failed`);
  process.exit(1);
}
console.log("\nAll campaign / geo canonical checks passed");
