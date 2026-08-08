import { useState, useEffect } from 'react';
import {
  Coffee, Leaf, Egg, Sandwich, Cake, GlassWater,
  ChevronLeft,
} from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

/* ─── DATA ──────────────────────────────────────────────────────────────── */

const CATEGORIES = [
  { id: 'cafe',      label: 'CAFÉ',           icon: Coffee },
  { id: 'thes',      label: 'THÉS',           icon: Leaf },
  { id: 'dejeuner',  label: 'PETIT DÉJEUNER', icon: Egg },
  { id: 'sandwichs', label: 'SANDWICHS',      icon: Sandwich },
  { id: 'desserts',  label: 'DESSERTS',       icon: Cake },
  { id: 'boissons',  label: 'BOISSONS',       icon: GlassWater },
];

type Item = { name: string; desc: string; price: string; image: string };

const MENU: Record<string, { title: string; subtitle: string; items: Item[] }> = {
  cafe: {
    title: 'Nos Cafés',
    subtitle: 'CAFÉ',
    items: [
      { name: 'Espresso',     desc: 'Intense et corsé',        price: '25 DH', image: 'https://images.pexels.com/photos/28496565/pexels-photo-28496565.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Cappuccino',   desc: 'Équilibré et onctueux',   price: '30 DH', image: 'https://images.pexels.com/photos/14704660/pexels-photo-14704660.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Latte',        desc: 'Doux et crémeux',         price: '32 DH', image: 'https://images.pexels.com/photos/14704656/pexels-photo-14704656.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Americano',    desc: 'Léger et aromatique',     price: '26 DH', image: 'https://images.pexels.com/photos/15801080/pexels-photo-15801080.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Iced Coffee',  desc: 'Frais et revitalisant',   price: '28 DH', image: 'https://images.pexels.com/photos/38028988/pexels-photo-38028988.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Mocha',        desc: 'Chocolaté et gourmand',   price: '34 DH', image: 'https://images.pexels.com/photos/14704912/pexels-photo-14704912.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
    ],
  },
  thes: {
    title: 'Nos Thés',
    subtitle: 'THÉS',
    items: [
      { name: 'Thé Vert',        desc: 'Frais et délicat',        price: '18 DH', image: 'https://images.pexels.com/photos/34694990/pexels-photo-34694990.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Matcha Latte',    desc: 'Onctueux et végétal',     price: '30 DH', image: 'https://images.pexels.com/photos/14704657/pexels-photo-14704657.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Thé Noir',        desc: 'Robuste et corsé',        price: '18 DH', image: 'https://images.pexels.com/photos/667229/pexels-photo-667229.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Thé à la Menthe', desc: 'Rafraîchissant et doux',  price: '20 DH', image: 'https://images.pexels.com/photos/8951881/pexels-photo-8951881.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Chai Latte',      desc: 'Épicé et réconfortant',   price: '28 DH', image: 'https://images.pexels.com/photos/14704912/pexels-photo-14704912.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Earl Grey',       desc: 'Floral et bergamote',     price: '22 DH', image: 'https://images.pexels.com/photos/667229/pexels-photo-667229.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
    ],
  },
  dejeuner: {
    title: 'Petit Déjeuner',
    subtitle: 'PETIT DÉJEUNER',
    items: [
      { name: 'Croissant Beurre',    desc: 'Feuilleté et doré',        price: '22 DH', image: 'https://images.pexels.com/photos/20212456/pexels-photo-20212456.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Avocado Toast',       desc: 'Crémeux et nourrissant',   price: '45 DH', image: 'https://images.pexels.com/photos/793782/pexels-photo-793782.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Pancakes',            desc: 'Moelleux et généreux',     price: '40 DH', image: 'https://images.pexels.com/photos/12176273/pexels-photo-12176273.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Assiette Mixte',      desc: 'Fromage, jambon, pain',    price: '55 DH', image: 'https://images.pexels.com/photos/18890149/pexels-photo-18890149.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Granola Bowl',        desc: 'Fruits frais et miel',     price: '38 DH', image: 'https://images.pexels.com/photos/14122682/pexels-photo-14122682.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Œuf Bénédicte',       desc: 'Hollandaise et ciboulette', price: '52 DH', image: 'https://images.pexels.com/photos/34000092/pexels-photo-34000092.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
    ],
  },
  sandwichs: {
    title: 'Nos Sandwichs',
    subtitle: 'SANDWICHS',
    items: [
      { name: 'Club Sandwich',    desc: 'Poulet, bacon, tomate',    price: '55 DH', image: 'https://images.pexels.com/photos/12129480/pexels-photo-12129480.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Croque Monsieur',  desc: 'Jambon et fromage fondant',price: '48 DH', image: 'https://images.pexels.com/photos/6416558/pexels-photo-6416558.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Bagel Saumon',     desc: 'Saumon fumé et cream cheese',price: '60 DH', image: 'https://images.pexels.com/photos/5713766/pexels-photo-5713766.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Wrap Végétarien',  desc: 'Légumes grillés et houmous',price: '45 DH', image: 'https://images.pexels.com/photos/12567335/pexels-photo-12567335.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Panini Mozzarella',desc: 'Tomates et basilic frais', price: '50 DH', image: 'https://images.pexels.com/photos/5634630/pexels-photo-5634630.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Sandwich Thon',    desc: 'Thon, câpres et citron',   price: '42 DH', image: 'https://images.pexels.com/photos/20219983/pexels-photo-20219983.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
    ],
  },
  desserts: {
    title: 'Nos Desserts',
    subtitle: 'DESSERTS',
    items: [
      { name: 'Macarons du Chef',  desc: 'Boîte de six saveurs',     price: '50 DH', image: 'https://images.pexels.com/photos/1346345/pexels-photo-1346345.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Tiramisu Maison',   desc: 'Mascarpone et espresso',   price: '45 DH', image: 'https://images.pexels.com/photos/17558644/pexels-photo-17558644.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Gâteau Chocolat',   desc: 'Fondant et intense',       price: '40 DH', image: 'https://images.pexels.com/photos/7381533/pexels-photo-7381533.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Paris-Brest',       desc: 'Pralinée et croustillant', price: '48 DH', image: 'https://images.pexels.com/photos/32268825/pexels-photo-32268825.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Créme Brûlée',      desc: 'Vanille et caramel doré',  price: '38 DH', image: 'https://images.pexels.com/photos/37940826/pexels-photo-37940826.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Cheesecake',        desc: 'Fruits rouges et frais',   price: '42 DH', image: 'https://images.pexels.com/photos/10170054/pexels-photo-10170054.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
    ],
  },
  boissons: {
    title: 'Nos Boissons',
    subtitle: 'BOISSONS',
    items: [
      { name: 'Limonade',          desc: 'Citron frais et menthe',  price: '25 DH', image: 'https://images.pexels.com/photos/9584965/pexels-photo-9584965.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Jus d\'Orange',     desc: 'Pressé à la minute',      price: '28 DH', image: 'https://images.pexels.com/photos/8430446/pexels-photo-8430446.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Smoothie Fruits',   desc: 'Mangue, fraise, banane',  price: '35 DH', image: 'https://images.pexels.com/photos/34375012/pexels-photo-34375012.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Eau Minérale',      desc: 'Plate ou gazeuse',        price: '12 DH', image: 'https://images.pexels.com/photos/10839495/pexels-photo-10839495.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Limonade Rose',     desc: 'Rose et citron givré',    price: '30 DH', image: 'https://images.pexels.com/photos/38431320/pexels-photo-38431320.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
      { name: 'Mojito Virgin',     desc: 'Menthe, citron vert',     price: '32 DH', image: 'https://images.pexels.com/photos/10839495/pexels-photo-10839495.jpeg?auto=compress&cs=tinysrgb&w=600&h=600' },
    ],
  },
};

/* ─── DECORATIVE ─────────────────────────────────────────────────────────── */
function OrnamentDivider() {
  return (
    <div className="my-2 flex items-center justify-center gap-2">
      <div className="h-px w-8 bg-gold/60" />
      <svg viewBox="0 0 16 16" fill="currentColor" className="h-3 w-3 text-gold">
        <circle cx="8" cy="5" r="2" />
        <circle cx="5" cy="9" r="2" />
        <circle cx="11" cy="9" r="2" />
        <circle cx="8" cy="13" r="2" />
        <circle cx="8" cy="9" r="1.2" />
      </svg>
      <div className="h-px w-8 bg-gold/60" />
    </div>
  );
}

function SectionOrnament({ label }: { label: string }) {
  return (
    <div className="mb-8 flex flex-col items-center gap-1">
      <div className="flex items-center gap-3">
        <div className="h-px w-12 bg-gold/70" />
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">{label}</span>
        <div className="h-px w-12 bg-gold/70" />
      </div>
      <svg viewBox="0 0 24 12" fill="currentColor" className="h-3 w-6 text-gold/70">
        <path d="M12 12 L0 0 L12 4 L24 0 Z" />
      </svg>
    </div>
  );
}

/* ─── WHEAT BRANCH (decorative sides) ───────────────────────────────────── */
function WheatBranch({ flip = false }: { flip?: boolean }) {
  return (
    <div
      className={`pointer-events-none hidden select-none xl:block ${flip ? 'scale-x-[-1]' : ''}`}
      style={{ opacity: 0.18 }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 60 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-64 w-16 text-gold">
        <line x1="30" y1="260" x2="30" y2="60" stroke="currentColor" strokeWidth="1.2" />
        {[70, 95, 120, 145, 170, 195].map((y, i) => (
          <g key={i}>
            <ellipse cx={30 - 10} cy={y} rx="7" ry="14" transform={`rotate(-30 ${30 - 10} ${y})`} stroke="currentColor" strokeWidth="0.9" />
            <ellipse cx={30 + 10} cy={y + 10} rx="7" ry="14" transform={`rotate(30 ${30 + 10} ${y + 10})`} stroke="currentColor" strokeWidth="0.9" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ─── ITEM CARD ──────────────────────────────────────────────────────────── */
function MenuCard({ item }: { item: Item }) {
  return (
    <div className="group flex flex-col items-center rounded-xl border border-white/8 bg-noir-50 p-4 text-center transition-all duration-400 hover:-translate-y-1 hover:border-gold/30 hover:shadow-gold">
      <div className="image-zoom relative mb-4 h-36 w-36 overflow-hidden rounded-xl">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-noir/60 to-transparent opacity-60 transition-opacity group-hover:opacity-30" />
      </div>
      <h3 className="font-heading text-lg font-semibold text-white transition-colors group-hover:text-gold">
        {item.name}
      </h3>
      <p className="mt-1 text-xs text-white/55">{item.desc}</p>
      <OrnamentDivider />
      <span className="font-heading text-base font-bold text-gold">{item.price}</span>
    </div>
  );
}

/* ─── PAGE ───────────────────────────────────────────────────────────────── */
interface MenuPageProps {
  onBack: () => void;
}

export default function MenuPage({ onBack }: MenuPageProps) {
  const [activeTab, setActiveTab] = useState('cafe');
  const section = MENU[activeTab];

  useScrollReveal();

  // Re-run reveal observer when tab changes so new cards animate in
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed');
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    const elements = document.querySelectorAll('.menu-reveal:not(.revealed)');
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeTab]);

  return (
    <div className="min-h-screen animate-fade-in bg-noir">

      {/* ── BANNER ───────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-noir-100">
        {/* Background collage images */}
        <div className="absolute inset-0 grid grid-cols-3">
          <div className="col-span-1" />
          <div
            className="col-span-1 bg-cover bg-center"
            style={{ backgroundImage: `url('https://images.pexels.com/photos/2089806/pexels-photo-2089806.jpeg?auto=compress&cs=tinysrgb&w=800')` }}
          />
          <div
            className="col-span-1 bg-cover bg-center"
            style={{ backgroundImage: `url('https://images.pexels.com/photos/6416558/pexels-photo-6416558.jpeg?auto=compress&cs=tinysrgb&w=800')` }}
          />
        </div>
        {/* Left to right gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/85 to-noir/20" />
        {/* Top/bottom vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-noir/30 via-transparent to-noir/60" />

        <div className="relative z-10 flex min-h-[280px] flex-col justify-center px-8 py-16 sm:px-14 lg:px-20">
          <button
            onClick={onBack}
            className="reveal mb-6 flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-gold"
          >
            <ChevronLeft size={16} /> Retour
          </button>

          <h1
            className="reveal font-heading text-5xl font-bold tracking-wider text-white sm:text-6xl lg:text-7xl"
            style={{ transitionDelay: '0.1s' }}
          >
            NOTRE MENU
          </h1>

          {/* Gold ornament line */}
          <div
            className="reveal mt-4 flex items-center gap-3"
            style={{ transitionDelay: '0.2s' }}
          >
            <div className="h-px w-16 bg-gold" />
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-gold">
              <circle cx="10" cy="6" r="2.5" />
              <circle cx="6" cy="11" r="2.5" />
              <circle cx="14" cy="11" r="2.5" />
              <circle cx="10" cy="16" r="2.5" />
              <circle cx="10" cy="11" r="1.5" />
            </svg>
            <div className="h-px w-16 bg-gold" />
          </div>

          <p
            className="reveal mt-5 max-w-sm text-sm leading-relaxed text-white/60"
            style={{ transitionDelay: '0.3s' }}
          >
            Des ingrédients soigneusement sélectionnés,
            <br />des saveurs authentiques, une expérience unique.
          </p>
        </div>
      </div>

      {/* ── CATEGORY TABS ────────────────────────────────────────────── */}
      <div className="reveal sticky top-[72px] z-30 border-b border-gold/15 bg-noir/95 backdrop-blur-md" style={{ transitionDelay: '0.35s' }}>
        <div className="mx-auto max-w-6xl overflow-x-auto px-4">
          <div className="flex min-w-max items-center gap-0 sm:gap-2">
            {CATEGORIES.map(({ id, label, icon: Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`relative flex items-center gap-2 whitespace-nowrap px-5 py-5 text-sm font-semibold tracking-widest transition-colors ${
                    isActive ? 'text-gold' : 'text-white/55 hover:text-white/90'
                  }`}
                >
                  <Icon size={16} className={isActive ? 'text-gold' : 'text-white/40'} />
                  {label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── SECTION CONTENT ──────────────────────────────────────────── */}
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="reveal mb-12 text-center" style={{ transitionDelay: '0.1s' }}>
          <SectionOrnament label={section.subtitle} />
          <h2 className="font-heading text-4xl font-bold text-white sm:text-5xl">
            {section.title}
          </h2>
        </div>

        {/* Decorative wheat branches */}
        <div className="absolute left-0 top-24 hidden xl:block">
          <WheatBranch />
        </div>
        <div className="absolute right-0 top-24 hidden xl:block">
          <WheatBranch flip />
        </div>

        {/* Items grid */}
        <div className="relative z-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {section.items.map((item, i) => (
            <div
              key={`${activeTab}-${item.name}`}
              className="menu-reveal"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <MenuCard item={item} />
            </div>
          ))}
        </div>

        {/* CTA button */}
        <div className="reveal mt-14 flex justify-center" style={{ transitionDelay: '0.5s' }}>
          <button className="btn-outline-gold rounded-md px-10 py-3.5 text-sm font-semibold uppercase tracking-widest">
            VOIR TOUS LES {section.subtitle}
          </button>
        </div>
      </div>
    </div>
  );
}
