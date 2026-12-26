import { useState } from 'react';
import { PageKey } from '../data/advisoryData';

interface PageHeroProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumb: string;
  imageSrc: string;
  imageAlt: string;
  onNavigate: (page: PageKey) => void;
}

export function PageHero({
  kicker,
  title,
  description,
  breadcrumb,
  imageSrc,
  imageAlt,
  onNavigate,
}: PageHeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative bg-navy text-white overflow-hidden">
      {!imgFailed && (
        <img
          src={imageSrc}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy-light/85" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-20 sm:pb-24 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-gold-light">{kicker}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight mt-2.5 leading-[1.1]">
            {title}
          </h1>
          <p className="text-slate-200 text-sm sm:text-base mt-3.5 max-w-xl leading-relaxed">
            {description}
          </p>
        </div>

        <nav
          aria-label="Fil d'Ariane"
          className="inline-flex items-center gap-2 text-sm text-slate-300 self-start sm:self-auto shrink-0"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-white transition-colors"
          >
            Accueil
          </button>
          <span aria-hidden="true" className="text-slate-500">
            /
          </span>
          <span className="text-gold-light font-medium">{breadcrumb}</span>
        </nav>
      </div>

      <div className="relative z-10 leading-none overflow-hidden -mb-px">
        <svg
          viewBox="0 0 1440 70"
          className="w-full h-9 sm:h-12 lg:h-14 block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,25 C360,80 1080,80 1440,25 L1440,70 L0,70 Z" fill="#FFFFFF" />
        </svg>
      </div>
    </section>
  );
}
