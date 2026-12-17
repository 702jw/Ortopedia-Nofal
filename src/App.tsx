import { Suspense, lazy, useEffect, useState } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { ProcessSection } from './components/ProcessSection';
import { IntakeServiceId, getDefaultAreasForService } from './utils/assessment';

const loadPreAssessmentTool = () => import('./components/PreAssessmentTool');
const loadFaqAndLocation = () => import('./components/FaqAndLocation');

const PreAssessmentTool = lazy(() =>
  loadPreAssessmentTool().then((mod) => ({
    default: mod.PreAssessmentTool,
  }))
);

const FaqAndLocation = lazy(() =>
  loadFaqAndLocation().then((mod) => ({
    default: mod.FaqAndLocation,
  }))
);

export default function App() {
  const [selectedService, setSelectedService] =
    useState<IntakeServiceId>('plantillas');
  const [selectedAreas, setSelectedAreas] = useState<string[]>([
    'Pie plano / Arco',
  ]);

  useEffect(() => {
    const prefetch = () => {
      void loadPreAssessmentTool();
      void loadFaqAndLocation();
    };
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(prefetch, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(prefetch, 600);
    return () => clearTimeout(timer);
  }, []);

  const handleSelectPreset = (
    service: IntakeServiceId,
    areas?: string[]
  ) => {
    setSelectedService(service);
    setSelectedAreas(areas && areas.length > 0 ? areas : getDefaultAreasForService(service));
  };

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <div className="min-h-screen bg-[#F7F8FA] text-[#0F2438]">
          <Navbar />
          <main>
            <HeroSection />
            <SpecialtiesSection onSelectService={handleSelectPreset} />
            <ProcessSection />
            <Suspense
              fallback={
                <section
                  id="pre-valoracion"
                  aria-label="Cargando pre-valoración"
                  className="mx-auto max-w-[1200px] px-4 py-16 text-sm text-slate-500 sm:px-6 lg:px-8"
                >
                  Cargando herramienta de pre-valoración...
                </section>
              }
            >
              <PreAssessmentTool
                selectedService={selectedService}
                selectedAreas={selectedAreas}
                onServiceChange={(service) => handleSelectPreset(service)}
                onAreasChange={setSelectedAreas}
              />
            </Suspense>
            <Suspense
              fallback={
                <section
                  id="ubicacion"
                  aria-label="Cargando ubicación"
                  className="mx-auto max-w-[1200px] px-4 py-16 text-sm text-slate-500 sm:px-6 lg:px-8"
                >
                  Cargando ubicación y horarios...
                </section>
              }
            >
              <FaqAndLocation />
            </Suspense>
          </main>
        </div>
      </LazyMotion>
    </MotionConfig>
  );
}
