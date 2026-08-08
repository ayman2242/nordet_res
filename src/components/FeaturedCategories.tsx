import { ArrowRight } from 'lucide-react';
import { categories } from '@/data';

export default function FeaturedCategories() {
  return (
    <section id="categories" className="relative bg-noir py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <div className="reveal mx-auto mb-16 max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Our Collections</span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h2 className="mt-5 font-heading text-4xl font-bold text-white sm:text-5xl">
            Curated <span className="text-gold-gradient">Experiences</span>
          </h2>
          <p className="mt-4 text-white/60">
            Four pillars of the Le Nordet craft, each a world of its own — explore the collections
            that define our house.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <article
                key={cat.name}
                className="card-hover reveal group relative overflow-hidden rounded-2xl border border-white/10 bg-noir-50"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="image-zoom relative h-72 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/40 to-transparent" />
                  <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 backdrop-blur-sm transition-colors group-hover:bg-gold group-hover:text-noir">
                    <Icon size={22} className="text-gold transition-colors group-hover:text-noir" />
                  </div>
                </div>

                <div className="relative p-6">
                  <h3 className="font-heading text-2xl font-semibold text-white transition-colors group-hover:text-gold">
                    {cat.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{cat.description}</p>
                  <div className="mt-5 flex items-center gap-2 text-sm font-medium text-gold opacity-0 transition-all duration-300 group-hover:opacity-100">
                    Discover
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </div>

                {/* Gold corner accent */}
                <div className="absolute right-0 top-0 h-16 w-16 overflow-hidden rounded-bl-[3rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/30 to-transparent" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
