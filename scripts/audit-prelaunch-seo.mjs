import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const DOCS = path.join(ROOT, 'docs');
const DIST = path.join(DOCS, '.vitepress/dist');
const REPORTS = path.join(ROOT, 'reports');

const TOP6_EXTRA_REVIEWS = new Set(['twilight', 'flycat', 'breezenet', 'dalaoyun', 'xingdaomeng', 'jilianyun']);
const PILLARS = new Set([
  'recommend/index.md',
  'observatory/index.md',
  'routes/index.md',
  'pricing/index.md',
  'intel/index.md'
]);
const SECTION_HUBS = new Set([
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
const SITE_TRUST_PAGES = new Set([
  'about/index.md',
  'editorial-policy/index.md',
  'disclosure/index.md',
  'privacy/index.md',
  'terms/index.md',
  'contact/index.md',
  'changelog/index.md',
  'sitemap/index.md'
]);
const TIER2_PREFIXES = ['recommend/', 'observatory/', 'routes/', 'pricing/', 'intel/', 'ai/', 'scenarios/', 'compare/'];
const TIER2_EXACT = new Set([
  'methodology/performance/index.md',
  'clients/windows/index.md',
  'clients/macos/index.md',
  'clients/android/index.md',
  'clients/ios/index.md',
  'clients/linux/index.md',
  'clients/openwrt/index.md'
]);

function getMinCjk(relMd) {
  if (relMd === 'reviews/guangsuyun/index.md') return 10000;
  if (relMd === 'index.md') return 2200;
  if (PILLARS.has(relMd)) return 7500;
  if (SECTION_HUBS.has(relMd)) return 4500;
  if (relMd.startsWith('reviews/')) {
    const slug = relMd.split('/')[1];
    if (TOP6_EXTRA_REVIEWS.has(slug)) return 5500;
    return 1600;
  }
  if (SITE_TRUST_PAGES.has(relMd)) return 1000;
  if (TIER2_EXACT.has(relMd)) return 3500;
  if (TIER2_PREFIXES.some((p) => relMd.startsWith(p))) return 3500;
  return 1600;
}

function classifyPageType(routePath) {
  if (routePath === '/') return 'home';
  if (routePath === '/404.html') return 'error_404';
  const seg = routePath.replace(/^\/|\/$/g, '').split('/');
  if (seg.length === 1) {
    if (SITE_TRUST_PAGES.has(`${seg[0]}/index.md`)) return 'trust_utility';
    if (routePath === '/tools/') return 'interactive_tools';
    return 'pillar_or_hub';
  }
  return seg[0];
}

function countCjk(text) {
  const m = text.match(/[\u4e00-\u9fff]/g);
  return m ? m.length : 0;
}

function csvEscape(v) {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

async function walkHtml(dir) {
  const out = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'assets' || e.name === 'pagefind' || e.name === 'originals' || e.name === 'previews') continue;
      out.push(...(await walkHtml(full)));
    } else if (e.isFile() && e.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out.sort();
}

async function main() {
  await fs.mkdir(REPORTS, { recursive: true });
  const siteConfig = JSON.parse(await fs.readFile(path.join(ROOT, 'data/site-config.json'), 'utf8'));
  const affiliates = JSON.parse(await fs.readFile(path.join(ROOT, 'data/affiliate-links.json'), 'utf8'));

  const affiliateHosts = new Set();
  for (const entry of Object.values(affiliates)) {
    for (const u of [entry.primaryUrl, ...(entry.alternateUrls || [])].filter(Boolean)) {
      try {
        affiliateHosts.add(new URL(u).hostname.toLowerCase());
      } catch {}
    }
  }

  const sitemapXml = await fs.readFile(path.join(DIST, 'sitemap.xml'), 'utf8');
  const sitemapUrls = new Set([...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]));
  const robotsTxt = await fs.readFile(path.join(DIST, 'robots.txt'), 'utf8');

  const htmlFiles = await walkHtml(DIST);
  const urlInventory = [];
  const contentDepth = [];
  const repairQueue = [];
  const adj = new Map();
  const inDegree = new Map();
  const routeSet = new Set();
  const blockersS = [];
  const blockersA = [];
  const blockersB = [];

  for (const f of htmlFiles) {
    const relHtml = path.relative(DIST, f).replace(/\\/g, '/');
    if (relHtml === '404.html') continue;
    const route = relHtml === 'index.html' ? '/' : `/${relHtml.replace(/index\.html$/, '')}`;
    routeSet.add(route);
    adj.set(route, new Set());
    inDegree.set(route, 0);
  }

  let nestedAnchorCount = 0;
  let malformedLinkCount = 0;
  let missingAffiliateRelCount = 0;
  let totalExternalLinks = 0;

  for (const f of htmlFiles) {
    const relHtml = path.relative(DIST, f).replace(/\\/g, '/');
    const is404 = relHtml === '404.html';
    const route = is404 ? '/404.html' : (relHtml === 'index.html' ? '/' : `/${relHtml.replace(/index\.html$/, '')}`);
    const fullUrl = is404 ? `${siteConfig.domain}/404.html` : `${siteConfig.domain}${route}`;
    const html = await fs.readFile(f, 'utf8');

    const robotsMeta = (html.match(/<meta[^>]+name="robots"[^>]+content="([^"]*)"/i) || ['', ''])[1];
    const canonical = (html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i) || ['', ''])[1];
    const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || ['', ''])[1].trim();
    const desc = (html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i) || ['', ''])[1].trim();
    const lastmodMatch = html.match(/"dateModified":"(\d{4}-\d{2}-\d{2})"/);
    const lastmod = lastmodMatch ? lastmodMatch[1] : siteConfig.dataUpdatedAt;
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    const inSitemap = sitemapUrls.has(fullUrl);

    if (!is404) {
      if (canonical !== fullUrl) blockersA.push(`Canonical mismatch on ${route}: got "${canonical}" expected "${fullUrl}"`);
      if (siteConfig.indexable && !inSitemap) blockersA.push(`Indexable page missing from sitemap.xml: ${fullUrl}`);
      if (siteConfig.indexable && robotsMeta !== 'index, follow') blockersS.push(`Expected index, follow on ${route}, got "${robotsMeta}"`);
    } else {
      if (!robotsMeta.includes('noindex')) blockersS.push('404.html missing noindex');
      if (inSitemap) blockersS.push('404.html leaked into sitemap.xml');
    }

    urlInventory.push({
      url: fullUrl,
      rel_path: relHtml,
      page_type: classifyPageType(route),
      canonical: canonical || 'none',
      robots: robotsMeta,
      in_sitemap: inSitemap,
      lastmod,
      title_len: title.length,
      desc_len: desc.length,
      h1_count: h1Count,
      status: is404 ? 'excluded_404' : (robotsMeta.includes('noindex') ? 'noindex' : 'index_ready')
    });

    // Outbound & internal link graph extraction
    for (const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
      const attrs = m[1];
      const inner = m[2];
      if (/<a\b/i.test(inner)) nestedAnchorCount++;
      const hm = attrs.match(/\bhref="([^"]*)"/i);
      if (!hm) continue;
      const href = hm[1].trim();
      if (/^https?:\/\/https(?=$|[:/])/i.test(href) || /^https?:\/\/xn--IP-/i.test(href)) {
        malformedLinkCount++;
      } else if (/^https?:\/\//i.test(href) && !href.startsWith(siteConfig.domain)) {
        totalExternalLinks++;
        let host = '';
        try { host = new URL(href).hostname.toLowerCase(); } catch {}
        if (affiliateHosts.has(host) || /[?&]code=/.test(href)) {
          const rm = (attrs.match(/\brel="([^"]*)"/i) || ['', ''])[1].toLowerCase();
          if (!rm.includes('nofollow') || !rm.includes('sponsored')) missingAffiliateRelCount++;
        }
      } else if (!is404 && href.startsWith('/')) {
        const clean = href.split('#')[0].split('?')[0] || '/';
        const target = clean.endsWith('/') || clean.includes('.') ? clean : `${clean}/`;
        if (routeSet.has(target) && target !== route && adj.has(route)) {
          if (!adj.get(route).has(target)) {
            adj.get(route).add(target);
            inDegree.set(target, (inDegree.get(target) || 0) + 1);
          }
        }
      }
    }

    if (is404) continue;

    // Content depth comparison: source markdown vs rendered <main>
    const relMd = relHtml;
    const mdRel = relMd.replace(/\.html$/, '.md');
    const mdRaw = await fs.readFile(path.join(DOCS, mdRel), 'utf8');
    const mdBody = mdRaw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
    const sourceCjk = countCjk(mdBody);

    const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
    const mainHtml = mainMatch ? mainMatch[1] : '';
    const mainText = mainHtml
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const renderedCjk = countCjk(mainText);
    const h2Count = (mainHtml.match(/<h2[\s>]/gi) || []).length;
    const h3Count = (mainHtml.match(/<h3[\s>]/gi) || []).length;
    const hasTable = /<table\b/i.test(mainHtml);
    const hasDetails = /<details\b/i.test(mainHtml) && /<summary\b/i.test(mainHtml);
    const hasAnswerFirst = /Answer-First|直接结论|直接回答|核心结论|核心定位|评测核心|档案摘要|透明披露|核心立场|核心研究结论|品牌核心/i.test(mainHtml.slice(0, 5000));
    const hasFaqSchema = html.includes('"@type":"FAQPage"');
    const threshold = getMinCjk(mdRel);
    const meetsThreshold = sourceCjk >= threshold && renderedCjk >= threshold;

    if (!meetsThreshold) {
      const item = { route, mdRel, sourceCjk, renderedCjk, threshold };
      repairQueue.push(item);
      blockersA.push(`Content depth below threshold on ${route}: source=${sourceCjk}, rendered=${renderedCjk}, min=${threshold}`);
    }

    contentDepth.push({
      route,
      source_cjk: sourceCjk,
      rendered_main_cjk: renderedCjk,
      diff: renderedCjk - sourceCjk,
      h2_count: h2Count,
      h3_count: h3Count,
      has_table: hasTable,
      has_details: hasDetails,
      has_answer_first: hasAnswerFirst,
      has_faq_schema: hasFaqSchema,
      min_threshold: threshold,
      meets_threshold: meetsThreshold,
      exception_note: route === '/' ? 'observatory_hub_homepage' : (route === '/tools/' ? 'interactive_tools_page' : 'standard')
    });
  }

  // BFS from '/' to compute click depth & detect orphan pages
  const depth = new Map();
  const q = ['/'];
  depth.set('/', 0);
  while (q.length > 0) {
    const cur = q.shift();
    const d = depth.get(cur);
    for (const nxt of (adj.get(cur) || [])) {
      if (!depth.has(nxt)) {
        depth.set(nxt, d + 1);
        q.push(nxt);
      }
    }
  }
  const orphanRoutes = [...routeSet].filter((r) => !depth.has(r));
  const maxDepth = Math.max(0, ...depth.values());
  if (orphanRoutes.length > 0) {
    blockersA.push(`Orphan routes unreachable from '/': ${orphanRoutes.join(', ')}`);
  }

  if (nestedAnchorCount > 0) blockersA.push(`Found ${nestedAnchorCount} nested <a> tags in HTML`);
  if (malformedLinkCount > 0) blockersA.push(`Found ${malformedLinkCount} malformed auto-linked URLs`);
  if (missingAffiliateRelCount > 0) blockersS.push(`Found ${missingAffiliateRelCount} affiliate links missing nofollow sponsored`);

  // Deployment & env readiness checks
  const hasHtaccess = await fs.access(path.join(DIST, '.htaccess')).then(() => true).catch(() => false);
  const hasCfHeaders = await fs.access(path.join(DIST, '_headers')).then(() => true).catch(() => false);
  const hasMarkPng = await fs.access(path.join(DIST, 'brand/mark.png')).then(() => true).catch(() => false);
  if (!hasHtaccess) blockersB.push('Missing dist/.htaccess for Apache deployment');
  if (!hasCfHeaders) blockersB.push('Missing dist/_headers for Cloudflare Pages deployment');
  if (!hasMarkPng) blockersB.push('Missing dist/brand/mark.png for Organization schema logo');

  // Check zero machine-local path leaks in dist HTML/JS/CSS
  let localPathLeak = false;
  for (const r of urlInventory) {
    const content = await fs.readFile(path.join(DIST, r.rel_path), 'utf8');
    if (/\/Users\/[a-zA-Z0-9_-]+|\/home\/[a-zA-Z0-9_-]+/.test(content)) {
      localPathLeak = true;
      blockersS.push(`Machine-local path leaked in ${r.rel_path}`);
    }
  }

  const verificationHooks = {
    google: Boolean(process.env.SITE_VERIFY_GOOGLE?.trim()),
    bing: Boolean(process.env.SITE_VERIFY_BING?.trim()),
    baidu: Boolean(process.env.SITE_VERIFY_BAIDU?.trim()),
    shenma: Boolean(process.env.SITE_VERIFY_SHENMA?.trim())
  };

  // Write CSV 1: site-url-inventory.csv
  const invCols = ['url', 'rel_path', 'page_type', 'canonical', 'robots', 'in_sitemap', 'lastmod', 'title_len', 'desc_len', 'h1_count', 'status'];
  const invCsv = [invCols.join(','), ...urlInventory.map((r) => invCols.map((c) => csvEscape(r[c])).join(','))].join('\n') + '\n';
  await fs.writeFile(path.join(REPORTS, 'site-url-inventory.csv'), invCsv, 'utf8');

  // Write CSV 2: site-content-depth-audit.csv
  const cdCols = ['route', 'source_cjk', 'rendered_main_cjk', 'diff', 'h2_count', 'h3_count', 'has_table', 'has_details', 'has_answer_first', 'has_faq_schema', 'min_threshold', 'meets_threshold', 'exception_note'];
  const cdCsv = [cdCols.join(','), ...contentDepth.map((r) => cdCols.map((c) => csvEscape(r[c])).join(','))].join('\n') + '\n';
  await fs.writeFile(path.join(REPORTS, 'site-content-depth-audit.csv'), cdCsv, 'utf8');

  // Write JSON 1: content-repair-queue.json
  await fs.writeFile(path.join(REPORTS, 'content-repair-queue.json'), JSON.stringify(repairQueue, null, 2) + '\n', 'utf8');

  // Write JSON 2: prelaunch-seo-validation.json
  const totalSourceCjk = contentDepth.reduce((a, b) => a + b.source_cjk, 0);
  const totalRenderedCjk = contentDepth.reduce((a, b) => a + b.rendered_main_cjk, 0);
  const validation = {
    generatedAt: siteConfig.dataUpdatedAt,
    domain: siteConfig.domain,
    framework: 'VitePress 1.6.3',
    indexable: siteConfig.indexable,
    counts: {
      htmlFiles: urlInventory.length,
      non404Pages: contentDepth.length,
      sitemapUrls: sitemapUrls.size,
      totalSourceCjk,
      totalRenderedCjk,
      totalExternalLinks,
      nestedAnchorCount,
      malformedLinkCount,
      missingAffiliateRelCount,
      orphanRoutesCount: orphanRoutes.length,
      maxClickDepthFromHome: maxDepth
    },
    robotsTxtPreview: robotsTxt.trim(),
    deploymentArtifacts: {
      apacheHtaccess: hasHtaccess,
      cloudflareHeaders: hasCfHeaders,
      schemaRasterLogoPng: hasMarkPng,
      localPathLeak
    },
    verificationHooks,
    gates: {
      A_content_integrity_and_depth: blockersA.some((b) => b.startsWith('Content depth')) ? 'failed' : 'passed',
      B_technical_seo_geo_aeo: blockersS.length === 0 && nestedAnchorCount === 0 && malformedLinkCount === 0 ? 'passed' : 'failed',
      C_internal_links_and_assets: orphanRoutes.length === 0 ? 'passed' : 'failed',
      D_deployment_and_platform_readiness: hasHtaccess && hasCfHeaders && hasMarkPng ? 'local_ready' : 'incomplete'
    },
    blockers: {
      S_critical: blockersS,
      A_major: blockersA,
      B_minor: blockersB
    },
    orphanRoutes,
    lowInDegreeRoutes: [...inDegree.entries()].filter(([, deg]) => deg === 0).map(([r]) => r)
  };
  await fs.writeFile(path.join(REPORTS, 'prelaunch-seo-validation.json'), JSON.stringify(validation, null, 2) + '\n', 'utf8');

  // Write JSON 3: prelaunch-seo-progress.json
  const passedAllLocal = blockersS.length === 0 && blockersA.length === 0 && blockersB.length === 0;
  const progress = {
    project: `${siteConfig.brandZh} (${siteConfig.brandEn})`,
    domain: siteConfig.domain,
    domainSource: 'data/site-config.json',
    stage: passedAllLocal ? 'awaiting-deployment' : 'local-fail',
    stagesCompleted: ['discovered', 'audited', 'in-progress', passedAllLocal ? 'local-pass' : 'local-fail'],
    stagesPending: ['awaiting-deployment', 'online-verified', 'platform-verified', 'submitted', 'indexed-confirmed'],
    indexable: siteConfig.indexable,
    urlScopeCount: urlInventory.length,
    sitemapUrlCount: sitemapUrls.size,
    contentBaseline: {
      non404Pages: contentDepth.length,
      totalSourceCjk,
      totalRenderedCjk,
      repairQueueCount: repairQueue.length
    },
    verificationHooks,
    updatedAt: siteConfig.dataUpdatedAt
  };
  await fs.writeFile(path.join(REPORTS, 'prelaunch-seo-progress.json'), JSON.stringify(progress, null, 2) + '\n', 'utf8');

  console.log(
    `AUDIT PRELAUNCH PASSED=${passedAllLocal}: html=${urlInventory.length}, sitemap=${sitemapUrls.size}, totalRenderedCjk=${totalRenderedCjk}, orphans=${orphanRoutes.length}, maxDepth=${maxDepth}, blockersS=${blockersS.length}, blockersA=${blockersA.length}, blockersB=${blockersB.length}.`
  );

  if (blockersS.length > 0 || blockersA.length > 0) {
    console.error('PRELAUNCH BLOCKERS:', { blockersS, blockersA });
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
