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

async function pathExistsInDist(urlPath) {
  const clean = urlPath.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.access(path.join(DIST, 'index.html')).then(() => true).catch(() => false);
  const rel = clean.replace(/^\/+/, '');
  const candidates = [
    path.join(DIST, rel),
    path.join(DIST, rel, 'index.html'),
    path.join(DIST, rel.replace(/\/$/, '') + '.html')
  ];
  for (const c of candidates) {
    try {
      const st = await fs.stat(c);
      if (st.isFile()) return true;
    } catch {}
  }
  return false;
}

async function main() {
  const htmlFiles = await walkHtml(DIST);
  const errors = [];
  const checkedLinks = new Set();

  // Check zero leakage of private/engineering directories into dist
  for (const forbiddenDir of ['engineering', 'research', 'reference', 'scripts', 'tests', 'deployment', 'data', 'reports']) {
    try {
      await fs.access(path.join(DIST, forbiddenDir));
      errors.push(`Private directory leaked into dist/: ${forbiddenDir}`);
    } catch {}
  }

  for (const file of htmlFiles) {
    const rel = path.relative(DIST, file).replace(/\\/g, '/');
    const html = await fs.readFile(file, 'utf8');

    // Internal href links
    const hrefMatches = [...html.matchAll(/href="(\/[^"]*)"/gi)];
    for (const m of hrefMatches) {
      const target = m[1];
      if (target.startsWith('/assets/') || target.startsWith('/brand/') || target.startsWith('/evidence/')) {
        const ok = await pathExistsInDist(target);
        if (!ok) errors.push(`Broken static asset link ${target} in ${rel}`);
        continue;
      }
      const clean = target.split('#')[0].split('?')[0];
      if (!checkedLinks.has(clean)) {
        checkedLinks.add(clean);
        const ok = await pathExistsInDist(clean);
        if (!ok) errors.push(`Broken internal link ${clean} (first seen in ${rel})`);
      }
    }

    // Images: check src exists & alt present
    const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)];
    for (const tagMatch of imgTags) {
      const tag = tagMatch[0];
      const srcM = tag.match(/src="([^"]+)"/i);
      const altM = tag.match(/alt="([^"]*)"/i);
      if (!altM || !altM[1].trim()) {
        errors.push(`Image missing non-empty alt in ${rel}: ${tag.slice(0, 80)}`);
      }
      if (srcM && srcM[1].startsWith('/')) {
        const ok = await pathExistsInDist(srcM[1]);
        if (!ok) errors.push(`Missing image file ${srcM[1]} in ${rel}`);
      }
    }
  }

  if (errors.length > 0) {
    console.error('AUDIT LINKS FAILED:\n' + errors.slice(0, 30).map((e) => ' - ' + e).join('\n'));
    process.exit(1);
  }
  console.log(`AUDIT LINKS PASSED: ${htmlFiles.length} HTML files, ${checkedLinks.size} unique internal links verified, 0 broken links, 0 leaked private dirs.`);
}

main();
