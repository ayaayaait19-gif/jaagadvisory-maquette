import { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  AdvisoryProduct,
  ASSETS,
  PageKey,
  ProductCategory,
  productFilterOptions,
  productsData,
} from '../data/advisoryData';

interface ProductsPageProps {
  onNavigate: (page: PageKey) => void;
  onSelectProduct: (product: AdvisoryProduct) => void;
  onOpenContact: (subject?: string) => void;
}

const deploymentPlans = [
  {
    id: 'essentiel',
    tier: 'ESSENTIEL',
    name: 'Starter Actuariel',
    description: 'Idéal pour démarrer rapidement sur un périmètre ciblé.',
    featured: false,
    features: [
      { label: '1 module au choix de la suite JAAG', included: true },
      { label: 'Déploiement Cloud sécurisé (SaaS)', included: true },
      { label: "Jusqu'à 5 utilisateurs", included: true },
      { label: 'Support technique standard (J+1)', included: true },
      { label: 'Intégration API sur mesure', included: false },
    ],
    ctaLabel: 'Demander un devis',
    ctaSubject: 'Devis — Plan Starter Actuariel (Essentiel)',
    buttonVariant: 'navy-outline' as const,
  },
  {
    id: 'croissance',
    tier: 'CROISSANCE',
    name: 'Suite Performance',
    description: 'La solution complète pour les directions techniques & risques.',
    featured: true,
    badge: 'RECOMMANDÉ',
    features: [
      { label: "Jusqu'à 3 modules intégrés", included: true },
      { label: 'Cloud dédié ou Hybride', included: true },
      { label: "Jusqu'à 25 utilisateurs", included: true },
      { label: 'Connecteurs ERP & API standards', included: true },
      { label: 'Formation des équipes incluse', included: true },
    ],
    ctaLabel: 'Demander une démo →',
    ctaSubject: 'Démonstration — Suite Performance (Croissance)',
    buttonVariant: 'gold-solid' as const,
  },
  {
    id: 'entreprise',
    tier: 'ENTREPRISE',
    name: 'Sur-Mesure Groupe',
    description: "Conçu pour les groupes d'assurance et mutuelles multi-entités.",
    featured: false,
    features: [
      { label: 'Accès illimité aux 6 modules', included: true },
      { label: 'On-Premise ou Cloud Souverain', included: true },
      { label: 'Utilisateurs illimités & multi-filiales', included: true },
      { label: 'Intégrations API & Data Lake sur mesure', included: true },
      { label: 'SLA 24/7 & Actuaire dédié', included: true },
    ],
    ctaLabel: "Contacter l'équipe",
    ctaSubject: 'Offre Sur-Mesure Groupe (Entreprise)',
    buttonVariant: 'gold-outline' as const,
  },
];

const comparisonRows: {
  feature: string;
  essentiel: string | boolean;
  croissance: string | boolean;
  entreprise: string | boolean;
  boldCroissance?: boolean;
  boldEntreprise?: boolean;
}[] = [
  {
    feature: 'Nombre de modules inclus',
    essentiel: '1 module',
    croissance: '3 modules',
    entreprise: '6 modules (Suite)',
    boldCroissance: true,
    boldEntreprise: true,
  },
  {
    feature: 'Hébergement',
    essentiel: 'Cloud SaaS',
    croissance: 'Cloud / Hybride',
    entreprise: 'On-Premise / Souverain',
  },
  {
    feature: 'Support & SLA',
    essentiel: 'J+1 (Email)',
    croissance: 'Prioritaire (4h)',
    entreprise: '24/7 Dédié',
    boldCroissance: true,
    boldEntreprise: true,
  },
  {
    feature: 'Audit & Accompagnement initial',
    essentiel: true,
    croissance: true,
    entreprise: true,
  },
  {
    feature: 'Conformité IFRS 17 / ACAPS',
    essentiel: 'Option',
    croissance: true,
    entreprise: true,
  },
];

function ComparisonCellValue({
  value,
  bold = false,
}: {
  value: string | boolean;
  bold?: boolean;
}) {
  if (typeof value === 'boolean') {
    return value ? (
      <span className="inline-flex items-center justify-center text-gold-hover" aria-label="Inclus">
        <Check className="w-4 h-4" strokeWidth={2.5} />
      </span>
    ) : (
      <span className="inline-flex items-center justify-center text-slate-400" aria-label="Non inclus">
        <Minus className="w-4 h-4" />
      </span>
    );
  }
  return (
    <span
      className={
        bold
          ? 'font-semibold text-navy'
          : value === 'Option'
            ? 'text-slate-400'
            : 'text-slate-600'
      }
    >
      {value}
    </span>
  );
}

export function ProductsPage({
  onNavigate,
  onSelectProduct,
  onOpenContact,
}: ProductsPageProps) {
  const [filter, setFilter] = useState<ProductCategory>('all');

  const filteredProducts =
    filter === 'all'
      ? productsData
      : productsData.filter((p) => p.category === filter);

  return (
    <div>
      <PageHero
        kicker="Suite logicielle"
        title="Nos Produits"
        description="Des plateformes modulaires conçues par nos actuaires et ingénieurs pour automatiser vos calculs, sécuriser vos clôtures et fiabiliser vos décisions."
        breadcrumb="Produits"
        imageSrc={ASSETS.bannerProducts}
        imageAlt="Plateforme logicielle JAAG Advisory sur ordinateur portable"
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs font-semibold tracking-[0.18em] text-gold-hover">
              Solutions métiers
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy mt-2">
              Outils industriels, gouvernance transparente
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              Déployables dans votre infrastructure cloud privée ou on-premise, nos solutions s’intègrent nativement à vos flux techniques, comptables et réglementaires.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 mb-12"
            role="tablist"
            aria-label="Filtrer les produits par domaine"
          >
            {productFilterOptions.map((opt) => {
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

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 gap-7">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="card-lift bg-white rounded-2xl border border-slate-200 p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-gold-hover">
                      {product.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{product.deployment}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-navy mt-3">
                    {product.name}
                  </h3>
                  <p className="text-sm font-medium text-slate-800 mt-1.5">
                    {product.tagline}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed mt-3">
                    {product.shortDesc}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-600">
                    <span className="font-semibold text-navy">Intégration : </span>
                    {product.integration}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="flex-1 sm:flex-none px-6 py-3 rounded-full bg-surface hover:bg-navy text-navy hover:text-white border border-slate-200 hover:border-navy font-semibold text-sm transition-colors whitespace-nowrap"
                  >
                    Découvrir la fiche →
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenContact(`Démonstration : ${product.name}`)}
                    className="px-5 py-3 text-sm font-semibold text-gold-hover hover:text-navy transition-colors whitespace-nowrap"
                  >
                    Demander une démo
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Comparez Nos Plans de Déploiement */}
      <section className="py-16 lg:py-24 bg-surface border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy">
              Comparez Nos Plans de Déploiement
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              Choisissez la formule adaptée à la taille de votre portefeuille et à vos objectifs de transformation.
            </p>
          </div>

          {/* 3 Plan Cards */}
          <div className="grid lg:grid-cols-3 gap-7 items-stretch">
            {deploymentPlans.map((plan) => (
              <article
                key={plan.id}
                className={`relative rounded-3xl p-8 sm:p-9 flex flex-col justify-between transition-transform duration-200 ${
                  plan.featured
                    ? 'bg-navy text-white border-2 border-gold shadow-xl'
                    : 'bg-white text-navy border border-slate-200'
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3.5 right-7 px-3.5 py-1 rounded-full bg-gold text-navy text-[11px] font-extrabold tracking-wider shadow-sm">
                    {plan.badge}
                  </span>
                )}

                <div>
                  <p
                    className={`text-xs font-bold tracking-[0.16em] ${
                      plan.featured ? 'text-gold-light' : 'text-slate-500'
                    }`}
                  >
                    {plan.tier}
                  </p>
                  <h3
                    className={`font-display text-2xl sm:text-[1.7rem] font-extrabold mt-2 ${
                      plan.featured ? 'text-white' : 'text-navy'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`text-sm mt-2.5 leading-relaxed ${
                      plan.featured ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {plan.description}
                  </p>

                  <ul className="mt-8 space-y-3.5 text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat.label} className="flex items-start gap-2.5">
                        {feat.included ? (
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              plan.featured ? 'text-gold-light' : 'text-gold-hover'
                            }`}
                            strokeWidth={2.5}
                          />
                        ) : (
                          <Minus className="w-4 h-4 shrink-0 mt-0.5 text-slate-400" />
                        )}
                        <span
                          className={
                            feat.included
                              ? plan.featured
                                ? 'text-slate-100'
                                : 'text-slate-700'
                              : 'text-slate-400'
                          }
                        >
                          {feat.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9">
                  <button
                    type="button"
                    onClick={() => onOpenContact(plan.ctaSubject)}
                    className={`w-full py-3.5 px-6 rounded-full font-bold text-sm transition-colors whitespace-nowrap ${
                      plan.buttonVariant === 'gold-solid'
                        ? 'bg-gold hover:bg-gold-hover text-navy shadow-md'
                        : plan.buttonVariant === 'gold-outline'
                          ? 'bg-white hover:bg-gold-soft text-navy border border-gold'
                          : 'bg-white hover:bg-surface text-navy border border-navy/40 hover:border-navy'
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Feature Comparison Table */}
          <div className="mt-14 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead>
                  <tr className="bg-navy text-white text-xs font-bold tracking-[0.12em]">
                    <th className="py-4 px-6">FONCTIONNALITÉ</th>
                    <th className="py-4 px-6 text-center">ESSENTIEL</th>
                    <th className="py-4 px-6 text-center text-gold-light">CROISSANCE</th>
                    <th className="py-4 px-6 text-center">ENTREPRISE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {comparisonRows.map((row) => (
                    <tr key={row.feature} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-4 px-6 font-semibold text-navy">{row.feature}</td>
                      <td className="py-4 px-6 text-center">
                        <ComparisonCellValue value={row.essentiel} />
                      </td>
                      <td className="py-4 px-6 text-center bg-gold-soft/40">
                        <ComparisonCellValue
                          value={row.croissance}
                          bold={row.boldCroissance}
                        />
                      </td>
                      <td className="py-4 px-6 text-center">
                        <ComparisonCellValue
                          value={row.entreprise}
                          bold={row.boldEntreprise}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Demo CTA Banner */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-navy via-navy-light to-navy p-10 sm:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 shadow-xl">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-gold-light">
                DÉMONSTRATION PERSONNALISÉE
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-2.5 leading-[1.15]">
                Prêt à moderniser vos outils actuariels ?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                Échangez avec nos experts à Casablanca pour une démonstration en direct sur vos propres cas d’usage.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => onOpenContact('Démonstration Produits')}
                className="px-7 py-3.5 rounded-full bg-gold hover:bg-gold-hover text-navy font-bold text-sm sm:text-base transition-colors whitespace-nowrap"
              >
                Demander une démo →
              </button>
              <button
                type="button"
                onClick={() => onNavigate('expertise')}
                className="px-7 py-3.5 rounded-full border border-white/25 hover:border-white/50 text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
              >
                Voir notre Expertise
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
