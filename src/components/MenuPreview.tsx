import { menuItems } from '@/data';

export default function MenuPreview() {
  return (
    <section id="menu" className="relative bg-noir py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <div className="reveal mx-auto mb-16 max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Signature Selection</span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h2 className="mt-5 font-heading text-4xl font-bold text-white sm:text-5xl">
            The <span className="text-gold-gradient">Menu</span>
          </h2>
          <p className="mt-4 text-white/60">
            A taste of our most beloved creations — each plate a reflection of our obsession with
            quality and craft.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item, i) => (
            <article
              key={item.name}
              className="card-hover reveal group overflow-hidden rounded-2xl border border-white/10 bg-noir-50"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="image-zoom relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir-50 via-transparent to-transparent" />
                <div className="absolute right-4 top-4 rounded-full bg-noir/80 px-4 py-1.5 backdrop-blur-sm">
                  <span className="font-heading text-base font-semibold text-gold">{item.price}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold text-white transition-colors group-hover:text-gold">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-14 text-center">
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('navigate-menu'))}
            className="btn-gold inline-flex items-center gap-2 rounded-full px-10 py-4 text-sm font-semibold tracking-wide"
          >
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}
