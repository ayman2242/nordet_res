import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages } from '@/data';

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + galleryImages.length) % galleryImages.length));
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % galleryImages.length));
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section id="gallery" className="relative bg-noir-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <div className="reveal mx-auto mb-16 max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Visual Journey</span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h2 className="mt-5 font-heading text-4xl font-bold text-white sm:text-5xl">
            The <span className="text-gold-gradient">Gallery</span>
          </h2>
          <p className="mt-4 text-white/60">
            A glimpse into the world of Le Nordet — from our interiors to the plates that leave our kitchen.
          </p>
        </div>

        {/* Masonry grid */}
        <div className="grid auto-rows-[220px] grid-cols-2 gap-4 lg:grid-cols-4">
          {galleryImages.map((img, i) => (
            <button
              key={i}
              onClick={() => setLightboxIndex(i)}
              className={`image-zoom reveal group relative overflow-hidden rounded-xl border border-white/10 ${img.span}`}
              style={{ transitionDelay: `${i * 0.06}s` }}
              aria-label={`View image: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/80 via-noir/10 to-transparent opacity-60 transition-opacity group-hover:opacity-90" />
              <div className="absolute bottom-0 left-0 p-4 text-left">
                <span className="text-xs font-medium uppercase tracking-widest text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {img.category}
                </span>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-noir/40 backdrop-blur-sm">
                  <span className="text-gold text-xl">+</span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-noir/95 backdrop-blur-md animate-fade-in"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold"
            aria-label="Close lightbox"
          >
            <X size={22} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); showPrev(); }}
            className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold sm:left-8"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>

          <figure className="max-w-4xl px-6" onClick={(e) => e.stopPropagation()}>
            <img
              src={galleryImages[lightboxIndex].src}
              alt={galleryImages[lightboxIndex].alt}
              className="max-h-[80vh] w-auto rounded-2xl object-contain shadow-gold-lg"
            />
            <figcaption className="mt-4 text-center text-sm text-white/60">
              {galleryImages[lightboxIndex].alt}
            </figcaption>
          </figure>

          <button
            onClick={(e) => { e.stopPropagation(); showNext(); }}
            className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold sm:right-8"
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </section>
  );
}
