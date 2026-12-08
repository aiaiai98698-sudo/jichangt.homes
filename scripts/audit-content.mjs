import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const DOCS = path.join(ROOT, 'docs');

const CORE_PILLARS_7500 = new Set([
  'recommend/index.md',
  'observatory/index.md',
  'routes/index.md',
  'pricing/index.md',
  'intel/index.md'
]);

const SECTION_HUBS_4500 = new Set([
  'brands/index.md',
  'reviews/index.md',
  'clients/index.md',
  'academy/index.md',
  'ai/index.md',
  'scenarios/index.md',
  'compare/index.md',
  'offers/index.md',
  'evidence/index.md',
  'tools/index.md',
  'methodology/index.md'
]);

const TOP_BRAND_REVIEWS_5500 = new Set([
  'reviews/twilight/index.md',
  'reviews/flycat/index.md',
  'reviews/breezenet/index.md',
  'reviews/dalaoyun/index.md',
  'reviews/xingdaomeng/index.md',
  'reviews/jilianyun/index.md'
]);

const TRUST_PAGES_1000 = new Set([
  'about/index.md',
  'editorial-policy/index.md',
  'disclosure/index.md',
  'privacy/index.md',
  'terms/index.md',
  'contact/index.md',
  'changelog/index.md',
  'sitemap/index.md'
]);

function getMinCjkTarget(rel) {
  if (rel === 'reviews/guangsuyun/index.md') return 10000;
  if (rel === 'index.md') return 2200;
  if (CORE_PILLARS_7500.has(rel)) return 7500;
  if (SECTION_HUBS_4500.has(rel)) return 4500;
  if (TOP_BRAND_REVIEWS_5500.has(rel)) return 5500;
  if (TRUST_PAGES_1000.has(rel)) return 1000;

  const top = rel.split('/')[0];
  if (
    top === 'intel' ||
    top === 'observatory' ||
    top === 'routes' ||
    top === 'recommend' ||
    top === 'pricing' ||
    top === 'ai' ||
    top === 'scenarios' ||
    top === 'compare' ||
    rel === 'methodology/performance/index.md' ||
    /^clients\/(windows|macos|android|ios|linux|openwrt)\/index\.md$/.test(rel)
  ) {
    return 3500;
  }

  return 1600;
}

async function walkMd(dir) {
  const out = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name.startsWith('.') || e.name === 'public') continue;
      out.push(...(await walkMd(full)));
    } else if (e.isFile() && e.name.endsWith('.md')) {
      out.push(full);
    }
  }
  return out;
}

async function main() {
  const reportOnly = process.argv.includes('--report');
  const files = (await walkMd(DOCS)).sort();
  const errors = [];
  const underTarget = [];
  let totalCjk = 0;
  let gsyCjk = 0;

  for (const f of files) {
    const rel = path.relative(DOCS, f).replace(/\\/g, '/');
    if (rel === '404.md') continue;
    const raw = await fs.readFile(f, 'utf8');
    const body = raw.replace(/^---[\s\S]*?---\s*/, '').trim();
    const cjk = (body.match(/[\u4e00-\u9fff]/g) || []).length;
    totalCjk += cjk;
    if (rel === 'reviews/guangsuyun/index.md') gsyCjk = cjk;

    const minTarget = getMinCjkTarget(rel);
    if (cjk < minTarget) {
      underTarget.push({ rel, cjk, minTarget });
      errors.push(`Below target (${cjk} < ${minTarget} CJK chars): ${rel}`);
    }

    const forbidden = ['实时在线人数', '99.9%在线率', '全网最快机场', '绝对不跑路'];
    for (const bad of forbidden) {
      if (
        body.includes(bad) &&
        !body.includes('严禁') &&
        !body.includes('不得') &&
        !body.includes('不会发布') &&
        !body.includes('禁止') &&
        !body.includes('拒绝')
      ) {
        errors.push(`Forbidden claim "${bad}" in ${rel}`);
      }
    }
  }

  if (reportOnly) {
    console.log(`CONTENT REPORT: ${files.length - 1} content pages, total CJK=${totalCjk}, guangsuyun=${gsyCjk}, passing=${files.length - 1 - underTarget.length}, underTarget=${underTarget.length}`);
    for (const item of underTarget.slice(0, 40)) {
      console.log(`  - ${item.rel}: ${item.cjk} / ${item.minTarget}`);
    }
    if (underTarget.length > 40) console.log(`  ... and ${underTarget.length - 40} more`);
    return;
  }

  if (errors.length > 0) {
    console.error(`AUDIT CONTENT FAILED (${errors.length} issues):\n` + errors.slice(0, 35).map((e) => ' - ' + e).join('\n'));
    process.exit(1);
  }
  console.log(`AUDIT CONTENT PASSED: ${files.length - 1} content pages meet tiered CJK targets, total CJK chars=${totalCjk}, guangsuyun flagship=${gsyCjk} CJK chars.`);
}

main();
