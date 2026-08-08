import { useEffect, useState } from 'react';
import { Menu, X, CalendarDays } from 'lucide-react';
import type { Page } from '@/App';
import logo from '@/assets/logo.png'
const NAV_LINKS = [
  { label: 'Accueil',      href: '#home',        page: null },
  { label: 'À propos',     href: '#about',       page: 'about' as Page },
  { label: 'Menu',         href: '#menu',        page: 'menu' as Page },
  { label: 'Galerie',      href: '#gallery',     page: 'gallery' as Page },
  { label: 'Réservation', href: '#reservation', page: 'reservation' as Page },
  { label: 'Contact',      href: '#contact',     page: 'contact' as Page },
];

function LogoEmblem() {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-14 w-14 shrink-0"
      aria-hidden="true"
    >
      <circle cx="40" cy="40" r="38" stroke="#D4AF37" strokeWidth="1.2" />
      <circle cx="40" cy="40" r="32" stroke="#D4AF37" strokeWidth="0.6" strokeDasharray="2 3" />
      <text x="40" y="50" textAnchor="middle" fontFamily="'Playfair Display', serif" fontSize="28" fontWeight="700" fill="#D4AF37">N</text>
      <g stroke="#D4AF37" strokeWidth="0.8" opacity="0.85">
        <line x1="14" y1="58" x2="14" y2="38" />
        <ellipse cx="11.5" cy="53" rx="2.5" ry="4" transform="rotate(-20 11.5 53)" />
        <ellipse cx="14" cy="47" rx="2.5" ry="4" transform="rotate(-10 14 47)" />
        <ellipse cx="16" cy="41" rx="2.5" ry="4" transform="rotate(5 16 41)" />
      </g>
      <g stroke="#D4AF37" strokeWidth="0.8" opacity="0.85">
        <line x1="66" y1="58" x2="66" y2="38" />
        <ellipse cx="68.5" cy="53" rx="2.5" ry="4" transform="rotate(20 68.5 53)" />
        <ellipse cx="66" cy="47" rx="2.5" ry="4" transform="rotate(10 66 47)" />
        <ellipse cx="64" cy="41" rx="2.5" ry="4" transform="rotate(-5 64 41)" />
      </g>
      <path id="topArc" d="M 14 40 A 26 26 0 0 1 66 40" fill="none" />
      <text fontSize="5.5" fill="#D4AF37" fontFamily="'Poppins', sans-serif" letterSpacing="2">
        <textPath href="#topArc" startOffset="5%">CAFÉ PÂTISSERIE LE NORDET</textPath>
      </text>
    </svg>
  );
}

interface NavbarProps {
  onNavigateMenu: () => void;
  onNavigateAbout: () => void;
  onNavigateReservation: () => void;
  onNavigateGallery: () => void;
  onNavigateContact: () => void;
  onNavigateHome: () => void;
  currentPage: Page;
}

export default function Navbar({ onNavigateMenu, onNavigateAbout, onNavigateReservation, onNavigateGallery, onNavigateContact, onNavigateHome, currentPage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (currentPage !== 'home') return;
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [currentPage]);

  const handleClick = (e: React.MouseEvent, link: (typeof NAV_LINKS)[0]) => {
    e.preventDefault();
    setMenuOpen(false);

    if (link.page === 'menu') {
      onNavigateMenu();
      return;
    }

    if (link.page === 'about') {
      onNavigateAbout();
      return;
    }

    if (link.page === 'reservation') {
      onNavigateReservation();
      return;
    }

    if (link.page === 'gallery') {
      onNavigateGallery();
      return;
    }

    if (link.page === 'contact') {
      onNavigateContact();
      return;
    }

    if (currentPage === 'menu' || currentPage === 'about' || currentPage === 'reservation' || currentPage === 'gallery' || currentPage === 'contact') {
      onNavigateHome();
      // wait for home to render then scroll
      setTimeout(() => {
        const el = document.querySelector(link.href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }

    const el = document.querySelector(link.href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled || currentPage === 'menu' || currentPage === 'about' || currentPage === 'reservation' || currentPage === 'gallery' || currentPage === 'contact'
          ? 'border-b border-gold/10 bg-noir/95 py-2 shadow-soft backdrop-blur-md'
          : 'border-b border-gold/15 bg-noir py-0'
      }`}
    >
      <nav className="mx-auto flex max-w-screen-xl items-center justify-between px-6 lg:px-10">
        {/* Logo */}
        <button
          onClick={() => { onNavigateHome(); window.scrollTo({ top: 0 }); }}
          className="flex items-center gap-3"
          aria-label="Le Nordet — accueil"
        >
          <img
            src= {logo}
            alt="Le Nordet"
            className="h-14 w-14 shrink-0 object-contain"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-heading text-xl font-bold tracking-[0.15em] text-white lg:text-2xl">
              LE NORDET
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-gold/80">
              Café &amp; Pâtisserie
            </span>
          </div>
        </button>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              currentPage === 'menu'
                ? link.page === 'menu'
                : currentPage === 'about'
                  ? link.page === 'about'
                  : currentPage === 'reservation'
                    ? link.page === 'reservation'
                    : currentPage === 'gallery'
                      ? link.page === 'gallery'
                      : currentPage === 'contact'
                        ? link.page === 'contact'
                        : activeSection === link.href.replace('#', '');
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => handleClick(e, link)}
                  className={`nav-link text-sm font-medium tracking-wide ${
                    isActive ? 'active text-gold' : 'text-white/80'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Reserve button */}
        <button
          onClick={() => { setMenuOpen(false); onNavigateReservation(); }}
          className="hidden items-center gap-2 rounded-md border border-gold px-5 py-2.5 text-sm font-semibold text-gold transition-all duration-300 hover:bg-gold hover:text-noir lg:flex"
        >
          Réserver une table
          <CalendarDays size={16} />
        </button>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-gold lg:hidden"
          aria-label="Ouvrir le menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-all duration-500 lg:hidden ${
          menuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="glass-dark mx-4 mb-3 mt-2 flex flex-col gap-1 rounded-2xl p-4">
          {NAV_LINKS.map((link) => {
            const isActive =
              currentPage === 'menu'
                ? link.page === 'menu'
                : currentPage === 'about'
                  ? link.page === 'about'
                  : currentPage === 'reservation'
                    ? link.page === 'reservation'
                    : currentPage === 'gallery'
                      ? link.page === 'gallery'
                      : currentPage === 'contact'
                        ? link.page === 'contact'
                        : activeSection === link.href.replace('#', '');
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => handleClick(e, link)}
                  className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    isActive ? 'bg-gold/10 text-gold' : 'text-white/80 hover:bg-white/5 hover:text-gold'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
          <li className="mt-2">
            <button
              onClick={() => { setMenuOpen(false); onNavigateReservation(); }}
              className="flex w-full items-center justify-center gap-2 rounded-md border border-gold px-6 py-3 text-sm font-semibold text-gold"
            >
              Réserver une table <CalendarDays size={15} />
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
