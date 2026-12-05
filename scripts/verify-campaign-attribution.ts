import assert from "node:assert/strict";
import Module from "node:module";
import {
  CAMPAIGN_CONSENT_HEADER, CAMPAIGN_TTL_MS, readLandingAttribution, validateCampaignAttribution,
} from "../lib/analytics/campaign-attribution";
import { syncCampaignAttribution } from "../lib/analytics/campaign-attribution-client";
import { safeEventParams } from "../lib/analytics/contract";
import { rfqGrowthContext } from "../lib/rfq/measurement";

const meta = "utm_source=facebook&utm_medium=paid_social&utm_campaign=mrt_mock_meta&utm_id=mock_meta_a&meta_campaign_id=120252252342320287";
const google = "utm_source=google&utm_medium=cpc&utm_campaign=mrt_mock_google&utm_id=mock_google_a";
const consentKey = "mrt_cookie_consent";
const capture = (query: string) => readLandingAttribution(new URLSearchParams(query), Date.now());
const originalNodeEnv = process.env.NODE_ENV;
Object.assign(process.env, { NODE_ENV: "test" });
const snapshot = capture(meta)!;
const measurement = {
  session_id: "anon:12345678-1234-1234-1234-123456789abc",
  search_term: "C20500", part_number: "P778994", match_type: "Cross Ref",
  locale: "th", event_source: "quote_page", ecommerce: { items: [{ item_id: "P778994", quantity: 3 }] },
};

async function main() {
  let cases = 0;
  function check(name: string, test: () => void) {
    test();
    cases++;
    console.log("PASS", name);
  }
  check("Meta campaign ID retains all digits and is separate from utm_id", () => {
    assert.equal(snapshot.meta_campaign_id, "120252252342320287");
    assert.equal(snapshot.utm_id, "mock_meta_a");
  });
  check("Google paid search, organic, missing or invalid Meta ID", () => {
    assert.equal(capture(google)?.utm_campaign, "mrt_mock_google");
    assert.equal(capture("utm_source=google&utm_medium=organic&utm_campaign=mrt_mock_google"), undefined);
    assert.equal(capture(meta.split("&meta_campaign_id")[0])?.meta_campaign_id, undefined);
    assert.equal(capture(meta.replace(snapshot.meta_campaign_id!, "0812345678"))?.meta_campaign_id, undefined);
    assert.equal(validateCampaignAttribution({ ...snapshot, meta_campaign_id: 120252252342320287 }), undefined);
  });
  check("URL encoding, duplicates, empty values, oversize and personal information", () => {
    assert.equal(capture(meta + "&utm_content=mock%5Fcreative_a")?.utm_content, "mock_creative_a");
    assert.equal(capture(meta + "&utm_source=facebook"), undefined);
    for (const unsafe of ["", "SyntheticPerson", "SyntheticCompany", "@example.test", "0812345678", "x".repeat(81)]) {
      assert.equal(capture(meta + "&utm_content=" + encodeURIComponent(unsafe))?.utm_content, undefined);
      assert.equal(validateCampaignAttribution({ ...snapshot, utm_content: unsafe }), undefined);
    }
    assert.equal(validateCampaignAttribution({ ...snapshot, fbclid: "synthetic" }), undefined);
    assert.equal(capture(meta + "&fbclid=synthetic")!["fbclid" as keyof typeof snapshot], undefined);
  });

  check("deployed builds reject mock labels while approved campaign stays valid", () => {
    try {
      Object.assign(process.env, { NODE_ENV: "production" });
      assert.equal(validateCampaignAttribution(snapshot), undefined);
      assert.equal(capture(google), undefined);
      const landing = capture(meta);
      assert.equal(landing?.utm_campaign, undefined);
      assert.equal(landing?.utm_id, undefined);
      assert.equal(capture("utm_source=facebook&utm_medium=paid_social&utm_campaign=th_aircompressor_smalltest_2026q4&utm_id=mrt_2026q4")?.utm_campaign, "th_aircompressor_smalltest_2026q4");
    } finally {
      Object.assign(process.env, { NODE_ENV: "test" });
    }
  });

  class StorageMock {
    values = new Map<string, string>();
    getItem(key: string) { return this.values.get(key) ?? null; }
    setItem(key: string, value: string) { this.values.set(key, value); }
    removeItem(key: string) { this.values.delete(key); }
  }
  const localStorage = new StorageMock();
  const sessionStorage = new StorageMock();
  const handlers = new Map<string, Function>();
  const browser = {
    localStorage, sessionStorage, location: { search: "" },
    addEventListener: (name: string, fn: Function) => handlers.set(name, fn),
    removeEventListener: (name: string) => handlers.delete(name),
  };
  const module = Module as unknown as { _load: (id: string, ...rest: unknown[]) => any };
  const originalLoad = module._load;
  const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const originalNow = Date.now;
  const originalFetch = globalThis.fetch;
  let time = Date.now();
  let cleanup: (() => void) | undefined;
  let pathname = "/th";
  let params = new URLSearchParams();
  let hook = 0;
  let refs: { current: unknown }[] = [];
  const writes: any[] = [];
  let failCreate = false;
  const logEntries: unknown[] = [];
  const json = (body: unknown) => Response.json(body);
  const stubs: Record<string, unknown> = {
    react: {
      useRef(value: unknown) { return refs[hook++] ??= { current: value }; },
      useEffect(effect: () => () => void) { cleanup?.(); cleanup = effect(); },
    },
    "next/navigation": { usePathname: () => pathname, useSearchParams: () => params },
    "@/lib/db": { prisma: { rfq: {
      findMany: async () => [],
      create: async ({ data }: { data: any }) => {
        if (failCreate) throw Error("mock database write failed");
        writes.push(structuredClone(data));
        return { ...data, id: "mock-rfq", items: data.items.create };
      },
    } } },
    "@/lib/rfq/id": { genRequestId: () => "RFQ-20261202-MOCK" },
    "@/lib/rfq/validate": { validateRfqPayload: (body: any) => ({ ok: true, data: body }) },
    "@/lib/rfq/dedupe": { findSameRfqLite: () => undefined },
    "@/lib/rfq/events": { logRfqEvent: async () => undefined },
    "@/lib/rfq/rateLimit": { consumeRfqRateLimit: async () => ({ ok: true }) },
    "@/lib/line/sendRfqLineNotification": { sendRfqLineNotification: async () => undefined },
    "@/lib/mail": { sendAdminRfqEmail: async () => undefined, sendCustomerRfqConfirmationEmail: async () => undefined },
    "@/lib/analytics/meta-lead": { issueMetaLeadReceipt: () => "mock-receipt" },
    "@/lib/api/observability": {
      getTraceId: () => "mock-trace",
      getErrorMessage: () => "mock failure",
      logApiEvent: (...args: unknown[]) => logEntries.push(args),
      jsonWithTrace: json,
      errorJson: ({ status }: { status: number }) => Response.json({ ok: false }, { status }),
    },
  };

  try {
    module._load = function (id, ...rest) {
      return Object.hasOwn(stubs, id) ? stubs[id] : originalLoad.call(this, id, ...rest);
    };
    globalThis.fetch = async () => { throw Error("Network disallowed in this fixture"); };
    Object.defineProperty(globalThis, "window", { configurable: true, value: browser });
    Date.now = () => time;
    const Capture = require("../components/analytics/CampaignAttributionCapture").default;
    const render = (path: string, query = "", newDocument = false) => {
      if (newDocument) refs = [];
      pathname = path;
      params = new URLSearchParams(query);
      browser.location.search = query;
      hook = 0;
      Capture();
    };
    const choose = (value: string) => {
      localStorage.setItem(consentKey, value);
      handlers.get("mrt:cookie-consent")?.();
    };

    check("no consent and rejection produce no storage", () => {
      render("/th", meta);
      assert.equal(sessionStorage.values.size, 0);
      choose("rejected");
      assert.equal(sessionStorage.values.size, 0);
    });
    check("same-landing consent and TH/EN navigation preserve touch and quote reload", () => {
      choose("accepted");
      const first = syncCampaignAttribution();
      assert.equal(first?.utm_campaign, "mrt_mock_meta");
      for (const path of ["/th/products", "/en/products/P778994", "/en/quote"]) render(path);
      render("/en/quote", "", true);
      assert.deepEqual(syncCampaignAttribution(), first);
      render("/en/quote/success");
      assert.deepEqual(syncCampaignAttribution(), first);
    });
    check("first paid touch survives new campaign then expires", () => {
      render("/en", google, true);
      assert.equal(syncCampaignAttribution()?.utm_campaign, "mrt_mock_meta");
      time += CAMPAIGN_TTL_MS;
      assert.equal(syncCampaignAttribution(), undefined);
      render("/en", google, true);
      assert.equal(syncCampaignAttribution()?.utm_campaign, "mrt_mock_google");
    });
    check("withdrawal, delayed consent, and query-only navigation avoid replay", () => {
      choose("rejected");
      assert.equal(syncCampaignAttribution(), undefined);
      assert.equal(sessionStorage.values.size, 0);
      render("/th", meta, true);
      render("/th/products");
      choose("accepted");
      assert.equal(syncCampaignAttribution(), undefined);
      choose("rejected");
      render("/th", meta, true);
      render("/th", google);
      choose("accepted");
      assert.equal(syncCampaignAttribution(), undefined);
    });
    check("cross-tab withdrawal removes cached touch", () => {
      render("/th", meta, true);
      assert.equal(syncCampaignAttribution()?.utm_campaign, "mrt_mock_meta");
      localStorage.setItem(consentKey, "rejected");
      handlers.get("storage")?.({ key: consentKey });
      assert.equal(sessionStorage.values.size, 0);
    });
    check("late consent cannot refresh an expired landing", () => {
      render("/th", meta, true);
      time += CAMPAIGN_TTL_MS;
      choose("accepted");
      assert.equal(syncCampaignAttribution(), undefined);
    });
    check("storage unavailable fails open for RFQ without attribution", () => {
      const original = sessionStorage.getItem;
      sessionStorage.getItem = () => { throw Error("Storage unavailable"); };
      try { assert.equal(syncCampaignAttribution(new URLSearchParams(meta)), undefined); }
      finally { sessionStorage.getItem = original; }
    });
    check("legacy RFQ shape, consent check, client clock bounds and Search context coexistence", () => {
      const current = capture(meta)!;
      assert.deepEqual(rfqGrowthContext(measurement, undefined, null), safeEventParams(measurement));
      assert.deepEqual(rfqGrowthContext(measurement, current, null), safeEventParams(measurement));
      assert.equal(validateCampaignAttribution(current, time - 1), undefined);
      assert.equal(validateCampaignAttribution(current, time + CAMPAIGN_TTL_MS), undefined);
      assert.deepEqual(rfqGrowthContext(measurement, current, "accepted"), {
        ...safeEventParams(measurement), campaign_attribution: current,
      });
    });

    const { POST } = require("../app/api/rfq/route");
    const send = (campaignAttribution: unknown, consent?: string) => POST(new Request("https://example.test/api/rfq", {
      method: "POST",
      headers: { "content-type": "application/json", ...(consent ? { [CAMPAIGN_CONSENT_HEADER]: consent } : {}) },
      body: JSON.stringify({ customer: {}, items: [{ productId: "mock", partNo: "P778994", qty: 3 }], measurement, campaignAttribution }),
    }));
    const current = capture(meta)!;
    for (const [name, campaign, consent, persisted] of [
      ["valid record", current, "accepted", current],
      ["invalid record", { ...current, utm_campaign: "SyntheticCompany" }, "accepted", undefined],
      ["legacy record", undefined, undefined, undefined],
      ["consent absent", current, undefined, undefined],
      ["consent rejected", current, "rejected", undefined],
    ] as const) {
      const response = await send(campaign, consent);
      const data = await response.json();
      check("mock database: " + name, () => {
        assert.equal(response.status, 200);
        assert.equal(data.ok, true);
        assert.equal(data.measurement.meta_receipt, "mock-receipt");
        assert.equal(data.measurement.event_id, "rfq_submitted:RFQ-20261202-MOCK");
        assert.equal(data.measurement.campaign_attribution, undefined);
        assert.deepEqual(writes.at(-1).growthContext.campaign_attribution, persisted);
      });
    }
    failCreate = true;
    const failure = await send(current, "accepted");
    check("mock database write failure does not persist attribution", () => {
      assert.equal(failure.status, 500);
      assert.equal(writes.length, 5);
      assert.equal(JSON.stringify(logEntries).includes(current.utm_campaign!), false);
    });
    console.log(`PASS ${cases} groups; zero real database, notification or analytics requests`);
  } finally {
    if (originalNodeEnv === undefined) Reflect.deleteProperty(process.env, "NODE_ENV");
    else Object.assign(process.env, { NODE_ENV: originalNodeEnv });
    cleanup?.();
    module._load = originalLoad;
    Date.now = originalNow;
    globalThis.fetch = originalFetch;
    if (originalWindow) Object.defineProperty(globalThis, "window", originalWindow);
    else Reflect.deleteProperty(globalThis, "window");
  }
}

void main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
