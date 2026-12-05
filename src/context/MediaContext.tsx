import { createContext, useContext, ReactNode } from 'react';
import manifest from '../content/media-manifest.json';

/**
 * Photos and videos live in the repository under public/media.
 * scripts/media-manifest.mjs lists them at build time (src/content/media-manifest.json),
 * so the browser only ever asks for files that exist: no guessing, no network lookups.
 */

interface GalleryAlbum {
  name: string;
  icon: string;
  description?: string;
  photos: string[];
  videos: string[];
  allMedia: string[];
  link?: { label: string; href: string };
}

interface MediaAssets {
  branding: { logo_main: string; logo_white: string };
  hero: string[];
  videos: string[];
  gallery: { [key: string]: GalleryAlbum };
}

interface MediaContextType {
  assets: MediaAssets;
  loading: false;
  error: null;
  getGalleryMedia: (category: string) => { photos: string[]; videos: string[] };
}

const gallery: MediaAssets['gallery'] = {};
for (const [key, a] of Object.entries(manifest.gallery)) {
  gallery[key] = { ...a, allMedia: [...a.videos, ...a.photos] };
}

const ASSETS: MediaAssets = {
  branding: manifest.branding,
  hero: manifest.hero,
  videos: Object.values(gallery).flatMap((a) => a.videos),
  gallery,
};

const VALUE: MediaContextType = {
  assets: ASSETS,
  loading: false,
  error: null,
  getGalleryMedia: (category) => ({ photos: gallery[category]?.photos ?? [], videos: gallery[category]?.videos ?? [] }),
};

const MediaContext = createContext<MediaContextType>(VALUE);

export function MediaProvider({ children }: { children: ReactNode }) {
  return <MediaContext.Provider value={VALUE}>{children}</MediaContext.Provider>;
}

export function useMedia() {
  return useContext(MediaContext);
}

/** Small copy of a photo for grids and previews (full size is kept for the lightbox). */
export function thumb(src: string): string {
  if (src.includes('res.cloudinary.com') && src.includes('/c_limit,w_1600,')) return src.replace('/c_limit,w_1600,', '/c_limit,w_640,');
  if (/\/media\/.+\.webp$/i.test(src) && !/(-sm|\.poster)\.webp$/i.test(src)) return src.replace(/\.webp$/i, '-sm.webp');
  if (/\/media\/partners\/.+\.jpg$/i.test(src) && !/-800\.jpg$/i.test(src)) return src.replace(/\.jpg$/i, '-800.jpg');
  return src;
}

/** Still frame shown on a video before it plays. */
export function poster(src: string): string | undefined {
  return /\/media\/.+\.mp4$/i.test(src) ? src.replace(/\.mp4$/i, '.poster.webp') : undefined;
}
