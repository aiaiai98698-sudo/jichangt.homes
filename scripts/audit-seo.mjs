import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'docs/.vitepress/dist');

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
  return out;
}

async function main() {
  const siteConfig = JSON.parse(await fs.readFile(path.join(ROOT, 'data/site-config.json'), 'utf8'));
  const affiliates = JSON.parse(await fs.readFile(path.join(ROOT, 'data/affiliate-links.json'), 'utf8'));

  const affiliateHosts = new Set();
  for (const entry of Object.values(affiliates)) {
    const urls = [entry.primaryUrl, ...(entry.alternateUrls || [])].filter(Boolean);
    for (const u of urls) {
      try {
        affiliateHosts.add(new URL(u).hostname.toLowerCase());
      } catch {}
    }
  }

  const htmlFiles = await walkHtml(DIST);
  const errors = [];
  const titles = new Map();
  const descs = new Map();

  for (const file of htmlFiles) {
    const rel = path.relative(DIST, file).replace(/\\/g, '/');
    const html = await fs.readFile(file, 'utf8');

    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    if (!titleMatch) errors.push(`Missing <title> in ${rel}`);
    else if (rel !== '404.html') {
      const t = titleMatch[1].trim();
      if (titles.has(t)) errors.push(`Duplicate <title> "${t}" in ${rel} and ${titles.get(t)}`);
      titles.set(t, rel);
    }

    const descMatch = html.match(/<meta name="description" content="([^"]*)"/i);
    if (!descMatch || !descMatch[1].trim()) {
      errors.push(`Missing/empty description in ${rel}`);
    } else if (rel !== '404.html') {
      const d = descMatch[1].trim();
      if (descs.has(d)) errors.push(`Duplicate description in ${rel} and ${descs.get(d)}`);
      descs.set(d, rel);
    }

    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    if (rel !== '404.html' && h1Count !== 1) errors.push(`Expected single <h1>, found ${h1Count} in ${rel}`);

    if (rel !== '404.html') {
      const expectedCanonical = rel === 'index.html'
        ? `${siteConfig.domain}/`
        : `${siteConfig.domain}/${rel.replace(/index\.html$/, '')}`;
      const cm = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i);
      if (!cm) errors.push(`Missing canonical link in ${rel}`);
      else if (cm[1] !== expectedCanonical) errors.push(`Canonical mismatch in ${rel}: got ${cm[1]}, expected ${expectedCanonical}`);
    }

    if (rel === '404.html') {
      if (!html.includes('content="noindex, nofollow"')) {
        errors.push('404.html must retain noindex, nofollow');
      }
    } else if (siteConfig.indexable) {
      if (!html.includes('content="index, follow"')) {
        errors.push(`Expected "index, follow" in ${rel} when siteConfig.indexable=true`);
      }
    } else if (!html.includes('content="noindex, nofollow"')) {
      errors.push(`Missing development noindex, nofollow in ${rel}`);
    }

    const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
    if (mainMatch) {
      const visibleText = mainMatch[0].replace(/<[^>]+>/g, ' ');
      if (visibleText.includes('**')) {
        errors.push(`Unparsed markdown "**" found inside <main> in ${rel}`);
      }
    }

    // Check nested <a>, malformed auto-links, and affiliate rel attributes
    for (const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
      const attrs = m[1];
      const inner = m[2];
      if (/<a\b/i.test(inner)) {
        errors.push(`Nested <a> tag found in ${rel}`);
      }
      const hm = attrs.match(/\bhref="([^"]*)"/i);
      if (!hm) continue;
      const href = hm[1];
      if (/^https?:\/\/https(?=$|[:/])/i.test(href) || /^https?:\/\/xn--IP-/i.test(href)) {
        errors.push(`Malformed auto-linked URL "${href}" in ${rel}`);
      }
      if (/^https?:\/\//i.test(href)) {
        let host = '';
        try { host = new URL(href).hostname.toLowerCase(); } catch {}
        if (affiliateHosts.has(host) || /[?&]code=/.test(href)) {
          const rm = attrs.match(/\brel="([^"]*)"/i);
          const relVal = rm ? rm[1].toLowerCase() : '';
          if (!relVal.includes('nofollow') || !relVal.includes('sponsored')) {
            errors.push(`Affiliate link missing rel="nofollow sponsored" in ${rel}: ${href}`);
          }
        }
      }
    }

    // Validate JSON-LD scripts
    const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    for (const m of ldMatches) {
      try {
        const parsed = JSON.parse(m[1]);
        if (JSON.stringify(parsed).includes('AggregateRating')) {
          errors.push(`Forbidden AggregateRating schema found in ${rel}`);
        }
      } catch {
        errors.push(`Invalid JSON-LD in ${rel}`);
      }
    }
  }

  // Verify robots.txt, sitemap.xml, headers & raster logo
  for (const required of ['sitemap.xml', 'rss.xml', 'robots.txt', '404.html', 'pagefind/pagefind.js', '.htaccess', '_headers', 'brand/mark.png']) {
    try {
      await fs.access(path.join(DIST, required));
    } catch {
      errors.push(`Missing required dist artifact: ${required}`);
    }
  }

  const robotsTxt = await fs.readFile(path.join(DIST, 'robots.txt'), 'utf8');
  if (siteConfig.indexable) {
    if (!robotsTxt.includes('Allow: /') || !robotsTxt.includes(`Sitemap: ${siteConfig.domain}/sitemap.xml`)) {
      errors.push('Production robots.txt missing Allow: / or Sitemap declaration');
    }
    const sitemapXml = await fs.readFile(path.join(DIST, 'sitemap.xml'), 'utf8');
    if (!sitemapXml.includes(`<loc>${siteConfig.domain}/evidence/</loc>`)) {
      errors.push(`sitemap.xml missing ${siteConfig.domain}/evidence/`);
    }
  } else if (!robotsTxt.includes('Disallow: /')) {
    errors.push('Development robots.txt must include Disallow: /');
  }

  const headersTxt = await fs.readFile(path.join(DIST, '_headers'), 'utf8');
  if (/X-Robots-Tag:\s*noindex/i.test(headersTxt)) {
    errors.push('_headers must never set X-Robots-Tag: noindex');
  }

  if (errors.length > 0) {
    console.error('AUDIT SEO FAILED:\n' + errors.slice(0, 30).map((e) => ' - ' + e).join('\n'));
    process.exit(1);
  }
  console.log(`AUDIT SEO PASSED: ${htmlFiles.length} HTML files verified, sitemap/rss/robots/pagefind/_headers/.htaccess intact, indexable=${siteConfig.indexable}.`);
}

main();
