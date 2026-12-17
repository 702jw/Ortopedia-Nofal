import { useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ChevronDown, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO, FAQ_ITEMS, sanitizeExternalUrl } from '../utils/assessment';

export function FaqAndLocation() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Preguntas frecuentes */}
      <section className="border-t border-slate-200/80 py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-wide text-[#0D6E6E]">
                Preguntas Frecuentes
              </p>
              <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[#0F2438] [text-wrap:balance]">
                Resolvemos tus dudas antes de tu visita.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Información práctica sobre citas, atención infantil o adulto mayor y fabricación
                a la medida en Guadalupe.
              </p>
            </div>

            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white lg:col-span-8">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="px-6 py-5">
                    <button
                      type="button"
                      onClick={() => toggleFaq(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="flex min-h-[40px] w-full items-center justify-between gap-4 text-left text-sm font-semibold text-[#0F2438] sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0D6E6E]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <m.div
                          id={`faq-panel-${item.id}`}
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                          className="mt-3 pr-8 text-sm leading-relaxed text-slate-600"
                        >
                          {item.answer}
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Location & Hours */}
      <section
        id="ubicacion"
        className="scroll-mt-20 border-t border-slate-200/80 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-[#0F2438] p-8 text-white sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-wide text-[#5EEAD4]">
                Ubicación y Horarios
              </p>
              <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-white [text-wrap:balance]">
                Visítanos en Fracc. Las Arboledas, Guadalupe.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {CLINIC_INFO.address}, {CLINIC_INFO.postalCode}, {CLINIC_INFO.city}.
                Atención directa con {CLINIC_INFO.specialist}.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={sanitizeExternalUrl(CLINIC_INFO.mapsUrl, ['www.google.com'])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0D6E6E] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0f8585] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Abrir en Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
                </a>

                <a
                  href={CLINIC_INFO.primaryPhoneTel}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#5EEAD4]" aria-hidden="true" />
                  <span className="tabular-nums">{CLINIC_INFO.primaryPhoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="space-y-4 rounded-xl bg-white/[0.06] p-6 lg:col-span-5">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" aria-hidden="true" />
                <div className="text-sm">
                  <p className="font-semibold text-white">Horarios de atención</p>
                  <p className="mt-1 text-slate-300 tabular-nums">{CLINIC_INFO.hoursWeekday}</p>
                  <p className="text-slate-300 tabular-nums">{CLINIC_INFO.hoursSaturday}</p>
                  <p className="text-slate-400">{CLINIC_INFO.hoursSunday}</p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 text-sm">
                <p className="font-semibold text-white">Contacto directo</p>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-slate-300 tabular-nums">
                  <a href={CLINIC_INFO.primaryPhoneTel} className="hover:text-white hover:underline">
                    {CLINIC_INFO.primaryPhoneDisplay}
                  </a>
                  <span aria-hidden="true" className="text-slate-500">
                    ·
                  </span>
                  <a
                    href={CLINIC_INFO.secondaryPhoneTel}
                    className="hover:text-white hover:underline"
                  >
                    {CLINIC_INFO.secondaryPhoneDisplay}
                  </a>
                </div>
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-300">
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="hover:text-white hover:underline"
                  >
                    {CLINIC_INFO.email}
                  </a>
                  <span aria-hidden="true" className="text-slate-500">
                    ·
                  </span>
                  <a
                    href={sanitizeExternalUrl(CLINIC_INFO.facebookUrl, ['www.facebook.com'])}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    Facebook oficial
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-[#F7F8FA] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-lg font-semibold text-[#0F2438]">
              {CLINIC_INFO.name}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {CLINIC_INFO.address} · {CLINIC_INFO.city} · Atención desde {CLINIC_INFO.sinceYear}
            </p>
          </div>

          <nav
            aria-label="Enlaces del pie de página"
            className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600"
          >
            <a href="#especialidades" className="hover:text-[#0F2438]">
              Especialidades
            </a>
            <a href="#como-funciona" className="hover:text-[#0F2438]">
              Cómo Funciona
            </a>
            <a href="#pre-valoracion" className="hover:text-[#0F2438]">
              Pre-Valoración
            </a>
            <a href="#ubicacion" className="hover:text-[#0F2438]">
              Ubicación
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
