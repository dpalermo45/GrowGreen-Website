import type { ServiceAreaContent } from "../service-area-content-types";

/**
 * Expansion batch (Dec 2026): River Parishes + Metro New Orleans communities.
 * Geography is limited to well-documented facts (parish, river side, corridor roads).
 * No customer counts, testimonials, or invented before/after claims.
 */
export const batchExpansionRiverMetro: Record<string, ServiceAreaContent> = {
  reserve: {
    headline: "Lawn fertilization and weed control in Reserve, LA",
    metaDescription:
      "Lawn fertilization and weed control for Reserve, LA homes along the River Road corridor in St. John the Baptist Parish. Firefighter-owned Grow Green. From $39/mo.",
    intro:
      "Reserve sits on the east bank of the Mississippi River between LaPlace and Garyville, where river-deposited clay and silt, a high water table, and a long humid summer decide what a lawn can and cannot do. Storm seasons have left some yards here with lost shade trees, patched sod, and bare spots that weeds claimed first. Grow Green Weed Control, a family-owned and firefighter-owned crew out of St. Amant, takes on Reserve lawns with fertilization and weed control and adds treatments only where a yard calls for them. Pricing begins at $39 a month and scales with the size of the lawn and the services you pick.",
    facts: [
      { label: "Parish", value: "St. John the Baptist Parish" },
      { label: "Local setting", value: "East bank of the Mississippi, between LaPlace and Garyville" },
      { label: "Common conditions", value: "Heavy river clay, high water table, storm-disturbed lawns" },
      { label: "What we emphasize here", value: "Weed control on thin turf, balanced feeding, aeration where compaction shows" },
      { label: "Starting price", value: "Lawn fertilization and weed control from $39/month" },
    ],
    sections: [
      {
        heading: "River clay, standing water, and shallow roots",
        paragraphs: [
          "The soils around Reserve were built by the river, and they behave like it: dense, slow to drain, and prone to cracking in a dry August then staying soggy after a week of storms. Turf roots stay shallow in saturated clay, which makes lawns look fine in spring and fall apart in July. We keep nitrogen measured rather than heavy, because pushing top growth on a weak root system invites brown patch and gives dollarweed and nutsedge more of the wet ground they love.",
          "Where water sits, liquid aeration or core aeration can help roots reach air and moisture again, and a soil sample is a sensible first step when a Reserve lawn stays pale no matter how it is fed. Results from the lab tell us about pH and nutrient balance so amendments are chosen for the soil under your grass, not guessed from the neighbor's yard.",
        ],
      },
      {
        heading: "Rebuilding turf after tree loss and storm repairs",
        paragraphs: [
          "When a mature shade tree comes down, the St. Augustine that grew happily beneath it suddenly sits in full sun, and the stress shows within a season. Patches of replacement sod, graded repair areas, and driveway or fence work add bare soil that weeds colonize before grass can fill in. Our approach is to hold weeds back with timed pre-emergent barriers, spot-treat what breaks through, and feed gradually so new turf thickens instead of burning.",
          "Flower beds around damaged or replanted foundations need the same discipline. Our flower bed weed control and fertilization service keeps fresh mulch from turning into a weed nursery, and tree and shrub care helps stressed ornamentals recover. If fire ants moved into disturbed soil along slab edges or beds, mound treatments can be scheduled alongside regular lawn visits.",
        ],
      },
      {
        heading: "Estimates for Reserve and the LaPlace–Garyville corridor",
        paragraphs: [
          "Each Reserve address is quoted individually. Tell us about the grass you think you have, how much of the yard is open lawn, and whether the problem is thin turf, weeds, ants, or all three. We outline what each visit is meant to accomplish and what the monthly cost looks like before anything is scheduled. Grow Green does not offer mowing; our work is treatment-focused.",
          "Reach the office at (225) 461-3199 on weekdays from 8 AM to 4 PM Central, or send the form on this page with your service address. Neighbors in nearby LaPlace and Garyville can reach us the same way, and we are happy to confirm coverage if your address sits just outside the listed communities.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you treat lawns in Reserve, LA?",
        a: "Yes. Reserve in St. John the Baptist Parish is one of the communities where Grow Green Weed Control accepts customers. Send your service address for a free estimate so we can confirm coverage for your property.",
      },
      {
        q: "Can weed control help a Reserve lawn that lost its shade trees?",
        a: "It can help the lawn recover. Newly sunny St. Augustine often thins out, and weeds fill the gaps. A timed weed-prevention schedule plus measured fertilization gives remaining turf room to thicken, though badly damaged areas may still need new sod.",
      },
      {
        q: "Is soil sampling worth it for heavy river clay?",
        a: "Often, yes. A soil sample shows pH and nutrient levels so we can correct what is actually off instead of repeating fertilizer that the soil cannot use.",
      },
    ],
    relatedLinks: [
      { label: "Soil sampling", href: "/soil-sample/" },
      { label: "Liquid aeration", href: "/liquid-aeration/" },
    ],
    nearbySlugs: ["laplace", "destrehan", "lutcher", "gramercy", "paulina"],
  },

  destrehan: {
    headline: "Lawn care, fertilization, and weed control in Destrehan, LA",
    metaDescription:
      "Shade-smart lawn fertilization and weed control for Destrehan, LA in St. Charles Parish, with optional flower bed and tree care. Firefighter-owned. From $39/mo.",
    intro:
      "Destrehan is an established River Road community in St. Charles Parish, between Kenner and LaPlace, with mature oaks, older neighborhoods, and yards that are as much shade and landscaping as they are open grass. That mix is hard on a one-size lawn program: St. Augustine thins under the canopy, weeds take the thin spots, and humid summers invite fungus. Grow Green Weed Control works Destrehan yards from our St. Amant base as a family-owned, firefighter-owned team, pairing fertilization and weed control with bed, tree, and pest care when you want it. Lawn programs begin at $39 a month, with the final figure set by lawn size and services.",
    facts: [
      { label: "Parish", value: "St. Charles Parish" },
      { label: "Local setting", value: "East bank River Road corridor between Kenner and LaPlace" },
      { label: "Common conditions", value: "Mature tree shade, established landscaping, humid summers" },
      { label: "What we emphasize here", value: "Shade-tolerant feeding, bed weed control, tree and shrub care" },
      { label: "Starting price", value: "Lawn fertilization and weed control from $39/month" },
    ],
    sections: [
      {
        heading: "Oak shade, older lots, and what that does to turf",
        paragraphs: [
          "Established Destrehan neighborhoods carry the kind of tree canopy newer suburbs spend decades trying to grow. Under it, St. Augustine gets a few hours of direct sun and a lot of leaf litter, and it responds badly to heavy summer nitrogen. We favor lighter, better-timed feedings in shade and reserve stronger programs for the sunny front strip, so a single yard may need two different approaches.",
          "Shade also changes which weeds win. Dollarweed, violets, and moss-adjacent thin spots tend to show up where turf is weakest, and fungus holds on in leaf-covered grass that stays damp. Weed control here is less about blanket spraying and more about timing pre-emergent barriers correctly and treating what actually breaks through.",
        ],
      },
      {
        heading: "Beds, shrubs, and trees are half the yard",
        paragraphs: [
          "Many Destrehan lots are planted as much as they are grassed: azaleas, crepe myrtles, and foundation beds that frame brick fronts. Our flower bed weed control and fertilization service keeps mulch lines crisp without constant pulling, and tree and shrub care covers nutrition and targeted pest or disease treatments on ornamentals that anchor the property.",
          "Lawn fungus and insect treatments are available when brown patch, chinch bugs, or caterpillars show up in the heat of summer, and fire ant treatments handle mounds along slabs, beds, and sunny borders. Optional mosquito, flea, and tick treatments can help where shade and moisture keep the backyard buggy.",
        ],
      },
      {
        heading: "How we quote a Destrehan property",
        paragraphs: [
          "We look at treatable turf, how much of it is shade versus sun, and what you want help with. Smaller or heavily planted lots are priced from the lawn area we actually treat, not a flat number for the whole parcel. Plans start at $39 per month for lawn fertilization and weed control, and add-ons are only included when you ask for them.",
          "The office line, (225) 461-3199, is answered Monday to Friday between 8 AM and 4 PM Central, and the form on this page is open around the clock. Our office is in St. Amant, and the same local team handles estimates, questions, and follow-up for Destrehan, Kenner, and LaPlace addresses. We do not offer mowing.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you serve Destrehan, LA?",
        a: "Yes. Destrehan in St. Charles Parish is an accepted Grow Green service area. Send the property address with your estimate request so we can confirm coverage.",
      },
      {
        q: "Can you help a shady Destrehan yard with thin St. Augustine?",
        a: "Yes. Shaded turf needs lighter, better-timed feeding and careful weed control. We note sun and shade zones during the estimate so recommendations match the yard, though very dense shade may limit how thick any grass can grow.",
      },
    ],
    relatedLinks: [
      { label: "Tree and shrub care", href: "/tree-and-shrub-care/" },
      { label: "Flower bed weed control and fertilization", href: "/flower-bed-weed-control-and-fertilization/" },
    ],
    nearbySlugs: ["kenner", "laplace", "reserve", "harahan", "metairie"],
  },

  lemannville: {
    headline: "Lawn fertilization and weed control in Lemannville, LA",
    metaDescription:
      "Lawn fertilization and weed control for Lemannville (Lemanville), LA along the River Road in Ascension Parish. Firefighter-owned Grow Green. Plans from $39/mo.",
    intro:
      "Lemannville—sometimes written Lemanville—is a small River Road community on Louisiana Highway 18, about six miles east of Donaldsonville on the west bank of the Mississippi. Yards here tend to be generous: deep front lawns, live oaks, and open exposure to the levee-side sun and wind. Grow Green Weed Control, our St. Amant-based family and firefighter team, accepts Lemannville addresses for fertilization and weed control and offers add-on treatments as needed. Monthly plans begin at $39, and your actual price follows the size of the lawn and the services you select.",
    facts: [
      { label: "Parish", value: "Ascension Parish (community also touches St. James Parish)" },
      { label: "Local setting", value: "West bank River Road (LA 18), east of Donaldsonville" },
      { label: "Common conditions", value: "Large frontage lawns, live oaks, open sun and wind near the levee" },
      { label: "What we emphasize here", value: "Weed control across big lawns, tree and shrub care, aeration on compacted clay" },
      { label: "Also searched as", value: "Lemanville" },
    ],
    sections: [
      {
        heading: "Big frontage, open sun, and River Road weather",
        paragraphs: [
          "Lawns along the west bank River Road are often long and shallow, with the house set back from the highway and a wide stretch of grass in front. That much open exposure means heat stress in July, and it means weeds like crabgrass and doveweed have a lot of room to establish at the edges where grass thins near the road and drive. We time pre-emergent barriers to when those weeds actually germinate here and follow with post-emergent control rather than repeating the same pass every visit.",
          "Bermuda and St. Augustine are both common on River Road properties. Bermuda handles the full-sun frontage and needs steady nutrition to stay dense, while St. Augustine near the house and under trees wants a gentler schedule. We match fertilizer and herbicide choices to each zone instead of treating the whole acre the same.",
        ],
      },
      {
        heading: "Live oaks, ornamentals, and soil that packs down",
        paragraphs: [
          "Mature live oaks define many Lemannville properties, and they compete with the grass beneath them for water and nutrients. Tree and shrub care helps keep nearby ornamentals healthy, and flower bed weed control keeps beds beneath oaks from filling with leaf-litter weeds. Where oak roots and constant traffic compact the clay, core aeration or liquid aeration can open the soil so water soaks in instead of running to the ditch.",
          "A soil sample is useful on older River Road properties where the lawn has been fed the same way for years. It tells us whether pH or nutrient balance is the reason a lawn stays pale, so the fix is targeted. Fire ant and mosquito, flea, and tick treatments are available where ditches and open lawns invite pests.",
        ],
      },
      {
        heading: "Estimates for Lemannville and the Donaldsonville side of the parish",
        paragraphs: [
          "We quote Lemannville properties by treatable lawn area, not by the size of the parcel on paper. Large frontages can be priced for the lawn you want treated, and you will see the monthly cost and what each visit is meant to do before anything is scheduled. Mowing is not part of our service.",
          "You can phone (225) 461-3199 on weekdays, 8 AM to 4 PM Central, or drop your River Road address into the estimate form. We also serve nearby Donaldsonville, Darrow, and Convent, and we can confirm coverage if your River Road address is close to a community line.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Lemannville the same as Lemanville?",
        a: "Yes. The community is officially spelled Lemannville, but it is often written Lemanville. Either way, Grow Green accepts customers there and can confirm coverage from your service address.",
      },
      {
        q: "Do you treat large River Road lawns in Lemannville?",
        a: "Yes. Pricing is based on the lawn area we actually treat, so a deep front lawn is quoted for that turf rather than the whole parcel.",
      },
    ],
    relatedLinks: [
      { label: "Tree and shrub care", href: "/tree-and-shrub-care/" },
      { label: "Core aeration", href: "/core-aeration/" },
    ],
    nearbySlugs: ["donaldsonville", "darrow", "convent", "palo-alto", "gramercy"],
  },

  "palo-alto": {
    headline: "Lawn treatment and weed control in Palo Alto, LA",
    metaDescription:
      "Lawn fertilization and weed control for Palo Alto, LA near Donaldsonville in Ascension Parish cane country. Firefighter-owned Grow Green. Plans from $39/mo.",
    intro:
      "Palo Alto is a quiet Ascension Parish community about three miles west of Donaldsonville, on the Bayou Lafourche side of the parish where sugarcane fields still wrap around homesites. Heavy clay, open ditches, and field edges shape the lawns here more than subdivision rules do. From our St. Amant office, Grow Green Weed Control, family-owned and firefighter-owned, takes Palo Alto customers for fertilization and weed control, with ant, bed, and aeration work available separately. A plan starts at $39 a month; lawn size and chosen services set the final price.",
    facts: [
      { label: "Parish", value: "Ascension Parish" },
      { label: "Local setting", value: "West of Donaldsonville, Bayou Lafourche side, cane-field edges" },
      { label: "Common conditions", value: "Heavy clay, roadside ditches, weeds migrating in from field margins" },
      { label: "What we emphasize here", value: "Perimeter weed pressure, ant control, drainage-aware feeding" },
      { label: "Starting price", value: "Lawn fertilization and weed control from $39/month" },
    ],
    sections: [
      {
        heading: "Clay, ditches, and weeds that arrive from the field edge",
        paragraphs: [
          "Palo Alto lawns often back up to cane rows, drainage ditches, or fence lines where nobody is mowing a tidy border. Those margins are seed banks. Johnsongrass, dallisgrass, and torpedograss creep from ditch banks into the lawn, and they are harder to remove once established, so the plan is to defend the edge early: pre-emergent barriers at the right dates and selective post-emergent treatments aimed at the grassy weeds that stand out in bermuda or St. Augustine.",
          "The clay beneath the grass holds water after storms and bakes hard in summer. We avoid overfeeding during heat stress and favor steady, moderate nutrition so roots stay alive through the dry stretch. When water runs off instead of soaking in, liquid aeration or core aeration can restore some infiltration.",
        ],
      },
      {
        heading: "Rural-edge pests and outdoor living",
        paragraphs: [
          "Open lawns next to fields are fire ant territory. Mounds appear after rain along driveways, around septic and electrical boxes, and at the base of fence posts, and a mound treatment timed to ant activity works better than scattered spot treatment. Mosquito, flea, and tick treatments are also available for families who spend evenings outdoors near ditches and tall grass.",
          "Flower beds, trees, and shrubs around older homesteads need steady care too. Flower bed weed control and tree and shrub care can be scheduled alongside lawn visits so everything on the property follows the same local calendar rather than a separate crew every month.",
        ],
      },
      {
        heading: "Palo Alto estimates from our St. Amant office",
        paragraphs: [
          "Tell us about the lawn area you want treated, the grass you think you have, and anything you have noticed, such as grassy weeds along the ditch or mounds near the drive. We use that to outline visits and monthly pricing before you commit. Grow Green does not mow; our work is fertilization, weed control, and related lawn treatments.",
          "Weekday calls to (225) 461-3199 are taken from 8 AM to 4 PM Central; the estimate form on this page works whenever you have a minute. Palo Alto sits close to our Donaldsonville coverage, and we can confirm service from your address if you are unsure whether you fall inside our route.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you serve Palo Alto, Louisiana?",
        a: "Yes. Palo Alto in Ascension Parish is an accepted Grow Green service area, close to Donaldsonville. Send your address so we can confirm coverage for your property.",
      },
      {
        q: "Can you control grassy weeds that spread from a ditch or field edge?",
        a: "We can target them with timed pre-emergent barriers and selective post-emergent treatments. Persistent weeds such as torpedograss take repeat attention, so we set expectations during the estimate.",
      },
    ],
    relatedLinks: [
      { label: "Fire ant treatment", href: "/fire-ant-treatment/" },
      { label: "Liquid aeration", href: "/liquid-aeration/" },
    ],
    nearbySlugs: ["donaldsonville", "lemannville", "darrow", "sorrento", "plaquemine"],
  },

  harahan: {
    headline: "Lawn fertilization and weed control in Harahan, LA",
    metaDescription:
      "Lawn fertilization and weed control for Harahan, LA homes in Jefferson Parish, priced by treatable lawn area on small lots. Firefighter-owned. From $39/mo.",
    intro:
      "Harahan is a compact Jefferson Parish city tucked between Metairie, River Ridge, and the river levee, with mid-century brick homes, shaded streets, and small lots where every square foot of grass is visible from the sidewalk. On a lot that size, a few bare patches or a weed flush near the walkway is the first thing you see. Grow Green Weed Control is a St. Amant-based, family-owned, firefighter-owned crew, and Harahan is on our accepted list for fertilization and weed control plus optional bed, tree, and ant treatments. Monthly plans begin at $39, and lawn size and services determine what you actually pay.",
    facts: [
      { label: "Parish", value: "Jefferson Parish" },
      { label: "Local setting", value: "Older neighborhoods between Metairie, River Ridge, and the river levee" },
      { label: "Common conditions", value: "Small lots, mature trees, sidewalks and driveways bordering turf" },
      { label: "What we emphasize here", value: "Precise treatment of small lawns, edge weeds, bed weed control" },
      { label: "Starting price", value: "Lawn fertilization and weed control from $39/month" },
    ],
    sections: [
      {
        heading: "Small lots, big visibility",
        paragraphs: [
          "A typical Harahan front lawn is modest in size, which means turf health is easier to read and easier to fix. Weeds invade first at hard edges: the seam beside the driveway, the line along the sidewalk, and the strip by the curb where heat reflects and irrigation is uneven. We target those pressure points with pre-emergent barriers and quick post-emergent follow-up, so a small lawn stays tidy without a heavy hand.",
          "Because the treatable area is small, we measure it rather than assume it. Your estimate reflects the actual lawn you want treated, with $39 per month as the starting point for lawn fertilization and weed control and final pricing tied to size and services.",
        ],
      },
      {
        heading: "Older trees, brick, and mixed sun",
        paragraphs: [
          "Harahan streets carry established trees that shade part of the lawn for much of the day. St. Augustine and centipede are common, and both react poorly to over-fertilizing in shade. We feed lightly where the canopy is dense and more steadily in the sunny stretch near the street, and we pay attention to fungus after summer storms when humid, shaded turf stays wet.",
          "Foundation plantings, hedges, and flower beds often take as much of the yard as the grass. Flower bed weed control and fertilization keeps those beds clean, tree and shrub care supports aging ornamentals, and fire ant treatments handle mounds that appear along slabs and in sunny lawn strips after wet weather.",
        ],
      },
      {
        heading: "Easy to schedule for busy Jefferson Parish households",
        paragraphs: [
          "Treatments are straightforward on small lots, and we explain what to expect around pets and kids so your yard stays usable. If you also want mosquito, flea, and tick treatments for a backyard patio or play area, or aeration for compacted soil beside a driveway, they can be added when needed and are never required to start a lawn program.",
          "Phone (225) 461-3199 between 8 AM and 4 PM Central on weekdays, or skip the call and submit your Harahan address through the form here. Our office is in St. Amant, and the same team serves nearby Metairie and Kenner. We do not offer mowing.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you serve Harahan, LA?",
        a: "Yes. Harahan in Jefferson Parish is an accepted Grow Green service area. Send your address with an estimate request so we can confirm coverage.",
      },
      {
        q: "Is a small Harahan lawn priced differently?",
        a: "Pricing is based on treatable lawn area and selected services, so a small lawn is quoted for what it needs. Plans start at $39 per month, and the final price depends on lawn size and services.",
      },
    ],
    relatedLinks: [
      { label: "Flower bed weed control and fertilization", href: "/flower-bed-weed-control-and-fertilization/" },
      { label: "Fire ant treatment", href: "/fire-ant-treatment/" },
    ],
    nearbySlugs: ["metairie", "kenner", "destrehan", "laplace"],
  },
};
