import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ASSETS, CONTACT_EMAIL, PageKey } from '../data/advisoryData';

interface ContactPageProps {
  initialSubject?: string;
  onNavigate: (page: PageKey) => void;
  onSubmitted: (subject: string) => void;
}

const subjectPresets = [
  'Conseil & Actuariat',
  'Conformité IFRS 17 / ACAPS',
  'Démonstration Produits',
  'Formation & Académie JAAG',
  'Partenariat / Presse',
  'Autre demande',
];

export function ContactPage({
  initialSubject = '',
  onNavigate,
  onSubmitted,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(initialSubject || subjectPresets[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (initialSubject) {
      setSubject(initialSubject);
      setSent(false);
    }
  }, [initialSubject]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Veuillez renseigner votre nom complet.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Veuillez saisir une adresse e-mail professionnelle valide.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setError('Veuillez préciser votre besoin en quelques mots (10 caractères minimum).');
      return;
    }

    setError(null);
    setSent(true);
    onSubmitted(subject || 'Prise de contact');
    setName('');
    setEmail('');
    setCompany('');
    setPhone('');
    setMessage('');
  };

  return (
    <div>
      {/* 1. Dark Curved Banner Hero */}
      <PageHero
        kicker="Parlons de vos enjeux"
        title="Contactez JAAG Advisory"
        description="Notre équipe à Casablanca Finance City vous répond sous 24 heures ouvrées pour cadrer vos projets d’actuariat, conformité IFRS 17, risques, solutions logicielles ou formation."
        breadcrumb="Contact"
        imageSrc={ASSETS.heroCasablanca}
        imageAlt="Bureaux JAAG Advisory à Casablanca Finance City"
        onNavigate={onNavigate}
      />

      {/* 2. Contact Details + Form Split */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Coordinates & Quick Subjects */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold-hover">
                Nos coordonnées
              </p>
              <h2 className="font-display text-3xl font-extrabold text-navy mt-2 leading-tight">
                Un interlocuteur dédié dès votre premier échange
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                Que vous prépariez un chantier IFRS 17, une revue tarifaire ou une session de formation intra-entreprise, échangez directement avec nos experts métiers.
              </p>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl bg-surface p-5 border border-slate-100 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gold-soft border border-gold-border text-gold-hover flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display font-bold text-navy text-sm">Siège social</p>
                  <p className="text-sm text-slate-600 mt-0.5">
                    82 Angle Bd Abdelmoumen et Rue Soumaya, Étage 2, N° 4, Casablanca, Maroc
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-surface p-5 border border-slate-100 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gold-soft border border-gold-border text-gold-hover flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display font-bold text-navy text-sm">E-mail</p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-sm text-navy hover:text-gold-hover font-medium transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>

              <div className="rounded-2xl bg-surface p-5 border border-slate-100 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gold-soft border border-gold-border text-gold-hover flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display font-bold text-navy text-sm">Téléphone</p>
                  <a
                    href="tel:+212622729613"
                    className="text-sm text-navy hover:text-gold-hover font-medium tabular-nums transition-colors block"
                  >
                    +212 6 22 72 96 13
                  </a>
                  <a
                    href="tel:+33658225680"
                    className="text-sm text-navy hover:text-gold-hover font-medium tabular-nums transition-colors block mt-0.5"
                  >
                    +33 6 58 22 56 80
                  </a>
                </div>
              </div>

              <div className="rounded-2xl bg-surface p-5 border border-slate-100 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gold-soft border border-gold-border text-gold-hover flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display font-bold text-navy text-sm">Horaires d’ouverture</p>
                  <p className="text-sm text-slate-600 mt-0.5 tabular-nums">
                    Lundi – Vendredi · 08h30 – 18h00
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-xs font-semibold text-slate-500 mb-3">
                Sélection rapide de l’objet :
              </p>
              <div className="flex flex-wrap gap-2">
                {subjectPresets.slice(0, 4).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setSubject(preset);
                      setSent(false);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      subject === preset
                        ? 'bg-navy text-white border-navy'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-gold hover:bg-gold-soft'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
            {sent ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-gold-soft border border-gold-border text-gold-hover flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-navy">
                  Message envoyé avec succès
                </h3>
                <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                  Merci pour votre prise de contact. Un associé ou expert métier de JAAG Advisory vous répondra sous 24 heures ouvrées.
                </p>
                <div className="pt-3 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="px-6 py-3 rounded-full bg-navy hover:bg-navy-light text-white text-sm font-semibold transition-colors"
                  >
                    Envoyer un autre message
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="px-6 py-3 rounded-full border border-slate-200 hover:border-navy text-navy text-sm font-semibold transition-colors"
                  >
                    Retour à l’accueil
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="mb-2">
                  <p className="text-xs font-semibold tracking-[0.2em] text-gold-hover">
                    Formulaire de contact
                  </p>
                  <h3 className="font-display text-2xl font-bold text-navy mt-1">
                    Décrivez-nous votre besoin
                  </h3>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
                  >
                    {error}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cp-name"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      Nom complet *
                    </label>
                    <input
                      id="cp-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex. Nadia Alami"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cp-email"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      E-mail professionnel *
                    </label>
                    <input
                      id="cp-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="prenom@compagnie.ma"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cp-company"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      Organisation
                    </label>
                    <input
                      id="cp-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Nom de votre compagnie"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cp-phone"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      Téléphone
                    </label>
                    <input
                      id="cp-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+212 6 XX XX XX XX"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cp-subject"
                    className="block text-xs font-semibold text-navy mb-1.5"
                  >
                    Objet de la demande
                  </label>
                  <input
                    id="cp-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cp-message"
                    className="block text-xs font-semibold text-navy mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="cp-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Précisez vos enjeux, échéances ou le nombre de participants souhaités..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100">
                  <p className="text-xs text-slate-500">
                    Réponse garantie sous 24 heures ouvrées.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gold hover:bg-gold-hover text-navy font-bold text-sm transition-colors whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    Envoyer le message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 3. Casablanca Presence Banner */}
      <section className="py-16 bg-surface border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-gold-hover">
                Nous rencontrer
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-navy mt-2">
                Bureaux à Casablanca Finance City
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed max-w-xl">
                Nous accueillons vos directions techniques, financières et risques sur rendez-vous pour des ateliers de cadrage, démonstrations logicielles ou sessions de formation intra-entreprise.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('recrutement')}
                  className="px-6 py-2.5 rounded-full border border-slate-300 hover:border-navy text-navy text-sm font-semibold transition-colors"
                >
                  Espace Recrutement
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('formation')}
                  className="px-6 py-2.5 rounded-full border border-slate-300 hover:border-navy text-navy text-sm font-semibold transition-colors"
                >
                  Catalogue Formation
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 min-h-[240px] bg-navy overflow-hidden">
              <img
                src={ASSETS.heroCasablanca}
                alt="Vue de Casablanca Finance City"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
