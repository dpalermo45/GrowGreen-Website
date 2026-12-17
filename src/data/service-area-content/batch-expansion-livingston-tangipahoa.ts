import type { ServiceAreaContent } from "../service-area-content-types";

/**
 * Expansion batch (Dec 2026): small Livingston Parish and Tangipahoa Parish communities.
 * These are unincorporated rural communities, so copy stays at the parish / corridor level
 * and differentiates each page by the lawn problem that matters most there.
 * No customer counts, testimonials, or invented local landmarks.
 */
export const batchExpansionLivingstonTangipahoa: Record<string, ServiceAreaContent> = {
  colyell: {
    headline: "Lawn fertilization and weed control in Colyell, LA",
    metaDescription:
      "Lawn fertilization and weed control for Colyell, LA in Livingston Parish creek-and-bayou country, with drainage-aware care. Firefighter-owned Grow Green. From $39/mo.",
    intro:
      "Colyell is a small Livingston Parish community near the parish seat, set in creek-and-bayou country where the ground is low, the water table runs high, and a lawn can go from dry to soggy in one afternoon storm. That moisture is the story of lawn care here: sedges, dollarweed, fungus, and mosquitoes all thrive where water lingers. Grow Green Weed Control, a firefighter-owned family business in St. Amant, accepts Colyell customers for fertilization and weed control and offers fungus, aeration, and mosquito treatments when a lawn needs them. Monthly plans start at $39; the final number depends on lawn size and what you select.",
    facts: [
      { label: "Parish", value: "Livingston Parish" },
      { label: "Local setting", value: "Rural community near Livingston, in low creek-and-bayou country" },
      { label: "Common conditions", value: "High water table, slow drainage, wet-weather fungus and mosquitoes" },
      { label: "What we emphasize here", value: "Drainage-aware feeding, sedge and dollarweed control, aeration" },
      { label: "Starting price", value: "Lawn fertilization and weed control from $39/month" },
    ],
    sections: [
      {
        heading: "When the lawn stays wet, the weeds change",
        paragraphs: [
          "Dollarweed, nutsedge, and kyllinga are moisture indicators: when they take over a lawn, it usually means water is sitting in the root zone. In Colyell's low ground, they can appear in patches after every wet spell. We treat them with selective post-emergent products and a pre-emergent schedule on the surrounding turf, but we also tell customers plainly when drainage, not fertilizer, is the main problem.",
          "That honesty extends to fertilizer. Heavy nitrogen on saturated soil mostly feeds fungus and sedges. We feed in measured amounts timed to active growth and avoid pushing the lawn before a storm cycle, so more of what goes down ends up in the grass rather than in the ditch.",
        ],
      },
      {
        heading: "Fungus, mosquitoes, and breathing room for roots",
        paragraphs: [
          "Warm nights and wet leaves are the recipe for brown patch and other turf diseases. Lawn fungus and insect treatments are available when symptoms show, and good airflow and morning watering reduce the odds. For compacted or waterlogged spots, liquid aeration or core aeration can open the soil so roots get oxygen again.",
          "Mosquitoes follow standing water. Mosquito, flea, and tick treatments can reduce how many make it to the patio, and flower bed weed control and tree and shrub care keep the landscaped parts of the property in step with the lawn schedule rather than on a separate calendar.",
        ],
      },
      {
        heading: "Estimates for Colyell addresses",
        paragraphs: [
          "Tell us where water collects, what grass you have, and what you want treated. We outline the visits and monthly price before anything starts, and we do not quote mowing, since our work is fertilization, weed control, and related treatments. Plans start at $39 per month for lawn fertilization and weed control and scale with lawn size and services.",
          "Our weekday phone line, (225) 461-3199, runs 8 AM to 4 PM Central, and the estimate form on this page is there outside those hours. Colyell sits close to our Livingston coverage, and we are happy to confirm coverage from your service address.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Liquid aeration for compacted soil", href: "/liquid-aeration/" },
      { label: "Lawn fungus and insect treatments", href: "/lawn-fungus-and-insects/" },
    ],
    faqs: [
      {
        q: "Do you serve Colyell, LA?",
        a: "Yes. Colyell in Livingston Parish is an accepted Grow Green service area. Send your address with an estimate request so we can confirm coverage.",
      },
      {
        q: "Will fertilizer fix a Colyell lawn that stays soggy?",
        a: "Not by itself. If water sits on the lawn, drainage and compaction are part of the problem, and extra fertilizer can feed fungus and sedges. We pair measured feeding with weed control and may suggest aeration.",
      },
    ],
    nearbySlugs: ["livingston", "maurepas", "walker", "port-vincent", "denham-springs"],
  },

  verdun: {
    headline: "Lawn treatment and weed control in Verdun, LA",
    metaDescription:
      "Lawn fertilization and weed control for Verdun, LA homesteads and larger lots in Livingston Parish, priced by treatable lawn area. Firefighter-owned. From $39/mo.",
    intro:
      "Verdun is a small, rural Livingston Parish community where the typical property is a homestead rather than a subdivision lot: a house set back from the road, a maintained lawn around it, and open land, fence lines, or timber beyond. That changes what lawn care means. Nobody needs the whole acre treated, but the yard around the house still has to hold up against weeds, ants, and a long humid summer. Grow Green Weed Control is run by a family and firefighter crew out of St. Amant, and we take Verdun customers for fertilization and weed control with extras like fire ant treatment on request. Plans start at $39 a month, and what you pay reflects the lawn area treated and the services you pick.",
    facts: [
      { label: "Parish", value: "Livingston Parish" },
      { label: "Local setting", value: "Small rural community with homestead lots and open land" },
      { label: "Common conditions", value: "Large properties, fence lines, gravel drives, shops and barns" },
      { label: "What we emphasize here", value: "Treating only the maintained lawn, edge weeds, fire ants" },
      { label: "Pricing basis", value: "Treatable lawn area, not parcel size; plans from $39/month" },
    ],
    sections: [
      {
        heading: "Treat the lawn you maintain, not the whole parcel",
        paragraphs: [
          "On a Verdun homestead, the line between lawn and pasture or woods is part of the property's character. We start by walking through, or discussing with you, which areas you actually want treated: the yard around the house, the strip to the road, maybe a garden border. Pricing follows that treatable area, so you are not paying for acreage that is not part of the lawn program.",
          "Grasses on country lots often mix bermuda, bahia, centipede, and whatever took hold. We set fertilizer and herbicide choices around what is most important to protect, and we mention if a product could affect a nearby ornamental, garden, or pasture edge so you can decide with the facts.",
        ],
      },
      {
        heading: "Edges, gravel drives, and ants",
        paragraphs: [
          "Weeds on larger properties tend to show up at the margins: along the gravel drive, the fence row, the foundation of a shop, and the transition where mowed grass meets wild growth. Pre-emergent barriers and targeted post-emergent follow-ups keep those margins from spreading into the main lawn, and spot attention is far cheaper than a lawn rebuild.",
          "Open, sunny country lawns are fire ant territory. Mound treatments timed to ant activity work better than scattering product on the visible mound, and we can pair them with regular lawn visits. Mosquito, flea, and tick treatments are available for families and pets who spend time near tall grass and tree lines.",
        ],
      },
      {
        heading: "Quoting rural Verdun addresses",
        paragraphs: [
          "Send your service address, any access notes such as gates or dogs, and a rough idea of the lawn area. We confirm coverage from the property and outline the visit schedule and monthly price before you commit. Grow Green does not offer mowing.",
          "To start, call (225) 461-3199 on a weekday between 8 AM and 4 PM Central or submit the estimate form with your address. Verdun is served alongside nearby Livingston, Springville, and Frost, and our St. Amant office coordinates routes so country addresses stay practical to service.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you serve rural Verdun addresses?",
        a: "Often yes. Coverage is confirmed from the service address, so send it with your estimate request along with any gate codes or access notes.",
      },
      {
        q: "Will I be charged for my whole acreage?",
        a: "No. Pricing is based on the lawn area we treat and the services you select, not the total size of the parcel.",
      },
    ],
    nearbySlugs: ["livingston", "frost", "springville", "holden", "albany", "colyell"],
  },

  holden: {
    headline: "Lawn fertilization, beds, and tree care in Holden, LA",
    metaDescription:
      "Lawn fertilization and weed control for Holden, LA in Livingston Parish, plus flower bed and tree care for established homesteads. Firefighter-owned. From $39/mo.",
    intro:
      "Holden is a rural Livingston Parish community near Killian and Albany, the sort of place where the yard is often the smallest part of a landscape that includes gardens, flower beds, fruit trees, pecans, and old shrubs planted decades ago. Lawn care here is as much about the plants around the grass as the grass itself. Our family-owned, firefighter-owned Grow Green Weed Control team in St. Amant accepts Holden customers for fertilization and weed control, with bed and tree work offered alongside. Pricing starts at $39 a month; the final amount follows lawn size and the services you choose.",
    facts: [
      { label: "Parish", value: "Livingston Parish" },
      { label: "Local setting", value: "Rural community near Killian and Albany" },
      { label: "Common conditions", value: "Established beds, garden borders, older trees and shrubs" },
      { label: "What we emphasize here", value: "Bed weed control, tree and shrub care, lawn programs that respect gardens" },
      { label: "Starting price", value: "Lawn fertilization and weed control from $39/month" },
    ],
    sections: [
      {
        heading: "Established landscapes need coordinated care",
        paragraphs: [
          "A long-lived property has long-lived plants: camellias, azaleas, crepe myrtles, pecans, and shrub borders that have been growing for decades. Those plants have different needs from the lawn, and herbicides that work well on turf can hurt them. We plan lawn visits with the bed boundaries and tree drip lines in mind, and we say so when a product choice needs extra care near sensitive plants.",
          "Flower bed weed control and fertilization keeps mulch clean and plants fed without hours of hand pulling. Tree and shrub care covers nutrition and targeted pest or disease treatments on the plants that give the property its shape. If something looks wrong on a shrub, our plant disease or pest service reviews and treats ornamental concerns.",
        ],
      },
      {
        heading: "Lawn programs that respect gardens and borders",
        paragraphs: [
          "Holden-area homeowners often keep vegetable beds or flower borders near the lawn. We avoid treating garden areas unless you ask, and we keep fertilizer and weed control to the turf you want maintained. For the lawn itself, pre-emergent timing and measured fertilization keep bermuda, St. Augustine, or centipede thick enough to resist weeds without overfeeding.",
          "Fire ant treatments handle mounds that appear near beds and walkways, and lawn fungus and insect treatments are available when brown patch or chinch bugs appear. Soil sampling is a good idea on older properties where beds and lawn have been fed the same way for years, because the results show what is actually missing.",
        ],
      },
      {
        heading: "Estimates for Holden properties",
        paragraphs: [
          "Tell us what you maintain, what matters most to protect, and what you are seeing. We outline treatments and monthly price before anything is scheduled, and we do not mow. Pricing starts at $39 per month for lawn fertilization and weed control, with beds and trees quoted separately when you want them.",
          "Weekday office hours are 8 AM to 4 PM Central at (225) 461-3199, and the form on this page can start an estimate any time. Holden is served alongside nearby Killian, Albany, and Livingston, and we can confirm coverage from your address.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Flower bed weed control and fertilization", href: "/flower-bed-weed-control-and-fertilization/" },
      { label: "Tree and shrub care", href: "/tree-and-shrub-care/" },
    ],
    faqs: [
      {
        q: "Do you serve Holden, Louisiana?",
        a: "Yes. Holden in Livingston Parish is an accepted Grow Green service area. Send your address with an estimate request and we will confirm coverage.",
      },
      {
        q: "Can you treat my lawn without harming nearby garden beds?",
        a: "Yes, with care. We plan treatments around bed boundaries and sensitive plants, and we avoid garden areas unless you ask us to treat them.",
      },
    ],
    nearbySlugs: ["killian", "albany", "livingston", "springfield", "verdun"],
  },

  springville: {
    headline: "Lawn aeration, fertilization, and weed control in Springville, LA",
    metaDescription:
      "Lawn fertilization and weed control for Springville, LA in Livingston Parish, with core and liquid aeration for compacted clay. Firefighter-owned. From $39/mo.",
    intro:
      "Springville is a small rural community in Livingston Parish where many lawns sit on soil that was never meant to be a lawn: clay that was graded, driven on, parked on, and compacted over years. Compacted soil is one of the most common reasons a lawn looks tired no matter how it is fed, and it is the first thing we look for on a property like this. Grow Green Weed Control is a St. Amant company, family-owned and firefighter-owned, and Springville addresses are on our accepted list for fertilization and weed control, with core and liquid aeration offered as add-ons. Plans start at $39 per month, scaled by lawn size and services.",
    facts: [
      { label: "Parish", value: "Livingston Parish" },
      { label: "Local setting", value: "Small rural community in Livingston Parish" },
      { label: "Common conditions", value: "Compacted clay from grading and vehicle traffic, thin turf, runoff" },
      { label: "What we emphasize here", value: "Aeration, soil testing, weed prevention in thin turf" },
      { label: "Starting price", value: "Lawn fertilization and weed control from $39/month" },
    ],
    sections: [
      {
        heading: "Why compaction is the quiet lawn problem",
        paragraphs: [
          "Roots need air, water, and room. In compacted clay, water runs off instead of soaking in, roots stay in the top inch, and the lawn goes from green to pale within days of a dry stretch. Walk the yard after a storm: if puddles stand or the soil is rock hard a day later, compaction is likely part of the problem. Fertilizer will not fix it, and extra weeds fill the thin turf as it declines.",
          "Core aeration pulls plugs from the soil and gives roots and water a path down. Liquid aeration is a lighter-touch option that can improve water movement where a physical pass is hard, and soil sampling tells us whether pH or nutrient balance is also working against the grass.",
        ],
      },
      {
        heading: "Weed control that follows the turf, not the calendar alone",
        paragraphs: [
          "Thin turf is an invitation to weeds, so a Springville program has two jobs: keep new weeds from germinating with timed pre-emergent barriers, and give the lawn the conditions to thicken so there is less room for the next flush. We time warm-season applications to the real germination dates for Livingston Parish and follow with post-emergent treatment where weeds slip through.",
          "Fire ant treatments, flower bed weed control, tree and shrub care, and lawn fungus and insect treatments are available as optional add-ons. You do not need any of them to start a lawn program, and we recommend them only when the property shows the need.",
        ],
      },
      {
        heading: "Estimates for Springville addresses",
        paragraphs: [
          "Share your Springville service address, what grass you think you have, and what you are seeing. We will outline the program, including whether aeration makes sense, and the monthly price before anything is scheduled. Mowing is not part of our service.",
          "Talk to the office at (225) 461-3199, Monday to Friday from 8 AM to 4 PM Central, or request an estimate with the form on this page. We also serve Livingston, Albany, and Denham Springs from our St. Amant office and can confirm coverage from your address.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Core aeration", href: "/core-aeration/" },
      { label: "Soil sampling", href: "/soil-sample/" },
    ],
    faqs: [
      {
        q: "Do you serve Springville in Livingston Parish?",
        a: "Yes. Springville is an accepted Grow Green service area. Send your service address and we will confirm coverage with your estimate.",
      },
      {
        q: "How do I know if my lawn needs aeration?",
        a: "Common signs are standing water after rain, rock-hard soil, thin turf in high-traffic areas, and a lawn that stays pale despite fertilizer. We check during the estimate and recommend aeration only when it fits.",
      },
    ],
    nearbySlugs: ["livingston", "albany", "denham-springs", "verdun", "frost", "walker"],
  },

  frost: {
    headline: "Lawn fungus, insect, and weed control in Frost, LA",
    metaDescription:
      "Lawn fertilization, weed control, and fungus and insect care for Frost, LA in Livingston Parish. Scouting-based, firefighter-owned Grow Green. Plans from $39/mo.",
    intro:
      "Frost is a small, quiet community in Livingston Parish, and its lawns face the same threat as any warm-season turf in South Louisiana: a lawn that looks fine in May can be half gone by July because chinch bugs, armyworms, or brown patch did their damage in a week. Weeds get the attention, but insects and fungus are often the faster killers. Grow Green Weed Control, our family-owned, firefighter-owned business headquartered in St. Amant, accepts Frost customers for fertilization and weed control and adds fungus and insect treatments when a lawn shows trouble. Monthly plans start at $39, with the final price set by lawn size and services.",
    facts: [
      { label: "Parish", value: "Livingston Parish" },
      { label: "Local setting", value: "Small rural community in Livingston Parish" },
      { label: "Common conditions", value: "Heat, humidity, St. Augustine and bermuda lawns prone to insects and fungus" },
      { label: "What we emphasize here", value: "Scouting for chinch bugs, armyworms, and brown patch alongside weed control" },
      { label: "Starting price", value: "Lawn fertilization and weed control from $39/month" },
    ],
    sections: [
      {
        heading: "The damage that looks like drought",
        paragraphs: [
          "Chinch bugs feed on St. Augustine in hot, sunny stretches, leaving yellow-to-brown patches that people water harder because they think the lawn is dry. Watering makes no difference because the bugs are the problem. Armyworms can strip a bermuda lawn in days, and sod webworms and grubs chew from below. Checking the edge of a patch for insects, rather than assuming drought, is the first diagnostic step.",
          "Our lawn fungus and insect treatments are applied when the problem is confirmed or conditions make it likely, rather than as a blanket product every visit. That keeps cost sensible and keeps unnecessary product off the lawn.",
        ],
      },
      {
        heading: "Fungus, humidity, and weed control that stays on schedule",
        paragraphs: [
          "Brown patch and gray leaf spot appear when warm nights meet wet leaves. In Frost, as across Livingston Parish, summers are humid enough that disease is a regular visitor. Watering in the early morning, avoiding late-evening irrigation, and keeping nitrogen moderate in the heat all lower the risk, and treatment can stop an active outbreak.",
          "Weed control continues underneath all of this. Pre-emergent barriers timed to the local germination calendar keep crabgrass and sedges out of the gaps disease and insects leave, and post-emergent treatments handle the weeds that slip through. Fire ant treatments, flower bed weed control, and tree and shrub care can be added when needed.",
        ],
      },
      {
        heading: "Estimates for Frost addresses",
        paragraphs: [
          "Tell us what you are seeing, whether that is brown patches, weeds, or mounds, along with the area you want treated. We outline the visits and monthly price before anything is scheduled, and we explain when a problem calls for a treatment visit and when it does not. Grow Green does not mow.",
          "Phone (225) 461-3199 from 8 AM to 4 PM Central on weekdays, or send what you are seeing through the estimate form. Frost is served alongside nearby Livingston, Verdun, and Springville, and we can confirm coverage from your service address.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Lawn fungus and insect treatments", href: "/lawn-fungus-and-insects/" },
      { label: "Lawn insects", href: "/lawn-insects/" },
    ],
    faqs: [
      {
        q: "Do you serve Frost, Louisiana?",
        a: "Yes. Frost in Livingston Parish is an accepted Grow Green service area. Send your service address with your estimate request so we can confirm coverage.",
      },
      {
        q: "How can I tell chinch bugs from drought damage?",
        a: "Chinch bug damage appears in sunny areas as yellow-brown patches that do not recover with watering, and bugs can often be found at the edge of the patch. If you are unsure, describe what you see in your estimate request.",
      },
    ],
    nearbySlugs: ["livingston", "verdun", "springville", "holden", "denham-springs", "albany"],
  },

  bedico: {
    headline: "Lawn fertilization and weed control in Bedico, LA",
    metaDescription:
      "Lawn fertilization and weed control for Bedico, LA on the Highway 22 corridor in Tangipahoa Parish, with soil sampling for acidic pine soils. From $39/mo.",
    intro:
      "Bedico is a small Tangipahoa Parish community on Louisiana Highway 22, east of Ponchatoula and toward Madisonville, where pine and hardwood timber, creek bottoms, and sandy loam soils define the landscape. Lawns here sit on lots that were cut out of the woods, and the soil is often acidic, a little sandy, and short on the nutrients a lawn needs to thicken. Our St. Amant firm, Grow Green Weed Control, is family-owned and firefighter-owned, and Bedico is on the accepted list for fertilization and weed control, with soil sampling and pest treatments available. Plans start at $39 a month; lawn size and selected services set the final price.",
    facts: [
      { label: "Parish", value: "Tangipahoa Parish" },
      { label: "Local setting", value: "Highway 22 corridor, east of Ponchatoula toward Madisonville" },
      { label: "Common conditions", value: "Pine and hardwood shade, acidic sandy loam, creek-bottom moisture" },
      { label: "What we emphasize here", value: "Soil sampling, pH-aware feeding, ticks and mosquitoes near creek bottoms" },
      { label: "Starting price", value: "Lawn fertilization and weed control from $39/month" },
    ],
    sections: [
      {
        heading: "Acidic woods soil and why a soil sample pays off",
        paragraphs: [
          "Soils developed under pine tend toward acidic, and acidic soil locks up nutrients that grass needs. A Bedico lawn can look thin and pale even with regular fertilizer because the soil chemistry keeps the nutrients from reaching the roots. A soil sample from a professional lab shows pH and nutrient levels, and the result guides whether lime, sulfur, or specific nutrients will help.",
          "Without a sample, lime can be guessed too heavily, which is a problem for centipede, which prefers slightly acidic soil. We recommend a soil sample for new customers who have had a lawn for years with little improvement, and we explain the results in plain terms.",
        ],
      },
      {
        heading: "Timber edges, creek bottoms, and the pests that come with them",
        paragraphs: [
          "Wooded lots with creek or ditch moisture bring mosquitoes, ticks, and fleas along the edges of the yard. Mosquito, flea, and tick treatments are available for families and pets who spend time near the tree line. Fire ant treatments handle mounds in the sunny parts of the lawn, which is where fire ants prefer to live.",
          "Shade and needle drop affect turf as well. Weed control and fertilization are adjusted for the mix of sun and shade, and lawn fungus and insect treatments are available if brown patch or chinch bugs appear in the hotter weeks. Bahia, centipede, and bermuda each take a slightly different approach, and we note what you have during the estimate.",
        ],
      },
      {
        heading: "Estimates for Bedico addresses",
        paragraphs: [
          "Send your Bedico service address, the grass you think you have, and what you are seeing. We outline visits, whether a soil sample makes sense, and the monthly price before you commit. Plans start at $39 per month for lawn fertilization and weed control. Mowing is not part of our service.",
          "The estimate form on this page is always open, and the office answers (225) 461-3199 weekdays from 8 AM to 4 PM Central. We also serve Ponchatoula, Hammond, and Madisonville, and we can confirm coverage if your address sits near a community line.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Soil sampling", href: "/soil-sample/" },
      { label: "Mosquito, flea, and tick treatments", href: "/mosquito-flea-tick-treatments/" },
    ],
    faqs: [
      {
        q: "Do you serve Bedico, LA?",
        a: "Yes. Bedico in Tangipahoa Parish is an accepted Grow Green service area. Send your service address and we will confirm coverage with your estimate.",
      },
      {
        q: "Why would a lawn on acidic pine soil still look pale after fertilizing?",
        a: "Acidic soil can lock up nutrients so the grass cannot use them. A soil sample shows pH and nutrient levels so we can correct the cause rather than repeat fertilizer.",
      },
    ],
    nearbySlugs: ["ponchatoula", "hammond", "madisonville", "springfield", "covington"],
  },

  wadesboro: {
    headline: "Lawn treatment and weed control in Wadesboro, LA",
    metaDescription:
      "Lawn fertilization and weed control for Wadesboro, LA in Tangipahoa Parish, including new-home and cleared-lot turf establishment. Firefighter-owned. From $39/mo.",
    intro:
      "Wadesboro is a small rural community in Tangipahoa Parish a few miles east of Springfield, where homesites are carved out of timber and pasture and many yards are only a few years old. The first seasons of a cleared lot are the hardest: bare soil, stumps and fill dirt, and a weed seed bank that sprouts the moment grass thins. Grow Green Weed Control, a family-owned, firefighter-owned company based in St. Amant, takes Wadesboro customers for fertilization and weed control and offers related treatments on request. Pricing starts at $39 per month, adjusted for lawn size and chosen services.",
    facts: [
      { label: "Parish", value: "Tangipahoa Parish" },
      { label: "Local setting", value: "Rural homesites a few miles east of Springfield" },
      { label: "Common conditions", value: "Cleared lots, fill dirt, new sod, large open lawns" },
      { label: "What we emphasize here", value: "Establishment-year weed control, gentle feeding, perimeter weeds" },
      { label: "Starting price", value: "Lawn fertilization and weed control from $39/month" },
    ],
    sections: [
      {
        heading: "The first years of a cleared lot",
        paragraphs: [
          "Soil from a cleared or filled homesite is often low in organic matter, compacted by equipment, and loaded with weed seed. Grass that was laid or seeded in those conditions grows slowly at first, and the gaps fill with whatever sprouts fastest: crabgrass, dallisgrass, clover, and sedges. A program for a Wadesboro establishment-year lawn is built on patience.",
          "We keep fertilization moderate so roots establish ahead of top growth, hold weeds back with pre-emergent barriers, and spot-treat what breaks through. Where compaction from construction traffic is obvious, core aeration can help after the lawn has knit together, and soil sampling can show what the disturbed soil is missing.",
        ],
      },
      {
        heading: "Large lawns, open land, and perimeter weeds",
        paragraphs: [
          "Wadesboro properties often meet pasture, timber, or open ground within yards of the house. Weeds blow and wash in from those edges, so we pay particular attention to the perimeter and the transition between maintained lawn and wild growth. A defended edge keeps the lawn clean longer than constant spot control inside it.",
          "Fire ants colonize freshly cleared, sunny ground quickly, and mound treatments are timed to ant activity. Mosquito, flea, and tick treatments suit families with pets and children near tree lines, and flower bed weed control and tree and shrub care help new landscaping establish without being overrun.",
        ],
      },
      {
        heading: "Estimates for Wadesboro addresses",
        paragraphs: [
          "Tell us how old the lawn is, what was done to prepare it, and what you are seeing. We outline the visits and monthly price before you commit, and we are straightforward about what can be achieved in the first season. Plans start at $39 per month for lawn fertilization and weed control. We do not offer mowing.",
          "Weekday callers can reach us at (225) 461-3199 between 8 AM and 4 PM Central, or use the estimate form here. We also have a page for neighboring Springfield, and we can confirm coverage from your address if you are near a community line.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Core aeration", href: "/core-aeration/" },
      { label: "Fire ant treatment", href: "/fire-ant-treatment/" },
    ],
    faqs: [
      {
        q: "Do you serve Wadesboro, LA?",
        a: "Yes. Wadesboro in Tangipahoa Parish is an accepted Grow Green service area. Send your service address with an estimate request so we can confirm coverage.",
      },
      {
        q: "Can you treat a brand-new lawn on a cleared lot?",
        a: "Yes, with a gentler schedule. New sod and recently seeded lawns need moderate fertilization and careful weed control while roots establish, and we adjust the plan to the age of the lawn.",
      },
    ],
    nearbySlugs: ["springfield", "hammond", "ponchatoula", "killian", "albany"],
  },

  coburn: {
    headline: "Lawn fertilization and pest control in Coburn, LA",
    metaDescription:
      "Lawn fertilization and weed control for Coburn, LA in Tangipahoa Parish, with fire ant and mosquito, flea, and tick treatments for pets. Firefighter-owned. From $39/mo.",
    intro:
      "Coburn is a small, rural community in Tangipahoa Parish, within reach of Hammond and Ponchatoula, where yards back up to fields, ditches, and tree lines and families spend a lot of time outdoors with kids, dogs, and livestock nearby. For those households, the lawn question is as much about pests as weeds: fire ants in the grass, ticks on the dog, and mosquitoes at dusk. Grow Green Weed Control, our firefighter-owned family business in St. Amant, accepts Coburn customers for fertilization and weed control and offers fire ant and mosquito, flea, and tick treatments alongside. Plans start at $39 a month; lawn size and selected services determine the final price.",
    facts: [
      { label: "Parish", value: "Tangipahoa Parish" },
      { label: "Local setting", value: "Rural community within reach of Hammond and Ponchatoula" },
      { label: "Common conditions", value: "Open lawns beside fields and tree lines, pets and children outdoors" },
      { label: "What we emphasize here", value: "Fire ants, mosquito, flea, and tick treatments, weed control" },
      { label: "Starting price", value: "Lawn fertilization and weed control from $39/month" },
    ],
    sections: [
      {
        heading: "Pets, kids, and a yard that has to be usable",
        paragraphs: [
          "Families with dogs and children want a lawn that looks good and is safe to use. We explain how long to keep pets and children off the lawn after a treatment and what product category each visit uses, so you can plan the week. Weed control and fertilization are applied as liquids, and we follow label directions for re-entry on every application.",
          "Ticks and fleas live in tall grass and along tree lines, and mosquitoes breed wherever water stands for a few days. Mosquito, flea, and tick treatments focus on the edges of the yard where those pests rest and travel, and they can be added to a lawn program or scheduled on their own.",
        ],
      },
      {
        heading: "Fire ants on country lawns",
        paragraphs: [
          "A fire ant mound in a sunny lawn can move to a new spot the next time it rains, and mounds spread across a yard quickly. Treating a single mound rarely fixes the colony. Our fire ant treatments are timed to when ants are active and are aimed at the colony rather than only the visible mound.",
          "Underneath, the usual lawn program continues: pre-emergent weed barriers at the right dates, post-emergent follow-up, and fertilization matched to bermuda, centipede, or St. Augustine. Flower bed weed control, tree and shrub care, and lawn fungus and insect treatments are available if the property needs them.",
        ],
      },
      {
        heading: "Estimates for Coburn addresses",
        paragraphs: [
          "Send your Coburn service address, any gate or access notes, and a note on pets or livestock nearby. We confirm coverage from the property and outline visits and monthly pricing before you commit. Grow Green does not mow; our work is treatment-focused.",
          "You can call (225) 461-3199 on weekdays from 8 AM to 4 PM Central, or send your address with the estimate form. We also serve Hammond and Ponchatoula and can confirm coverage if your address is near a community line.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Fire ant treatment", href: "/fire-ant-treatment/" },
      { label: "Mosquito, flea, and tick treatments", href: "/mosquito-flea-tick-treatments/" },
    ],
    faqs: [
      {
        q: "Do you serve Coburn, Louisiana?",
        a: "Yes. Coburn in Tangipahoa Parish is an accepted Grow Green service area. Send your service address and we will confirm coverage with your estimate.",
      },
      {
        q: "Is it safe for my dogs and kids after a treatment?",
        a: "We give re-entry guidance with every visit, based on product labels. Share any concerns about pets or children when you request an estimate so we can plan accordingly.",
      },
    ],
    nearbySlugs: ["hammond", "ponchatoula", "wadesboro", "bedico", "springfield"],
  },
};
