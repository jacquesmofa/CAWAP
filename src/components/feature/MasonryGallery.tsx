import Masonry from 'react-masonry-css';
import copy from '../../content/shared.json';
import { thumb, poster } from '../../context/MediaContext';
// Text: src/content/shared.json (editable in the website editors).

interface MasonryGalleryProps {
  photos: string[];
  videos?: string[];
  albumName?: string;
  onPhotoClick?: (index: number) => void;
}

const COLUMNS = { default: 4, 1280: 3, 1024: 3, 768: 2, 520: 1 };

/**
 * Album view: videos first (each shows its still frame and loads only when played),
 * then photos in a masonry grid. Every file comes from the build-time media list,
 * so nothing is missing; the browser loads each picture only as it scrolls into view.
 */
export default function MasonryGallery({ photos = [], videos = [], albumName = '', onPhotoClick }: MasonryGalleryProps) {
  return (
    <div className="w-full">
      {videos.length > 0 && (
        <section className="mb-14" aria-labelledby="album-videos">
          <h2 id="album-videos" className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <i className="ri-video-line mr-3 text-[#3c1053]" aria-hidden="true"></i>
            {copy.masonryGallery.videosSection.subheading.trim()} <span className="ml-2 text-gray-400 font-medium">({videos.length})</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((src, i) => (
              <div key={src} className="rounded-xl overflow-hidden shadow-lg bg-gray-900">
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={poster(src)}
                  className="w-full aspect-video object-contain bg-gray-900"
                  aria-label={`${albumName} video ${i + 1}`}
                >
                  <source src={src} type="video/mp4" />
                </video>
              </div>
            ))}
          </div>
        </section>
      )}

      {photos.length > 0 && (
        <section aria-labelledby="album-photos">
          <h2 id="album-photos" className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <i className="ri-image-line mr-3 text-[#3c1053]" aria-hidden="true"></i>
            {copy.masonryGallery.photosSection.subheading.trim()} <span className="ml-2 text-gray-400 font-medium">({photos.length})</span>
          </h2>
          <Masonry breakpointCols={COLUMNS} className="flex -ml-5 w-auto" columnClassName="pl-5 bg-clip-padding">
            {photos.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => onPhotoClick?.(i)}
                className="group relative mb-5 block w-full overflow-hidden rounded-xl bg-gray-100 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-purple-300"
                aria-label={`Open photo ${i + 1} of ${photos.length}`}
              >
                <img
                  src={thumb(src)}
                  alt={`${albumName} photo ${i + 1}`}
                  loading={i < 8 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="block w-full h-auto min-h-[120px] object-cover"
                />
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/25">
                  <i className="ri-zoom-in-line text-4xl text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true"></i>
                </span>
              </button>
            ))}
          </Masonry>
        </section>
      )}
    </div>
  );
}
