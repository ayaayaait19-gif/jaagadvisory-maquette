import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  ASSETS,
  clientReviews,
  comprehensiveSolutions,
  impactStats,
  insuranceChallenges,
  PageKey,
} from '../data/advisoryData';

interface HomePageProps {
  onNavigate: (page: PageKey, anchorId?: string) => void;
  onOpenContact: (subject?: string) => void;
}

function ChallengeIcon({ type }: { type: 'shield' | 'trending' | 'clock' }) {
  if (type === 'trending') return <TrendingUp className="w-5 h-5" />;
  if (type === 'clock') return <Clock className="w-5 h-5" />;
  return <ShieldCheck className="w-5 h-5" />;
}

function SolutionIcon({ type }: { type: 'shield' | 'trending' | 'users' }) {
  if (type === 'trending') return <TrendingUp className="w-6 h-6" />;
  if (type === 'users') return <Users className="w-6 h-6" />;
  return <ShieldCheck className="w-6 h-6" />;
}

export function HomePage({ onNavigate, onOpenContact }: HomePageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [challengesImgFailed, setChallengesImgFailed] = useState(false);
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [reviewsPaused, setReviewsPaused] = useState(false);

  useEffect(() => {
    if (reviewsPaused) return;
    const timer = window.setInterval(() => {
      setActiveReviewIndex((prev) => (prev + 1) % clientReviews.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [reviewsPaused]);

  const activeReview = clientReviews[activeReviewIndex];

  const handlePrevReview = () => {
    setActiveReviewIndex(
      (prev) => (prev - 1 + clientReviews.length) % clientReviews.length,
    );
  };

  const handleNextReview = () => {
    setActiveReviewIndex((prev) => (prev + 1) % clientReviews.length);
  };

  return (
    <div>
      {/* 1. Hero Section — Full-bleed Casablanca executive atmosphere */}
      <section className="relative bg-navy text-white overflow-hidden">
        {!heroImgFailed && (
          <img
            src={ASSETS.heroCasablanca}
            alt="Salle de conseil JAAG Advisory surplombant Casablanca au crépuscule"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-right opacity-55"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/88 to-navy/45" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-light">
              Conseil · Solutions · Académie — Casablanca
            </p>
            <h1
              className="font-display font-extrabold text-white tracking-tight mt-4 leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)' }}
            >
              Maîtriser le risque et piloter la performance de l’assurance
            </h1>
            <p className="text-slate-200 text-base sm:text-lg mt-5 leading-relaxed max-w-xl">
              JAAG Advisory accompagne les assureurs, mutuelles et réassureurs dans leurs transformations actuarielles, réglementaires (IFRS 17, Solvabilité II) et Data &amp; IA.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenContact('Échange exploratoire')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold hover:bg-gold-hover text-navy font-bold text-sm sm:text-base transition-colors whitespace-nowrap"
              >
                Planifier un échange
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('expertise')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 hover:border-white/50 text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
              >
                Découvrir nos expertises
              </button>
            </div>
          </div>
        </div>

        {/* Full-width bottom curved transition */}
        <div className="relative z-10 leading-none overflow-hidden -mb-px">
          <svg
            viewBox="0 0 1440 60"
            className="w-full h-8 sm:h-11 lg:h-14 block"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0,20 C360,68 1080,68 1440,20 L1440,60 L0,60 Z" fill="#FFFFFF" />
          </svg>
        </div>
      </section>

      {/* 2. Key Impact Metrics Strip (Full-width row below hero) */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {impactStats.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className="font-display text-3xl sm:text-4xl font-extrabold text-navy tabular-nums">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold text-slate-800">{stat.label}</p>
                <p className="text-xs text-slate-500">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Partenaires / Ils nous font confiance */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy">
            Ils nous font confiance
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 max-w-2xl mx-auto leading-relaxed">
            Nous collaborons avec des acteurs de référence pour vous apporter des solutions actuarielles et de conseil d’excellence.
          </p>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-10 items-center justify-items-center">
            {[
              { name: 'AXA', src: '/assets/logos/axa.svg', className: 'h-11 sm:h-12' },
              { name: 'Allianz', src: '/assets/logos/allianz.svg', className: 'h-7 sm:h-8' },
              { name: 'Prudential', src: '/assets/logos/prudential.svg', className: 'h-10 sm:h-11' },
              { name: 'Groupama', src: '/assets/logos/groupama.svg', className: 'h-9 sm:h-10' },
              { name: 'CNA', src: '/assets/logos/cna.svg', className: 'h-7 sm:h-8' },
              { name: 'Sanlam', src: '/assets/logos/sanlam.svg', className: 'h-7 sm:h-8' },
            ].map((partner) => (
              <div
                key={partner.name}
                className="flex items-center justify-center h-14 px-2 opacity-90 hover:opacity-100 transition-opacity"
                title={partner.name}
              >
                <img
                  src={partner.src}
                  alt={`Logo ${partner.name}`}
                  referrerPolicy="no-referrer"
                  className={`${partner.className} w-auto max-w-[140px] object-contain`}
                />
              </div>
            ))}
          </div>

          <div className="mt-12">
            <button
              type="button"
              onClick={() => onNavigate('expertise')}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-gold hover:bg-gold-soft text-navy font-semibold text-sm transition-colors whitespace-nowrap"
            >
              Découvrir notre expertise
              <ArrowRight className="w-4 h-4 text-gold-hover" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Défis de l'assurance (Split 2-column section) */}
      <section className="py-20 lg:py-24 bg-surface border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy leading-[1.15]">
              Face aux défis majeurs de l’assurance ?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-4 leading-relaxed max-w-xl">
              Nous comprenons la complexité du secteur assurantiel. Voici les enjeux clés que nous avons identifiés et que nous aidons vos équipes à résoudre durablement.
            </p>

            <div className="mt-8 space-y-4">
              {insuranceChallenges.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-gold-soft border border-gold-border text-gold-hover flex items-center justify-center shrink-0">
                    <ChallengeIcon type={item.icon} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-navy text-base">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                      {item.question}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 relative flex flex-col justify-center">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-navy h-full min-h-[340px] lg:min-h-[460px]">
              {!challengesImgFailed && (
                <img
                  src={ASSETS.bannerExpertise}
                  alt="Équipe JAAG Advisory collaborant sur les enjeux actuariels et réglementaires"
                  referrerPolicy="no-referrer"
                  onError={() => setChallengesImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
            </div>

            <div className="sm:absolute sm:-bottom-5 sm:left-5 mt-4 sm:mt-0 bg-white rounded-2xl px-5 py-4 border border-slate-200 shadow-lg flex items-center gap-3.5 max-w-xs">
              <div className="w-10 h-10 rounded-xl bg-gold-soft border border-gold-border text-gold-hover flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display font-bold text-navy text-sm">
                  Votre solution commence ici
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Construisons ensemble un avenir plus maîtrisé.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Nos Solutions Complètes (3-column cards) */}
      <section className="py-20 lg:py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy">
              Nos Solutions Complètes
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              Chez JAAG Advisory, nous proposons une offre complète de conseil actuariel et assurance adaptée à vos besoins et créatrice de valeur durable.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7 items-stretch">
            {comprehensiveSolutions.map((solution) => (
              <article
                key={solution.id}
                className={`card-lift bg-white rounded-3xl p-8 text-center flex flex-col items-center justify-between border ${
                  solution.highlighted ? 'border-gold shadow-sm' : 'border-slate-200'
                }`}
              >
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-2xl bg-gold-soft border border-gold-border text-gold-hover flex items-center justify-center mb-6">
                    <SolutionIcon type={solution.icon} />
                  </div>
                  <h3 className="font-display font-bold text-navy text-xl leading-snug">
                    {solution.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-3 max-w-xs">
                    {solution.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => onOpenContact('Démarrer un projet avec JAAG Advisory')}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gold hover:bg-gold-hover text-navy font-bold text-sm sm:text-base transition-colors whitespace-nowrap"
            >
              Démarrer votre projet
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Avis Clients — Editorial Animated Testimonial Slider */}
      <section
        className="py-24 lg:py-28 bg-white border-t border-slate-100"
        onMouseEnter={() => setReviewsPaused(true)}
        onMouseLeave={() => setReviewsPaused(false)}
        onFocus={() => setReviewsPaused(true)}
        onBlur={() => setReviewsPaused(false)}
        aria-label="Témoignages clients"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Golden quote mark */}
          <div
            aria-hidden="true"
            className="font-serif text-6xl sm:text-7xl leading-none text-gold select-none mb-2"
          >
            “
          </div>

          {/* Animated active quote */}
          <div key={activeReview.id} className="testimonial-enter min-h-[250px] sm:min-h-[230px] flex flex-col justify-between">
            <blockquote className="font-display italic font-medium text-navy text-xl sm:text-2xl lg:text-[2rem] leading-[1.45] max-w-3xl mx-auto">
              “{activeReview.quote}”
            </blockquote>

            {/* Hairline divider + gold-ringed circular avatar */}
            <div className="mt-10 flex items-center justify-center gap-5 sm:gap-8">
              <span aria-hidden="true" className="h-px w-16 sm:w-28 bg-slate-200" />
              <div className="w-16 h-16 rounded-full p-0.5 bg-gold shadow-sm shrink-0">
                <div className="w-full h-full rounded-full bg-navy text-gold-light font-display font-bold text-base flex items-center justify-center border-2 border-white">
                  {activeReview.initials}
                </div>
              </div>
              <span aria-hidden="true" className="h-px w-16 sm:w-28 bg-slate-200" />
            </div>

            <div className="mt-4 space-y-0.5">
              <p className="font-display font-bold text-navy text-base">
                {activeReview.author}
              </p>
              <p className="text-xs sm:text-sm text-slate-500">
                {activeReview.role} — {activeReview.company}
              </p>
            </div>
          </div>

          {/* Subtle interactive slider controls */}
          <div className="mt-10 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={handlePrevReview}
              aria-label="Avis précédent"
              className="w-9 h-9 rounded-full border border-slate-200 hover:border-gold text-navy hover:text-gold-hover flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Sélectionner un avis">
              {clientReviews.map((review, idx) => {
                const isActive = idx === activeReviewIndex;
                return (
                  <button
                    key={review.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Voir l’avis de ${review.author}`}
                    onClick={() => setActiveReviewIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-7 bg-gold'
                        : 'w-2 bg-slate-200 hover:bg-slate-300'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNextReview}
              aria-label="Avis suivant"
              className="w-9 h-9 rounded-full border border-slate-200 hover:border-gold text-navy hover:text-gold-hover flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
