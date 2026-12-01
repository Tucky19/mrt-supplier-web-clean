import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { getLocale } from "next-intl/server";
import GA4 from "@/components/analytics/GA4";
import CampaignAttributionCapture from "@/components/analytics/CampaignAttributionCapture";
import MetaPixel from "@/components/analytics/MetaPixel";
import GA4PageView from "@/components/analytics/GA4PageView";
import {
  GoogleConsentDefaults,
  GTMBody,
  GTMHead,
} from "@/components/analytics/GTM";
import CookieConsent from "@/components/privacy/CookieConsent";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mrtsupplier.com"),
  title: {
    default: "MRT Supplier | Industrial Parts RFQ",
    template: "%s | MRT Supplier",
  },
  description:
    "Search industrial parts by part number, cross reference, or dimensions and submit RFQs to MRT Supplier.",
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const locale = await getLocale();
  const lang = locale === "th" ? "th" : "en";
  const trackingEnabled = process.env.VERCEL_ENV !== "preview";

  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <head>
        {trackingEnabled && (
          <>
            <GoogleConsentDefaults />
            <GTMHead />
          </>
        )}
      </head>
      <body className="bg-slate-50 text-slate-950">
        {trackingEnabled && (
          <>
            <GTMBody />
            <GA4 />
            <Suspense fallback={null}>
              <GA4PageView />
              <MetaPixel />
            </Suspense>
          </>
        )}
        <Suspense fallback={null}>
          <CampaignAttributionCapture />
        </Suspense>
        {children}
        <CookieConsent locale={lang} />
      </body>
    </html>
  );
}
