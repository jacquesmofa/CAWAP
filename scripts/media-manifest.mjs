// Lists the real photos and videos in public/media so the site never guesses file names.
// Runs before every build. Output: src/content/media-manifest.json (generated, do not edit).
// Album names, icons and descriptions come from public/media/site-assets.json (editable in the website editors).
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';

const ROOT = 'public/media';
const cfg = JSON.parse(readFileSync(`${ROOT}/site-assets.json`, 'utf8'));
const num = (f) => { const n = parseInt(f, 10); return Number.isNaN(n) ? Infinity : n; };
const byNumber = (a, b) => num(a) - num(b) || a.localeCompare(b);

function list(dir) {
  const full = `${ROOT}/${dir}`;
  if (!existsSync(full)) return { photos: [], videos: [] };
  const files = readdirSync(full).sort(byNumber);
  const photos = files
    .filter((f) => /\.(webp|jpe?g|png)$/i.test(f) && !/-sm\.webp$|\.poster\.webp$/i.test(f))
    .map((f) => `/media/${dir}/${f}`);
  const videos = files.filter((f) => /\.mp4$/i.test(f)).map((f) => `/media/${dir}/${f}`);
  return { photos, videos };
}

const gallery = {};
for (const [key, c] of Object.entries(cfg.gallery || {})) {
  const found = list(c.path);
  const added = (c.addedPhotos || []).filter(Boolean);
  gallery[key] = {
    name: c.name,
    icon: c.icon,
    description: c.description || '',
    photos: [...added, ...found.photos],
    videos: found.videos,
    ...(c.link ? { link: c.link } : {}),
  };
}

const manifest = {
  branding: {
    logo_main: `/media/${cfg.branding.logo_main}`,
    logo_white: `/media/${cfg.branding.logo_white}`,
  },
  hero: list(cfg.hero?.path || 'hero').photos,
  gallery,
};
writeFileSync('src/content/media-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
const total = Object.values(gallery).reduce((n, g) => n + g.photos.length + g.videos.length, 0);
console.log(`media-manifest: ${Object.keys(gallery).length} albums, ${total} items, ${manifest.hero.length} hero photos`);
