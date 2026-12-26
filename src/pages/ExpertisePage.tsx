import { Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  ASSETS,
  PageKey,
  teamMembers,
} from '../data/advisoryData';

interface ExpertisePageProps {
  onNavigate: (page: PageKey) => void;
  onOpenContact: (subject?: string) => void;
  onShowToast: (message: string) => void;
}

const keyCommitments = [
  'Flexibilité & adaptation rapide aux évolutions du marché',
  'Transfert de compétences & autonomie durable de vos équipes',
  'Amélioration continue & conformité réglementaire (IFRS 17, ACAPS)',
];

const processPillars = [
  {
    number: '01',
    title: 'Audit',
    description:
      'Diagnostic complet de vos portefeuilles, risques et processus réglementaires.',
  },
  {
    number: '02',
    title: 'Stratégie',
    description:
      'Modélisation actuarielle et feuille de route sur mesure orientée performance.',
  },
  {
    number: '03',
    title: 'Déploiement',
    description:
      'Mise en œuvre opérationnelle, formation et suivi continu de vos équipes.',
  },
];

const portraitThemes = [
  'from-[#1E2F47] via-[#13253E] to-[#0B1F3A]',
  'from-[#263242] via-[#1A2636] to-[#0E1826]',
  'from-[#2B3748] via-[#1D2B3E] to-[#0F1B2D]',
];

export function ExpertisePage({
  onNavigate,
  onOpenContact,
  onShowToast,
}: ExpertisePageProps) {
  return (
    <div>
      <PageHero
        kicker="Savoir-faire conseil"
        title="Nos Expertises"
        description="Un cabinet de conseil indépendant alliant rigueur mathématique, maîtrise réglementaire et accompagnement opérationnel."
        breadcrumb="Expertise"
        imageSrc={ASSETS.bannerExpertise}
        imageAlt="Équipe de consultants actuaires JAAG Advisory en réunion"
        onNavigate={onNavigate}
      />

      {/* 1. Un Cabinet de Conseil Fiable et Performant */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Overlapping dual photography collage */}
          <div className="lg:col-span-6 relative pb-12 sm:pb-20">
            <div className="w-[84%] sm:w-[78%] aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200 bg-navy shadow-md">
              <img
                src={ASSETS.bannerFormation}
                alt="Session de présentation et atelier stratégique JAAG Advisory"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="w-[78%] sm:w-[72%] aspect-[4/3] rounded-3xl overflow-hidden border-4 border-white bg-navy shadow-xl ml-auto -mt-20 sm:-mt-28 relative z-10">
              <img
                src={ASSETS.bannerExpertise}
                alt="Consultants JAAG Advisory collaborant sur les modèles actuariels"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Editorial text, checklist, phone, and CTAs */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-hover">
              Expertise actuarielle &amp; assurance
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-navy mt-3 leading-[1.12]">
              Un Cabinet de Conseil Fiable et Performant
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-5 leading-relaxed max-w-xl">
              JAAG Advisory accompagne les compagnies d’assurance, mutuelles et institutions financières à Casablanca et à l’international. Notre équipe conjugue rigueur mathématique, maîtrise réglementaire et vision métier pour sécuriser vos décisions stratégiques.
            </p>

            <ul className="mt-7 space-y-3.5">
              {keyCommitments.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-gold-soft border border-gold-border text-gold-hover flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-sm sm:text-base text-slate-700 leading-snug">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-7 text-sm sm:text-base text-slate-600">
              Une question ?{' '}
              <a
                href="tel:+212522000000"
                className="font-display font-bold text-gold-hover hover:text-navy transition-colors tabular-nums ml-1.5"
              >
                +212 5 22 00 00 00
              </a>
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenContact('Prise de rendez-vous')}
                className="px-7 py-3.5 rounded-xl bg-navy hover:bg-navy-light text-white font-semibold text-sm shadow-sm transition-colors whitespace-nowrap"
              >
                Prendre Rendez-vous
              </button>
              <button
                type="button"
                onClick={() => onNavigate('produits')}
                className="px-7 py-3.5 rounded-xl bg-white hover:bg-surface text-navy border border-slate-200 hover:border-slate-300 font-semibold text-sm transition-colors whitespace-nowrap"
              >
                Voir Nos Produits
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Nos Dirigeants & Experts (Dark navy patterned rounded block) */}
      <section id="our-people" className="py-10 lg:py-14 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-navy text-white overflow-hidden px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
            {/* Subtle geometric diamond pattern backdrop */}
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none"
            >
              <defs>
                <pattern
                  id="jaag-leadership-pattern"
                  width="64"
                  height="64"
                  patternUnits="userSpaceOnUse"
                >
                  <path d="M32 0L64 32L32 64L0 32Z" fill="#FFFFFF" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#jaag-leadership-pattern)" />
            </svg>

            <div className="relative z-10">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <p className="text-xs font-semibold tracking-[0.22em] text-gold-light">
                  Direction &amp; leadership
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-2.5">
                  Nos Dirigeants &amp; Experts
                </h2>
                <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                  Une équipe dirigeante expérimentée, alliant maîtrise actuarielle et vision stratégique.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-7">
                {teamMembers.map((member, index) => (
                  <article
                    key={member.name}
                    className="card-lift bg-white rounded-3xl overflow-hidden shadow-lg flex flex-col"
                  >
                    <div
                      className={`relative h-72 sm:h-80 bg-gradient-to-br ${portraitThemes[index % portraitThemes.length]} flex flex-col items-center justify-center p-6 text-center`}
                    >
                      <div className="w-28 h-28 rounded-full border-2 border-gold/60 bg-white/10 backdrop-blur-sm flex items-center justify-center">
                        <span className="font-display text-4xl font-bold text-white tracking-tight">
                          {member.initials}
                        </span>
                      </div>
                      <p className="text-xs text-slate-200/90 mt-5 max-w-[220px] leading-relaxed">
                        {member.specialty}
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          onShowToast(`Profil LinkedIn de ${member.name} — contact@jaag-advisory.com`)
                        }
                        aria-label={`Contacter ${member.name} sur LinkedIn`}
                        className="absolute bottom-4 right-4 w-10 h-10 rounded-lg bg-gold hover:bg-gold-hover text-navy font-display font-extrabold text-sm flex items-center justify-center shadow-md transition-colors"
                      >
                        in
                      </button>
                    </div>

                    <div className="bg-white px-6 py-6 text-center">
                      <h3 className="font-display text-xl font-bold text-navy">
                        {member.name}
                      </h3>
                      <p className="text-[11px] font-bold tracking-[0.12em] text-gold-hover mt-1.5 uppercase">
                        {member.role}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Accompagner Chaque Étape de Votre Parcours */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left rounded image */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] lg:aspect-[5/4] rounded-3xl overflow-hidden border border-slate-200 bg-navy shadow-md">
              <img
                src={ASSETS.heroCasablanca}
                alt="Salle de conseil JAAG Advisory à Casablanca"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right heading + 3 pillars + CTA */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-hover">
              Notre objectif
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy mt-2.5 leading-[1.14]">
              Accompagner Chaque Étape de Votre Parcours
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-4 leading-relaxed max-w-2xl">
              De l’analyse initiale jusqu’au déploiement opérationnel, nous structurons chaque intervention autour de trois piliers clairs pour garantir des résultats mesurables et pérennes.
            </p>

            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {processPillars.map((pillar) => (
                <article
                  key={pillar.number}
                  className="bg-surface rounded-2xl p-6 border border-slate-100 flex flex-col"
                >
                  <span className="w-10 h-10 rounded-xl bg-gold-soft border border-gold-border text-gold-hover font-display font-bold text-sm flex items-center justify-center tabular-nums mb-4">
                    {pillar.number}
                  </span>
                  <h3 className="font-display font-bold text-navy text-lg mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onOpenContact('Discuter de votre projet')}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gold hover:bg-gold-hover text-navy font-bold text-sm sm:text-base shadow-sm transition-colors whitespace-nowrap"
              >
                Discuter de votre projet →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
