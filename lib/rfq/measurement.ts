import { validateCampaignAttribution } from "../analytics/campaign-attribution";
import { safeEventParams } from "../analytics/contract";

export function rfqGrowthContext(measurement: unknown, campaign: unknown, consent: string | null, now = Date.now()) {
  const input = measurement && typeof measurement === "object" ? measurement as Record<string, unknown> : {};
  const growth = safeEventParams(input);
  const attribution = consent === "accepted" ? validateCampaignAttribution(campaign, now) : undefined;
  return attribution ? { ...growth, campaign_attribution: attribution } : growth;
}
