import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const ROOT = process.cwd();
const OUT_ORIGINALS = path.join(ROOT, 'docs/public/evidence/originals');
const OUT_PREVIEWS = path.join(ROOT, 'docs/public/evidence/previews');
const OUT_META = path.join(ROOT, 'data/evidence-assets.meta.json');

const EVIDENCE_SOURCES = [
  // Batch 1: speedtest-manifest.json (16 PNGs, 2026-08-11)
  { id: 'ev-sogoyun-0811', brandSlug: 'sogoyun', batchId: 'batch-2026-08-11', src: 'reference/speedtest-pack/SOGO云-节点测速实测.png', slugName: 'sogoyun-2026-08-11' },
  { id: 'ev-u1s1-0811', brandSlug: 'u1s1', batchId: 'batch-2026-08-11', src: 'reference/speedtest-pack/U1S1-节点测速实测.png', slugName: 'u1s1-2026-08-11' },
  { id: 'ev-ermaoyun-0811', brandSlug: 'ermaoyun', batchId: 'batch-2026-08-11', src: 'reference/speedtest-pack/二猫云-节点测速实测.png', slugName: 'ermaoyun-2026-08-11' },
  { id: 'ev-flycat-0811', brandSlug: 'flycat', batchId: 'batch-2026-08-11', src: 'reference/speedtest-pack/飞猫云-节点测速实测.png', slugName: 'flycat-2026-08-11' },
  { id: 'ev-guangnianti-0811', brandSlug: 'guangnianti', batchId: 'batch-2026-08-11', src: 'reference/speedtest-pack/光年梯-节点测速实测.png', slugName: 'guangnianti-2026-08-11' },
  { id: 'ev-guangsuyun-0811', brandSlug: 'guangsuyun', batchId: 'batch-2026-08-11', src: 'reference/speedtest-pack/光速云-节点测速实测.png', slugName: 'guangsuyun-2026-08-11' },
  { id: 'ev-jilianyun-0811', brandSlug: 'jilianyun', batchId: 'batch-2026-08-11', src: 'reference/speedtest-pack/极连云-节点测速实测.png', slugName: 'jilianyun-2026-08-11' },
  { id: 'ev-kexinyun-0811', brandSlug: 'kexinyun', batchId: 'batch-2026-08-11', src: 'reference/speedtest-pack/可信云-节点测速实测.png', slugName: 'kexinyun-2026-08-11' },
  { id: 'ev-kuaili-0811', brandSlug: 'kuaili', batchId: 'batch-2026-08-11', src: 'reference/speedtest-pack/快狸-节点测速实测.png', slugName: 'kuaili-2026-08-11' },
  { id: 'ev-civetnet-0811', brandSlug: 'civetnet', batchId: 'batch-2026-08-11', src: 'reference/speedtest-pack/灵猫网络-节点测速实测.png', slugName: 'civetnet-2026-08-11' },
  { id: 'ev-globalcloud-0811', brandSlug: 'globalcloud', batchId: 'batch-2026-08-11', src: 'reference/speedtest-pack/全球云-节点测速实测.png', slugName: 'globalcloud-2026-08-11' },
  { id: 'ev-speedworld-0811', brandSlug: 'speedworld', batchId: 'batch-2026-08-11', src: 'reference/speedtest-pack/速界-节点测速实测.png', slugName: 'speedworld-2026-08-11' },
  { id: 'ev-weituyun-0811', brandSlug: 'weituyun', batchId: 'batch-2026-08-11', src: 'reference/speedtest-pack/唯兔云-节点测速实测.png', slugName: 'weituyun-2026-08-11' },
  { id: 'ev-xingdaomeng-0811', brandSlug: 'xingdaomeng', batchId: 'batch-2026-08-11', src: 'reference/speedtest-pack/星岛梦-节点测速实测.png', slugName: 'xingdaomeng-2026-08-11' },
  { id: 'ev-yifanyun-0811', brandSlug: 'yifanyun', batchId: 'batch-2026-08-11', src: 'reference/speedtest-pack/一翻云-节点测速实测.png', slugName: 'yifanyun-2026-08-11' },
  { id: 'ev-yuzoucloud-0811', brandSlug: 'yuzoucloud', batchId: 'batch-2026-08-11', src: 'reference/speedtest-pack/宇宙云-节点测速实测.png', slugName: 'yuzoucloud-2026-08-11' },

  // Batch 2: Unmanifested pack images (3 files, 2026-07-18/19)
  { id: 'ev-breezenet-0719', brandSlug: 'breezenet', batchId: 'batch-2026-07-18-19', src: 'reference/speedtest-pack/微风-节点测速实测.png', slugName: 'breezenet-2026-07-19' },
  { id: 'ev-wuyou-0718-speed', brandSlug: 'wuyou', batchId: 'batch-2026-07-18-19', src: 'reference/speedtest-pack/无忧链接.jpg', slugName: 'wuyou-2026-07-18-speed' },
  { id: 'ev-wuyou-0718-unlock', brandSlug: 'wuyou', batchId: 'batch-2026-07-18-19', src: 'reference/speedtest-pack/无忧链接2.jpg', slugName: 'wuyou-2026-07-18-unlock' },

  // Batch 3: Guangsuyun MiaoKo 5 screenshots (no printed timestamp, mtime 2026-08-19)
  { id: 'ev-gsy-miaoko-ct', brandSlug: 'guangsuyun', batchId: 'guangsuyun-miaoko-2026-08-19', src: 'reference/guangsuyun-miaoko/photo_2026-08-19_12-13-01.jpg', slugName: 'guangsuyun-miaoko-ct-62' },
  { id: 'ev-gsy-miaoko-cmcc', brandSlug: 'guangsuyun', batchId: 'guangsuyun-miaoko-2026-08-19', src: 'reference/guangsuyun-miaoko/photo_2026-08-19_12-13-50.jpg', slugName: 'guangsuyun-miaoko-cmcc-62' },
  { id: 'ev-gsy-miaoko-cu', brandSlug: 'guangsuyun', batchId: 'guangsuyun-miaoko-2026-08-19', src: 'reference/guangsuyun-miaoko/photo_2026-08-19_12-13-58.jpg', slugName: 'guangsuyun-miaoko-cu-62' },
  { id: 'ev-gsy-miaoko-unlock', brandSlug: 'guangsuyun', batchId: 'guangsuyun-miaoko-2026-08-19', src: 'reference/guangsuyun-miaoko/photo_2026-08-19_12-18-40.jpg', slugName: 'guangsuyun-miaoko-zhuhai-unlock-70' },
  { id: 'ev-gsy-miaoko-speed', brandSlug: 'guangsuyun', batchId: 'guangsuyun-miaoko-2026-08-19', src: 'reference/guangsuyun-miaoko/photo_2026-08-19_12-20-10.jpg', slugName: 'guangsuyun-miaoko-zhuhai-speed-70' }
];

async function main() {
  await fs.mkdir(OUT_ORIGINALS, { recursive: true });
  await fs.mkdir(OUT_PREVIEWS, { recursive: true });

  const results = [];
  for (const item of EVIDENCE_SOURCES) {
    const srcAbs = path.join(ROOT, item.src);
    const buf = await fs.readFile(srcAbs);
    const sha256 = crypto.createHash('sha256').update(buf).digest('hex').toUpperCase();
    const ext = path.extname(item.src).toLowerCase();

    const origFileName = `${item.slugName}${ext}`;
    const origDest = path.join(OUT_ORIGINALS, origFileName);
    await fs.writeFile(origDest, buf);

    const previewFileName = `${item.slugName}.webp`;
    const previewDest = path.join(OUT_PREVIEWS, previewFileName);

    const img = sharp(buf);
    const meta = await img.metadata();
    const targetWidth = Math.min(meta.width || 1122, 1122);

    await sharp(buf)
      .resize({ width: targetWidth, withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toFile(previewDest);

    const previewMeta = await sharp(previewDest).metadata();
    const previewStat = await fs.stat(previewDest);

    results.push({
      id: item.id,
      brandSlug: item.brandSlug,
      batchId: item.batchId,
      originalFile: path.basename(item.src),
      originalBytes: buf.length,
      sha256,
      originalUrl: `/evidence/originals/${origFileName}`,
      previewUrl: `/evidence/previews/${previewFileName}`,
      originalWidth: meta.width,
      originalHeight: meta.height,
      previewWidth: previewMeta.width,
      previewHeight: previewMeta.height,
      previewBytes: previewStat.size
    });
  }

  await fs.writeFile(OUT_META, JSON.stringify(results, null, 2) + '\n', 'utf8');
  console.log(`Processed ${results.length} evidence assets -> ${OUT_META}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
