import { useState } from 'react';
import { Award, Building2, Users } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  ASSETS,
  PageKey,
  TrainingCategory,
  TrainingCourse,
  trainingFilterOptions,
  trainingsData,
} from '../data/advisoryData';

interface FormationPageProps {
  onNavigate: (page: PageKey) => void;
  onSelectTraining: (training: TrainingCourse) => void;
  onOpenContact: (subject?: string) => void;
}

export function FormationPage({
  onNavigate,
  onSelectTraining,
  onOpenContact,
}: FormationPageProps) {
  const [filter, setFilter] = useState<TrainingCategory>('all');

  const filteredTrainings =
    filter === 'all'
      ? trainingsData
      : trainingsData.filter((t) => t.category === filter);

  return (
    <div>
      {/* 1. Dark Curved Banner Hero */}
      <PageHero
        kicker="Montée en compétences"
        title="Formation & Académie JAAG"
        description="Des programmes pratiques animés par nos actuaires et experts métiers pour renforcer durablement vos équipes assurance et risque."
        breadcrumb="Formation"
        imageSrc={ASSETS.bannerFormation}
        imageAlt="Formation et Académie JAAG Advisory"
        onNavigate={onNavigate}
      />

      {/* 2. Short Intro & Category Filter Buttons */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs font-semibold tracking-[0.18em] text-gold-hover">
              Catalogue 2026 – 2027
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy mt-2">
              Des Formations Orientées Terrain
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              Conçues pour les actuaires, risk managers et directions techniques, nos sessions allient rigueur théorique, études de cas réels du marché marocain et international, et exercices pratiques sous Python, R ou Excel.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-12"
            role="tablist"
            aria-label="Filtrer les formations par thématique"
          >
            {trainingFilterOptions.map((opt) => {
              const active = filter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(opt.key)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-navy text-white border-navy'
                      : 'bg-white text-navy border-slate-200 hover:border-gold hover:bg-gold-soft'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* 6 Training Course Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredTrainings.map((course) => (
              <article
                key={course.id}
                className="card-lift bg-white rounded-2xl border border-slate-200 p-7 flex flex-col"
              >
                <div className="flex items-center gap-2 text-xs mb-3.5">
                  <span className="font-semibold text-gold-hover">
                    {course.categoryLabel}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-slate-500">{course.level}</span>
                </div>

                <h3 className="font-display font-bold text-navy text-xl leading-snug mb-2">
                  {course.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
                  {course.shortDesc}
                </p>

                <div className="border-t border-slate-100 pt-4 mb-6 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center justify-between gap-2">
                    <span>
                      <span className="font-semibold text-navy">Durée : </span>
                      <span className="tabular-nums">{course.duration}</span>
                    </span>
                    <span className="text-right">{course.format}</span>
                  </div>
                  <div className="pt-1">
                    <span className="font-semibold text-navy">
                      Prochaine session :{' '}
                    </span>
                    <span className="text-gold-hover font-semibold tabular-nums">
                      {course.nextSession}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTraining(course)}
                  className="w-full py-3 rounded-full bg-surface hover:bg-navy text-navy hover:text-white border border-slate-200 hover:border-navy font-semibold text-sm transition-colors"
                >
                  Voir le programme →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Formats & Pédagogie Section */}
      <section className="py-16 lg:py-24 bg-surface border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold tracking-[0.18em] text-gold-hover">
              Approche Pédagogique
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy mt-2">
              Formats &amp; Pédagogie
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              Choisissez la modalité la plus adaptée à l’organisation et aux objectifs de vos équipes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            <article className="card-lift bg-white rounded-2xl p-8 border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-gold-soft border border-gold-border flex items-center justify-center text-gold-hover mb-5">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-navy text-lg mb-2.5">
                Inter-entreprises
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sessions planifiées à Casablanca et en distanciel réunissant des professionnels du secteur pour favoriser le partage d’expériences.
              </p>
            </article>

            <article className="card-lift bg-white rounded-2xl p-8 border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-gold-soft border border-gold-border flex items-center justify-center text-gold-hover mb-5">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-navy text-lg mb-2.5">
                Intra-entreprise sur-mesure
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Programmes entièrement personnalisés selon vos données, vos outils internes et votre calendrier dans vos locaux ou en ligne.
              </p>
            </article>

            <article className="card-lift bg-white rounded-2xl p-8 border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-gold-soft border border-gold-border flex items-center justify-center text-gold-hover mb-5">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-navy text-lg mb-2.5">
                Coaching &amp; Certification
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Accompagnement individuel ou en petit groupe avec attestation de réussite JAAG Advisory délivrée en fin de parcours.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Compact Custom Training CTA Banner */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-navy via-navy-light to-navy p-10 sm:p-12 text-center lg:text-left flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-gold-light">
                Académie Sur-Mesure
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-2">
                Besoin d’un programme sur mesure pour vos équipes ?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base mt-3">
                Co-construisons un parcours de formation adapté à vos enjeux techniques, réglementaires et opérationnels.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenContact('Demande de formation sur mesure')}
              className="shrink-0 px-8 py-3.5 rounded-full bg-gold hover:bg-gold-hover text-navy font-bold text-sm sm:text-base transition-colors whitespace-nowrap"
            >
              Contacter l’Académie →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
