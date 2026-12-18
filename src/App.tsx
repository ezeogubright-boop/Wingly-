import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeatureBento } from './components/FeatureBento';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<'Standard' | 'Wingly Plus'>('Wingly Plus');

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-up');
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPlan = (plan: 'Standard' | 'Wingly Plus') => {
    setSelectedPlan(plan);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onGetStarted={() => scrollToSection('contact')} />
      <main className="flex-1">
        <HeroSection
          onGetStarted={() => scrollToSection('contact')}
          onSelectFeature={scrollToSection}
        />
        <FeatureBento onSelectPlan={handleSelectPlan} />
        <CtaSection
          selectedPlan={selectedPlan}
          onChangePlan={setSelectedPlan}
        />
      </main>
      <Footer />
    </div>
  );
}
