import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  FileText,
  GraduationCap,
  Inbox,
  MapPin,
  Plus,
  Send,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  ASSETS,
  CandidateApplication,
  CONTACT_EMAIL,
  JobOffer,
  JobOfferType,
  PageKey,
} from '../data/advisoryData';

interface RecrutementPageProps {
  onNavigate: (page: PageKey) => void;
  onShowToast: (message: string) => void;
}

const OFFERS_STORAGE_KEY = 'jaag_job_offers_v1';
const APPS_STORAGE_KEY = 'jaag_applications_v1';

const initialOffers: JobOffer[] = [
  {
    id: 'offer-actuaire-iard',
    title: 'Actuaire Senior Non-Vie (Tarification & Reserving)',
    type: 'emploi',
    department: 'Actuariat',
    location: 'Casablanca / Hybride',
    contractInfo: 'CDI · 4 à 6 ans d’expérience',
    description:
      'Vous pilotez des missions de tarification GLM, de provisionnement stochastique (Mack, Bootstrap) et de revue technique auprès des directions IARD au Maroc et à l’international.',
    profile: 'Formation Actuaire / Ingénieur statisticien, maîtrise de R ou Python et Excel VBA.',
    postedAt: '22 Déc. 2026',
  },
  {
    id: 'offer-ifrs17-consultant',
    title: 'Consultant Conformité IFRS 17 & Risques',
    type: 'emploi',
    department: 'IFRS 17 & Finance',
    location: 'Casablanca',
    contractInfo: 'CDI · 2 à 5 ans d’expérience',
    description:
      'Au sein de notre équipe prudentielle, vous accompagnez les assureurs dans l’industrialisation des clôtures IFRS 17 (BBA, PAA, VFA), le calcul de la CSM et les travaux ORSA / SBR.',
    profile: 'Profil Finance, Actuariat ou Audit assurance, rigueur analytique et aisance relationnelle.',
    postedAt: '19 Déc. 2026',
  },
  {
    id: 'offer-stage-data-ia',
    title: 'Stage PFE — Data Science & IA appliquée à l’Assurance',
    type: 'stage',
    department: 'Data & IA',
    location: 'Casablanca Finance City',
    contractInfo: 'Stage PFE · 6 mois',
    description:
      'Vous contribuez au développement de modèles de détection de fraude sinistres, d’explicabilité SHAP et d’automatisation NLP intégrés à notre suite TarifLab Studio.',
    profile: 'Étudiant(e) en dernière année d’école d’ingénieurs ou Master Data Science / Actuariat.',
    postedAt: '15 Déc. 2026',
  },
];

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} Mo`;
}

function formatTodayFr(): string {
  return new Date().toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function RecrutementPage({
  onNavigate,
  onShowToast,
}: RecrutementPageProps) {
  const [activeSpace, setActiveSpace] = useState<'candidats' | 'entreprise'>('candidats');
  const [offerFilter, setOfferFilter] = useState<'all' | JobOfferType>('all');

  const [offers, setOffers] = useState<JobOffer[]>(() =>
    readStored<JobOffer[]>(OFFERS_STORAGE_KEY, initialOffers),
  );
  const [applications, setApplications] = useState<CandidateApplication[]>(() =>
    readStored<CandidateApplication[]>(APPS_STORAGE_KEY, []),
  );

  // In-memory Blob URLs for CVs uploaded during this session
  const cvUrlsRef = useRef<Map<string, string>>(new Map());
  const applySectionRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Company offer form state
  const [offerTitle, setOfferTitle] = useState('');
  const [offerType, setOfferType] = useState<JobOfferType>('emploi');
  const [offerDepartment, setOfferDepartment] = useState('Actuariat');
  const [offerLocation, setOfferLocation] = useState('Casablanca');
  const [offerContractInfo, setOfferContractInfo] = useState('');
  const [offerDescription, setOfferDescription] = useState('');
  const [offerProfile, setOfferProfile] = useState('');
  const [offerError, setOfferError] = useState<string | null>(null);

  // Candidate application form state
  const [selectedOfferId, setSelectedOfferId] = useState<string>('spontanee');
  const [candName, setCandName] = useState('');
  const [candEmail, setCandEmail] = useState('');
  const [candPhone, setCandPhone] = useState('');
  const [candMessage, setCandMessage] = useState('');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [candError, setCandError] = useState<string | null>(null);
  const [candSent, setCandSent] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(OFFERS_STORAGE_KEY, JSON.stringify(offers));
    } catch {
      // ignore storage quota errors
    }
  }, [offers]);

  useEffect(() => {
    try {
      window.localStorage.setItem(APPS_STORAGE_KEY, JSON.stringify(applications));
    } catch {
      // ignore storage quota errors
    }
  }, [applications]);

  useEffect(() => {
    const urls = cvUrlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const filteredOffers =
    offerFilter === 'all'
      ? offers
      : offers.filter((o) => o.type === offerFilter);

  const handleApplyToOffer = (offer: JobOffer) => {
    setActiveSpace('candidats');
    setSelectedOfferId(offer.id);
    setCandSent(false);
    setCandError(null);
    window.setTimeout(() => {
      applySectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handlePublishOffer = (e: FormEvent) => {
    e.preventDefault();
    const title = offerTitle.trim();
    const desc = offerDescription.trim();
    if (title.length < 4) {
      setOfferError('Veuillez saisir un intitulé de poste clair (4 caractères minimum).');
      return;
    }
    if (desc.length < 15) {
      setOfferError('Veuillez décrire brièvement les missions (15 caractères minimum).');
      return;
    }

    const newOffer: JobOffer = {
      id: `offer-${Date.now()}`,
      title,
      type: offerType,
      department: offerDepartment,
      location: offerLocation.trim() || 'Casablanca',
      contractInfo:
        offerContractInfo.trim() ||
        (offerType === 'stage' ? 'Stage · 4 à 6 mois' : 'CDI · Temps plein'),
      description: desc,
      profile:
        offerProfile.trim() ||
        'Esprit analytique, rigueur et intérêt pour le secteur de l’assurance.',
      postedAt: formatTodayFr(),
      isUserCreated: true,
    };

    setOffers((prev) => [newOffer, ...prev]);
    setOfferTitle('');
    setOfferContractInfo('');
    setOfferDescription('');
    setOfferProfile('');
    setOfferError(null);
    onShowToast(
      `Offre ${newOffer.type === 'stage' ? 'de stage' : 'd’emploi'} publiée : ${newOffer.title}`,
    );
  };

  const handleDeleteOffer = (offerId: string) => {
    setOffers((prev) => prev.filter((o) => o.id !== offerId));
    if (selectedOfferId === offerId) setSelectedOfferId('spontanee');
    onShowToast('Offre retirée de la liste.');
  };

  const handleCvChange = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const file = fileList[0];
    const allowedExt = /\.(pdf|doc|docx)$/i;
    if (!allowedExt.test(file.name)) {
      setCandError('Format accepté : PDF, DOC ou DOCX uniquement.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setCandError('Le fichier CV ne doit pas dépasser 10 Mo.');
      return;
    }
    setCandError(null);
    setCvFile(file);
  };

  const handleSubmitApplication = (e: FormEvent) => {
    e.preventDefault();
    const name = candName.trim();
    const email = candEmail.trim();
    if (!name) {
      setCandError('Veuillez renseigner votre nom complet.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setCandError('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    if (!cvFile) {
      setCandError('Veuillez joindre votre CV (PDF, DOC ou DOCX).');
      return;
    }

    const offerObj = offers.find((o) => o.id === selectedOfferId);
    const appId = `app-${Date.now()}`;
    const objectUrl = URL.createObjectURL(cvFile);
    cvUrlsRef.current.set(appId, objectUrl);

    const newApp: CandidateApplication = {
      id: appId,
      offerId: offerObj ? offerObj.id : 'spontanee',
      offerTitle: offerObj ? offerObj.title : 'Candidature spontanée',
      fullName: name,
      email,
      phone: candPhone.trim() || 'Non renseigné',
      message: candMessage.trim() || '—',
      cvFileName: cvFile.name,
      cvFileSize: formatFileSize(cvFile.size),
      submittedAt: formatTodayFr(),
    };

    setApplications((prev) => [newApp, ...prev]);
    setCandError(null);
    setCandSent(true);
    setCandName('');
    setCandEmail('');
    setCandPhone('');
    setCandMessage('');
    setCvFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    onShowToast(`Candidature envoyée avec succès pour : ${newApp.offerTitle}`);
  };

  const employmentCount = offers.filter((o) => o.type === 'emploi').length;
  const internshipCount = offers.filter((o) => o.type === 'stage').length;

  return (
    <div>
      {/* 1. Dark Curved Banner Hero */}
      <PageHero
        kicker="Carrières & talents"
        title="Recrutement"
        description="Rejoignez un cabinet indépendant à Casablanca Finance City ou publiez vos opportunités d’emploi et de stage pour attirer les meilleurs profils actuariels et data."
        breadcrumb="Recrutement"
        imageSrc={ASSETS.bannerFormation}
        imageAlt="Espace Recrutement JAAG Advisory"
        onNavigate={onNavigate}
      />

      {/* 2. Key Switcher: Espace Candidats | Espace Entreprise */}
      <section className="py-10 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
            <span>
              <strong className="font-display text-navy text-lg tabular-nums mr-1.5">
                {employmentCount}
              </strong>
              offre{employmentCount > 1 ? 's' : ''} d’emploi
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>
              <strong className="font-display text-navy text-lg tabular-nums mr-1.5">
                {internshipCount}
              </strong>
              offre{internshipCount > 1 ? 's' : ''} de stage
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>
              <strong className="font-display text-navy text-lg tabular-nums mr-1.5">
                {applications.length}
              </strong>
              candidature{applications.length > 1 ? 's' : ''} reçue{applications.length > 1 ? 's' : ''}
            </span>
          </div>

          <div
            className="inline-flex p-1 rounded-full bg-surface border border-slate-200 self-start md:self-auto"
            role="tablist"
            aria-label="Choisir votre espace recrutement"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeSpace === 'candidats'}
              onClick={() => setActiveSpace('candidats')}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                activeSpace === 'candidats'
                  ? 'bg-navy text-white shadow-sm'
                  : 'text-slate-600 hover:text-navy'
              }`}
            >
              Espace Candidats (Postuler &amp; CV)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeSpace === 'entreprise'}
              onClick={() => setActiveSpace('entreprise')}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                activeSpace === 'entreprise'
                  ? 'bg-navy text-white shadow-sm'
                  : 'text-slate-600 hover:text-navy'
              }`}
            >
              Espace Entreprise (Publier)
            </button>
          </div>
        </div>
      </section>

      {/* ==================== ESPACE CANDIDATS ==================== */}
      {activeSpace === 'candidats' && (
        <>
          {/* Open Offers List */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-gold-hover">
                    Opportunités ouvertes
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy mt-2">
                    Nos Offres d’Emploi &amp; Stages
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filtrer par type d’offre">
                  {(
                    [
                      { key: 'all', label: 'Toutes' },
                      { key: 'emploi', label: 'Emploi' },
                      { key: 'stage', label: 'Stage' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      role="tab"
                      aria-selected={offerFilter === opt.key}
                      onClick={() => setOfferFilter(opt.key)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border whitespace-nowrap transition-colors ${
                        offerFilter === opt.key
                          ? 'bg-navy text-white border-navy'
                          : 'bg-white text-navy border-slate-200 hover:border-gold hover:bg-gold-soft'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredOffers.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-surface p-10 text-center">
                  <p className="text-sm text-slate-600">
                    Aucune offre publiée dans cette catégorie pour le moment. Vous pouvez envoyer une candidature spontanée ci-dessous.
                  </p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredOffers.map((offer) => (
                    <article
                      key={offer.id}
                      className="card-lift bg-white rounded-2xl border border-slate-200 p-7 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs mb-3.5">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-gold-hover">
                            {offer.type === 'stage' ? (
                              <GraduationCap className="w-3.5 h-3.5" />
                            ) : (
                              <Briefcase className="w-3.5 h-3.5" />
                            )}
                            {offer.type === 'stage' ? 'Stage' : 'Emploi'}
                          </span>
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                          <span className="text-slate-500">{offer.department}</span>
                        </div>

                        <h3 className="font-display text-xl font-bold text-navy leading-snug">
                          {offer.title}
                        </h3>

                        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {offer.location}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{offer.contractInfo}</span>
                        </div>

                        <p className="text-sm text-slate-600 leading-relaxed mt-4">
                          {offer.description}
                        </p>

                        <p className="text-xs text-slate-500 mt-4 pt-3.5 border-t border-slate-100 leading-relaxed">
                          <strong className="text-navy font-semibold">Profil : </strong>
                          {offer.profile}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-3">
                        <span className="text-[11px] text-slate-400 tabular-nums">
                          Publiée le {offer.postedAt}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleApplyToOffer(offer)}
                          className="px-5 py-2.5 rounded-full bg-gold hover:bg-gold-hover text-navy font-bold text-xs sm:text-sm transition-colors whitespace-nowrap"
                        >
                          Postuler →
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Candidate Application & CV Upload Form */}
          <section
            ref={applySectionRef}
            className="py-16 lg:py-20 bg-surface border-t border-slate-100 scroll-mt-20"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <p className="text-xs font-semibold tracking-[0.2em] text-gold-hover">
                  Déposer votre candidature
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy mt-2">
                  Envoyez votre CV à JAAG Advisory
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                  Sélectionnez une offre ouverte ou envoyez une candidature spontanée accompagnée de votre CV au format PDF, DOC ou DOCX.
                </p>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
                {candSent ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-full bg-gold-soft border border-gold-border text-gold-hover flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-navy">
                      Candidature transmise
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      Merci ! Votre profil et votre CV ont bien été enregistrés pour notre équipe RH à Casablanca ({CONTACT_EMAIL}).
                    </p>
                    <div className="pt-2 flex flex-wrap justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setCandSent(false)}
                        className="px-6 py-2.5 rounded-full bg-navy hover:bg-navy-light text-white text-sm font-semibold transition-colors"
                      >
                        Envoyer une autre candidature
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveSpace('entreprise')}
                        className="px-6 py-2.5 rounded-full border border-slate-200 hover:border-navy text-navy text-sm font-semibold transition-colors"
                      >
                        Voir côté Entreprise
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitApplication} className="space-y-5" noValidate>
                    {candError && (
                      <div
                        role="alert"
                        className="text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
                      >
                        {candError}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="cand-offer"
                        className="block text-xs font-semibold text-navy mb-1.5"
                      >
                        Poste ou stage visé *
                      </label>
                      <select
                        id="cand-offer"
                        value={selectedOfferId}
                        onChange={(e) => setSelectedOfferId(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:border-gold focus:outline-none"
                      >
                        <option value="spontanee">Candidature spontanée</option>
                        {offers.map((o) => (
                          <option key={o.id} value={o.id}>
                            [{o.type === 'stage' ? 'Stage' : 'Emploi'}] {o.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="cand-name"
                          className="block text-xs font-semibold text-navy mb-1.5"
                        >
                          Nom complet *
                        </label>
                        <input
                          id="cand-name"
                          type="text"
                          required
                          value={candName}
                          onChange={(e) => setCandName(e.target.value)}
                          placeholder="Ex. Yassine Amrani"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="cand-email"
                          className="block text-xs font-semibold text-navy mb-1.5"
                        >
                          Adresse e-mail *
                        </label>
                        <input
                          id="cand-email"
                          type="email"
                          required
                          value={candEmail}
                          onChange={(e) => setCandEmail(e.target.value)}
                          placeholder="nom@domaine.ma"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="cand-phone"
                          className="block text-xs font-semibold text-navy mb-1.5"
                        >
                          Téléphone
                        </label>
                        <input
                          id="cand-phone"
                          type="tel"
                          value={candPhone}
                          onChange={(e) => setCandPhone(e.target.value)}
                          placeholder="+212 6 XX XX XX XX"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="cand-cv"
                          className="block text-xs font-semibold text-navy mb-1.5"
                        >
                          Votre CV (PDF, DOC, DOCX · max 10 Mo) *
                        </label>
                        <input
                          ref={fileInputRef}
                          id="cand-cv"
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => handleCvChange(e.target.files)}
                          className="sr-only"
                        />

                        {cvFile ? (
                          <div className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border border-gold bg-gold-soft text-navy text-sm">
                            <span className="inline-flex items-center gap-2 min-w-0">
                              <FileText className="w-4 h-4 text-gold-hover shrink-0" />
                              <span className="truncate font-medium">{cvFile.name}</span>
                              <span className="text-xs text-slate-500 shrink-0 tabular-nums">
                                ({formatFileSize(cvFile.size)})
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setCvFile(null);
                                if (fileInputRef.current) fileInputRef.current.value = '';
                              }}
                              aria-label="Retirer le CV"
                              className="w-6 h-6 rounded-full hover:bg-white/70 flex items-center justify-center shrink-0"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <label
                            htmlFor="cand-cv"
                            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-slate-300 hover:border-gold bg-surface hover:bg-gold-soft/50 text-sm text-slate-700 font-medium cursor-pointer transition-colors"
                          >
                            <Upload className="w-4 h-4 text-gold-hover" />
                            Importer mon CV
                          </label>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="cand-message"
                        className="block text-xs font-semibold text-navy mb-1.5"
                      >
                        Message de motivation
                      </label>
                      <textarea
                        id="cand-message"
                        rows={4}
                        value={candMessage}
                        onChange={(e) => setCandMessage(e.target.value)}
                        placeholder="Présentez brièvement votre parcours, vos disponibilités ou votre projet de fin d’études..."
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none resize-none"
                      />
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100">
                      <p className="text-xs text-slate-500">
                        Contact RH direct :{' '}
                        <span className="font-semibold text-navy">{CONTACT_EMAIL}</span>
                      </p>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gold hover:bg-gold-hover text-navy font-bold text-sm transition-colors whitespace-nowrap"
                      >
                        <Send className="w-4 h-4" />
                        Envoyer ma candidature
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </section>
        </>
      )}

      {/* ==================== ESPACE ENTREPRISE ==================== */}
      {activeSpace === 'entreprise' && (
        <section className="py-16 lg:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Publish Offer Form */}
            <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 sm:p-9 shadow-sm">
              <div className="mb-6">
                <p className="text-xs font-semibold tracking-[0.2em] text-gold-hover">
                  Publication d’offre
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy mt-1.5">
                  Poster une offre d’emploi ou de stage
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  L’offre publiée apparaît immédiatement dans l’Espace Candidats et devient disponible pour le dépôt de CV.
                </p>
              </div>

              <form onSubmit={handlePublishOffer} className="space-y-4" noValidate>
                {offerError && (
                  <div
                    role="alert"
                    className="text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
                  >
                    {offerError}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="offer-title"
                    className="block text-xs font-semibold text-navy mb-1.5"
                  >
                    Intitulé du poste / stage *
                  </label>
                  <input
                    id="offer-title"
                    type="text"
                    required
                    value={offerTitle}
                    onChange={(e) => setOfferTitle(e.target.value)}
                    placeholder="Ex. Actuaire Tarification Auto ou Stage PFE IFRS 17"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="offer-type"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      Type d’offre *
                    </label>
                    <select
                      id="offer-type"
                      value={offerType}
                      onChange={(e) => setOfferType(e.target.value as JobOfferType)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:border-gold focus:outline-none"
                    >
                      <option value="emploi">Emploi (CDI / CDD)</option>
                      <option value="stage">Stage / PFE</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="offer-dept"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      Pôle métier
                    </label>
                    <select
                      id="offer-dept"
                      value={offerDepartment}
                      onChange={(e) => setOfferDepartment(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:border-gold focus:outline-none"
                    >
                      <option value="Actuariat">Actuariat</option>
                      <option value="IFRS 17 & Finance">IFRS 17 &amp; Finance</option>
                      <option value="Gestion des Risques">Gestion des Risques</option>
                      <option value="Data & IA">Data &amp; IA</option>
                      <option value="Conseil">Conseil</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="offer-location"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      Lieu
                    </label>
                    <input
                      id="offer-location"
                      type="text"
                      value={offerLocation}
                      onChange={(e) => setOfferLocation(e.target.value)}
                      placeholder="Casablanca / Hybride"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="offer-contract"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      Contrat / Durée
                    </label>
                    <input
                      id="offer-contract"
                      type="text"
                      value={offerContractInfo}
                      onChange={(e) => setOfferContractInfo(e.target.value)}
                      placeholder={offerType === 'stage' ? 'Stage PFE · 6 mois' : 'CDI · 3 ans min.'}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="offer-desc"
                    className="block text-xs font-semibold text-navy mb-1.5"
                  >
                    Missions principales *
                  </label>
                  <textarea
                    id="offer-desc"
                    rows={3}
                    required
                    value={offerDescription}
                    onChange={(e) => setOfferDescription(e.target.value)}
                    placeholder="Décrivez les responsabilités et enjeux du poste..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none resize-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="offer-profile"
                    className="block text-xs font-semibold text-navy mb-1.5"
                  >
                    Profil recherché
                  </label>
                  <input
                    id="offer-profile"
                    type="text"
                    value={offerProfile}
                    onChange={(e) => setOfferProfile(e.target.value)}
                    placeholder="Formation, outils (Python, R, Excel), langues..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gold hover:bg-gold-hover text-navy font-bold text-sm transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Publier l’offre
                </button>
              </form>
            </div>

            {/* Right: Active Offers Management + Received Applications */}
            <div className="lg:col-span-6 space-y-8">
              {/* Received Applications */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.2em] text-gold-hover">
                      Boîte RH
                    </p>
                    <h3 className="font-display text-xl font-bold text-navy mt-1">
                      Candidatures reçues ({applications.length})
                    </h3>
                  </div>
                  <Inbox className="w-5 h-5 text-gold-hover shrink-0" />
                </div>

                {applications.length === 0 ? (
                  <p className="text-sm text-slate-500 bg-surface rounded-2xl p-5 border border-slate-100">
                    Aucune candidature reçue pour le moment. Les CV envoyés depuis l’Espace Candidats apparaîtront ici.
                  </p>
                ) : (
                  <ul className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                    {applications.map((app) => {
                      const cvUrl = cvUrlsRef.current.get(app.id);
                      return (
                        <li
                          key={app.id}
                          className="rounded-2xl bg-surface p-4 border border-slate-100 space-y-2"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-display font-bold text-navy text-sm">
                                {app.fullName}
                              </p>
                              <p className="text-xs text-gold-hover font-medium">
                                {app.offerTitle}
                              </p>
                            </div>
                            <span className="text-[11px] text-slate-400 tabular-nums shrink-0">
                              {app.submittedAt}
                            </span>
                          </div>

                          <p className="text-xs text-slate-600">
                            {app.email} · {app.phone}
                          </p>
                          {app.message && app.message !== '—' && (
                            <p className="text-xs text-slate-600 leading-relaxed">
                              « {app.message} »
                            </p>
                          )}

                          <div className="pt-1 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-navy">
                              <FileText className="w-3.5 h-3.5 text-gold-hover" />
                              {app.cvFileName}
                              <span className="text-slate-400 tabular-nums">
                                ({app.cvFileSize})
                              </span>
                            </span>
                            {cvUrl && (
                              <a
                                href={cvUrl}
                                download={app.cvFileName}
                                className="text-xs font-semibold text-navy hover:text-gold-hover underline underline-offset-2"
                              >
                                Télécharger CV
                              </a>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Manage Active Offers */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                <h3 className="font-display text-xl font-bold text-navy mb-5">
                  Offres publiées ({offers.length})
                </h3>

                <ul className="space-y-3">
                  {offers.map((offer) => (
                    <li
                      key={offer.id}
                      className="rounded-2xl bg-surface p-4 border border-slate-100 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="font-display font-bold text-navy text-sm truncate">
                          {offer.title}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {offer.type === 'stage' ? 'Stage' : 'Emploi'} · {offer.department} ·{' '}
                          {offer.location}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteOffer(offer.id)}
                        aria-label={`Supprimer l’offre ${offer.title}`}
                        className="w-9 h-9 rounded-full hover:bg-red-50 text-slate-400 hover:text-red-600 flex items-center justify-center shrink-0 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
