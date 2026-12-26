import { FormEvent, useEffect, useState } from 'react';
import { Check, CheckCircle2, X } from 'lucide-react';
import {
  AdvisoryProduct,
  CONTACT_EMAIL,
  TrainingCourse,
} from '../data/advisoryData';

interface TrainingModalProps {
  course: TrainingCourse | null;
  onClose: () => void;
  onEnroll: (course: TrainingCourse) => void;
}

export function TrainingModal({ course, onClose, onEnroll }: TrainingModalProps) {
  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-navy/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="training-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-navy text-white px-6 sm:px-8 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-gold-light">
              {course.categoryLabel}
            </p>
            <h3
              id="training-modal-title"
              className="font-display text-xl sm:text-2xl font-extrabold text-white mt-0.5"
            >
              {course.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le programme"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="bg-surface rounded-xl p-3 border border-slate-100">
              <p className="text-[11px] text-slate-500 font-medium">Durée</p>
              <p className="font-display font-bold text-navy text-xs sm:text-sm mt-1 tabular-nums">
                {course.duration}
              </p>
            </div>
            <div className="bg-surface rounded-xl p-3 border border-slate-100">
              <p className="text-[11px] text-slate-500 font-medium">Format</p>
              <p className="font-display font-bold text-navy text-xs sm:text-sm mt-1">
                {course.format}
              </p>
            </div>
            <div className="bg-surface rounded-xl p-3 border border-slate-100">
              <p className="text-[11px] text-slate-500 font-medium">Niveau</p>
              <p className="font-display font-bold text-navy text-xs sm:text-sm mt-1">
                {course.level}
              </p>
            </div>
            <div className="bg-gold-soft rounded-xl p-3 border border-gold-border">
              <p className="text-[11px] text-gold-hover font-semibold">
                Prochaine session
              </p>
              <p className="font-display font-bold text-navy text-xs sm:text-sm mt-1 tabular-nums">
                {course.nextSession}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-navy text-sm mb-2.5">
              Objectifs pédagogiques
            </h4>
            <ul className="space-y-2 text-sm text-slate-700">
              {course.objectives.map((objective) => (
                <li key={objective} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-gold-hover shrink-0 mt-0.5" />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-navy text-sm mb-2.5">
              Programme détaillé (Modules)
            </h4>
            <ul className="space-y-2.5">
              {course.syllabus.map((mod) => (
                <li
                  key={mod.title}
                  className="bg-surface px-4 py-3.5 rounded-xl border border-slate-100"
                >
                  <p className="font-display font-bold text-navy text-sm">
                    {mod.title}
                  </p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {mod.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <h4 className="font-display font-bold text-navy text-xs mb-1">
              Public cible
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {course.audience}
            </p>
          </div>

          <div className="flex flex-wrap justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-full border border-slate-200 text-slate-700 hover:bg-surface text-sm font-semibold transition-colors"
            >
              Fermer
            </button>
            <button
              type="button"
              onClick={() => onEnroll(course)}
              className="px-7 py-2.5 rounded-full bg-gold hover:bg-gold-hover text-navy font-bold text-sm transition-colors"
            >
              S’inscrire / Demander un devis →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProductModalProps {
  product: AdvisoryProduct | null;
  onClose: () => void;
  onRequestDemo: (product: AdvisoryProduct) => void;
}

export function ProductModal({ product, onClose, onRequestDemo }: ProductModalProps) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-navy/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-navy text-white px-6 sm:px-8 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-gold-light">
              {product.categoryLabel}
            </p>
            <h3
              id="product-modal-title"
              className="font-display text-xl sm:text-2xl font-extrabold text-white mt-0.5"
            >
              {product.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fiche produit"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {product.shortDesc}
          </p>

          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <div className="bg-surface rounded-xl p-3.5 border border-slate-100">
              <p className="text-[11px] text-slate-500 font-medium">Déploiement</p>
              <p className="font-display font-bold text-navy mt-1">
                {product.deployment}
              </p>
            </div>
            <div className="bg-surface rounded-xl p-3.5 border border-slate-100">
              <p className="text-[11px] text-slate-500 font-medium">Intégration</p>
              <p className="font-display font-bold text-navy mt-1">
                {product.integration}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-navy text-sm mb-2.5">
              Bénéfices clés
            </h4>
            <ul className="space-y-2 text-sm text-slate-700">
              {product.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-gold-hover shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-navy text-sm mb-2.5">
              Fonctionnalités principales
            </h4>
            <ul className="space-y-2.5">
              {product.capabilities.map((cap) => (
                <li
                  key={cap.title}
                  className="bg-surface px-4 py-3.5 rounded-xl border border-slate-100"
                >
                  <p className="font-display font-bold text-navy text-sm">
                    {cap.title}
                  </p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {cap.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-full border border-slate-200 text-slate-700 hover:bg-surface text-sm font-semibold transition-colors"
            >
              Fermer
            </button>
            <button
              type="button"
              onClick={() => onRequestDemo(product)}
              className="px-7 py-2.5 rounded-full bg-gold hover:bg-gold-hover text-navy font-bold text-sm transition-colors"
            >
              Demander une démo →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ContactModalProps {
  open: boolean;
  initialSubject: string;
  onClose: () => void;
  onSubmitted: (subject: string) => void;
}

export function ContactModal({
  open,
  initialSubject,
  onClose,
  onSubmitted,
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (open) {
      setSubject(initialSubject || 'Prise de contact');
      setError(null);
      setSent(false);
    }
  }, [open, initialSubject]);

  if (!open) return null;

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
    setMessage('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-navy/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-navy text-white px-6 sm:px-8 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-gold-light">
              JAAG Advisory · Casablanca
            </p>
            <h3
              id="contact-modal-title"
              className="font-display text-xl sm:text-2xl font-extrabold text-white mt-0.5"
            >
              Contacter nos équipes
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le formulaire de contact"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 max-h-[78vh] overflow-y-auto">
          {sent ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-gold-soft border border-gold-border flex items-center justify-center text-gold-hover">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="font-display text-xl font-bold text-navy">
                Demande enregistrée
              </h4>
              <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                Merci pour votre message. Un expert JAAG Advisory vous répondra sous 24 heures ouvrées. Vous pouvez aussi nous écrire directement à{' '}
                <span className="font-semibold text-navy">{CONTACT_EMAIL}</span>.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-7 py-2.5 rounded-full bg-navy hover:bg-navy-light text-white font-semibold text-sm transition-colors"
              >
                Fermer
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-navy mb-1.5"
                  >
                    Nom complet *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex. Nadia Alami"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-navy mb-1.5"
                  >
                    E-mail professionnel *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="prenom@compagnie.ma"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-semibold text-navy mb-1.5"
                  >
                    Organisation
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Nom de votre compagnie"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-navy mb-1.5"
                  >
                    Objet
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-navy mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Précisez vos enjeux, le nombre de participants souhaités ou vos échéances..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none resize-none"
                />
              </div>

              <p className="text-xs text-slate-500">
                Ou écrivez-nous directement à{' '}
                <span className="font-semibold text-navy">{CONTACT_EMAIL}</span>.
              </p>

              <div className="flex flex-wrap justify-end gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full border border-slate-200 text-slate-700 hover:bg-surface text-sm font-semibold transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-full bg-gold hover:bg-gold-hover text-navy font-bold text-sm transition-colors"
                >
                  Envoyer la demande →
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
