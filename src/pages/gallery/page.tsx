import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import MasonryGallery from '../../components/feature/MasonryGallery';
import Lightbox from '../../components/feature/Lightbox';
import { useMedia, thumb, poster } from '../../context/MediaContext';
import copy from '../../content/pages/gallery.json';
// Text, images and links: src/content/pages/gallery.json (editable in the website editors).

export default function GalleryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category');
  const { assets } = useMedia();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedCategory]);

  const handlePhotoClick = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handleCategoryClick = (categoryKey: string) => {
    setSearchParams({ category: categoryKey });
  };

  const handleBackToGallery = () => {
    setSearchParams({});
  };

  // If a category is selected, show its media
  if (selectedCategory && assets?.gallery?.[selectedCategory]) {
    const category = assets.gallery[selectedCategory];
    const allMedia = category.allMedia || [];

    return (
      <>
        <Header />
        <main className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
          {/* Hero Section */}
          <section className="relative pt-32 pb-20 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#3c1053]/10 via-purple-500/5 to-pink-500/10"></div>
            <div className="container mx-auto px-6 relative z-10">
              <button
                onClick={handleBackToGallery}
                className="mb-8 flex items-center text-[#3c1053] hover:text-purple-700 transition-colors group"
              >
                <i className="ri-arrow-left-line text-2xl mr-2 group-hover:-translate-x-1 transition-transform"></i>
                <span className="font-semibold">{copy.heroSection.label}</span>
              </button>

              <div className="max-w-4xl">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#3c1053] to-purple-600 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                    <i className={`${category.icon} text-3xl text-white`}></i>
                  </div>
                  <div>
                    <h1 className="text-5xl font-bold text-gray-900 mb-2">
                      {category.name}
                    </h1>
                    <p className="text-xl text-gray-600">
                      {category.description}
                    </p>
                  </div>
                </div>
                {category.link && (
                  <a href={category.link.href} target="_blank" rel="noopener noreferrer" className="mb-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3c1053] to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition-transform hover:scale-105">
                    <i className="ri-award-line" aria-hidden="true"></i>{category.link.label}<i className="ri-external-link-line" aria-hidden="true"></i>
                  </a>
                )}
                <div className="flex items-center text-gray-600 text-lg">
                  <i className="ri-folder-image-line mr-2"></i>
                  <span className="font-semibold">{allMedia.length}{copy.heroSection.label2}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Gallery Grid */}
          <section className="pb-20">
            <div className="container mx-auto px-6">
              <MasonryGallery
                photos={category.photos || []}
                videos={category.videos || []}
                albumName={category.name}
                onPhotoClick={handlePhotoClick}
              />
            </div>
          </section>

          {/* Lightbox */}
          {lightboxOpen && (
            <Lightbox
              images={category.photos || []}
              currentIndex={lightboxIndex}
              onClose={() => setLightboxOpen(false)}
              onNavigate={setLightboxIndex}
            />
          )}
        </main>
        <Footer />
      </>
    );
  }

  // Main gallery view - show all categories
  const categories = assets?.gallery || {};

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#3c1053]/10 via-purple-500/5 to-pink-500/10"></div>
          <div className="container mx-auto px-6 relative z-10 text-center">
            <div className="max-w-4xl mx-auto">
              <div className="inline-block mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-[#3c1053] to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl">
                  <i className="ri-gallery-line text-4xl text-white"></i>
                </div>
              </div>
              <h1 className="text-6xl font-bold text-gray-900 mb-6">{copy.heroSection.title}</h1>
              <p className="text-2xl text-gray-600 leading-relaxed">{copy.heroSection.text}</p>
            </div>
          </div>
        </section>

        {/* Browse Section */}
        <section className="pb-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">{copy.browseSection.heading}</h2>
              <p className="text-xl text-gray-600">{copy.browseSection.text}</p>
            </div>

            {/* Category Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Object.entries(categories).map(([key, category]) => {
                const itemCount = category.allMedia?.length || 0;
                const previewImages = [
                  ...(category.photos || []),
                  ...(category.videos || []).map((v) => poster(v) || ''),
                ].filter(Boolean).slice(0, 4);
                const isVideoAlbum = (category.photos || []).length === 0 && (category.videos || []).length > 0;

                return (
                  <button
                    type="button"
                    key={key}
                    onClick={() => handleCategoryClick(key)}
                    className="group flex h-full w-full cursor-pointer flex-col text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 rounded-2xl"
                  >
                    <div className="flex h-full w-full flex-col bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2">
                      {/* Preview Grid */}
                      <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                        {previewImages.length > 0 ? (
                          <div className="grid grid-cols-2 gap-1 h-full">
                            {previewImages.map((imgUrl, idx) => (
                              <div key={idx} className="relative overflow-hidden">
                                <img
                                  src={thumb(imgUrl)}
                                  loading="lazy"
                                  decoding="async"
                                  alt={`${category.name} preview ${idx + 1}`}
                                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="flex items-center justify-center h-full">
                            <i className={`${category.icon} text-6xl text-gray-300`}></i>
                          </div>
                        )}
                        {isVideoAlbum && (
                          <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-xl"><i className="ri-play-fill ml-1 text-3xl text-[#3c1053]"></i></span>
                          </span>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>

                      {/* Category Info */}
                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex items-center mb-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-[#3c1053] to-purple-600 rounded-xl flex items-center justify-center mr-4 shadow-md">
                            <i className={`${category.icon} text-2xl text-white`}></i>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-gray-900 group-hover:text-[#3c1053] transition-colors">
                              {category.name}
                            </h3>
                          </div>
                        </div>
                        <p className="text-gray-600 mb-4 line-clamp-2">
                          {category.description}
                        </p>
                        <div className="mt-auto flex items-center justify-between">
                          <span className="text-sm font-semibold text-[#3c1053] flex items-center">
                            <i className="ri-folder-image-line mr-2"></i>
                            {itemCount}{copy.categoryInfo.label}</span>
                          <span className="text-[#3c1053] font-semibold flex items-center group-hover:translate-x-2 transition-transform">{copy.categoryInfo.label2}<i className="ri-arrow-right-line ml-2"></i>
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
