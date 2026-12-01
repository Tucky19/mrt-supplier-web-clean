"use client";

import { CAMPAIGN_TTL_MS, readLandingAttribution, validateCampaignAttribution } from "./campaign-attribution";

const STORAGE_KEY = "mrt_campaign_attribution_v1";

export function syncCampaignAttribution(landingParams?: URLSearchParams, landingTime = Date.now()) {
  try {
    if (window.localStorage.getItem("mrt_cookie_consent") !== "accepted") {
      window.sessionStorage.removeItem(STORAGE_KEY);
      return undefined;
    }

    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    const now = Date.now();
    if (stored !== null) {
      let parsed: unknown;
      try {
        parsed = JSON.parse(stored);
      } catch {
        // Treat invalid storage like an expired touch.
      }
      const existing = validateCampaignAttribution(parsed, now);
      if (existing) return existing;
      window.sessionStorage.removeItem(STORAGE_KEY);
    }

    if (!landingParams || landingTime > now || now - landingTime >= CAMPAIGN_TTL_MS) return undefined;
    const attribution = readLandingAttribution(landingParams, landingTime);
    if (attribution) window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attribution));
    return attribution;
  } catch {
    // Storage or consent is unavailable. RFQ remains usable without attribution.
    return undefined;
  }
}
