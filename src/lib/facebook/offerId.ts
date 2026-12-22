/** RFC 4122 UUID, canonical lowercase. Opaque — never parsed beyond format. */
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

export function canonicalizeFacebookOfferId(
  raw: string | undefined | null,
): string {
  const value = String(raw ?? "").trim().toLowerCase();
  if (!value || !UUID_RE.test(value)) return "";
  return value;
}

export type FacebookFunnelIntent = "restart" | "estimate";

export function parseFacebookFunnelIntent(
  raw: string | undefined | null,
): FacebookFunnelIntent | null {
  const value = String(raw ?? "").trim().toLowerCase();
  if (value === "restart" || value === "estimate") return value;
  return null;
}
