import { Play } from 'lucide-react';
import { CONTACT_EMAIL, PageKey } from '../data/advisoryData';

interface FooterProps {
  onNavigate: (page: PageKey, anchorId?: string) => void;
  onOpenContact: (subject?: string) => void;
  onOpenVideo: () => void;
  onShowToast: (message: string) => void;
}

export function Footer({ onNavigate, onOpenContact, onOpenVideo, onShowToast }: FooterProps) {
  return (
    <footer className="relative bg-navy text-white">
      {/* Subtle Gold SVG Wave Divider */}
      <div className="leading-none overflow-hidden bg-white -mb-px">
        <svg
          viewBox="0 0 1440 60"
          className="w-full h-8 sm:h-11 lg:h-12 block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,34 C360,0 1080,68 1440,22 L1440,60 L0,60 Z" fill="#C59B38" />
          <path d="M0,42 C360,10 1080,74 1440,30 L1440,60 L0,60 Z" fill="#0B1F3A" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="JAAG Advisory — Retour à l’accueil"
              className="inline-flex items-center bg-white rounded-2xl px-3.5 py-2 shadow-sm hover:opacity-95 transition-opacity"
            >
              <img
                src="/assets/aistudio/image_01ab3e57.png"
                alt="JAAG Advisory"
                className="h-14 w-auto object-contain"
              />
            </button>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Cabinet indépendant spécialisé en actuariat, gestion des risques, conformité IFRS 17, Data &amp; IA, solutions logicielles et formation professionnelle pour le secteur de l’assurance.
            </p>
            <p className="text-xs text-slate-400">Casablanca, Maroc</p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="font-display font-bold text-white text-base mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="w-full flex justify-between hover:text-gold-light transition-colors"
                >
                  Accueil <span>›</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('expertise')}
                  className="w-full flex justify-between hover:text-gold-light transition-colors"
                >
                  Expertise <span>›</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('produits')}
                  className="w-full flex justify-between hover:text-gold-light transition-colors"
                >
                  Produits <span>›</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('formation')}
                  className="w-full flex justify-between hover:text-gold-light transition-colors"
                >
                  Formation <span>›</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('entreprise')}
                  className="w-full flex justify-between hover:text-gold-light transition-colors"
                >
                  Entreprise <span>›</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('recrutement')}
                  className="w-full flex justify-between hover:text-gold-light transition-colors"
                >
                  Recrutement <span>›</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="w-full flex justify-between hover:text-gold-light transition-colors"
                >
                  Contacter <span>›</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-white text-base mb-4">Contact</h4>
            <div className="space-y-2.5 text-sm text-slate-300">
              <p>
                <span className="text-slate-400">E-mail : </span>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-white hover:text-gold-light transition-colors underline underline-offset-4 decoration-white/25"
                >
                  {CONTACT_EMAIL}
                </button>
              </p>
              <p>
                <span className="text-slate-400">Siège : </span>
                82 Angle Bd Abdelmoumen et Rue Soumaya, Casablanca
              </p>
              <p>
                <span className="text-slate-400">Horaires : </span>
                Lun – Ven · 08h30 – 18h00
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenContact('Prise de rendez-vous')}
              className="mt-2 inline-flex items-center px-5 py-2.5 rounded-full bg-gold hover:bg-gold-hover text-navy text-sm font-bold transition-colors"
            >
              Échanger avec un expert →
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} JAAG Advisory. Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <p>Actuariat · Risques · IFRS 17 · Data &amp; Académie</p>
            <button
              type="button"
              onClick={onOpenVideo}
              className="inline-flex items-center gap-1.5 text-gold-light hover:text-white underline underline-offset-4 decoration-gold/50 transition-colors whitespace-nowrap"
            >
              <Play className="w-3 h-3 fill-current" />
              Vidéo explicative
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
