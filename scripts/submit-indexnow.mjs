import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'docs/.vitepress/dist');

function parseArgs(argv) {
  const execute = argv.includes('--execute');
  const dryRun = argv.includes('--dry-run') || !execute;
  const limitArg = argv.find((a) => a.startsWith('--limit='));
  const limit = limitArg ? Number(limitArg.split('=')[1]) : 500;
  return { dryRun, execute, limit };
}

async function main() {
  const { dryRun, execute, limit } = parseArgs(process.argv.slice(2));
  const siteConfig = JSON.parse(await fs.readFile(path.join(ROOT, 'data/site-config.json'), 'utf8'));
  const sitemapPath = path.join(DIST, 'sitemap.xml');

  const sitemapXml = await fs.readFile(sitemapPath, 'utf8').catch(() => null);
  if (!sitemapXml) {
    console.error('Missing docs/.vitepress/dist/sitemap.xml. Run npm run build first.');
    process.exit(1);
  }

  const host = new URL(siteConfig.domain).hostname;
  const rawUrls = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
  const urlSet = [...new Set(rawUrls)].filter((u) => {
    try {
      const parsed = new URL(u);
      return parsed.protocol === 'https:' && parsed.hostname === host;
    } catch {
      return false;
    }
  });

  if (urlSet.length === 0) {
    console.error('No valid canonical URLs found in sitemap.xml.');
    process.exit(1);
  }

  const key = (process.env.INDEXNOW_KEY || '').trim();
  const displayKey = key ? `${key.slice(0, 4)}****${key.slice(-4)}` : '<INDEXNOW_KEY_UNSET>';
  const keyLocation = `https://${host}/${key || '<INDEXNOW_KEY>'}.txt`;

  const batches = [];
  const slice = urlSet.slice(0, Math.max(1, limit));
  const CHUNK_SIZE = 100;
  for (let i = 0; i < slice.length; i += CHUNK_SIZE) {
    batches.push(slice.slice(i, i + CHUNK_SIZE));
  }

  if (dryRun) {
    console.log(
      JSON.stringify(
        {
          mode: 'dry-run',
          endpoint: 'https://api.indexnow.org/indexnow',
          host,
          keyStatus: key ? 'env_provided' : 'not_configured',
          keyPreview: displayKey,
          keyLocation,
          totalCanonicalUrls: urlSet.length,
          queuedUrls: slice.length,
          batchCount: batches.length,
          sampleUrls: slice.slice(0, 5),
          note: 'No external HTTP requests were made. Provide INDEXNOW_KEY, deploy dist/<INDEXNOW_KEY>.txt, and pass --execute after live verification.'
        },
        null,
        2
      )
    );
    return;
  }

  if (!execute) return;
  if (!key || !/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    console.error('INDEXNOW_KEY env var is missing or invalid (8-128 alphanumeric/hyphen chars required).');
    process.exit(1);
  }
  if (!siteConfig.indexable) {
    console.error('Refusing to submit while site-config.json indexable is false.');
    process.exit(1);
  }

  for (let idx = 0; idx < batches.length; idx++) {
    const payload = {
      host,
      key,
      keyLocation: `https://${host}/${key}.txt`,
      urlList: batches[idx]
    };
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload)
    });
    console.log(`Batch ${idx + 1}/${batches.length} (${batches[idx].length} URLs): HTTP ${res.status}`);
    if (!res.ok) {
      console.error(await res.text());
      process.exit(1);
    }
    if (idx + 1 < batches.length) {
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
