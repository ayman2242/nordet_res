import { Check, ArrowRight } from 'lucide-react';
import type { Page } from '@/App';

const NAV_LINKS = [
  { label: 'À propos',     href: '#about',       page: 'about' as Page },
];
const highlights = [
  'Premium single-origin coffee, ethically sourced and expertly brewed.',
  'Fresh pastries handcrafted every morning using quality ingredients.',
  'A warm, elegant space inspired by the charm of Dakhla and French café culture.',
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-noir-50 py-24 lg:py-32">
      {/* Decorative */}
      <div className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full bg-gold/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left image */}
          <div className="reveal relative">
            <div className="absolute -inset-3 rounded-[2rem] border border-gold/15" />
            <div className="image-zoom relative overflow-hidden rounded-[2rem] shadow-soft">
              <img
                src="https://images.pexels.com/photos/36242875/pexels-photo-36242875.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Luxury café interior with marble tables and warm ambient lighting"
                className="h-[520px] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/50 to-transparent" />
            </div>

            {/* Floating stat card */}
            <div className="glass absolute -bottom-6 -right-4 rounded-2xl p-5 shadow-glass sm:-right-6">
              <div className="font-heading text-3xl font-bold text-gold">Est. 2009</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-white/60">Paris, France</div>
            </div>
          </div>

          {/* Right content */}
          <div className="reveal" style={{ transitionDelay: '0.15s' }}>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Our Story</span>
            </div>

            <h2 className="mt-5 font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">
              The Art of <span className="text-gold-gradient">Slow Indulgence</span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-white/70">
              Nestled in the heart of Dakhla, Le Nordet was born from a simple belief: a café should be more than a place to enjoy coffee—it should be a place to pause, connect, and feel at home.

              Inspired by the elegance of French café culture and the relaxed spirit of Dakhla, we combine carefully selected specialty coffee, handcrafted pastries, and genuine hospitality to create an experience worth savoring. Every detail, from the aroma of freshly brewed coffee to the warmth of our welcoming space, is designed to make every visit memorable.

              Whether you're starting your morning, catching up with friends, or enjoying a quiet moment alone, Le Nordet invites you to slow down and enjoy life's simple pleasures.

               
              

            </p>

            <div className="mt-8 space-y-4">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15">
                    <Check size={14} className="text-gold" />
                  </span>
                  <span className="text-sm text-white/75">{item}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => window.dispatchEvent(new CustomEvent('navigate-about'))}              
              className="btn-outline-gold mt-10 inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold"
            >
              Learn More
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}


