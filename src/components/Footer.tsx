import { Instagram, Facebook, MessageCircle, ArrowUp } from 'lucide-react';
import { navLinks } from '@/data';

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-gold/10 bg-noir-100 pt-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Logo + blurb */}
          <div className="lg:col-span-1">
            <h3 className="font-heading text-2xl font-bold tracking-wider text-white">
              LE <span className="text-gold">NORDET</span>
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              A premium café &amp; pâtisserie in the heart of Paris — where every cup and every
              plate is crafted with intention.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-gold hover:bg-gold hover:text-noir">
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-gold hover:bg-gold hover:text-noir">
                <Facebook size={18} />
              </a>
              <a href="#" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-gold hover:bg-gold hover:text-noir">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading text-base font-semibold text-gold">Quick Links</h4>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                    className="text-sm text-white/55 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-base font-semibold text-gold">Visit Us</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/55">
              <li>27 Rue de la Paix</li>
              <li>75002 Paris, France</li>
              <li className="pt-2">+33 1 42 86 18 90</li>
              <li>bonjour@lenordet.com</li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-heading text-base font-semibold text-gold">Opening Hours</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/55">
              <li>Mon — Fri: 7AM — 9PM</li>
              <li>Sat — Sun: 8AM — 10PM</li>
            </ul>
            <button
              onClick={() => handleNav('#reservation')}
              className="btn-outline-gold mt-6 inline-flex rounded-full px-6 py-2.5 text-xs font-semibold"
            >
              Reserve a Table
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/5 py-8 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Le Nordet. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Crafted with passion in Paris.
          </p>
        </div>
      </div>
    </footer>
  );
}
