import { useEffect, useState } from 'react';
import {
  ChevronLeft, CalendarDays, Clock, Users, User, Phone, Mail,
  PartyPopper, CheckCircle2, Sparkles, MapPin, Heart, Star,
} from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { supabase } from '@/lib/supabase';

/* ─── DATA ──────────────────────────────────────────────────────────────── */
const TIME_SLOTS = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00',
  '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00',
];

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8];

const OCCASIONS = [
  { value: 'birthday',  label: 'Anniversaire' },
  { value: 'business',  label: 'Repas d\'affaires' },
  { value: 'friends',   label: 'Entre amis' },
  { value: 'date',      label: 'Rendez-vous' },
  { value: 'other',     label: 'Autre' },
];

const PERKS = [
  { icon: Sparkles, title: 'Bienvenue attentif', desc: 'Une table préparée avec soin à votre arrivée.' },
  { icon: Heart,    title: 'Occasions spéciales', desc: 'Gâteaux et surprises pour vos moments uniques.' },
  { icon: Star,     title: 'Service soigné',      desc: 'Une équipe dédiée à votre confort tout au long.' },
];

const HOURS = [
  { day: 'Lundi — Vendredi', time: '07:00 — 22:00' },
  { day: 'Samedi — Dimanche', time: '08:00 — 23:00' },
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
interface ReservationPageProps {
  onBack: () => void;
}

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ReservationPage({ onBack }: ReservationPageProps) {
  useScrollReveal();

  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmation, setConfirmation] = useState<{ name: string; date: string; time: string; guests: number } | null>(null);

  const [form, setForm] = useState({
    full_name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: 2,
    occasion: '',
    special_requests: '',
  });

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (status !== 'idle') {
      const t = setTimeout(() => {
        document.querySelectorAll('.reveal:not(.revealed)').forEach((el) => el.classList.add('revealed'));
      }, 50);
      return () => clearTimeout(t);
    }
  }, [status]);

  const update = (field: keyof typeof form, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name || !form.phone || !form.date || !form.time) {
      setStatus('error');
      setErrorMsg('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const { data, error } = await supabase
        .from('reservations')
        .insert({
          full_name: form.full_name,
          phone: form.phone,
          email: form.email || null,
          date: form.date,
          time: form.time,
          guests: Number(form.guests),
          occasion: form.occasion || null,
          special_requests: form.special_requests || null,
        })
        .select()
        .maybeSingle();

      if (error) throw error;

      setConfirmation({
        name: form.full_name,
        date: form.date,
        time: form.time,
        guests: Number(form.guests),
      });
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Une erreur est survenue. Réessayez.');
    }
  };

  /* ── SUCCESS SCREEN ──────────────────────────────────────────────────── */
  if (status === 'success' && confirmation) {
    return (
      <div className="flex min-h-screen animate-fade-in items-center justify-center bg-noir px-6 py-20">
        <div className="reveal w-full max-w-lg text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-gold/30 bg-gold/10">
            <CheckCircle2 size={40} className="text-gold" />
          </div>
          <GoldDivider label="Demande envoyée" />
          <h2 className="mt-6 font-heading text-4xl font-bold text-white sm:text-5xl">
            Merci, <span className="text-gold-gradient">{confirmation.name.split(' ')[0]}</span>!
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-white/65">
            Votre demande de réservation a bien été enregistrée. Nous vous contacterons
            très prochainement pour confirmer votre table.
          </p>

          {/* Summary card */}
          <div className="glass mt-8 rounded-2xl p-6 text-left">
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
              <PartyPopper size={14} /> Récapitulatif
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-white/50">Date</div>
                <div className="mt-1 font-medium text-white">{confirmation.date}</div>
              </div>
              <div>
                <div className="text-white/50">Heure</div>
                <div className="mt-1 font-medium text-white">{confirmation.time}</div>
              </div>
              <div>
                <div className="text-white/50">Invités</div>
                <div className="mt-1 font-medium text-white">{confirmation.guests} personne(s)</div>
              </div>
              <div>
                <div className="text-white/50">Statut</div>
                <div className="mt-1 font-medium text-gold">En attente</div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => {
                setStatus('idle');
                setForm({ full_name: '', phone: '', email: '', date: '', time: '', guests: 2, occasion: '', special_requests: '' });
                setConfirmation(null);
              }}
              className="btn-outline-gold rounded-md px-8 py-3.5 text-sm font-semibold"
            >
              Nouvelle réservation
            </button>
            <button
              onClick={onBack}
              className="btn-gold rounded-md px-8 py-3.5 text-sm font-semibold"
            >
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
          style={{ backgroundImage: `url('https://images.pexels.com/photos/5864479/pexels-photo-5864479.jpeg?auto=compress&cs=tinysrgb&w=1600')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/90 to-noir/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-noir/40 via-transparent to-noir/70" />

        <div className="relative z-10 flex min-h-[300px] flex-col justify-center px-8 py-20 sm:px-14 lg:px-20">
          <button onClick={onBack} className="reveal mb-6 flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-gold">
            <ChevronLeft size={16} /> Retour
          </button>
          <h1 className="reveal font-heading text-5xl font-bold tracking-wider text-white sm:text-6xl lg:text-7xl" style={{ transitionDelay: '0.1s' }}>
            RÉSERVATION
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
            Réservez votre table en quelques instants.
            <br />Nous confirmerons votre demande par téléphone.
          </p>
        </div>
      </div>

      {/* ── CONTENT: split form + sidebar ─────────────────────────────── */}
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-12">

          {/* ── FORM ──────────────────────────────────────────────────── */}
          <div className="reveal lg:col-span-3" style={{ transitionDelay: '0.05s' }}>
            <div className="rounded-3xl border border-white/8 bg-noir-50 p-8 shadow-soft sm:p-10">
              <div className="mb-8">
                <GoldDivider label="Formulaire" />
                <h2 className="mt-5 font-heading text-3xl font-bold text-white sm:text-4xl">
                  Réservez votre <span className="text-gold-gradient">table</span>
                </h2>
                <p className="mt-3 text-sm text-white/55">
                  Les champs marqués d'un astérisque (*) sont obligatoires.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Name + Phone */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Nom complet *" icon={User}>
                    <input
                      type="text"
                      required
                      value={form.full_name}
                      onChange={(e) => update('full_name', e.target.value)}
                      placeholder="Votre nom"
                      className="form-input"
                    />
                  </Field>
                  <Field label="Téléphone *" icon={Phone}>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      placeholder="+212 ..."
                      className="form-input"
                    />
                  </Field>
                </div>

                {/* Email */}
                <Field label="Email" icon={Mail}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="vous@exemple.com"
                    className="form-input"
                  />
                </Field>

                {/* Date + Time */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Date *" icon={CalendarDays}>
                    <input
                      type="date"
                      required
                      min={today}
                      value={form.date}
                      onChange={(e) => update('date', e.target.value)}
                      className="form-input"
                    />
                  </Field>
                  <Field label="Heure *" icon={Clock}>
                    <select
                      required
                      value={form.time}
                      onChange={(e) => update('time', e.target.value)}
                      className="form-input"
                    >
                      <option value="">Choisir...</option>
                      {TIME_SLOTS.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                {/* Guests + Occasion */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Nombre de personnes *" icon={Users}>
                    <select
                      required
                      value={form.guests}
                      onChange={(e) => update('guests', Number(e.target.value))}
                      className="form-input"
                    >
                      {GUEST_OPTIONS.map((g) => (
                        <option key={g} value={g}>{g} {g > 1 ? 'personnes' : 'personne'}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Occasion" icon={PartyPopper}>
                    <select
                      value={form.occasion}
                      onChange={(e) => update('occasion', e.target.value)}
                      className="form-input"
                    >
                      <option value="">Aucune</option>
                      {OCCASIONS.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                {/* Special requests */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-widest text-white/60">
                    Demandes particulières
                  </label>
                  <textarea
                    rows={3}
                    value={form.special_requests}
                    onChange={(e) => update('special_requests', e.target.value)}
                    placeholder="Allergies, table près de la fenêtre, gâteau surprise..."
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
                      <CalendarDays size={17} />
                      Confirmer la réservation
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* ── SIDEBAR ───────────────────────────────────────────────── */}
          <div className="lg:col-span-2">

            {/* Hours card */}
            <div className="reveal rounded-3xl border border-white/8 bg-noir-50 p-7" style={{ transitionDelay: '0.15s' }}>
              <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
                <Clock size={14} /> Horaires d'ouverture
              </div>
              <ul className="space-y-4">
                {HOURS.map((h) => (
                  <li key={h.day} className="flex items-center justify-between border-b border-white/5 pb-3 last:border-0">
                    <span className="text-sm text-white/70">{h.day}</span>
                    <span className="font-heading text-sm font-semibold text-white">{h.time}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center gap-2 rounded-lg bg-gold/8 px-4 py-3 text-xs text-gold/80">
                <Sparkles size={14} className="shrink-0" />
                <span>Walk-ins bienvenus, réservation recommandée.</span>
              </div>
            </div>

            {/* Location card */}
            <div className="reveal mt-6 rounded-3xl border border-white/8 bg-noir-50 p-7" style={{ transitionDelay: '0.25s' }}>
              <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
                <MapPin size={14} /> Nous trouver
              </div>
              <p className="text-sm leading-relaxed text-white/70">
                Boulevard de la Corniche<br />
                Dakhla, Maroc
              </p>
              <p className="mt-3 text-sm text-white/55">
                Téléphone : <span className="font-medium text-gold">+212 5XX-XXXXXX</span>
              </p>
            </div>

            {/* Perks */}
            <div className="reveal mt-6 space-y-4" style={{ transitionDelay: '0.35s' }}>
              {PERKS.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4 rounded-2xl border border-white/8 bg-noir-50 p-5 transition-colors hover:border-gold/25">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold/20 bg-gold/8">
                    <Icon size={18} className="text-gold" />
                  </div>
                  <div>
                    <h4 className="font-heading text-sm font-semibold text-white">{title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-white/55">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── FIELD WRAPPER ──────────────────────────────────────────────────────── */
function Field({
  label, icon: Icon, children,
}: {
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-white/60">
        <Icon size={12} className="text-gold/70" />
        {label}
      </label>
      {children}
    </div>
  );
}
