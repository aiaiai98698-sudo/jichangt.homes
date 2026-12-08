import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();

async function readJson(rel) {
  return JSON.parse(await fs.readFile(path.join(ROOT, rel), 'utf8'));
}

async function main() {
  const errors = [];
  const siteConfig = await readJson('data/site-config.json');
  const brands = await readJson('data/brands.json');
  const plans = await readJson('data/plans.json');
  const affiliates = await readJson('data/affiliate-links.json');
  const evidence = await readJson('data/evidence.json');
  const clients = await readJson('data/clients.json');

  // 1. Check 33 brands & unique slugs
  if (brands.length !== 33) {
    errors.push(`Expected 33 brands, got ${brands.length}`);
  }
  const slugSet = new Set();
  for (const b of brands) {
    if (!b.slug || slugSet.has(b.slug)) errors.push(`Duplicate or empty brand slug: ${b.slug}`);
    slugSet.add(b.slug);
    if (!affiliates[b.slug]?.primaryUrl) errors.push(`Missing affiliate primaryUrl for ${b.slug}`);
  }

  // 2. Check exact 13 commercial order
  const expectedOrder = [
    'guangsuyun', 'twilight', 'flycat', 'breezenet', 'dalaoyun',
    'xingdaomeng', 'jilianyun', 'speedworld', 'invisible', 'u1s1',
    'weituyun', 'guangnianti', 'kuaili'
  ];
  if (JSON.stringify(siteConfig.commercialOrder) !== JSON.stringify(expectedOrder)) {
    errors.push(`siteConfig.commercialOrder mismatch`);
  }
  const ranked = brands.filter((b) => b.commercialRank !== null).sort((a, b) => a.commercialRank - b.commercialRank);
  if (ranked.length !== 13 || JSON.stringify(ranked.map((b) => b.slug)) !== JSON.stringify(expectedOrder)) {
    errors.push(`Ranked brands mismatch: ${ranked.map((b) => b.slug).join(',')}`);
  }
  // Ensure xiaoming-cloud and ermaoyun are NOT in commercial top 13
  for (const excluded of ['xiaoming-cloud', 'ermaoyun']) {
    const rec = brands.find((b) => b.slug === excluded);
    if (!rec || rec.commercialRank !== null) {
      errors.push(`${excluded} must exist and NOT have a commercialRank`);
    }
  }

  // 3. Verify Guangsuyun exact affiliate link & 7 plans
  if (affiliates.guangsuyun.primaryUrl !== 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y') {
    errors.push(`Guangsuyun affiliate link tampered: ${affiliates.guangsuyun.primaryUrl}`);
  }
  const gsyPlans = plans.filter((p) => p.brandId === 'guangsuyun');
  if (gsyPlans.length !== 7) {
    errors.push(`Expected 7 Guangsuyun plans, got ${gsyPlans.length}`);
  }
  const gsy147 = gsyPlans.find((p) => p.priceCny === 147);
  if (!gsy147 || gsy147.trafficReset !== 'total_one_time' || gsy147.trafficGb !== 247) {
    errors.push(`Guangsuyun 147 plan reset/traffic check failed`);
  }

  // 4. Verify kuaili fixed URL and unknown annual reset
  if (affiliates.kuaili.primaryUrl !== 'https://work.kuailicloud.cc/#/?code=AiqyM8oG') {
    errors.push(`Kuaili affiliate link incorrect: ${affiliates.kuaili.primaryUrl}`);
  }
  const kuailiYear = plans.find((p) => p.brandId === 'kuaili' && p.billingCycle === 'yearly');
  if (!kuailiYear || kuailiYear.trafficReset !== 'unknown') {
    errors.push(`Kuaili annual plan trafficReset must be unknown`);
  }

  // 5. Verify Xiaoming annual plans are annual_total
  const xmAnnual = plans.filter((p) => p.brandId === 'xiaoming-cloud' && p.billingCycle === 'yearly');
  if (xmAnnual.length !== 2 || xmAnnual.some((p) => p.trafficReset !== 'annual_total')) {
    errors.push(`Xiaoming Cloud annual plans must have trafficReset=annual_total`);
  }

  // 6. Verify all 24 evidence files exist on disk (preview + original)
  if (evidence.length !== 24) {
    errors.push(`Expected 24 evidence assets, got ${evidence.length}`);
  }
  for (const ev of evidence) {
    const prevPath = path.join(ROOT, 'docs/public', ev.previewUrl);
    const origPath = path.join(ROOT, 'docs/public', ev.originalUrl);
    try { await fs.access(prevPath); } catch { errors.push(`Missing preview file: ${prevPath}`); }
    try { await fs.access(origPath); } catch { errors.push(`Missing original file: ${origPath}`); }
    if (!ev.limitations || ev.limitations.length === 0) errors.push(`Missing limitations on ${ev.id}`);
  }

  // 7. Verify 24 clients
  if (clients.length < 24) {
    errors.push(`Expected at least 24 clients, got ${clients.length}`);
  }

  if (errors.length > 0) {
    console.error('AUDIT DATA FAILED:\n' + errors.map((e) => ' - ' + e).join('\n'));
    process.exit(1);
  }
  console.log(`AUDIT DATA PASSED: ${brands.length} brands, ${plans.length} active/ref plans, ${evidence.length} evidence assets, ${clients.length} clients.`);
}

main();
