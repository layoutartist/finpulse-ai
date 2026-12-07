import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { DashboardPreview } from './components/sections/DashboardPreview';
import { Features } from './components/sections/Features';
import { Pricing } from './components/sections/Pricing';
import { Faq } from './components/sections/Faq';
import { DemoModal } from './components/sections/DemoModal';
import { LivingBackground } from './components/ui/LivingBackground';
import { AiMascot } from './components/ui/AiMascot';

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleOpenDemo = () => {
    setSelectedPlan(null);
    setModalOpen(true);
  };

  const handleSelectPlan = (planName: string) => {
    setSelectedPlan(planName);
    setModalOpen(true);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#040714] text-slate-100">
      {/* Live Interactive Particle & Aurora Background */}
      <LivingBackground />

      {/* Main Content Layer */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar onOpenDemo={handleOpenDemo} />

        <main className="flex-1">
          <Hero onOpenDemo={handleOpenDemo} />
          <DashboardPreview />
          <Features />
          <Pricing onSelectPlan={handleSelectPlan} />
          <Faq />
        </main>

        <Footer />
      </div>

      {/* Peeking AI Character Guide */}
      <AiMascot />

      <DemoModal
        isOpen={modalOpen}
        selectedPlan={selectedPlan}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

export default App;
