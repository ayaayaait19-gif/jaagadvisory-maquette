export type PageKey = 'home' | 'expertise' | 'produits' | 'formation' | 'entreprise' | 'recrutement' | 'contact';

export type JobOfferType = 'emploi' | 'stage';

export interface JobOffer {
  id: string;
  title: string;
  type: JobOfferType;
  department: string;
  location: string;
  contractInfo: string;
  description: string;
  profile: string;
  postedAt: string;
  isUserCreated?: boolean;
}

export interface CandidateApplication {
  id: string;
  offerId: string;
  offerTitle: string;
  fullName: string;
  email: string;
  phone: string;
  message: string;
  cvFileName: string;
  cvFileSize: string;
  submittedAt: string;
}

export type TrainingCategory = 'all' | 'actuariat' | 'conformite' | 'risques' | 'data';

export type ProductCategory = 'all' | 'conformite' | 'actuariat' | 'risques' | 'data';

export interface SyllabusModule {
  title: string;
  desc: string;
}

export interface TrainingCourse {
  id: string;
  title: string;
  category: Exclude<TrainingCategory, 'all'>;
  categoryLabel: string;
  duration: string;
  format: string;
  level: string;
  nextSession: string;
  shortDesc: string;
  objectives: string[];
  syllabus: SyllabusModule[];
  audience: string;
}

export interface AdvisoryProduct {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  deployment: string;
  integration: string;
  tagline: string;
  shortDesc: string;
  benefits: string[];
  capabilities: SyllabusModule[];
}

export interface ExpertiseArea {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface CaseStudy {
  sector: string;
  timeframe: string;
  metric: string;
  title: string;
  summary: string;
}

export interface TeamMember {
  name: string;
  role: string;
  specialty: string;
  bio: string;
  initials: string;
}

export interface InsuranceChallenge {
  id: string;
  title: string;
  question: string;
  icon: 'shield' | 'trending' | 'clock';
}

export interface ComprehensiveSolution {
  id: string;
  title: string;
  description: string;
  icon: 'shield' | 'trending' | 'users';
  highlighted?: boolean;
}

export interface ClientReview {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  context: string;
  rating: string;
}

export const ASSETS = {
  heroCasablanca: '/src/assets/images/hero_jaag_advisory_1798108157569.jpg',
  bannerFormation: '/src/assets/images/banner_formation_academy_1798108160523.jpg',
  bannerExpertise: '/src/assets/images/banner_expertise_consulting_1798108160609.jpg',
  bannerProducts: '/src/assets/images/banner_products_platform_1798108158112.jpg',
} as const;

export const CONTACT_EMAIL = 'contact@jaag-advisory.com';
export const RECRUITMENT_TOAST = 'Consultez nos offres à contact@jaag-advisory.com';

export const trainingsData: TrainingCourse[] = [
  {
    id: 'ifrs17-mastery',
    title: 'Maîtrise de la norme IFRS 17',
    category: 'conformite',
    categoryLabel: 'Conformité & IFRS 17',
    duration: '3 jours',
    format: 'Présentiel / Distanciel',
    level: 'Avancé',
    nextSession: '18 – 20 Jan. 2027',
    shortDesc:
      "Comprenez les mécanismes clés d'IFRS 17 (BBA, PAA, VFA), le calcul de la CSM et la réconciliation actuaire-comptable.",
    objectives: [
      'Maîtriser les 3 modèles de mesure : BBA, PAA et VFA',
      'Calculer et analyser le BEL, Risk Adjustment (RA) et la CSM',
      'Produire les états financiers et indicateurs P&L IFRS 17',
    ],
    syllabus: [
      {
        title: 'Module 1 — Principes & Périmètre',
        desc: 'Regroupement des contrats, cohortes annuelles et contrats onéreux.',
      },
      {
        title: 'Module 2 — Modèles de mesure',
        desc: 'Cas pratiques chiffrés sous BBA (Vie), PAA (Non-Vie) et VFA.',
      },
      {
        title: 'Module 3 — Clôture & Reporting',
        desc: "Écritures comptables, transitions et piste d'audit.",
      },
    ],
    audience:
      'Actuaires, directeurs financiers, contrôleurs de gestion, auditeurs et chefs de projet IFRS 17.',
  },
  {
    id: 'tarification-glm',
    title: 'Tarification Non-Vie & GLM',
    category: 'actuariat',
    categoryLabel: 'Actuariat',
    duration: '4 jours',
    format: 'Présentiel / Distanciel',
    level: 'Intermédiaire',
    nextSession: '02 – 05 Fév. 2027',
    shortDesc:
      'Construisez des modèles de tarification robustes en assurance Auto et MRH grâce aux modèles linéaires généralisés (GLM).',
    objectives: [
      'Structurer et nettoyer les bases fréquence et coût moyen',
      'Calibrer et valider des modèles GLM (Poisson, Gamma, Tweedie)',
      "Intégrer l'élasticité prix et les contraintes commerciales",
    ],
    syllabus: [
      {
        title: 'Module 1 — Données & Préparation',
        desc: 'Contrôle qualité, exposition au risque et traitement des sinistres graves.',
      },
      {
        title: 'Module 2 — Modélisation GLM',
        desc: 'Choix des lois, sélection des variables et tests statistiques.',
      },
      {
        title: 'Module 3 — Optimisation Tarifaire',
        desc: 'Zonage, crédibilité et mise en production de la grille.',
      },
    ],
    audience: 'Actuaires tarification, analystes techniques et responsables produits IARD.',
  },
  {
    id: 'solvabilite2',
    title: 'Solvabilité II & Modèle Interne',
    category: 'risques',
    categoryLabel: 'Gestion des Risques',
    duration: '3 jours',
    format: 'Présentiel',
    level: 'Avancé',
    nextSession: '16 – 18 Fév. 2027',
    shortDesc:
      "Approfondissez le calcul du SCR/MCR, la formule standard et les fondamentaux de conception d'un modèle interne.",
    objectives: [
      'Maîtriser les piliers quantitatifs et qualitatifs de Solvabilité II',
      'Calculer le SCR par module (Marché, Souscription, Contrepartie)',
      "Préparer les USP et évaluer la pertinence d'un modèle interne",
    ],
    syllabus: [
      {
        title: 'Module 1 — Bilan Économique',
        desc: 'Valorisation des actifs, Best Estimate et Marge de Risque.',
      },
      {
        title: 'Module 2 — Formule Standard & SCR',
        desc: 'Agrégation des risques, chocs et ajustements fiscaux.',
      },
      {
        title: 'Module 3 — Modèle Interne & Gouvernance',
        desc: 'Validation statistique, Use Test et documentation.',
      },
    ],
    audience:
      'Risk managers, actuaires prudentiels, directions financières et contrôle interne.',
  },
  {
    id: 'data-science-ia',
    title: "Data Science & IA appliquée à l'Assurance",
    category: 'data',
    categoryLabel: 'Data & IA',
    duration: '5 jours',
    format: 'Distanciel / Hybride',
    level: 'Intermédiaire',
    nextSession: '08 – 12 Mars 2027',
    shortDesc:
      "Déployez des algorithmes de Machine Learning (XGBoost, NLP) pour la rétention, la fraude et l'automatisation.",
    objectives: [
      'Appliquer Python et Scikit-Learn aux problématiques assurance',
      'Construire des modèles de churn et de détection de fraude',
      "Garantir l'explicabilité des modèles (SHAP) et la conformité CNDP",
    ],
    syllabus: [
      {
        title: 'Module 1 — Fondamentaux ML',
        desc: 'Feature engineering, validation croisée et gestion du déséquilibre.',
      },
      {
        title: 'Module 2 — Modèles Ensemblistes',
        desc: 'Random Forest, Gradient Boosting et comparaison avec GLM.',
      },
      {
        title: 'Module 3 — IA & Mise en Production',
        desc: 'NLP pour sinistres, explicabilité SHAP et monitoring de dérive.',
      },
    ],
    audience: 'Actuaires, data analysts, data scientists et chefs de projet innovation.',
  },
  {
    id: 'reserving-stochastique',
    title: 'Provisionnement Stochastique & Reserving',
    category: 'actuariat',
    categoryLabel: 'Actuariat',
    duration: '3 jours',
    format: 'Présentiel / Distanciel',
    level: 'Avancé',
    nextSession: '23 – 25 Mars 2027',
    shortDesc:
      "Évaluez l'incertitude de vos provisions techniques Non-Vie via Chain Ladder stochastique, Mack et Bootstrap.",
    objectives: [
      'Comparer les méthodes déterministes et stochastiques de reserving',
      'Quantifier la volatilité et le Risk Adjustment (IFRS 17)',
      'Automatiser les triangles de liquidation et le back-testing',
    ],
    syllabus: [
      {
        title: 'Module 1 — Triangles & Chain Ladder',
        desc: 'Hypothèses clés, traitement des valeurs aberrantes et tail factor.',
      },
      {
        title: 'Module 2 — Méthodes Stochastiques',
        desc: 'Modèle de Mack, Bootstrap ODP et distributions prédictives.',
      },
      {
        title: 'Module 3 — Applications Réglementaires',
        desc: 'Marge de risque, Best Estimate et sensibilités.',
      },
    ],
    audience: 'Actuaires provisionnement, réassureurs et auditeurs techniques.',
  },
  {
    id: 'gouvernance-orsa',
    title: 'Gouvernance des Risques & ORSA',
    category: 'risques',
    categoryLabel: 'Gestion des Risques',
    duration: '2 jours',
    format: 'Présentiel',
    level: 'Débutant / Intermédiaire',
    nextSession: '06 – 07 Avr. 2027',
    shortDesc:
      "Structurez le dispositif de gouvernance des risques, l'appétence au risque et le processus ORSA de bout en bout.",
    objectives: [
      'Définir la cartographie des risques et les indicateurs KRI',
      'Rédiger un rapport ORSA aligné avec les attentes du régulateur',
      'Intégrer les stress-tests dans la prise de décision du Conseil',
    ],
    syllabus: [
      {
        title: 'Module 1 — Cadre de Gouvernance',
        desc: 'Rôles des fonctions clés et culture du risque.',
      },
      {
        title: 'Module 2 — Processus ORSA',
        desc: 'Évaluation globale du besoin en solvabilité et scénarios adverses.',
      },
    ],
    audience:
      "Risk managers, membres du comité d'audit, responsables conformité et actuaires.",
  },
];

export const productsData: AdvisoryProduct[] = [
  {
    id: 'ifrs17-engine',
    name: 'JAAG IFRS 17 Ledger',
    category: 'conformite',
    categoryLabel: 'Conformité & IFRS 17',
    deployment: 'Cloud privé ou On-Premise',
    integration: 'API REST, ERP comptable, SQL',
    tagline: 'Moteur de calcul CSM, Risk Adjustment et réconciliation comptable automatisée.',
    shortDesc:
      "Industrialisez vos clôtures trimestrielles sous les modèles BBA, PAA et VFA avec une piste d'audit complète et des écritures prêtes pour votre ERP.",
    benefits: [
      'Réduction mesurée du temps de clôture actuaire-finance jusqu’à 45 %',
      'Traçabilité unitaire des hypothèses, cohortes annuelles et transitions',
      'Contrôles de cohérence automatisés entre flux techniques et grand livre',
    ],
    capabilities: [
      {
        title: 'Moteur Multi-Modèles',
        desc: 'Exécution native des approches BBA, PAA et VFA avec paramétrage métier sans code.',
      },
      {
        title: 'Réconciliation & Écritures',
        desc: "Génération automatique des schémas d'écritures comptables et tableaux de passage P&L.",
      },
      {
        title: 'Gouvernance & Audit',
        desc: 'Historisation des runs, comparaison de scénarios et export réglementaire sécurisé.',
      },
    ],
  },
  {
    id: 'acturisk-reserving',
    name: 'ActuRisk Reserve',
    category: 'actuariat',
    categoryLabel: 'Actuariat',
    deployment: 'SaaS sécurisé ou On-Premise',
    integration: 'Python, R, Excel, CSV',
    tagline: 'Automatisation des triangles de liquidation et provisionnement stochastique.',
    shortDesc:
      'Centralisez vos analyses Chain Ladder, Mack et Bootstrap dans un environnement collaboratif conçu pour les directions techniques IARD et réassurance.',
    benefits: [
      'Exécution reproductible sur des centaines de segments et de branches',
      'Quantification directe du Best Estimate et du Risk Adjustment',
      'Back-testing historique et alertes sur les dérives de cadence',
    ],
    capabilities: [
      {
        title: 'Bibliothèque Stochastique',
        desc: 'Méthodes Chain Ladder, Bornhuetter-Ferguson, Mack et Bootstrap ODP intégrées.',
      },
      {
        title: 'Workflow de Clôture',
        desc: 'Validation multi-niveaux entre analystes, actuaires signataires et audit externe.',
      },
    ],
  },
  {
    id: 'solva-orsa-suite',
    name: 'SolvaPilot ORSA',
    category: 'risques',
    categoryLabel: 'Gestion des Risques',
    deployment: 'Cloud souverain ou On-Premise',
    integration: 'Bases de données internes, BI',
    tagline: 'Pilotage continu du SCR, des stress-tests et de l’appétence au risque.',
    shortDesc:
      'Consolidez vos indicateurs prudentiels SBR / Solvabilité II, simulez vos scénarios adverses et structurez vos rapports ORSA à destination du Conseil.',
    benefits: [
      'Simulation rapide des chocs marché, souscription et contrepartie',
      'Suivi consolidé des KRI et des limites d’appétence au risque',
      'Génération structurée des annexes narratives pour le régulateur',
    ],
    capabilities: [
      {
        title: 'Calculateur SCR & Projections',
        desc: 'Agrégation modulaire, sensibilités multi-années et analyses d’allocation de capital.',
      },
      {
        title: 'Scénarios & Stress-Tests',
        desc: 'Scénarios macroéconomiques personnalisables et reverse stress-testing guidé.',
      },
    ],
  },
  {
    id: 'tarifai-studio',
    name: 'TarifLab Studio',
    category: 'data',
    categoryLabel: 'Data & IA',
    deployment: 'Conteneur Docker / Cloud privé',
    integration: 'Python, Scikit-Learn, API Tarification',
    tagline: 'Modélisation tarifaire hybride GLM et Machine Learning explicable.',
    shortDesc:
      "Comparez rigoureusement vos grilles GLM classiques aux modèles ensemblistes (XGBoost), contrôlez l'explicabilité SHAP et mesurez l'impact portefeuille avant déploiement.",
    benefits: [
      'Détection rapide des poches de sous-tarification et d’attrition client',
      'Explicabilité complète conforme aux exigences prudentielles et CNDP',
      'Simulation d’élasticité prix et de marge technique en temps réel',
    ],
    capabilities: [
      {
        title: 'Calibration & Benchmark',
        desc: 'Entraînement parallèle de lois Poisson, Gamma, Tweedie et Gradient Boosting.',
      },
      {
        title: 'Gouvernance des Modèles',
        desc: 'Suivi de la dérive des variables, documentation automatique et versionnement.',
      },
    ],
  },
];

export const expertiseAreas: ExpertiseArea[] = [
  {
    index: '01',
    title: 'Actuariat Vie & Non-Vie',
    subtitle: 'Tarification, provisionnement et réassurance',
    description:
      'Nous accompagnons les compagnies d’assurance, mutuelles et réassureurs dans la conception, la revue indépendante et l’optimisation de leurs équilibres techniques.',
    deliverables: [
      'Tarification IARD (Auto, MRH, Santé) et modélisation GLM',
      'Provisionnement déterministe et stochastique (Mack, Bootstrap)',
      'Optimisation des programmes de réassurance proportionnelle et non-proportionnelle',
    ],
  },
  {
    index: '02',
    title: 'Conformité & IFRS 17',
    subtitle: 'Convergence actuaire-comptable et clôtures',
    description:
      'Du diagnostic d’impact jusqu’à l’industrialisation des clôtures, nos équipes sécurisent la mise en œuvre opérationnelle des normes IFRS 17 et IFRS 9.',
    deliverables: [
      'Cadrage méthodologique BBA, PAA, VFA et politiques comptables',
      'Modélisation de la CSM, du Risk Adjustment et des transitions',
      'Audit indépendant, piste d’audit et accompagnement aux commissaires aux comptes',
    ],
  },
  {
    index: '03',
    title: 'Gestion des Risques & Solvabilité II',
    subtitle: 'Solvabilité Basée sur les Risques (SBR) & ORSA',
    description:
      'Nous renforçons le pilotage prudentiel et la gouvernance des risques pour aligner stratégie de croissance, rentabilité et exigence en capital.',
    deliverables: [
      'Calcul et validation SCR / MCR, USP et modèles internes',
      'Conception du dispositif ORSA, stress-tests et appétence au risque',
      'Cartographie des risques, contrôle interne et fonctions clés',
    ],
  },
  {
    index: '04',
    title: 'Data Science & IA Assurance',
    subtitle: 'Valorisation des données et automatisation métier',
    description:
      'Nous industrialisons des cas d’usage concrets en Machine Learning et NLP pour la souscription, la gestion sinistres, la lutte contre la fraude et la rétention.',
    deliverables: [
      'Détection de fraude sinistres et scoring d’attrition (churn)',
      'Automatisation documentaire et extraction NLP pour les gestions de sinistres',
      'Explicabilité des modèles (SHAP) et mise en conformité CNDP',
    ],
  },
];

export const impactStats = [
  { value: '12+', label: "années d'expertise cumulée", detail: 'Maroc, Afrique & Europe' },
  { value: '35+', label: 'missions réalisées', detail: 'Assureurs, mutuelles & réassureurs' },
  { value: '6', label: 'parcours académiques', detail: 'Catalogue 2026 – 2027' },
  { value: '45%', label: 'gain de temps de clôture', detail: 'Sur projets d’automatisation IFRS 17' },
];

export const caseStudies: CaseStudy[] = [
  {
    sector: 'Assureur Multi-Branches',
    timeframe: '14 mois',
    metric: '-45% de délai de clôture',
    title: 'Industrialisation du dispositif IFRS 17 (BBA & PAA)',
    summary:
      'Mise en place du moteur de calcul CSM, définition des schémas d’écritures et formation complète des équipes actuaire et comptabilité à Casablanca.',
  },
  {
    sector: 'Compagnie IARD',
    timeframe: '6 mois',
    metric: '+3,2 pts de ratio combiné',
    title: 'Refonte de la grille tarifaire Auto & MRH par GLM',
    summary:
      'Structuration des bases sinistres, calibration des modèles fréquence / coût moyen et déploiement d’un simulateur d’élasticité prix.',
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: 'Ali Goumar',
    role: 'Fondateur & Managing Partner',
    specialty: 'Actuariat, ERM / CERA & RegTech',
    bio: 'Actuaire diplômé ERM / CERA, ancien Chief Risk Officer (CRO) chez AXA Maroc et CIMA, avec une expérience en modélisation et gestion des risques au sein de groupes internationaux (Groupama).',
    initials: 'AG',
  },
  {
    name: 'Youssef Bennani',
    role: 'Co-Founder & Directeur Actuariel',
    specialty: 'Tarification, Reserving & Réassurance',
    bio: 'Pilote les missions de modélisation Vie & Non-Vie, provisionnement stochastique et revue indépendante de portefeuilles.',
    initials: 'YB',
  },
  {
    name: 'Salma Chraibi',
    role: 'Directrice Conseil & Risques',
    specialty: 'Solvabilité II, SBR & ORSA',
    bio: 'Accompagne les assureurs et mutuelles dans le renforcement de leur gouvernance des risques et de leur conformité réglementaire.',
    initials: 'SC',
  },
];

export const trainingFilterOptions: { key: TrainingCategory; label: string }[] = [
  { key: 'all', label: 'Toutes' },
  { key: 'actuariat', label: 'Actuariat' },
  { key: 'conformite', label: 'Conformité & IFRS 17' },
  { key: 'risques', label: 'Gestion des Risques' },
  { key: 'data', label: 'Data & IA' },
];

export const productFilterOptions: { key: ProductCategory; label: string }[] = [
  { key: 'all', label: 'Tous' },
  { key: 'conformite', label: 'Conformité & IFRS 17' },
  { key: 'actuariat', label: 'Actuariat' },
  { key: 'risques', label: 'Gestion des Risques' },
  { key: 'data', label: 'Data & IA' },
];

export const insuranceChallenges: InsuranceChallenge[] = [
  {
    id: 'risk-management',
    title: 'Gestion des risques :',
    question: 'Êtes-vous pleinement préparé face aux risques émergents ?',
    icon: 'shield',
  },
  {
    id: 'regulatory-compliance',
    title: 'Conformité réglementaire :',
    question: 'Répondez-vous aux dernières exigences IFRS 17 & ACAPS ?',
    icon: 'trending',
  },
  {
    id: 'operational-efficiency',
    title: 'Efficacité opérationnelle :',
    question: 'Optimisez-vous vos processus de tarification et de provisionnement ?',
    icon: 'clock',
  },
];

export const comprehensiveSolutions: ComprehensiveSolution[] = [
  {
    id: 'actuarial-consulting',
    title: 'Conseil Actuariel & Solutions Intelligentes',
    description:
      'Nos services actuariels vous aident à prendre des décisions éclairées et pilotées par la donnée.',
    icon: 'shield',
  },
  {
    id: 'insurance-strategy',
    title: 'Stratégie Assurance & Optimisation',
    description:
      'Nous concevons des stratégies pour renforcer la performance et maîtriser les risques efficacement.',
    icon: 'trending',
    highlighted: true,
  },
  {
    id: 'tailored-advisory',
    title: 'Accompagnement & Conseil Sur-Mesure',
    description:
      'Des conseils personnalisés pour soutenir vos objectifs, du cadrage à la mise en œuvre.',
    icon: 'users',
  },
];

export const clientReviews: ClientReview[] = [
  {
    id: 'rev-1',
    quote:
      'JAAG Advisory a profondément transformé notre approche de la gestion des risques. Leur expertise et leur exigence d’excellence en font un partenaire de confiance pour notre réussite.',
    author: 'Nadia El Fassi',
    role: 'Directrice Technique & Risques',
    company: 'Groupe Assurance Maroc',
    initials: 'NF',
    context: 'Gestion des Risques',
    rating: '5,0 / 5',
  },
  {
    id: 'rev-2',
    quote:
      'L’équipe JAAG Advisory a sécurisé notre passage en production IFRS 17 tout en réduisant nos délais de clôture trimestrielle de près de moitié.',
    author: 'Karim Tazi',
    role: 'Directeur Financier',
    company: 'Compagnie Multi-Branches',
    initials: 'KT',
    context: 'Projet IFRS 17',
    rating: '5,0 / 5',
  },
  {
    id: 'rev-3',
    quote:
      'La refonte de nos modèles GLM Auto et MRH a apporté une lecture claire de la rentabilité par segment et une amélioration immédiate du ratio combiné.',
    author: 'Hajar Mansouri',
    role: 'Directrice Technique IARD',
    company: 'Assureur Généraliste',
    initials: 'HM',
    context: 'Tarification Non-Vie',
    rating: '5,0 / 5',
  },
];

