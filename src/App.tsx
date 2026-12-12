import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { CustomerProof } from './components/CustomerProof';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LeadCaptureSection } from './components/LeadCaptureSection';
import { Navbar } from './components/Navbar';
import { BillingCadence, PricingSection } from './components/PricingSection';
import { ThemeMode } from './components/ThemeSwitch';
import { TrialModal } from './components/TrialModal';

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTier, setModalTier] = useState('Growth');
  const [modalCadence, setModalCadence] = useState<BillingCadence>('annual');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('kestrel-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  const handleOpenTrial = (tier = 'Growth', cadence: BillingCadence = 'annual') => {
    setModalTier(tier);
    setModalCadence(cadence);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#090B10] text-slate-900 dark:text-slate-100 transition-colors duration-200">
        <Navbar onOpenTrial={(tier) => handleOpenTrial(tier)} />

        <main>
          <HeroSection
            theme={theme}
            onThemeChange={setTheme}
            onOpenTrial={(tier) => handleOpenTrial(tier)}
          />
          <CapabilitiesBento />
          <CustomerProof />
          <PricingSection onSelectPlan={(tier, cadence) => handleOpenTrial(tier, cadence)} />
          <LeadCaptureSection />
        </main>

        <Footer theme={theme} onThemeChange={setTheme} />

        <TrialModal
          isOpen={modalOpen}
          defaultTier={modalTier}
          defaultCadence={modalCadence}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
