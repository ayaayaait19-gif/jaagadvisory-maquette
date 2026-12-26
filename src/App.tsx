import { useCallback, useEffect, useState } from 'react';
import { ExplainerVideoModal } from './components/ExplainerVideoModal';
import { Footer } from './components/Footer';
import { ContactModal, ProductModal, TrainingModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { Toast } from './components/Toast';
import { AdvisoryProduct, PageKey, TrainingCourse } from './data/advisoryData';
import { ContactPage } from './pages/ContactPage';
import { EntreprisePage } from './pages/EntreprisePage';
import { ExpertisePage } from './pages/ExpertisePage';
import { FormationPage } from './pages/FormationPage';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { RecrutementPage } from './pages/RecrutementPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageKey>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedTraining, setSelectedTraining] = useState<TrainingCourse | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<AdvisoryProduct | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');
  const [videoOpen, setVideoOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  // Auto-dismiss toast after 4.5s
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  // Lock body scroll when any modal is open
  useEffect(() => {
    const anyModalOpen = Boolean(selectedTraining || selectedProduct || contactOpen || videoOpen);
    document.body.classList.toggle('overflow-hidden', anyModalOpen);
    return () => document.body.classList.remove('overflow-hidden');
  }, [selectedTraining, selectedProduct, contactOpen, videoOpen]);

  // Global Escape key handler for modals and mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedTraining(null);
        setSelectedProduct(null);
        setContactOpen(false);
        setVideoOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = useCallback((page: PageKey, anchorId?: string) => {
    setActivePage(page);
    setMobileMenuOpen(false);

    if (anchorId) {
      window.setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenContact = useCallback((subject = '') => {
    setContactSubject(subject);
    setContactOpen(true);
  }, []);

  const handleEnrollTraining = useCallback((course: TrainingCourse) => {
    setSelectedTraining(null);
    setContactSubject(`Inscription Formation : ${course.title}`);
    setContactOpen(true);
  }, []);

  const handleRequestProductDemo = useCallback((product: AdvisoryProduct) => {
    setSelectedProduct(null);
    setContactSubject(`Démonstration Produit : ${product.name}`);
    setContactOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Navbar
        activePage={activePage}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onNavigate={handleNavigate}
        onOpenContact={handleOpenContact}
        onShowToast={showToast}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenContact={handleOpenContact}
          />
        )}
        {activePage === 'expertise' && (
          <ExpertisePage
            onNavigate={handleNavigate}
            onOpenContact={handleOpenContact}
            onShowToast={showToast}
          />
        )}
        {activePage === 'produits' && (
          <ProductsPage
            onNavigate={handleNavigate}
            onSelectProduct={setSelectedProduct}
            onOpenContact={handleOpenContact}
          />
        )}
        {activePage === 'formation' && (
          <FormationPage
            onNavigate={handleNavigate}
            onSelectTraining={setSelectedTraining}
            onOpenContact={handleOpenContact}
          />
        )}
        {activePage === 'entreprise' && (
          <EntreprisePage
            onNavigate={handleNavigate}
            onOpenContact={handleOpenContact}
            onShowToast={showToast}
          />
        )}
        {activePage === 'recrutement' && (
          <RecrutementPage
            onNavigate={handleNavigate}
            onShowToast={showToast}
          />
        )}
        {activePage === 'contact' && (
          <ContactPage
            initialSubject={contactSubject}
            onNavigate={handleNavigate}
            onSubmitted={(subj) => showToast(`Message envoyé : ${subj}`)}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenContact={handleOpenContact}
        onOpenVideo={() => setVideoOpen(true)}
        onShowToast={showToast}
      />

      <TrainingModal
        course={selectedTraining}
        onClose={() => setSelectedTraining(null)}
        onEnroll={handleEnrollTraining}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestDemo={handleRequestProductDemo}
      />

      <ContactModal
        open={contactOpen}
        initialSubject={contactSubject}
        onClose={() => setContactOpen(false)}
        onSubmitted={(subj) => showToast(`Demande envoyée : ${subj}`)}
      />

      <ExplainerVideoModal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        onNavigate={handleNavigate}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}
