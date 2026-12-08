import siteConfig from './site-config.json';
import brands from './brands.json';
import plans from './plans.json';
import priceHistory from './price-history.json';
import affiliateLinks from './affiliate-links.json';
import clients from './clients.json';
import platforms from './platforms.json';
import protocols from './protocols.json';
import cores from './cores.json';
import compatibility from './compatibility.json';
import routes from './routes.json';
import regions from './regions.json';
import testSessions from './test-sessions.json';
import performance from './performance.json';
import measurements from './measurements.json';
import availability from './availability.json';
import evidence from './evidence.json';
import riskEvents from './risk-events.json';
import sourceRegistry from './source-registry.json';
import editorialUpdates from './editorial-updates.json';

export type DataStatus =
  | 'verified'
  | 'user_supplied'
  | 'vendor_reported'
  | 'third_party'
  | 'measured'
  | 'historical'
  | 'pending'
  | 'not_tested'
  | 'unknown';

export type BrandRecord = (typeof brands)[number];
export type PlanRecord = (typeof plans)[number];
export type ClientRecord = (typeof clients)[number];
export type EvidenceRecord = (typeof evidence)[number];
export type AffiliateMap = typeof affiliateLinks;

export {
  siteConfig,
  brands,
  plans,
  priceHistory,
  affiliateLinks,
  clients,
  platforms,
  protocols,
  cores,
  compatibility,
  routes,
  regions,
  testSessions,
  performance,
  measurements,
  availability,
  evidence,
  riskEvents,
  sourceRegistry,
  editorialUpdates
};

export const commercialTop13Brands: BrandRecord[] = siteConfig.commercialOrder
  .map((slug) => brands.find((b) => b.slug === slug))
  .filter((b): b is BrandRecord => Boolean(b));

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return brands.find((b) => b.slug === slug);
}

export function getPlansByBrand(slug: string): PlanRecord[] {
  return plans.filter((p) => p.brandId === slug);
}

export function getHistoricalPlansByBrand(slug: string) {
  return priceHistory.filter((p) => p.brandId === slug);
}

export function getAffiliateByBrand(slug: string) {
  return (affiliateLinks as Record<string, {
    primaryUrl: string;
    alternateUrls: string[];
    status: string;
    coupons: string[];
    note?: string;
  }>)[slug];
}

export function getEvidenceByBrand(slug: string): EvidenceRecord[] {
  return evidence.filter((e) => e.brandSlug === slug);
}

export function getTextPerfByBrand(slug: string) {
  return performance.filter((p) => p.brandId === slug);
}

export function getAvailabilityByBrand(slug: string) {
  return availability.find((a) => a.brandId === slug);
}

export function getCompatibilityByBrand(slug: string) {
  return compatibility.find((c) => c.brandId === slug);
}

export function getRiskEventsByBrand(slug: string) {
  return riskEvents.filter((r) => r.brandId === slug);
}

export function getClientBySlug(slug: string): ClientRecord | undefined {
  return clients.find((c) => c.slug === slug);
}

export const guangsuyunHomeFixedPlans = [
  {
    name: '极速版',
    priceLabel: '¥25 / 月',
    priceCny: 25,
    billingLabel: '月付',
    trafficLabel: '168GB / 月',
    resetNote: '每月重置 · 1倍流量',
    discountNote: '半年9折 / 年付8折 / 两年75折 / 三年7折'
  },
  {
    name: '量子版',
    priceLabel: '¥68 / 月',
    priceCny: 68,
    billingLabel: '月付',
    trafficLabel: '568GB / 月',
    resetNote: '每月重置 · 1倍流量',
    discountNote: '半年9折 / 年付8折 / 两年75折 / 三年7折'
  },
  {
    name: '轻量版',
    priceLabel: '¥99 / 年',
    priceCny: 99,
    billingLabel: '年付（折合 ¥8.25/月）',
    trafficLabel: '69GB / 月',
    resetNote: '实付 ¥99/年 · 每月重置',
    discountNote: '资料记载不打折'
  },
  {
    name: '致敬斯诺克147永久套餐',
    priceLabel: '¥147 / 次',
    priceCny: 147,
    billingLabel: '一次性付费',
    trafficLabel: '247GB 总流量',
    resetNote: '一次性总流量（非每月重置，不代表永久运营承诺）',
    discountNote: '资料记载不打折'
  }
] as const;
