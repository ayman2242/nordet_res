import { useEffect } from 'react';
import { ChevronLeft, Heart, Leaf, Star, Coffee, Award, Users } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

/* ─── IMAGES ────────────────────────────────────────────────────────────── */
const IMG = {
  barista:   'https://images.pexels.com/photos/13166087/pexels-photo-13166087.jpeg?auto=compress&cs=tinysrgb&w=800',
  pastry:    'https://images.pexels.com/photos/8349748/pexels-photo-8349748.jpeg?auto=compress&cs=tinysrgb&w=800',
  cafe:      'https://images.pexels.com/photos/2174069/pexels-photo-2174069.jpeg?auto=compress&cs=tinysrgb&w=1200',
  croissant: 'https://images.pexels.com/photos/37970773/pexels-photo-37970773.jpeg?auto=compress&cs=tinysrgb&w=800',
  beans:     'https://images.pexels.com/photos/25547394/pexels-photo-25547394.jpeg?auto=compress&cs=tinysrgb&w=800',
  interior:  'https://images.pexels.com/photos/18059559/pexels-photo-18059559.jpeg?auto=compress&cs=tinysrgb&w=1200',
};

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

function OrnamentLine() {
  return (
    <div className="my-5 flex items-center gap-3">
      <div className="h-px flex-1 bg-gold/40" />
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 shrink-0 text-gold">
        <circle cx="10" cy="5"  r="2.2" />
        <circle cx="5"  cy="11" r="2.2" />
        <circle cx="15" cy="11" r="2.2" />
        <circle cx="10" cy="17" r="2.2" />
        <circle cx="10" cy="11" r="1.3" />
      </svg>
      <div className="h-px flex-1 bg-gold/40" />
    </div>
  );
}

/* ─── VALUES ────────────────────────────────────────────────────────────── */
const VALUES = [
  { icon: Coffee,  title: 'Excellence',    desc: 'Chaque tasse est préparée avec précision, du grain torréfié à la mousse de lait.' },
  { icon: Leaf,    title: 'Authenticité',  desc: 'Des ingrédients locaux et de saison, sélectionnés avec soin pour un goût sincère.' },
  { icon: Heart,   title: 'Convivialité', desc: 'Un lieu pensé pour le partage, le repos et les moments qui comptent vraiment.' },
  { icon: Star,    title: 'Passion',       desc: 'Notre équipe met toute sa créativité dans chaque pâtisserie et boisson.' },
];

/* ─── STATS ─────────────────────────────────────────────────────────────── */
const STATS = [
  { icon: Award,  value: '5+',   label: 'Années\nd\'expérience' },
  { icon: Users,  value: '300+', label: 'Clients\npar jour' },
  { icon: Coffee, value: '18+',  label: 'Variétés\nde café' },
  { icon: Leaf,   value: '25+',  label: 'Pâtisseries\nartisanales' },
];

/* ─── PAGE ───────────────────────────────────────────────────────────────── */
interface AboutPageProps {
  onBack: () => void;
  onReserve: () => void;
}

export default function AboutPage({ onBack, onReserve }: AboutPageProps) {
  useScrollReveal();

  /* Force re-run after mount so elements visible on load get revealed */
  useEffect(() => {
    const t = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('revealed'); }),
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
      );
      document.querySelectorAll('.reveal:not(.revealed)').forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }, 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen animate-fade-in bg-noir">

      {/* ── BANNER ─────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-noir-100">
        {/* Background collage */}
        <div className="absolute inset-0 grid grid-cols-3">
          <div className="col-span-1" />
          <div className="col-span-1 bg-cover bg-center" style={{ backgroundImage: `url('${IMG.barista}')` }} />
          <div className="col-span-1 bg-cover bg-center" style={{ backgroundImage: `url('${IMG.pastry}')` }} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/88 to-noir/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-noir/30 via-transparent to-noir/60" />

        <div className="relative z-10 flex min-h-[300px] flex-col justify-center px-8 py-20 sm:px-14 lg:px-20">
          <button onClick={onBack} className="reveal mb-6 flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-gold">
            <ChevronLeft size={16} /> Retour
          </button>
          <h1 className="reveal font-heading text-5xl font-bold tracking-wider text-white sm:text-6xl lg:text-7xl" style={{ transitionDelay: '0.1s' }}>
            À PROPOS
          </h1>
          <div className="reveal mt-4 flex items-center gap-3" style={{ transitionDelay: '0.2s' }}>
            <div className="h-px w-16 bg-gold" />
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-gold">
              <circle cx="10" cy="5"  r="2.2" /><circle cx="5"  cy="11" r="2.2" />
              <circle cx="15" cy="11" r="2.2" /><circle cx="10" cy="17" r="2.2" />
              <circle cx="10" cy="11" r="1.3" />
            </svg>
            <div className="h-px w-16 bg-gold" />
          </div>
          <p className="reveal mt-5 max-w-sm text-sm leading-relaxed text-white/60" style={{ transitionDelay: '0.3s' }}>
            Découvrez l'histoire, les valeurs et l'équipe
            <br />passionnée derrière Le Nordet.
          </p>
        </div>
      </div>

      {/* ── NOTRE HISTOIRE ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Image */}
          <div className="reveal relative" style={{ transitionDelay: '0.05s' }}>
            <div className="absolute -inset-3 rounded-[2rem] border border-gold/15" />
            <div className="relative overflow-hidden rounded-[2rem] shadow-soft">
              <img src={IMG.cafe} alt="Intérieur chaleureux du café Le Nordet" className="h-[460px] w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/50 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="glass absolute -bottom-5 -right-3 rounded-2xl p-5 shadow-glass sm:-right-6">
              <div className="font-heading text-2xl font-bold text-gold">Fondé 2019</div>
              <div className="mt-0.5 text-xs uppercase tracking-widest text-white/60">Dakhla, Maroc</div>
            </div>
          </div>

          {/* Text */}
          <div className="reveal flex flex-col" style={{ transitionDelay: '0.2s' }}>
            <GoldDivider label="Notre Histoire" />
            <h2 className="mt-5 font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">
              Un lieu né de la <span className="text-gold-gradient">passion</span>
            </h2>
            <OrnamentLine />
            <p className="text-base leading-relaxed text-white/70">
              Le Nordet est né d'une conviction simple : un café doit être un sanctuaire. Fondé au cœur de Dakhla, nous allions la rigueur de la pâtisserie française avec la chaleur d'une maison de quartier — un endroit où chaque détail est pensé, et chaque visite ressemble à une occasion spéciale.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              Depuis notre ouverture, nous sourçons nos grains auprès de domaines d'origine unique, façonnons chaque pâtisserie à la main dès le matin, et cultivons un espace doucement opulent conçu pour le plaisir de s'attarder.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {['Grains d\'origine unique', 'Pâtisseries artisanales', 'Produits locaux'].map((tag) => (
                <span key={tag} className="rounded-full border border-gold/30 px-4 py-1.5 text-xs font-medium text-gold/80">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CHIFFRES CLÉS ──────────────────────────────────────────── */}
      <section className="border-y border-gold/10 bg-noir-50 py-14">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {STATS.map(({ icon: Icon, value, label }, i) => (
              <div
                key={value}
                className="reveal flex flex-col items-center gap-3 text-center"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/25 bg-gold/8">
                  <Icon size={22} className="text-gold" />
                </div>
                <div className="font-heading text-4xl font-bold text-gold">{value}</div>
                <div className="text-xs uppercase leading-relaxed tracking-widest text-white/55 whitespace-pre-line">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NOS VALEURS ────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10 lg:px-8 lg:py-28">
        <div className="reveal mb-12 text-center" style={{ transitionDelay: '0.05s' }}>
          <GoldDivider label="Ce qui nous définit" />
          <h2 className="mt-5 font-heading text-4xl font-bold text-white sm:text-5xl">Nos Valeurs</h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="reveal group rounded-2xl border border-white/8 bg-noir-50 p-7 transition-all duration-400 hover:-translate-y-1 hover:border-gold/30 hover:shadow-gold"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-gold/20 bg-gold/8 transition-colors group-hover:bg-gold/15">
                <Icon size={20} className="text-gold" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-white group-hover:text-gold transition-colors">{title}</h3>
              <OrnamentLine />
              <p className="text-sm leading-relaxed text-white/60">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── NOTRE ENGAGEMENT ───────────────────────────────────────── */}
      <section className="bg-noir-50">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

            {/* Text */}
            <div className="reveal order-2 flex flex-col lg:order-1" style={{ transitionDelay: '0.1s' }}>
              <GoldDivider label="Notre Engagement" />
              <h2 className="mt-5 font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">
                L'art de la <span className="text-gold-gradient">pâtisserie</span> artisanale
              </h2>
              <OrnamentLine />
              <p className="text-base leading-relaxed text-white/70">
                Chaque matin, notre équipe façonne à la main des pâtisseries fraîches : croissants feuilletés, tartes aux fruits de saison, macarons délicats et gâteaux gourmands. Nous refusons les raccourcis industriels. La qualité se sent dans chaque bouchée.
              </p>
              <p className="mt-4 text-base leading-relaxed text-white/70">
                Nos recettes s'inspirent des grandes traditions françaises tout en célébrant les saveurs du Maroc — une fusion douce et sincère qui définit l'identité de Le Nordet.
              </p>
              <button
                onClick={onReserve}
                className="btn-gold mt-10 inline-flex w-fit items-center gap-2 rounded-md px-8 py-3.5 text-sm font-semibold"
              >
                Réserver une table
              </button>
            </div>

            {/* Images collage */}
            <div className="reveal order-1 grid grid-cols-2 gap-3 lg:order-2" style={{ transitionDelay: '0.25s' }}>
              <div className="overflow-hidden rounded-2xl border border-white/8 row-span-2">
                <img src={IMG.croissant} alt="Croissants artisanaux" className="h-full w-full object-cover" loading="lazy" />
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/8">
                <img src={IMG.beans} alt="Grains de café de qualité" className="h-40 w-full object-cover" loading="lazy" />
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/8">
                <img src={IMG.interior} alt="Intérieur du café" className="h-40 w-full object-cover" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent" />
        <div className="reveal mx-auto max-w-xl px-6 text-center">
          <GoldDivider label="Nous rendre visite" />
          <h2 className="mt-6 font-heading text-3xl font-bold text-white sm:text-4xl">
            Vivez l'expérience<br />
            <span className="text-gold-gradient">Le Nordet</span>
          </h2>
          <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-white/60">
            Réservez votre table et laissez-vous emporter par l'atmosphère unique de notre café au cœur de Dakhla.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button onClick={onReserve} className="btn-gold rounded-md px-8 py-3.5 text-sm font-semibold">
              Réserver une table
            </button>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('navigate-menu'))}
              className="btn-outline-gold rounded-md px-8 py-3.5 text-sm font-semibold"
            >
              Voir notre menu
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
