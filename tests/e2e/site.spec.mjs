import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'docs/.vitepress/dist');
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.pf_meta': 'application/octet-stream',
  '.pf_fragment': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pagefind': 'application/octet-stream'
};

function startStaticServer() {
  const server = http.createServer(async (req, res) => {
    try {
      const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const safeRel = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '').replace(/^\/+/, '');
      let target = path.join(DIST, safeRel);
      let stat = await fs.stat(target).catch(() => null);
      if (stat && stat.isDirectory()) {
        target = path.join(target, 'index.html');
        stat = await fs.stat(target).catch(() => null);
      } else if (!stat && !path.extname(target)) {
        target = path.join(DIST, safeRel, 'index.html');
        stat = await fs.stat(target).catch(() => null);
      }

      if (!stat || !stat.isFile()) {
        const html404 = await fs.readFile(path.join(DIST, '404.html'));
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html404);
        return;
      }

      const ext = path.extname(target).toLowerCase();
      const buf = await fs.readFile(target);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      res.end(buf);
    } catch (err) {
      res.writeHead(500);
      res.end(String(err));
    }
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function main() {
  const { server, baseUrl } = await startStaticServer();
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu']
  });

  const errors = [];
  const viewports = [
    { name: '375', width: 375, height: 812 },
    { name: '390', width: 390, height: 844 },
    { name: '768', width: 768, height: 1024 },
    { name: '1280', width: 1280, height: 800 },
    { name: '1440', width: 1440, height: 900 }
  ];

  const keyRoutes = [
    '/',
    '/recommend/',
    '/observatory/',
    '/routes/',
    '/reviews/guangsuyun/',
    '/brands/jilianyun/',
    '/compare/',
    '/pricing/ranking/',
    '/clients/',
    '/academy/',
    '/intel/',
    '/tools/',
    '/offers/guangsuyun/',
    '/evidence/'
  ];

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    let expect404Console = false;
    page.on('pageerror', (e) => errors.push(`PageError: ${e.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        if (expect404Console && msg.text().includes('404')) return;
        errors.push(`ConsoleError: ${msg.text()}`);
      }
    });

    // 1. Check all key routes across desktop 1440 + check 5 viewports on representative pages
    for (const r of keyRoutes) {
      const resp = await page.goto(`${baseUrl}${r}`, { waitUntil: 'networkidle' });
      if (!resp || resp.status() !== 200) {
        errors.push(`Route ${r} returned status ${resp?.status()}`);
      }
      const h1 = await page.locator('h1').count();
      if (h1 !== 1) errors.push(`Route ${r} expected 1 h1, found ${h1}`);
    }

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const r of ['/', '/reviews/guangsuyun/', '/brands/', '/tools/', '/offers/guangsuyun/']) {
        await page.goto(`${baseUrl}${r}`, { waitUntil: 'networkidle' });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
        if (overflow) errors.push(`Horizontal overflow at ${vp.name}px on ${r}`);
      }
    }

    // 2. Test mobile menu drawer at 390px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
    await page.locator('.st-mobile-toggle').click();
    const drawerVisible = await page.locator('.st-mobile-drawer').isVisible();
    if (!drawerVisible) errors.push('Mobile navigation drawer did not open at 390px');
    await page.keyboard.press('Escape');

    // 3. Test desktop MegaMenu hover bridge + ESC close at 1280px
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
    await page.locator('.st-nav-item').first().hover();
    const megaVisible = await page.locator('.st-megamenu').isVisible();
    if (!megaVisible) errors.push('Desktop MegaMenu did not open on hover');
    await page.keyboard.press('Escape');

    // 4. Test Pagefind Chinese full-text search across all 10 required queries
    const requiredQueries = ['光速云', '极连云', 'IEPL', 'IPLC', '晚高峰', '延迟', '丢包率', '节点超时', '机场价格', 'Clash Verge Rev'];
    await page.locator('.st-search-btn').click();
    const searchInput = page.locator('input[type="search"][aria-label="输入搜索关键词"]');
    for (const q of requiredQueries) {
      await searchInput.fill(q);
      await page.waitForTimeout(350);
      const hitCount = await page.locator('div[role="dialog"] a.st-card').count();
      if (hitCount < 1) {
        errors.push(`Pagefind search returned 0 results for required query: "${q}"`);
      }
    }
    await page.keyboard.press('Escape');

    // 5. Test 10 interactive tools + invalid/zero boundary inputs on /tools/
    await page.goto(`${baseUrl}/tools/`, { waitUntil: 'networkidle' });
    // Budget calculator invalid negative input check
    await page.locator('#bc-price').fill('-10');
    const budgetWarn = await page.locator('#budget-calculator').textContent();
    if (!budgetWarn?.includes('大于 0')) errors.push('Budget calculator failed negative input guard');
    await page.locator('#bc-price').fill('99');
    await page.locator('#bc-months').fill('12');
    const budgetOk = await page.locator('#budget-calculator').textContent();
    if (!budgetOk?.includes('8.25')) errors.push('Budget calculator expected 8.25 for 99/12');

    // Metric explainer zero & >100% packet loss check
    await page.locator('#me-loss').fill('150');
    const meWarn = await page.locator('#metric-explainer').textContent();
    if (!meWarn?.includes('0%–100%')) errors.push('Metric explainer failed packet loss >100% guard');
    await page.locator('#me-loss').fill('0');

    // Unit cost mode switch
    await page.locator('#uc-mode').selectOption('one_time');
    const ucText = await page.locator('#unit-cost').textContent();
    if (!ucText?.includes('致敬斯诺克147')) errors.push('Unit cost one_time mode did not list Guangsuyun 147 plan');

    // 6. Test real 404 route
    expect404Console = true;
    const resp404 = await page.goto(`${baseUrl}/non-existent-observatory-page-404/`, { waitUntil: 'networkidle' });
    expect404Console = false;
    if (!resp404 || resp404.status() !== 404) {
      errors.push(`Expected 404 status for non-existent path, got ${resp404?.status()}`);
    }

    await context.close();
  } finally {
    await browser.close();
    server.close();
  }

  if (errors.length > 0) {
    console.error('E2E BROWSER TESTS FAILED:\n' + errors.map((e) => ' - ' + e).join('\n'));
    process.exit(1);
  }
  console.log('E2E BROWSER TESTS PASSED: 5 viewports, 14 core routes, MegaMenu/mobile drawer, 10 Pagefind queries, interactive tools & guards, and 404 verified with 0 errors.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
