"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { META_CONSENT_EVENT } from "@/lib/analytics/meta-policy";
import { syncCampaignAttribution } from "@/lib/analytics/campaign-attribution-client";

export default function CampaignAttributionCapture() {
  const pathname = usePathname();
  const params = useSearchParams();
  const previous = useRef<{ pathname: typeof pathname; params: typeof params } | null>(null);
  const leftLanding = useRef(false);
  const landingTime = useRef<number | null>(null);

  useEffect(() => {
    landingTime.current ??= Date.now();
    const capturedAt = landingTime.current;
    if (previous.current && (previous.current.pathname !== pathname || previous.current.params !== params)) {
      leftLanding.current = true;
    }
    previous.current = { pathname, params };
    const capture = () => syncCampaignAttribution(
      leftLanding.current ? undefined : new URLSearchParams(window.location.search),
      capturedAt,
    );
    const syncStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === "mrt_cookie_consent") syncCampaignAttribution();
    };
    capture();
    window.addEventListener(META_CONSENT_EVENT, capture);
    window.addEventListener("storage", syncStorage);
    return () => {
      window.removeEventListener(META_CONSENT_EVENT, capture);
      window.removeEventListener("storage", syncStorage);
    };
  }, [pathname, params]);

  return null;
}
