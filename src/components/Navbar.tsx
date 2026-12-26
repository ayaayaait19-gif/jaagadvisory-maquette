import { Menu, X } from 'lucide-react';
import { PageKey } from '../data/advisoryData';

interface NavbarProps {
  activePage: PageKey;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onNavigate: (page: PageKey, anchorId?: string) => void;
  onOpenContact: (subject?: string) => void;
  onShowToast: (message: string) => void;
}

const primaryNavItems: { key: PageKey; label: string; page: PageKey }[] = [
  { key: 'home', label: 'Accueil', page: 'home' },
  { key: 'expertise', label: 'Expertise', page: 'expertise' },
  { key: 'produits', label: 'Produits', page: 'produits' },
  { key: 'formation', label: 'Formation', page: 'formation' },
  { key: 'entreprise', label: 'Entreprise', page: 'entreprise' },
  { key: 'recrutement', label: 'Recrutement', page: 'recrutement' },
];

export function Navbar({
  activePage,
  mobileMenuOpen,
  onToggleMobileMenu,
  onNavigate,
  onOpenContact,
  onShowToast,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Official JAAG Advisory Logo */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-label="JAAG Advisory — Retour à l’accueil"
          className="flex items-center shrink-0 focus-visible:rounded-lg"
        >
          <img
            src="/assets/aistudio/image_01ab3e57.png"
            alt="JAAG Advisory"
            className="h-12 sm:h-13 w-auto object-contain"
          />
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
          aria-label="Navigation principale"
        >
          {primaryNavItems.map((item) => {
            const isActive = activePage === item.page;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onNavigate(item.page)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-navy ${
                  isActive ? 'text-navy font-semibold' : ''
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-gold"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
              activePage === 'contact'
                ? 'bg-gold text-navy'
                : 'bg-navy hover:bg-navy-light text-white'
            }`}
          >
            Contacter
          </button>

          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-navy hover:bg-surface transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 sm:px-6 pb-5 pt-3">
          <nav className="flex flex-col space-y-1 text-sm font-medium text-navy" aria-label="Menu mobile">
            {primaryNavItems.map((item) => {
              const isActive = activePage === item.page;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onNavigate(item.page)}
                  className={`text-left px-4 py-3 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-gold-soft text-navy font-semibold'
                      : 'text-slate-700 hover:bg-surface hover:text-navy'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="mt-2 px-4 py-3 rounded-full bg-gold hover:bg-gold-hover text-navy font-bold text-center transition-colors"
            >
              Contacter
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
