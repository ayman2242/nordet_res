import { CalendarHeart } from 'lucide-react';

export default function Reservation() {
  return (
    <section id="reservation" className="relative overflow-hidden py-24 lg:py-32">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1850600/pexels-photo-1850600.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="Warm restaurant table setting with candles"
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-noir/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-noir via-noir/70 to-noir" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center lg:px-10">
        <div className="reveal flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-gold" />
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Reservations</span>
          <span className="h-px w-8 bg-gold" />
        </div>

        <h2 className="reveal mt-6 font-heading text-4xl font-bold text-white sm:text-5xl lg:text-6xl" style={{ transitionDelay: '0.1s' }}>
          Reserve Your <span className="text-gold-gradient">Experience</span>
        </h2>

        <p className="reveal mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70" style={{ transitionDelay: '0.2s' }}>
          Whether it is an intimate breakfast, a leisurely afternoon, or an evening with friends —
          let us prepare a table worthy of the occasion. Walk-ins are welcome, but reservations are
          recommended for the best experience.
        </p>

        <div className="reveal mt-10" style={{ transitionDelay: '0.3s' }}>
          <button
          onClick={() => window.dispatchEvent(new CustomEvent('navigate-reservation'))}              

            className="btn-gold inline-flex items-center gap-2 rounded-full px-10 py-4 text-sm font-semibold tracking-wide"
          >
            <CalendarHeart size={18} />
            Reserve a Table
          </button>
        </div>

        {/* Small detail row */}
        <div className="reveal mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm text-white/60" style={{ transitionDelay: '0.4s' }}>
          <span>Open 7 days a week</span>
          <span className="hidden h-4 w-px bg-white/20 sm:block" />
          <span>Private events available</span>
          <span className="hidden h-4 w-px bg-white/20 sm:block" />
          <span>Parties up to 12</span>
        </div>
      </div>
    </section>
  );
}
