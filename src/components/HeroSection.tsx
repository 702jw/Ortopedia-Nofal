import { useState } from 'react';
import { m } from 'motion/react';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../utils/assessment';

const HERO_IMAGE = '/src/assets/images/hero_ortopedia_clinic_1797541785650.jpg';

const KEY_HIGHLIGHTS = [
  {
    label: 'Especialista Titular',
    value: `Lic. Nidal Nofal · Desde ${CLINIC_INFO.sinceYear}`,
  },
  {
    label: 'Plantillas Ortopédicas',
    value: 'Pie, rodilla y cadera',
  },
  {
    label: 'Horarios de Atención',
    value: 'Lun–Vie 9:30–20:00 · Sáb 10:00–17:30',
  },
  {
    label: 'Laboratorio en Guadalupe',
    value: 'Av. García Salinas #323, Las Arboledas',
  },
];

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="inicio"
      className="scroll-mt-20 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Editorial proposition */}
          <m.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium tracking-wide text-slate-500">
              <span>{CLINIC_INFO.city}</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Laboratorio de Órtesis y Prótesis</span>
            </p>

            <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[1.08] font-medium tracking-tight text-[#0F2438] [text-wrap:balance]">
              Movilidad <em className="font-normal italic text-[#0D6E6E]">a tu medida</em>, con
              atención clínica cercana.
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-slate-600 sm:text-[17px]">
              En Ortopedia Nofal diseñamos y fabricamos prótesis de extremidades, órtesis de
              soporte y plantillas ortopédicas personalizadas para aliviar molestias en pie,
              rodilla y cadera sin salir de Guadalupe.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#pre-valoracion"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0D6E6E] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#095252] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
              >
                <span>Iniciar Pre-Valoración</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={CLINIC_INFO.primaryPhoneTel}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F2438] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
              >
                <Phone className="h-4 w-4 text-[#0D6E6E]" aria-hidden="true" />
                <span className="tabular-nums">Llamar: {CLINIC_INFO.primaryPhoneDisplay}</span>
              </a>
            </div>
          </m.div>

          {/* Right column: Full-height clinic visual matching 2-column stretch */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 lg:aspect-auto lg:h-full lg:min-h-[440px]">
              {!imageFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="Especialista en Ortopedia Nofal realizando una valoración clínica personalizada con paciente en consultorio"
                  width={1200}
                  height={900}
                  fetchPriority="high"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                  <MapPin className="mb-3 h-8 w-8 text-[#0D6E6E]" aria-hidden="true" />
                  <p className="font-display text-lg font-medium text-[#0F2438]">
                    {CLINIC_INFO.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{CLINIC_INFO.address}</p>
                </div>
              )}

              {/* Measured scrim for clinic caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F2438]/85 via-[#0F2438]/40 to-transparent p-6 text-white">
                <p className="text-xs font-medium text-white/85">
                  {CLINIC_INFO.specialist}
                </p>
                <p className="mt-1 text-sm font-semibold">
                  {CLINIC_INFO.address} · {CLINIC_INFO.city}
                </p>
              </div>
            </div>
          </m.div>
        </div>

        {/* Full-width 4-column clinic strip cleanly below the hero split */}
        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {KEY_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="bg-white px-5 py-4">
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <p className="mt-1 text-sm font-semibold text-[#0F2438] tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
