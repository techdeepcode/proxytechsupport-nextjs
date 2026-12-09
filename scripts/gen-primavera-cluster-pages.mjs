/**
 * Generates physical app/<slug>/page.tsx route files for the additive Primavera P6 +
 * Oracle Primavera Cloud + Planning / Project Controls global authority cluster (including the
 * interview-vertical extension).
 *
 * Slugs are derived from the AUTHORITATIVE runtime array allPrimaveraClusterPages
 * (data/primavera/index.ts) — not by source regex — because several batch files build pages
 * through factories that assemble the slug from tokens via template literals (e.g.
 * `${cityToken}-primavera-p6-interview-proxy-support`), which a source regex cannot see.
 *
 * To read the array without a TS runtime, we transpile data/primavera/index.ts (and its import
 * graph) to CommonJS in a temp dir with the project's local tsc, require it, and read every
 * config's slug. This guarantees exactly one page.tsx per config.
 *
 * Idempotent: never overwrites an existing page.tsx (respects the add-only rule).
 *
 * Run: node scripts/gen-primavera-cluster-pages.mjs
 */
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const APP = path.join(ROOT, 'app');
const TMP = path.join(ROOT, '.pvtmp');

function collectSlugs() {
  fs.rmSync(TMP, { recursive: true, force: true });
  execSync(
    `npx tsc data/primavera/index.ts --outDir .pvtmp --module commonjs ` +
      `--moduleResolution node --target es2019 --esModuleInterop --skipLibCheck --resolveJsonModule`,
    { cwd: ROOT, stdio: 'inherit' },
  );
  // tsc roots the emit at the common source dir (data/), so index lands at .pvtmp/primavera/index.js
  const entry = path.join(TMP, 'primavera', 'index.js');
  const mod = require(entry);
  const slugs = [...new Set(mod.allPrimaveraClusterPages.map((p) => p.slug))].sort();
  fs.rmSync(TMP, { recursive: true, force: true });
  return slugs;
}

function pageSource(slug) {
  const comp = 'PrimaveraPage_' + slug.replace(/[^a-z0-9]/gi, '_');
  return `import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === '${slug}')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function ${comp}() {
  return <LandingPageTemplate config={config} />;
}
`;
}

const slugs = collectSlugs();
let created = 0;
let skipped = 0;
for (const slug of slugs) {
  const dir = path.join(APP, slug);
  const file = path.join(dir, 'page.tsx');
  if (fs.existsSync(file)) {
    skipped++;
    continue;
  }
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(file, pageSource(slug), 'utf8');
  created++;
  console.log(`created app/${slug}/page.tsx`);
}
console.log(`\nDone. ${slugs.length} slugs, ${created} created, ${skipped} skipped (already existed).`);
