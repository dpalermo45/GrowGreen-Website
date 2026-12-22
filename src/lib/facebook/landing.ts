import { FACEBOOK_ESTIMATE_LEAD_SOURCE } from "../../data/facebook-estimate-seasonal";
import { site } from "../../data/site";
import { isFacebookFunnelEnabled } from "./funnelFlag";
import {
  canonicalizeFacebookOfferId,
  parseFacebookFunnelIntent,
  type FacebookFunnelIntent,
} from "./offerId";
import {
  lookupFacebookOffer,
  type FacebookOffer,
  type FacebookOfferLookup,
} from "./offers";
import type { CrmConfig } from "../leads/submit";

export type FacebookFunnelLandingState = {
  enabled: boolean;
  intent: FacebookFunnelIntent | null;
  requestedOfferId: string;
  offerStatus: "none" | "approved" | "unavailable";
  offer: FacebookOffer | null;
  verifiedOfferId: string;
  leadSource: string;
};

export type FacebookFunnelCopy = {
  offerActive: boolean;
  unavailable: boolean;
  ariaLabel: string;
  toplineLead: string;
  toplineStrong: string;
  toplineTrail: string;
  kicker: string;
  headlineBefore: string;
  headlineEmphasis: string;
  heroLead: string;
  proofPoints: [string, string, string];
  seasonNoteTitle: string;
  seasonNoteBody: string;
  ctaPrimary: string;
  formEyebrow: string;
  offerLabel: string;
  offerDetail: string;
  offerExpiryLabel: string;
  promotion: string;
  notesLanding: string;
  contentName: string;
  stickyCta: string;
  processOfferLine: string;
  finalLead: string;
  footerTerms: string;
};

const EVERGREEN_PROOF: [string, string, string] = [
  "Free, no-obligation estimate",
  "Local firefighter-owned team",
  `Plans start at $${site.startingPrice.amount}/${site.startingPrice.period}`,
];

export function formatOfferExpiryLabel(expiresAt: string): string {
  const raw = (expiresAt || "").trim();
  if (!raw) return "";
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return "";
  const formatted = date.toLocaleString("en-US", {
    timeZone: "America/Chicago",
    dateStyle: "long",
    timeStyle: "short",
  });
  return `Offer ends ${formatted} CT`;
}

function evergreenCopy(intent: FacebookFunnelIntent | null): FacebookFunnelCopy {
  if (intent === "restart") {
    return {
      offerActive: false,
      unavailable: false,
      ariaLabel: "Restart your lawn program",
      toplineLead: "Welcome back",
      toplineStrong: "Free estimate",
      toplineTrail: `Plans start at $${site.startingPrice.amount}/${site.startingPrice.period}`,
      kicker: "South Louisiana lawns · Restart lawn care",
      headlineBefore: "Ready to restart?",
      headlineEmphasis: "We’ll price your lawn again.",
      heroLead:
        "Tell us where the lawn is and how to reach you. Grow Green will prepare a free, no-obligation estimate so you can decide before any service begins.",
      proofPoints: EVERGREEN_PROOF,
      seasonNoteTitle: "Restart with a clear estimate",
      seasonNoteBody:
        "Your written estimate explains the lawn program and price for this property. Requesting an estimate does not enroll you or authorize a charge.",
      ctaPrimary: "Request a restart estimate",
      formEyebrow: "Restart your free estimate",
      offerLabel: "",
      offerDetail: "",
      offerExpiryLabel: "",
      promotion: "",
      notesLanding: "Landing page: Facebook estimate request (restart)",
      contentName: "Facebook Estimate Request · Restart",
      stickyCta: "Restart My Estimate",
      processOfferLine:
        "Accept when you’re ready. Your estimate confirms the details for your lawn.",
      finalLead: "Start with a free estimate from your local, firefighter-owned team.",
      footerTerms: "",
    };
  }

  const estimateIntent = intent === "estimate";
  return {
    offerActive: false,
    unavailable: false,
    ariaLabel: "Free lawn estimate",
    toplineLead: "Free estimate",
    toplineStrong: "Lawn fertilization & weed control",
    toplineTrail: `Plans start at $${site.startingPrice.amount}/${site.startingPrice.period}`,
    kicker: "South Louisiana lawns · Local lawn experts",
    headlineBefore: estimateIntent ? "Request your free estimate." : "Get a free lawn estimate.",
    headlineEmphasis: "Clear pricing for your lawn.",
    heroLead:
      "Get a free estimate for professional weed control and fertilization from your local, firefighter-owned team. Final pricing depends on lawn size and selected services.",
    proofPoints: EVERGREEN_PROOF,
    seasonNoteTitle: "A year-round lawn plan",
    seasonNoteBody:
      "Weed prevention is part of a year-round program. We’ll review your lawn and explain the right next steps in your estimate.",
    ctaPrimary: "Request my estimate",
    formEyebrow: "Request your free estimate",
    offerLabel: "",
    offerDetail: "",
    offerExpiryLabel: "",
    promotion: "",
    notesLanding: estimateIntent
      ? "Landing page: Facebook estimate request (estimate)"
      : "Landing page: Facebook estimate request",
    contentName: "Facebook Estimate Request",
    stickyCta: "Get My Free Estimate",
    processOfferLine:
      "Accept when you’re ready. Your estimate confirms the details for your lawn.",
    finalLead: "Start with a free estimate from your local, firefighter-owned team.",
    footerTerms: "",
  };
}

export function buildFacebookFunnelCopy(
  state: FacebookFunnelLandingState,
): FacebookFunnelCopy {
  if (state.intent) return evergreenCopy(state.intent);

  if (state.offerStatus === "approved" && state.offer) {
    const offer = state.offer;
    const expiry = formatOfferExpiryLabel(offer.expires_at);
    return {
      offerActive: true,
      unavailable: false,
      ariaLabel: offer.headline,
      toplineLead: "Current offer",
      toplineStrong: offer.headline,
      toplineTrail: expiry || offer.cta,
      kicker: "Facebook offer · Free estimate",
      headlineBefore: offer.headline,
      headlineEmphasis: "",
      heroLead: offer.detail,
      proofPoints: EVERGREEN_PROOF,
      seasonNoteTitle: "Offer terms",
      seasonNoteBody: [offer.detail, expiry].filter(Boolean).join(" "),
      ctaPrimary: offer.cta,
      formEyebrow: offer.cta,
      offerLabel: offer.headline,
      offerDetail: offer.detail,
      offerExpiryLabel: expiry,
      promotion: offer.headline,
      notesLanding: "Landing page: Facebook estimate request (verified offer)",
      contentName: "Facebook Estimate Request · Offer",
      stickyCta: offer.cta,
      processOfferLine: [offer.detail, expiry].filter(Boolean).join(" "),
      finalLead: offer.headline,
      footerTerms: [offer.detail, expiry].filter(Boolean).join(" "),
    };
  }

  const copy = evergreenCopy(null);
  if (state.offerStatus === "unavailable") {
    return {
      ...copy,
      unavailable: true,
      notesLanding: "Landing page: Facebook estimate request (offer unavailable)",
    };
  }
  return copy;
}

export async function resolveFacebookFunnelLanding(
  searchParams: URLSearchParams,
  opts: {
    env?: NodeJS.ProcessEnv;
    config?: CrmConfig;
    fetchImpl?: typeof fetch;
    now?: Date;
    lookup?: (
      raw: string | null,
      lookupOpts: {
        env?: NodeJS.ProcessEnv;
        config?: CrmConfig;
        attribution?: { campaignId: string; adId: string };
        fetchImpl?: typeof fetch;
        now?: Date;
      },
    ) => Promise<FacebookOfferLookup>;
  } = {},
): Promise<FacebookFunnelLandingState> {
  const env = opts.env || process.env;
  const leadSource = FACEBOOK_ESTIMATE_LEAD_SOURCE;
  if (!isFacebookFunnelEnabled(env)) {
    return {
      enabled: false,
      intent: null,
      requestedOfferId: "",
      offerStatus: "none",
      offer: null,
      verifiedOfferId: "",
      leadSource,
    };
  }

  const intent = parseFacebookFunnelIntent(searchParams.get("gg_intent"));
  if (intent === "restart" || (intent && !searchParams.get("gg_offer"))) {
    return {
      enabled: true,
      intent,
      requestedOfferId: "",
      offerStatus: "none",
      offer: null,
      verifiedOfferId: "",
      leadSource,
    };
  }

  const rawOffer = searchParams.get("gg_offer");
  if (!rawOffer || !rawOffer.trim()) {
    return {
      enabled: true,
      intent: null,
      requestedOfferId: "",
      offerStatus: "none",
      offer: null,
      verifiedOfferId: "",
      leadSource,
    };
  }

  const lookup = opts.lookup || lookupFacebookOffer;
  const result = await lookup(rawOffer, {
    attribution: { campaignId: searchParams.get("campaign_id") || "", adId: searchParams.get("ad_id") || "" },
    env,
    config: opts.config,
    fetchImpl: opts.fetchImpl,
    now: opts.now,
  });

  if (result.status === "approved") {
    return {
      enabled: true,
      intent: null,
      requestedOfferId: result.offer.offer_id,
      offerStatus: "approved",
      offer: result.offer,
      verifiedOfferId: result.offer.offer_id,
      leadSource,
    };
  }

  return {
    enabled: true,
    intent: null,
    requestedOfferId: canonicalizeFacebookOfferId(rawOffer),
    offerStatus: "unavailable",
    offer: null,
    verifiedOfferId: "",
    leadSource,
  };
}
