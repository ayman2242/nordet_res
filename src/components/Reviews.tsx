import { useState, useEffect, useCallback } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { reviews } from '@/data';

export default function Reviews() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => setCurrent((c) => (c + 1) % reviews.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + reviews.length) % reviews.length), []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  return (
    <section id="reviews" className="relative overflow-hidden bg-noir py-24 lg:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <div className="reveal mx-auto mb-16 max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Guest Words</span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h2 className="mt-5 font-heading text-4xl font-bold text-white sm:text-5xl">
            What Our <span className="text-gold-gradient">Guests Say</span>
          </h2>
        </div>

        {/* Carousel */}
        <div
          className="reveal relative mx-auto max-w-3xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {reviews.map((review) => (
                <div key={review.name} className="w-full shrink-0 px-1">
                  <div className="glass mx-auto rounded-3xl p-8 text-center sm:p-12">
                    <Quote className="mx-auto mb-6 text-gold/40" size={40} />

                    <div className="mb-6 flex justify-center gap-1">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} size={18} className="fill-gold text-gold" />
                      ))}
                    </div>

                    <p className="font-heading text-lg italic leading-relaxed text-white/85 sm:text-xl">
                      “{review.text}”
                    </p>

                    <div className="mt-8 flex flex-col items-center gap-3">
                      <img
                        src={review.image}
                        alt={review.name}
                        className="h-16 w-16 rounded-full object-cover ring-2 ring-gold/40"
                        loading="lazy"
                      />
                      <div>
                        <div className="font-heading text-base font-semibold text-white">{review.name}</div>
                        <div className="text-xs uppercase tracking-widest text-gold/80">{review.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold"
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    current === i ? 'w-8 bg-gold' : 'w-2 bg-white/25 hover:bg-white/40'
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold"
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
