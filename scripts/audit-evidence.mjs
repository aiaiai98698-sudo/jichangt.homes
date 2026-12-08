import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'docs/.vitepress/dist');

async function main() {
  const evidence = JSON.parse(await fs.readFile(path.join(ROOT, 'data/evidence.json'), 'utf8'));
  const errors = [];

  if (evidence.length !== 24) {
    errors.push(`Expected 24 evidence entries, found ${evidence.length}`);
  }

  for (const ev of evidence) {
    for (const relUrl of [ev.previewUrl, ev.originalUrl]) {
      const p = path.join(DIST, relUrl.replace(/^\/+/, ''));
      try {
        await fs.access(p);
      } catch {
        errors.push(`Missing evidence file in dist: ${relUrl}`);
      }
    }
    if (!ev.limitations || ev.limitations.length === 0) {
      errors.push(`Evidence ${ev.id} missing limitation disclosures`);
    }
    if (!ev.sha256 || ev.sha256.length !== 64) {
      errors.push(`Evidence ${ev.id} invalid SHA-256`);
    }
  }

  if (errors.length > 0) {
    console.error('AUDIT EVIDENCE FAILED:\n' + errors.map((e) => ' - ' + e).join('\n'));
    process.exit(1);
  }
  console.log(`AUDIT EVIDENCE PASSED: all ${evidence.length} original + preview evidence assets verified in dist/.`);
}

main();
