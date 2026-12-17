import { useMemo, useState } from 'react';
import { m } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  CONDITION_GROUPS,
  IntakeServiceId,
  SERVICE_LABELS,
  ServiceCategory,
  SPECIALTIES,
  filterSpecialties,
} from '../utils/assessment';

interface SpecialtiesSectionProps {
  onSelectService: (service: IntakeServiceId, areas?: string[]) => void;
}

const FILTER_OPTIONS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'protesis', label: 'Prótesis' },
  { id: 'ortesis', label: 'Órtesis' },
  { id: 'plantillas', label: 'Plantillas' },
];

const CRAFT_IMAGE = '/src/assets/images/clinic_craft_process_1797541787180.jpg';

export function SpecialtiesSection({ onSelectService }: SpecialtiesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems = useMemo(
    () => filterSpecialties(SPECIALTIES, activeFilter),
    [activeFilter]
  );

  const handleChooseSpecialty = (service: IntakeServiceId, areas?: string[]) => {
    onSelectService(service, areas);
    const target = document.getElementById('pre-valoracion');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="especialidades"
      className="scroll-mt-20 border-t border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#0D6E6E]">
              Especialidades Clínicas
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[#0F2438] sm:text-4xl [text-wrap:balance]">
              Soluciones ortopédicas fabricadas para tu cuerpo, no genéricas.
            </h2>
          </div>

          {/* Interactive category segmented control */}
          <div
            role="group"
            aria-label="Filtrar especialidades"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-slate-200 bg-[#F7F8FA] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  aria-pressed={isActive}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] ${
                    isActive
                      ? 'bg-white text-[#0F2438] shadow-xs'
                      : 'text-slate-600 hover:text-[#0F2438]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Mostrando {visibleItems.length} especialidades.
        </p>

        {/* Specialty cards grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <m.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F7F8FA] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                {!failedImages[item.id] ? (
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-slate-100 p-6 text-center text-sm font-medium text-slate-600">
                    {item.title}
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium text-slate-500 tabular-nums">
                  {item.kicker}
                </p>
                <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[#0F2438]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4 text-xs text-slate-700">
                  {item.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D6E6E]"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => handleChooseSpecialty(item.intakeService)}
                    aria-label={`Evaluar ${item.title}`}
                    className="inline-flex min-h-[42px] w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2438] whitespace-nowrap transition-colors duration-150 hover:border-[#0D6E6E] hover:text-[#0D6E6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
                  >
                    <span>Evaluar este servicio</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </m.article>
          ))}
        </div>

        {/* Secondary asymmetric craft feature strip (16:9 workshop photograph) */}
        <m.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F7F8FA] lg:grid-cols-12"
        >
          <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 lg:col-span-6 lg:aspect-auto">
            {!failedImages['craft-process'] ? (
              <img
                src={CRAFT_IMAGE}
                alt="Técnico ortopedista moldeando y midiendo un dispositivo ortopédico personalizado en laboratorio"
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, 'craft-process': true }))
                }
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[240px] items-center justify-center bg-slate-100 p-6 text-sm text-slate-600">
                Laboratorio propio en Guadalupe, Zacatecas
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <p className="text-xs font-medium text-[#0D6E6E]">
              Laboratorio propio · Sin intermediarios
            </p>
            <h3 className="font-display mt-2 text-2xl font-medium tracking-tight text-[#0F2438] sm:text-[26px]">
              ¿Dolor en pie, rodilla o cadera al caminar?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Muchos problemas articulares comienzan en la pisada o en una mala distribución de
              peso. Realizamos una valoración integral para orientarte sobre{' '}
              {SERVICE_LABELS.dolor.toLowerCase()} antes de fabricar cualquier dispositivo.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => handleChooseSpecialty('dolor')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F2438] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0D6E6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
              >
                <span>Consultar por dolor articular</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </m.div>

        {/* Directorio de padecimientos frecuentes */}
        <div className="mt-14 border-t border-slate-200/80 pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#0D6E6E]">
                Guía de Padecimientos Frecuentes
              </p>
              <h3 className="font-display mt-1.5 text-2xl font-medium tracking-tight text-[#0F2438] sm:text-3xl [text-wrap:balance]">
                Selecciona tu molestia para prellenar tu consulta.
              </h3>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-slate-500">
              Cada caso se evalúa físicamente en consultorio antes de fabricar plantillas,
              órtesis o prótesis.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {CONDITION_GROUPS.map((group) => (
              <div key={group.id}>
                <h4 className="border-b border-slate-200 pb-2.5 text-xs font-semibold tracking-wide text-[#0F2438]">
                  {group.title}
                </h4>
                <ul className="divide-y divide-slate-200/70">
                  {group.items.map((entry) => (
                    <li key={entry.id}>
                      <button
                        type="button"
                        onClick={() => handleChooseSpecialty(entry.service, entry.areas)}
                        className="group flex w-full items-start justify-between gap-3 py-3.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
                      >
                        <div>
                          <span className="block text-sm font-semibold text-[#0F2438] group-hover:text-[#0D6E6E]">
                            {entry.label}
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                            {entry.detail}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0D6E6E]"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
