import { LayoutList, PlusCircle, MapPin, Clock, Phone } from 'lucide-react';
import heroImage from "../assets/img1_main.png";


export default function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col overflow-hidden bg-noir"
    >
      {/* ── RIGHT HALF — full-bleed image ──────────────────────────── */}
      {/* Desktop: absolute right half */}
      <div className="absolute inset-y-0 right-0 hidden w-[58%] lg:block">
        <img
          src={heroImage}
          alt="Cappuccino avec art latte et brownie au chocolat sur planche en bois"
          className="h-full w-full object-cover object-center"
          loading="eager"
        />
        {/* Fade left edge into the dark background */}
        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-noir to-transparent" />
        {/* Very subtle dark film to keep text readable in overlap zone */}
        <div className="absolute inset-0 bg-noir/10" />
      </div>

      {/* Mobile: faint background image */}
      <div className="absolute inset-0 block lg:hidden">
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-right opacity-10"
        />
      </div>

      {/* ── LEFT CONTENT ───────────────────────────────────────────── */}
      <div className="relative z-10 flex flex-1 items-center">
        <div className="flex w-full flex-col items-start px-6 pb-24 pt-36 sm:px-10 lg:w-[50%] lg:px-16 lg:pb-32 lg:pt-0">

          {/* Main title */}
          <div
            className="animate-fade-in-up"
            style={{ opacity: 0, animationFillMode: 'forwards' }}
          >
            <p className="font-heading text-3xl font-semibold text-white sm:text-4xl lg:text-[2.6rem]">
              BIENVENUE AU
            </p>
            <h1 className="mt-1 font-heading text-[4.5rem] font-bold leading-none tracking-tight text-gold sm:text-[6rem] lg:text-[7.5rem]">
              LE NORDET
            </h1>
            <p className="mt-4 font-heading text-base italic text-white/80 sm:text-xl lg:text-2xl">
              Café, pâtisserie et moments inoubliables
            </p>
          </div>

          {/* Decorative divider */}
          <div
            className="my-7 flex w-full max-w-md items-center gap-4 animate-fade-in-up"
            style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}
          >
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/70 to-gold/70" />
            {/* Small clover ornament */}
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5 shrink-0 text-gold"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="3.5" />
              <circle cx="8" cy="12" r="3.5" />
              <circle cx="16" cy="12" r="3.5" />
              <circle cx="12" cy="16" r="3.5" />
              <circle cx="12" cy="12" r="2" />
              <rect x="11" y="17" width="2" height="4" rx="1" />
            </svg>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/70 to-gold/70" />
          </div>

          {/* Description */}
          <p
            className="max-w-sm text-sm leading-relaxed text-white/65 sm:text-base animate-fade-in-up"
            style={{ animationDelay: '0.3s', opacity: 0, animationFillMode: 'forwards' }}
          >
            Un lieu chaleureux au cœur de Dakhla, où
            <br className="hidden sm:block" />
            la qualité rencontre le goût.
          </p>

          {/* Buttons */}
          <div
            className="mt-8 flex flex-wrap gap-4 animate-fade-in-up"
            style={{ animationDelay: '0.45s', opacity: 0, animationFillMode: 'forwards' }}
          >
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('navigate-menu'))}
              className="btn-gold flex items-center gap-2.5 rounded-md px-6 py-3.5 text-sm font-semibold"
            >
              <LayoutList size={17} />
              Découvrir notre menu
            </button>
            <button
              onClick={() => scrollTo('#about')}
              className="btn-outline-gold flex items-center gap-2.5 rounded-md px-6 py-3.5 text-sm font-semibold"
            >
              En savoir plus
              <PlusCircle size={17} />
            </button>
          </div>

          {/* Bottom info strip */}
          <div
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-7 text-sm text-white/65 animate-fade-in-up"
            style={{ animationDelay: '0.6s', opacity: 0, animationFillMode: 'forwards' }}
          >
            <span className="flex items-center gap-2">
              <MapPin size={15} className="shrink-0 text-gold" />
              Rue Al Walaa, Dakhla
            </span>
            <span className="hidden h-4 w-px bg-white/20 sm:block" />
            <span className="flex items-center gap-2">
              <Clock size={15} className="shrink-0 text-gold" />
              08:00 – 22:00
            </span>
            <span className="hidden h-4 w-px bg-white/20 sm:block" />
            <span className="flex items-center gap-2">
              <Phone size={15} className="shrink-0 text-gold" />
              +212 6 12 34 56 78
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

