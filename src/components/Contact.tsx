import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';
import { contactInfo } from '@/data';

export default function Contact() {
  return (
    <section id="contact" className="relative bg-noir py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <div className="reveal mx-auto mb-16 max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Get in Touch</span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h2 className="mt-5 font-heading text-4xl font-bold text-white sm:text-5xl">
            Visit <span className="text-gold-gradient">Le Nordet</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left: info */}
          <div className="reveal space-y-8">
            <div className="glass rounded-2xl p-6 sm:p-8">
              <h3 className="font-heading text-xl font-semibold text-gold">Contact Details</h3>

              <ul className="mt-6 space-y-5">
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10">
                    <MapPin size={18} className="text-gold" />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-white/50">Address</div>
                    <div className="mt-1 text-sm text-white/80">{contactInfo.address}</div>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10">
                    <Phone size={18} className="text-gold" />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-white/50">Phone</div>
                    <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="mt-1 block text-sm text-white/80 transition-colors hover:text-gold">
                      {contactInfo.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10">
                    <Mail size={18} className="text-gold" />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-white/50">Email</div>
                    <a href={`mailto:${contactInfo.email}`} className="mt-1 block text-sm text-white/80 transition-colors hover:text-gold">
                      {contactInfo.email}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="glass rounded-2xl p-6 sm:p-8">
              <h3 className="flex items-center gap-2 font-heading text-xl font-semibold text-gold">
                <Clock size={18} /> Opening Hours
              </h3>
              <ul className="mt-6 space-y-4">
                {contactInfo.hours.map((h) => (
                  <li key={h.day} className="flex items-center justify-between border-b border-white/5 pb-4 last:border-0 last:pb-0">
                    <span className="text-sm text-white/70">{h.day}</span>
                    <span className="text-sm font-medium text-white">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <div className="text-xs uppercase tracking-widest text-white/50">Follow Us</div>
              <div className="mt-4 flex gap-3">
                <a
                  href="#"
                  aria-label="Instagram"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-gold hover:bg-gold hover:text-noir"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="#"
                  aria-label="Facebook"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-gold hover:bg-gold hover:text-noir"
                >
                  <Facebook size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Right: map */}
          <div className="reveal" style={{ transitionDelay: '0.15s' }}>
            <div className="relative h-full min-h-[420px] overflow-hidden rounded-2xl border border-white/10 shadow-soft">
              <iframe
                title="Le Nordet location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3653.0916462166856!2d-15.928474224665345!3d23.70842107869904!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc2249795881b329%3A0xdcc5df5b8bf62bd0!2sCAF%C3%89%20%26%20P%C3%82TISSERIE%20LE%20NORDET!5e0!3m2!1sfr!2sma!4v1786015941480!5m2!1sfr!2sma"
                className="h-full min-h-[420px] w-full"
                style={{ border: 0, filter: 'grayscale(0.4) invert(0.9) contrast(0.9)' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
