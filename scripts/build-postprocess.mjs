import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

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

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function extractLastmod(html, fallback) {
  const modMatch = html.match(/"dateModified":"(\d{4}-\d{2}-\d{2})"/);
  return modMatch ? modMatch[1] : fallback;
}

async function main() {
  const siteConfig = JSON.parse(await fs.readFile(path.join(ROOT, 'data/site-config.json'), 'utf8'));
  const htmlFiles = await walkHtml(DIST);

  const urlEntries = [];
  const rssItems = [];

  for (const file of htmlFiles) {
    const rel = path.relative(DIST, file).replace(/\\/g, '/');
    if (rel === '404.html') continue;
    const html = await fs.readFile(file, 'utf8');
    // Only include indexable pages in sitemap.xml
    const isNoindex = /<meta[^>]+name="robots"[^>]+noindex/i.test(html);
    if (isNoindex) continue;

    const routePath = rel === 'index.html' ? '/' : `/${rel.replace(/index\.html$/, '')}`;
    const fullUrl = `${siteConfig.domain}${routePath}`;
    const lastmod = extractLastmod(html, siteConfig.dataUpdatedAt);
    urlEntries.push({ url: fullUrl, lastmod });

    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const descMatch = html.match(/<meta name="description" content="([^"]*)"/i);
    if (routePath.startsWith('/reviews/') || routePath.startsWith('/academy/') || routePath.startsWith('/observatory/')) {
      if (rssItems.length < 40) {
        rssItems.push({
          title: titleMatch ? titleMatch[1] : routePath,
          link: fullUrl,
          description: descMatch ? descMatch[1] : ''
        });
      }
    }
  }

  urlEntries.sort((a, b) => a.url.localeCompare(b.url));

  // 1. sitemap.xml (atomic: only emit indexable canonical pages)
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries
    .map((e) => `  <url>\n    <loc>${escapeXml(e.url)}</loc>\n    <lastmod>${escapeXml(e.lastmod)}</lastmod>\n  </url>`)
    .join('\n')}\n</urlset>\n`;
  await fs.writeFile(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');

  // 2. rss.xml
  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n<channel>\n  <title>${escapeXml(siteConfig.brandZh)} ${escapeXml(siteConfig.brandEn)}</title>\n  <link>${siteConfig.domain}/</link>\n  <description>${escapeXml(siteConfig.subtitle)}</description>\n  <language>zh-cn</language>\n${rssItems
    .map(
      (it) =>
        `  <item>\n    <title>${escapeXml(it.title)}</title>\n    <link>${escapeXml(it.link)}</link>\n    <guid>${escapeXml(it.link)}</guid>\n    <description>${escapeXml(it.description)}</description>\n  </item>`
    )
    .join('\n')}\n</channel>\n</rss>\n`;
  await fs.writeFile(path.join(DIST, 'rss.xml'), rssXml, 'utf8');

  // 3. robots.txt (switches cleanly based on siteConfig.indexable)
  const robotsTxt = siteConfig.indexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${siteConfig.domain}/sitemap.xml\n`
    : `# Development mode: indexable is false\nUser-agent: *\nDisallow: /\n\n# Production template (activate only after user authorization & indexable=true):\n# User-agent: *\n# Allow: /\n# Sitemap: ${siteConfig.domain}/sitemap.xml\n`;
  await fs.writeFile(path.join(DIST, 'robots.txt'), robotsTxt, 'utf8');

  // 4. Ensure Apache .htaccess is always shipped in dist/
  await fs.copyFile(path.join(ROOT, 'deployment/apache/.htaccess'), path.join(DIST, '.htaccess'));

  // 5. Run Pagefind on built dist
  const pfBin = path.join(ROOT, 'node_modules/.bin/pagefind');
  execFileSync(pfBin, ['--site', DIST, '--output-subdir', 'pagefind', '--force-language', 'zh-cn'], {
    stdio: 'inherit'
  });

  console.log(`Postprocess complete: ${urlEntries.length} sitemap URLs, ${rssItems.length} RSS items, indexable=${siteConfig.indexable}, Pagefind indexed.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
