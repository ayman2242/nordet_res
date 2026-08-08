import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, X, ChevronRight, Filter } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { galleryImages } from '@/data';

/* Extra images blended into the gallery for a richer page */
const EXTRA_IMAGES = [
  { src: 'https://images.pexels.com/photos/459489/pexels-photo-459489.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Latte art en forme de cœur sur table en bois', category: 'Coffee', span: '' },
  { src: 'https://images.pexels.com/photos/17035085/pexels-photo-17035085.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Dessert gourmet avec fruits et fleurs comestibles', category: 'Desserts', span: 'lg:row-span-2' },
  { src: 'https://images.pexels.com/photos/29599050/pexels-photo-29599050.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Latte artistique avec grains de café', category: 'Coffee', span: '' },
  { src: 'https://images.pexels.com/photos/33033809/pexels-photo-33033809.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Présentation élégante d\'un dessert de luxe', category: 'Desserts', span: '' },
  { src: 'https://images.pexels.com/photos/2226091/pexels-photo-2226091.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Cappuccino avec latte art sur table rustique', category: 'Coffee', span: '' },
];

const ALL_IMAGES = [...galleryImages, ...EXTRA_IMAGES];

const CATEGORIES = ['Tout', 'Interior', 'Coffee', 'Desserts', 'Customers', 'Outdoor'];

/* ─── HELPERS ────────────────────────────────────────────────────────────── */
function GoldDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-px w-10 bg-gold" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">{label}</span>
      <div className="h-px w-10 bg-gold" />
    </div>
  );
}

/* ─── PAGE ───────────────────────────────────────────────────────────────── */
interface GalleryPageProps {
  onBack: () => void;
}

export default function GalleryPage({ onBack }: GalleryPageProps) {
  useScrollReveal();

  const [activeFilter, setActiveFilter] = useState('Tout');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeFilter === 'Tout'
    ? ALL_IMAGES
    : ALL_IMAGES.filter((img) => img.category === activeFilter);

  /* Reveal observer runs again when filter changes */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('revealed'); }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );
    document.querySelectorAll('.gallery-reveal:not(.revealed)').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeFilter]);

  /* Lightbox navigation — operates on the filtered list */
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + filtered.length) % filtered.length));
  }, [filtered.length]);
  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
  }, [filtered.length]);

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
    <div className="min-h-screen animate-fade-in bg-noir">

      {/* ── BANNER ─────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-noir-100">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.pexels.com/photos/36242875/pexels-photo-36242875.jpeg?auto=compress&cs=tinysrgb&w=1600')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/90 to-noir/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-noir/40 via-transparent to-noir/70" />

        <div className="relative z-10 flex min-h-[300px] flex-col justify-center px-8 py-20 sm:px-14 lg:px-20">
          <button onClick={onBack} className="reveal mb-6 flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-gold">
            <ChevronLeft size={16} /> Retour
          </button>
          <h1 className="reveal font-heading text-5xl font-bold tracking-wider text-white sm:text-6xl lg:text-7xl" style={{ transitionDelay: '0.1s' }}>
            GALERIE
          </h1>
          <div className="reveal mt-4 flex items-center gap-3" style={{ transitionDelay: '0.2s' }}>
            <div className="h-px w-16 bg-gold" />
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-gold">
              <circle cx="10" cy="5" r="2.2" /><circle cx="5" cy="11" r="2.2" />
              <circle cx="15" cy="11" r="2.2" /><circle cx="10" cy="17" r="2.2" />
              <circle cx="10" cy="11" r="1.3" />
            </svg>
            <div className="h-px w-16 bg-gold" />
          </div>
          <p className="reveal mt-5 max-w-md text-sm leading-relaxed text-white/60" style={{ transitionDelay: '0.3s' }}>
            Un voyage visuel au cœur de Le Nordet —
            <br />nos intérieurs, nos assiettes, nos moments.
          </p>
        </div>
      </div>

      {/* ── CONTENT ───────────────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-8 lg:py-20">

        {/* Filter bar */}
        <div className="reveal mb-12 flex flex-wrap items-center justify-center gap-3" style={{ transitionDelay: '0.05s' }}>
          <Filter size={16} className="text-gold/60" />
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-widest transition-all duration-300 ${
                activeFilter === cat
                  ? 'border-gold bg-gold text-noir'
                  : 'border-white/15 text-white/60 hover:border-gold/40 hover:text-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="grid auto-rows-[220px] grid-cols-2 gap-4 lg:grid-cols-4">
          {filtered.map((img, i) => (
            <button
              key={`${activeFilter}-${img.src}`}
              onClick={() => setLightboxIndex(i)}
              className={`gallery-reveal image-zoom group relative overflow-hidden rounded-xl border border-white/10 ${img.span}`}
              style={{ transitionDelay: `${i * 0.05}s` }}
              aria-label={`Voir l'image: ${img.alt}`}
            >
              <img src={img.src} alt={img.alt} className="h-full w-full object-cover" loading="lazy" />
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

        {filtered.length === 0 && (
          <div className="py-20 text-center text-white/40">Aucune image dans cette catégorie.</div>
        )}
      </div>

      {/* ── LIGHTBOX ──────────────────────────────────────────────────── */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-noir/95 backdrop-blur-md animate-fade-in"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold"
            aria-label="Fermer"
          >
            <X size={22} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); showPrev(); }}
            className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold sm:left-8"
            aria-label="Image précédente"
          >
            <ChevronLeft size={24} />
          </button>

          <figure className="max-w-4xl px-6" onClick={(e) => e.stopPropagation()}>
            <img
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              className="max-h-[80vh] w-auto rounded-2xl object-contain shadow-gold-lg"
            />
            <figcaption className="mt-4 text-center text-sm text-white/60">
              {filtered[lightboxIndex].alt}
            </figcaption>
          </figure>

          <button
            onClick={(e) => { e.stopPropagation(); showNext(); }}
            className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold sm:right-8"
            aria-label="Image suivante"
          >
            <ChevronRight size={24} />
          </button>

          {/* Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-noir/60 px-4 py-1.5 text-xs text-white/50">
            {lightboxIndex + 1} / {filtered.length}
          </div>
        </div>
      )}
    </div>
  );
}
