import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhoto,
} from '../data/salonData';

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos: GalleryPhoto[] =
    activeCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) =>
          photo.categories.includes(activeCategory as Exclude<GalleryCategory, 'All'>)
        );

  const activePhoto =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section id="gallery" className="bg-[#FAF7F2] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A6823D]">
              Inside Varad Salon
            </p>
            <h2
              className="mt-4 font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#141312]"
              style={{ textWrap: 'balance' }}
            >
              Our Studio, Stations &amp; Atmosphere.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#141312]/72">
              Real photographs from our Nirala Bazar salon — from our reception lounge and styling
              floor to our reclined wash and treatment stations.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery photographs by space or discipline"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#141312]/12 pb-4"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`min-h-[40px] px-4 py-2 text-xs font-medium tracking-[0.04em] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] ${
                  isActive
                    ? 'bg-[#141312] text-[#FAF7F2]'
                    : 'bg-[#EFE9DF]/70 text-[#141312]/75 hover:bg-[#EFE9DF] hover:text-[#141312]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Photo Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`View full size photograph: ${photo.title}`}
              className="group relative flex flex-col text-left bg-white border border-[#141312]/10 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFE9DF]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center bg-[#141312]/75 text-[#FAF7F2] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>

              <div className="p-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A6823D]">
                  {photo.categories.join(' · ')}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-medium text-[#141312]">
                  {photo.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#141312]/68">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Size Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141312]/92 p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col bg-[#1E1C1A] border border-[#FAF7F2]/15"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#FAF7F2]/12 px-5 py-3.5 text-[#FAF7F2]">
              <div className="min-w-0">
                <p className="truncate font-serif text-lg sm:text-xl font-medium">
                  {activePhoto.title}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs tabular-nums text-[#FAF7F2]/60">
                  {lightboxIndex + 1} / {filteredPhotos.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close photo preview"
                  className="inline-flex h-10 w-10 items-center justify-center text-[#FAF7F2]/80 transition-colors hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Image Viewport */}
            <div className="relative flex items-center justify-center bg-[#141312] p-2 sm:p-4 overflow-hidden">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      )
                    }
                    aria-label="Previous photograph"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center bg-[#141312]/80 text-[#FAF7F2] transition-colors hover:bg-[#C5A059] hover:text-[#141312] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                    }
                    aria-label="Next photograph"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center bg-[#141312]/80 text-[#FAF7F2] transition-colors hover:bg-[#C5A059] hover:text-[#141312] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <div className="border-t border-[#FAF7F2]/12 px-5 py-4 text-sm text-[#FAF7F2]/78">
              {activePhoto.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
