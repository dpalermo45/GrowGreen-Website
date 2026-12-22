/**
 * Facebook estimate funnel is off unless the runtime env flag is exactly "true".
 * Build-time PUBLIC_* baking is intentionally unused so hosts can flip this
 * without rebuilding static pages.
 */
export function isFacebookFunnelEnabled(
  env: NodeJS.ProcessEnv = process.env,
): boolean {
  return String(env.GGWC_FACEBOOK_FUNNEL_ENABLED || "").trim() === "true";
}
