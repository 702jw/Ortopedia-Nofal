import { useState } from 'react';
import { m } from 'motion/react';
import { PROCESS_STEPS, REAL_CASE_GALLERY } from '../utils/assessment';

export function ProcessSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="como-funciona"
      className="scroll-mt-20 border-t border-slate-200/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#0D6E6E]">
            Proceso de Atención
          </p>
          <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[#0F2438] sm:text-4xl [text-wrap:balance]">
            Tres pasos claros desde tu primera consulta hasta el ajuste final.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((item, idx) => (
            <m.div
              key={item.step}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7"
            >
              <div>
                <span className="font-display text-2xl font-medium text-[#0D6E6E] tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#0F2438]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </m.div>
          ))}
        </div>

        {/* Real Clinic & Laboratory Proof Gallery */}
        <div className="mt-16 border-t border-slate-200/80 pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#0D6E6E]">
                Evidencia de Nuestro Consultorio
              </p>
              <h3 className="font-display mt-1.5 text-2xl font-medium tracking-tight text-[#0F2438] sm:text-3xl [text-wrap:balance]">
                Trabajos y valoraciones reales en Ortopedia Nofal.
              </h3>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-slate-500">
              Fotografías reales de adaptaciones protésicas, órtesis infantiles y adultas,
              plantillas personalizadas y revisiones en Guadalupe.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REAL_CASE_GALLERY.map((photo, idx) => (
              <m.figure
                key={photo.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  {!failedImages[photo.id] ? (
                    <img
                      src={photo.image}
                      alt={photo.imageAlt}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                      }
                      className={`h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03] ${
                        photo.id === 'real-protesis' ? 'object-[center_68%]' : 'object-center'
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs font-medium text-slate-500">
                      {photo.title}
                    </div>
                  )}
                </div>
                <figcaption className="p-4">
                  <p className="text-sm font-semibold text-[#0F2438]">{photo.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {photo.caption}
                  </p>
                </figcaption>
              </m.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
