import { useState, useEffect } from 'react';
import {
  ChevronLeft, MapPin, Phone, Mail, Clock, Instagram, Facebook,
  Send, CheckCircle2, User, MessageSquare,
} from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { supabase } from '@/lib/supabase';
import { contactInfo } from '@/data';

/* ─── DATA ──────────────────────────────────────────────────────────────── */
const SUBJECTS = [
  'Réservation',
  'Événement privé',
  'Question générale',
  'Partenariat',
  'Autre',
];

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

/* ─── PAGE ───────────────────────────────────────────────────────────────── */
interface ContactPageProps {
  onBack: () => void;
  onReserve: () => void;
}

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactPage({ onBack, onReserve }: ContactPageProps) {
  useScrollReveal();

  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [sentName, setSentName] = useState('');

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    if (status !== 'idle') {
      const t = setTimeout(() => {
        document.querySelectorAll('.reveal:not(.revealed)').forEach((el) => el.classList.add('revealed'));
      }, 50);
      return () => clearTimeout(t);
    }
  }, [status]);

  const update = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name || !form.email || !form.message) {
      setStatus('error');
      setErrorMsg('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const { error } = await supabase
        .from('contact_messages')
        .insert({
          full_name: form.full_name,
          email: form.email,
          subject: form.subject || null,
          message: form.message,
        });

      if (error) throw error;

      setSentName(form.full_name);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Une erreur est survenue. Réessayez.');
    }
  };

  /* ── SUCCESS SCREEN ──────────────────────────────────────────────────── */
  if (status === 'success') {
    return (
      <div className="flex min-h-screen animate-fade-in items-center justify-center bg-noir px-6 py-20">
        <div className="reveal w-full max-w-lg text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-gold/30 bg-gold/10">
            <CheckCircle2 size={40} className="text-gold" />
          </div>
          <GoldDivider label="Message envoyé" />
          <h2 className="mt-6 font-heading text-4xl font-bold text-white sm:text-5xl">
            Merci, <span className="text-gold-gradient">{sentName.split(' ')[0]}</span>!
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-white/65">
            Votre message a bien été envoyé. Notre équipe vous répondra
            dans les plus brefs délais à l'adresse indiquée.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => {
                setStatus('idle');
                setForm({ full_name: '', email: '', subject: '', message: '' });
              }}
              className="btn-outline-gold rounded-md px-8 py-3.5 text-sm font-semibold"
            >
              Nouveau message
            </button>
            <button onClick={onBack} className="btn-gold rounded-md px-8 py-3.5 text-sm font-semibold">
              Retour à l'accueil
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── FORM PAGE ────────────────────────────────────────────────────────── */
  return (
    <div className="min-h-screen animate-fade-in bg-noir">

      {/* ── BANNER ─────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-noir-100">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.pexels.com/photos/15096291/pexels-photo-15096291.jpeg?auto=compress&cs=tinysrgb&w=1600')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/90 to-noir/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-noir/40 via-transparent to-noir/70" />

        <div className="relative z-10 flex min-h-[300px] flex-col justify-center px-8 py-20 sm:px-14 lg:px-20">
          <button onClick={onBack} className="reveal mb-6 flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-gold">
            <ChevronLeft size={16} /> Retour
          </button>
          <h1 className="reveal font-heading text-5xl font-bold tracking-wider text-white sm:text-6xl lg:text-7xl" style={{ transitionDelay: '0.1s' }}>
            CONTACT
          </h1>
          <div className="reveal mt-4 flex items-center gap-3" style={{ transitionDelay: '0.2s' }}>
            <div className="h-px w-16 bg-gold" />
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-gold">
              <circle cx="10" cy="5" r="2.2" /><circle cx="5" cy="11" r="2.2" />
              <circle cx="15" cy="11" r="2.2" /><circle cx="10" cy="17" r="2.2" />
              <circle cx="10" cy="11" r="1.3" />
            </svg>
            <div className="h-px w-16 bg-gold" />
          </div>
          <p className="reveal mt-5 max-w-md text-sm leading-relaxed text-white/60" style={{ transitionDelay: '0.3s' }}>
            Une question, un projet d'événement, une envie de visite ?
            <br />Écrivez-nous — nous adorons recevoir.
          </p>
        </div>
      </div>

      {/* ── CONTENT ───────────────────────────────────────────────────── */}
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-12">

          {/* ── FORM ───────────────────────────────────────────────────── */}
          <div className="reveal lg:col-span-3" style={{ transitionDelay: '0.05s' }}>
            <div className="rounded-3xl border border-white/8 bg-noir-50 p-8 shadow-soft sm:p-10">
              <div className="mb-8">
                <GoldDivider label="Écrivez-nous" />
                <h2 className="mt-5 font-heading text-3xl font-bold text-white sm:text-4xl">
                  Envoyez un <span className="text-gold-gradient">message</span>
                </h2>
                <p className="mt-3 text-sm text-white/55">
                  Les champs marqués d'un astérisque (*) sont obligatoires.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Name + Email */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-white/60">
                      <User size={12} className="text-gold/70" /> Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.full_name}
                      onChange={(e) => update('full_name', e.target.value)}
                      placeholder="Votre nom"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-white/60">
                      <Mail size={12} className="text-gold/70" /> Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      placeholder="vous@exemple.com"
                      className="form-input"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-white/60">
                    <MessageSquare size={12} className="text-gold/70" /> Sujet
                  </label>
                  <select
                    value={form.subject}
                    onChange={(e) => update('subject', e.target.value)}
                    className="form-input"
                  >
                    <option value="">Choisir un sujet...</option>
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-white/60">
                    <MessageSquare size={12} className="text-gold/70" /> Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    placeholder="Votre message..."
                    className="form-input resize-none"
                  />
                </div>

                {/* Error */}
                {status === 'error' && (
                  <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    {errorMsg}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-gold flex w-full items-center justify-center gap-2 rounded-md px-8 py-4 text-sm font-semibold uppercase tracking-widest disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'submitting' ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-noir border-t-transparent" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Envoyer le message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* ── SIDEBAR ─────────────────────────────────────────────────── */}
          <div className="lg:col-span-2">

            {/* Contact details */}
            <div className="reveal rounded-3xl border border-white/8 bg-noir-50 p-7" style={{ transitionDelay: '0.15s' }}>
              <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
                <MapPin size={14} /> Coordonnées
              </div>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10">
                    <MapPin size={18} className="text-gold" />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-white/50">Adresse</div>
                    <div className="mt-1 text-sm text-white/80">{contactInfo.address}</div>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10">
                    <Phone size={18} className="text-gold" />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-white/50">Téléphone</div>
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

            {/* Hours */}
            <div className="reveal mt-6 rounded-3xl border border-white/8 bg-noir-50 p-7" style={{ transitionDelay: '0.25s' }}>
              <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
                <Clock size={14} /> Horaires
              </div>
              <ul className="space-y-4">
                {contactInfo.hours.map((h) => (
                  <li key={h.day} className="flex items-center justify-between border-b border-white/5 pb-3 last:border-0 last:pb-0">
                    <span className="text-sm text-white/70">{h.day}</span>
                    <span className="text-sm font-medium text-white">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social + CTA */}
            <div className="reveal mt-6 rounded-3xl border border-white/8 bg-noir-50 p-7" style={{ transitionDelay: '0.35s' }}>
              <div className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/50">Suivez-nous</div>
              <div className="flex gap-3">
                <a href="#" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-gold hover:bg-gold hover:text-noir">
                  <Instagram size={18} />
                </a>
                <a href="#" aria-label="Facebook" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-gold hover:bg-gold hover:text-noir">
                  <Facebook size={18} />
                </a>
              </div>
              <button
                onClick={onReserve}
                className="btn-outline-gold mt-5 w-full rounded-md px-6 py-3 text-sm font-semibold"
              >
                Réserver une table
              </button>
            </div>
          </div>
        </div>

        {/* ── MAP ─────────────────────────────────────────────────────── */}
        <div className="reveal mt-10 overflow-hidden rounded-3xl border border-white/10 shadow-soft" style={{ transitionDelay: '0.1s' }}>
          <iframe
            title="Le Nordet — carte"
            src="https://www.google.com/maps?q=Rue+de+la+Paix+Paris&output=embed"
            className="h-[380px] w-full"
            style={{ border: 0, filter: 'grayscale(0.4) invert(0.9) contrast(0.9)' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
