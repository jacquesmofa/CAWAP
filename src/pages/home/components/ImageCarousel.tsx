import { useState, useEffect } from 'react';
import { useMedia } from '@/context/MediaContext';
import copy from '../../../content/pages/home.json';
// Text, images and links: src/content/pages/home.json (editable in the website editors).

const ImageCarousel = () => {
  const { assets } = useMedia();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Set<number>>(new Set());

  // A short rotation: the first few photos of each album (the full set lives in the Gallery).
  const images = Object.values(assets.gallery)
    .flatMap((category) => category.photos.slice(0, 3))
    .filter((url) => url && typeof url === 'string');

  useEffect(() => {
    if (images.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  const handleImageError = (index: number) => {
    setFailedImages(prev => new Set(prev).add(index));
  };

  if (images.length === 0) {
    return (
      <section className="py-20 bg-gradient-to-br from-purple-50 to-white">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <i className="ri-image-line text-6xl text-gray-300 mb-4"></i>
            <p className="text-gray-500">{copy.imageCarousel.main.text}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">{copy.imageCarousel.main.heading}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{copy.imageCarousel.main.text2}</p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <div className="relative h-[500px] bg-gray-200">
              {failedImages.has(currentIndex) ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <i className="ri-image-line text-6xl text-gray-400 mb-4"></i>
                    <p className="text-gray-500 text-lg">{copy.imageCarousel.main.text3}</p>
                  </div>
                </div>
              ) : (
                <img
                  src={images[currentIndex]}
                  alt={`Community moment ${currentIndex + 1}`}
                  decoding="async"
                  className="w-full h-full object-cover"
                  onError={() => handleImageError(currentIndex)}
                />
              )}
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-6 gap-2">
            {images.slice(0, 10).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex % 10
                    ? 'bg-purple-600 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageCarousel;
