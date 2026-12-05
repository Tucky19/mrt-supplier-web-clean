export const CAMPAIGN_TTL_MS = 24 * 60 * 60 * 1000;
export const CAMPAIGN_CONSENT_HEADER = "x-mrt-marketing-consent";

const fields = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_id", "meta_campaign_id"] as const;
type Field = typeof fields[number];

export type CampaignAttribution = Partial<Record<Field, string>> & {
  schema_version: 1;
  attribution_model: "first_paid_touch";
  captured_at: string;
};

// Campaign labels are reviewed before adding them here. Syntax alone cannot exclude names.
const approvedTags = {
  utm_campaign: new Set(["th_aircompressor_smalltest_2026q4", "mrt_mock_meta", "mrt_mock_google"]),
  utm_content: new Set([
    "partno_check_interest_a", "partno_check_broad_a", "pm_list_broad_b", "pm_list_interest_b",
    "mock_creative_a",
  ]),
  utm_id: new Set(["mrt_2026q4", "mock_meta_a", "mock_google_a"]),
};

function safeField(key: Field, value: unknown): value is string {
  if (typeof value !== "string" || /[^A-Za-z0-9_-]/.test(value)) return false;
  // Synthetic labels belong only to the isolated test harness, never a deployed build.
  if (process.env.NODE_ENV !== "test" && /^(?:mrt_mock_|mock_)/.test(value)) return false;
  if (key === "meta_campaign_id") return /^[1-9][0-9]{15,24}$/.test(value);
  if (key === "utm_source" || key === "utm_medium") return /^[a-z][a-z0-9_-]{0,31}$/.test(value);
  return value.length <= 80 && approvedTags[key].has(value);
}

function paidCampaign(value: Partial<Record<Field, string>>) {
  const source = value.utm_source;
  const medium = value.utm_medium;
  const meta = ["facebook", "instagram", "meta"].includes(source ?? "") && medium === "paid_social";
  const google = source === "google" && ["cpc", "ppc", "paid_search"].includes(medium ?? "");
  return (meta || google) && Boolean(value.utm_campaign || value.utm_id || (meta && value.meta_campaign_id)) &&
    (!value.meta_campaign_id || meta);
}

export function readLandingAttribution(params: URLSearchParams, now: number): CampaignAttribution | undefined {
  const values: Partial<Record<Field, string>> = {};
  for (const key of fields) {
    const entries = params.getAll(key);
    const value = entries[0];
    if (entries.length === 1 && safeField(key, value)) values[key] = value;
  }
  if (!paidCampaign(values)) return undefined;
  return { ...values, schema_version: 1, attribution_model: "first_paid_touch", captured_at: new Date(now).toISOString() };
}

export function validateCampaignAttribution(value: unknown, now = Date.now()): CampaignAttribution | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const record = value as Record<string, unknown>;
  const { schema_version, attribution_model, captured_at } = record;
  if (schema_version !== 1 || attribution_model !== "first_paid_touch" || typeof captured_at !== "string" ||
      !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(captured_at)) return undefined;
  const time = Date.parse(captured_at);
  if (!Number.isFinite(time) || new Date(time).toISOString() !== captured_at ||
      time > now || now - time >= CAMPAIGN_TTL_MS) return undefined;

  const values: Partial<Record<Field, string>> = {};
  for (const key of fields) {
    if (!Object.hasOwn(record, key)) continue;
    const field = record[key];
    if (!safeField(key, field)) return undefined;
    values[key] = field;
  }
  if (Object.keys(record).length !== Object.keys(values).length + 3 || !paidCampaign(values)) return undefined;
  return { ...values, schema_version, attribution_model, captured_at };
}
