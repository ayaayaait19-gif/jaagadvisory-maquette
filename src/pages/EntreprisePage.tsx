import { Award, Check, Eye, MapPin, ShieldCheck, Target, TrendingUp, Users } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ASSETS, PageKey } from '../data/advisoryData';

interface EntreprisePageProps {
  onNavigate: (page: PageKey) => void;
  onOpenContact: (subject?: string) => void;
  onShowToast: (message: string) => void;
}

const companyValues = [
  {
    id: 'rigueur',
    title: 'Rigueur & Indépendance',
    description:
      'Des recommandations objectives fondées sur des modèles vérifiables, documentés et conformes aux standards prudentiels internationaux.',
    icon: 'shield' as const,
  },
  {
    id: 'proximite',
    title: 'Proximité & Pragmatisme',
    description:
      'Des équipes impliquées au quotidien aux côtés de vos directions techniques, financières et risques, orientées résultats opérationnels.',
    icon: 'users' as const,
  },
  {
    id: 'innovation',
    title: 'Excellence & Innovation',
    description:
      'Une veille réglementaire continue (IFRS 17, ACAPS, Solvabilité II) alliée à la maîtrise des technologies Data Science et IA.',
    icon: 'trending' as const,
  },
];

const keyFigures = [
  { value: '12+', label: "années d'expertise cumulée" },
  { value: '35+', label: 'missions réalisées' },
  { value: '6', label: 'parcours académiques' },
  { value: '24h', label: 'délai moyen de réponse' },
];

const keyMilestones = [
  {
    year: '2018',
    title: 'Fondation à Casablanca',
    description:
      'Création de JAAG Advisory avec une double spécialisation en actuariat Vie/Non-Vie et conseil réglementaire.',
  },
  {
    year: '2021',
    title: 'Développement de la suite logicielle',
    description:
      'Lancement de nos premiers modules d’automatisation pour la tarification, le provisionnement et la clôture IFRS 17.',
  },
  {
    year: '2024',
    title: 'Ouverture de l’Académie JAAG',
    description:
      'Structuration d’un catalogue dédié à la montée en compétences des actuaires, risk managers et analystes data.',
  },
  {
    year: '2026',
    title: 'Rayonnement régional',
    description:
      'Accompagnement d’assureurs, mutuelles et réassureurs au Maroc, en Afrique francophone et en Europe.',
  },
];

function ValueIcon({ type }: { type: 'shield' | 'users' | 'trending' }) {
  if (type === 'users') return <Users className="w-6 h-6" />;
  if (type === 'trending') return <TrendingUp className="w-6 h-6" />;
  return <ShieldCheck className="w-6 h-6" />;
}

export function EntreprisePage({
  onNavigate,
  onOpenContact,
  onShowToast,
}: EntreprisePageProps) {
  return (
    <div>
      {/* 1. Dark Curved Banner Hero */}
      <PageHero
        kicker="Qui sommes-nous"
        title="L’Entreprise JAAG Advisory"
        description="Cabinet indépendant basé à Casablanca Finance City, fondé par des actuaires et experts métiers dédiés au secteur de l’assurance et de la gestion des risques."
        breadcrumb="Entreprise"
        imageSrc={ASSETS.heroCasablanca}
        imageAlt="Bureaux JAAG Advisory à Casablanca"
        onNavigate={onNavigate}
      />

      {/* 2. Identité, Mission & Chiffres clés */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold-hover">
                Notre identité
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy mt-2 leading-[1.15]">
                Un partenaire indépendant au cœur de Casablanca Finance City
              </h2>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              JAAG Advisory accompagne les compagnies d’assurance, mutuelles, réassureurs et institutions financières dans leurs transformations les plus exigeantes. Notre approche repose sur un équilibre constant entre rigueur mathématique, maîtrise des réglementations locales et internationales, et transfert concret de compétences vers vos équipes.
            </p>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <MapPin className="w-4 h-4 text-gold-hover shrink-0" />
              <span>Casablanca Finance City, Maroc · Interventions Maroc, Afrique &amp; Europe</span>
            </div>

            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-slate-100">
              {keyFigures.map((fig) => (
                <div key={fig.label}>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-navy tabular-nums">
                    {fig.value}
                  </p>
                  <p className="text-xs text-slate-500 mt-1 leading-snug">
                    {fig.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200 bg-navy shadow-md">
              <img
                src={ASSETS.bannerExpertise}
                alt="Équipe dirigeante et consultants JAAG Advisory en réunion stratégique"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Nos Valeurs */}
      <section className="py-16 lg:py-24 bg-surface border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-hover">
              Nos engagements
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy mt-2">
              Des valeurs qui guident chaque mission
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              Trois principes structurants définissent notre relation avec les directions générales, techniques et financières.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7 items-stretch">
            {companyValues.map((val) => (
              <article
                key={val.id}
                className="card-lift bg-white rounded-2xl p-8 border border-slate-200 flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-soft border border-gold-border text-gold-hover flex items-center justify-center mb-5">
                  <ValueIcon type={val.icon} />
                </div>
                <h3 className="font-display text-xl font-bold text-navy mb-2.5">
                  {val.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {val.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Notre Parcours (Timeline) */}
      <section className="py-16 lg:py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-hover">
              Notre histoire
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy mt-2">
              Une croissance maîtrisée au service du secteur
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyMilestones.map((item) => (
              <article
                key={item.year}
                className="bg-surface rounded-2xl p-6 border border-slate-100 flex flex-col"
              >
                <p className="font-display text-2xl font-extrabold text-gold-hover tabular-nums">
                  {item.year}
                </p>
                <h3 className="font-display font-bold text-navy text-lg mt-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-2">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Notre Vision & Notre Mission */}
      <section className="py-16 lg:py-24 bg-surface border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-hover">
              Cap &amp; raison d’être
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy mt-2">
              Notre Vision &amp; Notre Mission
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              Une ambition claire pour transformer durablement les métiers de l’actuariat, du risque et de l’assurance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-7 items-stretch">
            {/* Notre Vision */}
            <article className="card-lift rounded-3xl bg-navy text-white p-8 sm:p-10 border border-navy-light flex flex-col justify-between shadow-lg">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-gold/40 text-gold-light flex items-center justify-center mb-6">
                  <Eye className="w-6 h-6" />
                </div>
                <p className="text-xs font-semibold tracking-[0.18em] text-gold-light">
                  Horizon stratégique
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-2">
                  Notre Vision
                </h3>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed mt-4">
                  Devenir le cabinet de référence en actuariat, gestion des risques et solutions logicielles pour le secteur de l’assurance au Maroc, en Afrique francophone et en Europe, en conjuguant indépendance, rigueur scientifique et innovation technologique.
                </p>
              </div>

              <ul className="mt-7 pt-6 border-t border-white/10 space-y-2.5 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                  <span>Anticiper les évolutions prudentielles et climatiques</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                  <span>Démocratiser l’IA explicable dans les métiers techniques</span>
                </li>
              </ul>
            </article>

            {/* Notre Mission */}
            <article className="card-lift rounded-3xl bg-white text-navy p-8 sm:p-10 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-gold-soft border border-gold-border text-gold-hover flex items-center justify-center mb-6">
                  <Target className="w-6 h-6" />
                </div>
                <p className="text-xs font-semibold tracking-[0.18em] text-gold-hover">
                  Engagement quotidien
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-navy mt-2">
                  Notre Mission
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4">
                  Accompagner les compagnies d’assurance, mutuelles et réassureurs de bout en bout — du diagnostic réglementaire jusqu’à l’industrialisation des outils et la formation des équipes — pour sécuriser leur solvabilité et renforcer leur performance durable.
                </p>
              </div>

              <ul className="mt-7 pt-6 border-t border-slate-100 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-gold-hover shrink-0 mt-0.5" />
                  <span>Fiabiliser les décisions tarifaires, financières et prudentielles</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-gold-hover shrink-0 mt-0.5" />
                  <span>Transférer durablement les compétences vers vos équipes internes</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 6. Carrières & Recrutement CTA Banner */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-navy via-navy-light to-navy p-10 sm:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 shadow-xl">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-gold-light">
                <Award className="w-4 h-4" />
                <span>CARRIÈRES &amp; TALENTS</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-2.5 leading-[1.15]">
                Envie de rejoindre JAAG Advisory ?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                Nous recrutons régulièrement des actuaires, risk managers, ingénieurs data et consultants confirmés à Casablanca.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('recrutement')}
                className="px-7 py-3.5 rounded-full bg-gold hover:bg-gold-hover text-navy font-bold text-sm sm:text-base transition-colors whitespace-nowrap"
              >
                Voir les opportunités →
              </button>
              <button
                type="button"
                onClick={() => onOpenContact('Candidature spontanée — JAAG Advisory')}
                className="px-7 py-3.5 rounded-full border border-white/25 hover:border-white/50 text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
              >
                Envoyer une candidature
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
