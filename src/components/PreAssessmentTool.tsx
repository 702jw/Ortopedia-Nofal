import { FormEvent, useMemo, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Phone } from 'lucide-react';
import {
  AFFECTED_AREA_OPTIONS,
  CLINIC_INFO,
  IntakeInput,
  IntakeServiceId,
  IntakeValidationErrors,
  PROFILE_LABELS,
  PatientProfileId,
  SCHEDULE_LABELS,
  SERVICE_LABELS,
  SchedulePreferenceId,
  buildAssessmentSummary,
  buildWhatsAppUrl,
  validateAssessmentInput,
} from '../utils/assessment';

interface PreAssessmentToolProps {
  selectedService: IntakeServiceId;
  selectedAreas: string[];
  onServiceChange: (service: IntakeServiceId) => void;
  onAreasChange: (areas: string[]) => void;
}

export function PreAssessmentTool({
  selectedService,
  selectedAreas,
  onServiceChange,
  onAreasChange,
}: PreAssessmentToolProps) {
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [profile, setProfile] = useState<PatientProfileId>('adulto');
  const [schedule, setSchedule] = useState<SchedulePreferenceId>('manana');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<IntakeValidationErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement | null>(null);

  const currentInput: IntakeInput = useMemo(
    () => ({
      patientName,
      patientPhone,
      service: selectedService,
      profile,
      affectedAreas: selectedAreas,
      schedule,
      notes,
    }),
    [patientName, patientPhone, selectedService, profile, selectedAreas, schedule, notes]
  );

  const toggleArea = (area: string) => {
    setSubmittedSummary(null);
    onAreasChange(
      selectedAreas.includes(area)
        ? selectedAreas.filter((item) => item !== area)
        : [...selectedAreas, area]
    );
    if (errors.affectedAreas) {
      setErrors((prev) => ({ ...prev, affectedAreas: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateAssessmentInput(currentInput);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedSummary(null);
      return;
    }

    setErrors({});
    setCopied(false);
    setSubmittedSummary(buildAssessmentSummary(currentInput));
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }
  };

  const handleCopy = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = useMemo(
    () =>
      submittedSummary
        ? buildWhatsAppUrl(CLINIC_INFO.whatsappDigits, submittedSummary)
        : '#',
    [submittedSummary]
  );

  return (
    <section
      id="pre-valoracion"
      className="scroll-mt-20 border-t border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#0D6E6E]">
            Pre-Valoración en 30 Segundos
          </p>
          <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[#0F2438] sm:text-4xl [text-wrap:balance]">
            Prepara tu consulta y envíala directo por WhatsApp.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Indícanos qué necesitas y tu horario preferido. Generamos un resumen clínico listo
            para enviar a nuestro laboratorio en Guadalupe sin esperar formularios largos.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Interactive Intake Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 rounded-2xl border border-slate-200 bg-[#F7F8FA] p-6 sm:p-8 lg:col-span-7"
          >
            {/* 1. Service */}
            <fieldset>
              <legend className="text-sm font-semibold text-[#0F2438]">
                1. ¿Qué servicio estás buscando?
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {(Object.keys(SERVICE_LABELS) as IntakeServiceId[]).map((serviceId) => {
                  const active = selectedService === serviceId;
                  return (
                    <button
                      key={serviceId}
                      type="button"
                      onClick={() => {
                        onServiceChange(serviceId);
                        setSubmittedSummary(null);
                      }}
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-xl border px-4 py-2.5 text-left text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] ${
                        active
                          ? 'border-[#0D6E6E] bg-white text-[#0F2438] ring-1 ring-[#0D6E6E]'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0F2438]'
                      }`}
                    >
                      {SERVICE_LABELS[serviceId]}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 2. Patient Profile */}
            <fieldset>
              <legend className="text-sm font-semibold text-[#0F2438]">
                2. ¿Para quién es la valoración?
              </legend>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {(Object.keys(PROFILE_LABELS) as PatientProfileId[]).map((profileId) => {
                  const active = profile === profileId;
                  return (
                    <button
                      key={profileId}
                      type="button"
                      onClick={() => {
                        setProfile(profileId);
                        setSubmittedSummary(null);
                      }}
                      aria-pressed={active}
                      className={`min-h-[42px] rounded-xl border px-3 py-2 text-center text-xs font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] ${
                        active
                          ? 'border-[#0D6E6E] bg-white text-[#0F2438] ring-1 ring-[#0D6E6E]'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0F2438]'
                      }`}
                    >
                      {PROFILE_LABELS[profileId]}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 3. Affected Areas */}
            <fieldset>
              <legend className="text-sm font-semibold text-[#0F2438]">
                3. Zona o motivo principal
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {AFFECTED_AREA_OPTIONS.map((area) => {
                  const active = selectedAreas.includes(area);
                  return (
                    <button
                      key={area}
                      type="button"
                      onClick={() => toggleArea(area)}
                      aria-pressed={active}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] ${
                        active
                          ? 'border-[#0D6E6E] bg-[#0D6E6E] text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      <span>{area}</span>
                    </button>
                  );
                })}
              </div>
              {errors.affectedAreas && (
                <p role="alert" className="mt-2 text-xs font-medium text-rose-700">
                  {errors.affectedAreas}
                </p>
              )}
            </fieldset>

            {/* 4. Schedule & Contact Details */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="patient-name"
                  className="block text-sm font-semibold text-[#0F2438]"
                >
                  Nombre del paciente *
                </label>
                <input
                  id="patient-name"
                  type="text"
                  maxLength={80}
                  autoComplete="name"
                  value={patientName}
                  onChange={(e) => {
                    setPatientName(e.target.value);
                    setSubmittedSummary(null);
                    if (errors.patientName) {
                      setErrors((prev) => ({ ...prev, patientName: undefined }));
                    }
                  }}
                  placeholder="Ej. María González"
                  aria-invalid={Boolean(errors.patientName)}
                  className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F2438] placeholder:text-slate-400 focus:border-[#0D6E6E] focus:outline-none focus:ring-1 focus:ring-[#0D6E6E]"
                />
                {errors.patientName && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
                    {errors.patientName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="patient-phone"
                  className="block text-sm font-semibold text-[#0F2438]"
                >
                  Teléfono (opcional)
                </label>
                <input
                  id="patient-phone"
                  type="tel"
                  maxLength={20}
                  autoComplete="tel"
                  value={patientPhone}
                  onChange={(e) => {
                    setPatientPhone(e.target.value);
                    setSubmittedSummary(null);
                    if (errors.patientPhone) {
                      setErrors((prev) => ({ ...prev, patientPhone: undefined }));
                    }
                  }}
                  placeholder="Ej. 492 123 4567"
                  aria-invalid={Boolean(errors.patientPhone)}
                  className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F2438] tabular-nums placeholder:text-slate-400 focus:border-[#0D6E6E] focus:outline-none focus:ring-1 focus:ring-[#0D6E6E]"
                />
                {errors.patientPhone && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
                    {errors.patientPhone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="preferred-schedule"
                  className="block text-sm font-semibold text-[#0F2438]"
                >
                  Horario preferido de visita
                </label>
                <select
                  id="preferred-schedule"
                  value={schedule}
                  onChange={(e) => {
                    setSchedule(e.target.value as SchedulePreferenceId);
                    setSubmittedSummary(null);
                  }}
                  className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F2438] focus:border-[#0D6E6E] focus:outline-none focus:ring-1 focus:ring-[#0D6E6E]"
                >
                  {(Object.keys(SCHEDULE_LABELS) as SchedulePreferenceId[]).map((key) => (
                    <option key={key} value={key}>
                      {SCHEDULE_LABELS[key]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="patient-notes"
                  className="block text-sm font-semibold text-[#0F2438]"
                >
                  Nota breve (opcional)
                </label>
                <input
                  id="patient-notes"
                  type="text"
                  maxLength={240}
                  value={notes}
                  onChange={(e) => {
                    setNotes(e.target.value);
                    setSubmittedSummary(null);
                  }}
                  placeholder="Ej. Cuento con receta o estudio previo"
                  className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F2438] placeholder:text-slate-400 focus:border-[#0D6E6E] focus:outline-none focus:ring-1 focus:ring-[#0D6E6E]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0D6E6E] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#095252] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
            >
              <span>Generar Resumen para WhatsApp</span>
            </button>
          </form>

          {/* Right column: Live intake preview & direct WhatsApp launch */}
          <div
            ref={resultRef}
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5"
          >
            <p className="text-xs font-medium text-slate-500">
              Vista previa de tu solicitud
            </p>
            <h3 className="mt-1 text-lg font-semibold text-[#0F2438]">
              Resumen para {CLINIC_INFO.name}
            </h3>

            <dl className="mt-5 space-y-3 border-t border-slate-200/80 pt-5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Servicio</dt>
                <dd className="text-right font-medium text-[#0F2438]">
                  {SERVICE_LABELS[selectedService]}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Perfil</dt>
                <dd className="text-right font-medium text-[#0F2438]">
                  {PROFILE_LABELS[profile]}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Zona / Motivo</dt>
                <dd className="text-right font-medium text-[#0F2438]">
                  {selectedAreas.length > 0 ? selectedAreas.join(', ') : 'Sin seleccionar'}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Horario</dt>
                <dd className="text-right font-medium text-[#0F2438] tabular-nums">
                  {SCHEDULE_LABELS[schedule]}
                </dd>
              </div>
            </dl>

            {submittedSummary ? (
              <div className="mt-6 space-y-4 border-t border-slate-200/80 pt-6">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                  <p className="flex items-center gap-2 text-xs font-semibold text-emerald-900">
                    <Check className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                    <span>Resumen listo para enviar al consultorio</span>
                  </p>
                  <pre className="mt-2.5 whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-700">
                    {submittedSummary}
                  </pre>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F2438] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0D6E6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Enviar por WhatsApp ({CLINIC_INFO.secondaryPhoneDisplay})</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0F2438] transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                      <span>¡Copiado al portapapeles!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      <span>Copiar texto del resumen</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-slate-200/80 bg-[#F7F8FA] p-4 text-xs leading-relaxed text-slate-600">
                Escribe el nombre del paciente y presiona{' '}
                <strong className="font-semibold text-[#0F2438]">
                  Generar Resumen para WhatsApp
                </strong>{' '}
                para habilitar el envío directo al laboratorio.
              </div>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-5 text-xs text-slate-500">
              <span>¿Prefieres atención telefónica?</span>
              <a
                href={CLINIC_INFO.primaryPhoneTel}
                className="inline-flex items-center gap-1.5 font-semibold text-[#0F2438] tabular-nums hover:text-[#0D6E6E]"
              >
                <Phone className="h-3.5 w-3.5 text-[#0D6E6E]" aria-hidden="true" />
                <span>{CLINIC_INFO.primaryPhoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
