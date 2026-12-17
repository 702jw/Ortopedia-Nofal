export type ServiceCategory = 'all' | 'protesis' | 'ortesis' | 'plantillas';

export type IntakeServiceId = 'plantillas' | 'ortesis' | 'protesis' | 'dolor';

export type PatientProfileId = 'adulto' | 'pediatrico' | 'mayor' | 'deportista';

export type SchedulePreferenceId = 'manana' | 'tarde' | 'sabado';

export interface SpecialtyItem {
  id: string;
  category: Exclude<ServiceCategory, 'all'>;
  intakeService: IntakeServiceId;
  kicker: string;
  title: string;
  summary: string;
  details: string[];
  image: string;
  imageAlt: string;
}

export interface IntakeInput {
  patientName: string;
  patientPhone: string;
  service: IntakeServiceId;
  profile: PatientProfileId;
  affectedAreas: string[];
  schedule: SchedulePreferenceId;
  notes: string;
}

export interface IntakeValidationErrors {
  patientName?: string;
  patientPhone?: string;
  affectedAreas?: string;
}

export interface RealGalleryPhoto {
  id: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface ConditionEntry {
  id: string;
  label: string;
  detail: string;
  service: IntakeServiceId;
  areas: string[];
}

export interface ConditionGroup {
  id: string;
  title: string;
  items: ConditionEntry[];
}

export interface ClinicInfo {
  name: string;
  specialist: string;
  sinceYear: string;
  tagline: string;
  address: string;
  postalCode: string;
  city: string;
  email: string;
  facebookUrl: string;
  primaryPhoneDisplay: string;
  primaryPhoneTel: string;
  secondaryPhoneDisplay: string;
  secondaryPhoneTel: string;
  whatsappDigits: string;
  mapsUrl: string;
  hoursWeekday: string;
  hoursSaturday: string;
  hoursSunday: string;
}

export const CLINIC_INFO: ClinicInfo = {
  name: 'Ortopedia Nofal',
  specialist: 'Lic. Nidal Nofal · Especialista en Órtesis y Prótesis',
  sinceYear: '2013',
  tagline: 'Laboratorio de Órtesis, Prótesis y Plantillas a la Medida',
  address: 'Av. García Salinas #323, Fracc. Las Arboledas',
  postalCode: 'C.P. 98608',
  city: 'Guadalupe, Zacatecas',
  email: 'nidal_1nofal@yahoo.com',
  facebookUrl: 'https://www.facebook.com/ortopedianofal/',
  primaryPhoneDisplay: '492 923 8123',
  primaryPhoneTel: 'tel:+524929238123',
  secondaryPhoneDisplay: '492 225 7244',
  secondaryPhoneTel: 'tel:+524922257244',
  whatsappDigits: '524922257244',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Garcia+Salinas+323+Las+Arboledas+Guadalupe+Zacatecas',
  hoursWeekday: 'Lunes a Viernes · 9:30 AM – 8:00 PM',
  hoursSaturday: 'Sábados · 10:00 AM – 5:30 PM',
  hoursSunday: 'Domingos · Cerrado',
};

export const REAL_CASE_GALLERY: RealGalleryPhoto[] = [
  {
    id: 'real-protesis',
    title: 'Adaptación de Prótesis',
    caption: 'Pruebas reales de marcha y estabilidad directamente en consultorio.',
    image: '/src/assets/real/nofal_protesis_real.jpg',
    imageAlt:
      'Paciente realizando prueba de marcha con prótesis de miembro inferior dentro de Ortopedia Nofal en Guadalupe',
    objectPosition: 'center 68%',
  },
  {
    id: 'real-ortesis',
    title: 'Órtesis Articuladas a la Medida',
    caption: 'Dispositivos ortopédicos y calzado terapéutico fabricados según diagnóstico.',
    image: '/src/assets/real/nofal_ortesis_real.jpg',
    imageAlt:
      'Órtesis articulada fabricada a la medida con zapato ortopédico elaborada en Ortopedia Nofal',
  },
  {
    id: 'real-plantillas',
    title: 'Plantillas Personalizadas',
    caption: 'Modelos y materiales adaptados a la anatomía y carga de cada pie.',
    image: '/src/assets/real/nofal_plantillas_real.jpg',
    imageAlt:
      'Muestra real de plantillas ortopédicas y taloneras elaboradas en el laboratorio de Ortopedia Nofal',
  },
  {
    id: 'real-pie-plano',
    title: 'Estudio en Podoscopio',
    caption: 'Valoración visual de apoyo plantar y pie plano para niños y adultos.',
    image: '/src/assets/real/nofal_pieplano_real.jpg',
    imageAlt:
      'Evaluación real de apoyo plantar y arco del pie sobre podoscopio en consulta',
  },
];

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: 'protesis-extremidades',
    category: 'protesis',
    intakeService: 'protesis',
    kicker: '01 · Movilidad Funcional',
    title: 'Prótesis de Extremidades',
    summary:
      'Diseño, fabricación y alineación personalizada de prótesis de miembro superior e inferior adaptadas a tu actividad diaria.',
    details: [
      'Prótesis para miembro inferior y superior',
      'Toma de molde y ajuste progresivo en laboratorio',
      'Acompañamiento cercano para adaptación segura',
    ],
    image: '/src/assets/images/service_protesis_precision_1797541786350.jpg',
    imageAlt:
      'Componente protésico moderno de fibra de carbono y titanio sobre piedra natural en estudio clínico',
  },
  {
    id: 'ortesis-soportes',
    category: 'ortesis',
    intakeService: 'ortesis',
    kicker: '02 · Estabilidad y Soporte',
    title: 'Órtesis y Dispositivos de Apoyo',
    summary:
      'Soporte biomecánico a la medida para rodilla, tobillo, pie y cadera, enfocado en estabilizar y proteger tus articulaciones.',
    details: [
      'Órtesis articulares para rodilla, tobillo y cadera',
      'Dispositivos terapéuticos y post-operatorios',
      'Materiales ligeros, resistentes y transpirables',
    ],
    image: '/src/assets/images/service_ortesis_support_1797541784426.jpg',
    imageAlt:
      'Órtesis articulada de rodilla y tobillo con estructura ligera de aluminio y textiles médicos transpirables',
  },
  {
    id: 'plantillas-medida',
    category: 'plantillas',
    intakeService: 'plantillas',
    kicker: '03 · Pisada y Postura',
    title: 'Plantillas Ortopédicas a la Medida',
    summary:
      'Evaluación clínica de la pisada y fabricación personalizada para aliviar dolor de pie, pie plano, rodilla y cadera.',
    details: [
      'Corrección de pie plano y distribución de cargas',
      'Alivio de molestias en talón, arco, rodilla y cadera',
      'Modelos cómodos para calzado diario o deportivo',
    ],
    image: '/src/assets/images/service_plantillas_custom_1797541787104.jpg',
    imageAlt:
      'Par de plantillas ortopédicas moldeadas a la medida junto a calibrador clínico de medición plantar',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Valoración Clínica Personalizada',
    description:
      'Escuchamos tus síntomas, revisamos tu pisada, postura o indicación médica y definimos qué solución ortopédica necesitas realmente.',
  },
  {
    step: '02',
    title: 'Toma de Molde y Fabricación',
    description:
      'Trabajamos directamente en nuestro laboratorio de Guadalupe para diseñar tu plantilla, órtesis o prótesis con medidas exactas.',
  },
  {
    step: '03',
    title: 'Prueba, Ajuste y Seguimiento',
    description:
      'Validamos comodidad y alineación contigo puesto y realizamos los ajustes necesarios para que camines con seguridad.',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'cita-previa',
    question: '¿Necesito agendar cita antes de acudir a valoración?',
    answer:
      'Te recomendamos enviar tu pre-valoración por WhatsApp o llamar al 492 923 8123 para apartar tu horario y atenderte sin esperas, aunque también atendemos consultas directas dentro de nuestro horario habitual.',
  },
  {
    id: 'edades',
    question: '¿Atienden tanto a niños como a adultos y adultos mayores?',
    answer:
      'Sí. Realizamos valoraciones y dispositivos a la medida para niños (como seguimiento de pie plano), adultos con molestias laborales o deportivas y adultos mayores que requieren soporte o rehabilitación.',
  },
  {
    id: 'pie-rodilla-cadera',
    question: '¿Las plantillas a la medida ayudan con dolor de rodilla o cadera?',
    answer:
      'Una alteración en el apoyo del pie repercute en la alineación de tobillos, rodillas y cadera. En la valoración física revisamos si unas plantillas personalizadas o una órtesis específica son lo más adecuado para tu caso.',
  },
  {
    id: 'ubicacion-horario',
    question: '¿Dónde están ubicados y cuál es su horario de atención?',
    answer:
      'Estamos en Av. García Salinas #323, Fracc. Las Arboledas, Guadalupe, Zacatecas. Atendemos de lunes a viernes de 9:30 AM a 8:00 PM y los sábados de 10:00 AM a 5:30 PM.',
  },
];

export const SERVICE_LABELS: Record<IntakeServiceId, string> = {
  plantillas: 'Plantillas ortopédicas a la medida',
  ortesis: 'Órtesis o soporte articular',
  protesis: 'Prótesis de extremidad superior o inferior',
  dolor: 'Valoración por dolor de pie, rodilla o cadera',
};

export const PROFILE_LABELS: Record<PatientProfileId, string> = {
  adulto: 'Adulto',
  pediatrico: 'Niño / Pediátrico',
  mayor: 'Adulto mayor',
  deportista: 'Deportista',
};

export const SCHEDULE_LABELS: Record<SchedulePreferenceId, string> = {
  manana: 'Entre semana · Mañana (9:30 AM – 2:00 PM)',
  tarde: 'Entre semana · Tarde (2:00 PM – 8:00 PM)',
  sabado: 'Sábado (10:00 AM – 5:30 PM)',
};

export const AFFECTED_AREA_OPTIONS = [
  'Pie plano / Arco',
  'Talón / Planta del pie',
  'Tobillo',
  'Rodilla',
  'Cadera / Postura',
  'Miembro superior',
  'Miembro inferior',
];

export const CONDITION_GROUPS: ConditionGroup[] = [
  {
    id: 'pie-pisada',
    title: 'Pie y Pisada',
    items: [
      {
        id: 'pie-plano',
        label: 'Pie plano infantil y adulto',
        detail: 'Valoración en podoscopio y soporte de arco a la medida.',
        service: 'plantillas',
        areas: ['Pie plano / Arco'],
      },
      {
        id: 'fascitis-espolon',
        label: 'Dolor de talón y fascitis plantar',
        detail: 'Descarga plantar personalizada para uso diario o laboral.',
        service: 'plantillas',
        areas: ['Talón / Planta del pie'],
      },
      {
        id: 'pie-diabetico',
        label: 'Pie sensible y distribución de carga',
        detail: 'Materiales suaves con ajuste anatómico sin puntos de presión.',
        service: 'plantillas',
        areas: ['Pie plano / Arco', 'Talón / Planta del pie'],
      },
    ],
  },
  {
    id: 'rodilla-tobillo',
    title: 'Rodilla, Tobillo y Soporte',
    items: [
      {
        id: 'dolor-rodilla',
        label: 'Desgaste o dolor de rodilla al caminar',
        detail: 'Corrección de alineación desde la pisada o soporte articular.',
        service: 'dolor',
        areas: ['Rodilla'],
      },
      {
        id: 'ortesis-tobillo',
        label: 'Inestabilidad de tobillo y esguinces',
        detail: 'Órtesis articuladas y estabilizadores ligeros a la medida.',
        service: 'ortesis',
        areas: ['Tobillo'],
      },
      {
        id: 'post-operatorio',
        label: 'Soporte terapéutico y rehabilitación',
        detail: 'Dispositivos ortopédicos y calzado terapéutico según receta.',
        service: 'ortesis',
        areas: ['Rodilla', 'Tobillo'],
      },
    ],
  },
  {
    id: 'protesis-postura',
    title: 'Prótesis y Alineación',
    items: [
      {
        id: 'protesis-inferior',
        label: 'Prótesis de miembro inferior',
        detail: 'Toma de molde, alineación y prueba de marcha en laboratorio.',
        service: 'protesis',
        areas: ['Miembro inferior'],
      },
      {
        id: 'protesis-superior',
        label: 'Prótesis de miembro superior',
        detail: 'Adaptación funcional y seguimiento cercano para uso cotidiano.',
        service: 'protesis',
        areas: ['Miembro superior'],
      },
      {
        id: 'cadera-postura',
        label: 'Desbalance de cadera y postura',
        detail: 'Compensación de altura y revisión integral de apoyo.',
        service: 'dolor',
        areas: ['Cadera / Postura'],
      },
    ],
  },
];

export function getDefaultAreasForService(service: IntakeServiceId): string[] {
  switch (service) {
    case 'protesis':
      return ['Miembro inferior'];
    case 'ortesis':
      return ['Rodilla'];
    case 'dolor':
      return ['Rodilla', 'Cadera / Postura'];
    case 'plantillas':
    default:
      return ['Pie plano / Arco'];
  }
}

export function filterSpecialties(
  items: SpecialtyItem[],
  category: ServiceCategory
): SpecialtyItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

const MAX_NAME_LENGTH = 80;
const MAX_NOTES_LENGTH = 240;

export function sanitizePlainText(value: string, maxLength: number): string {
  return value
    .replace(/[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E]/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function sanitizeExternalUrl(
  rawUrl: string,
  allowedHosts: readonly string[]
): string {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') {
      return '#';
    }
    if (!allowedHosts.includes(parsed.hostname.toLowerCase())) {
      return '#';
    }
    return parsed.toString();
  } catch {
    return '#';
  }
}

export function validateAssessmentInput(
  input: IntakeInput
): IntakeValidationErrors {
  const errors: IntakeValidationErrors = {};
  const trimmedName = sanitizePlainText(input.patientName, MAX_NAME_LENGTH);
  const cleanDigits = input.patientPhone.replace(/\D/g, '');
  const validAreas = input.affectedAreas.filter((area) =>
    AFFECTED_AREA_OPTIONS.includes(area)
  );

  if (trimmedName.length < 2) {
    errors.patientName = 'Por favor escribe el nombre del paciente.';
  }

  if (
    input.patientPhone.trim().length > 0 &&
    (cleanDigits.length < 10 || cleanDigits.length > 15)
  ) {
    errors.patientPhone =
      'Si agregas teléfono, ingresa entre 10 y 15 dígitos (ej. 492 123 4567).';
  }

  if (validAreas.length === 0) {
    errors.affectedAreas = 'Selecciona al menos una zona o motivo de consulta.';
  }

  return errors;
}

export function buildAssessmentSummary(input: IntakeInput): string {
  const safeName = sanitizePlainText(input.patientName, MAX_NAME_LENGTH);
  const cleanDigits = input.patientPhone.replace(/\D/g, '').slice(0, 15);
  const safeNotes = sanitizePlainText(input.notes, MAX_NOTES_LENGTH);
  const validAreas = input.affectedAreas.filter((area) =>
    AFFECTED_AREA_OPTIONS.includes(area)
  );

  const areasText =
    validAreas.length > 0 ? validAreas.join(', ') : 'Por definir en consulta';
  const phoneLine = cleanDigits
    ? `Teléfono de contacto: ${sanitizePlainText(input.patientPhone, 20)}`
    : 'Teléfono de contacto: Por confirmar en este chat';
  const notesLine = safeNotes
    ? `Comentarios: ${safeNotes}`
    : 'Comentarios: Sin notas adicionales';

  return [
    'Hola, Ortopedia Nofal. Solicito una valoración clínica:',
    `• Paciente: ${safeName}`,
    `• Perfil: ${PROFILE_LABELS[input.profile]}`,
    `• Servicio de interés: ${SERVICE_LABELS[input.service]}`,
    `• Zona / Motivo: ${areasText}`,
    `• Horario preferido: ${SCHEDULE_LABELS[input.schedule]}`,
    `• ${phoneLine}`,
    `• ${notesLine}`,
  ].join('\n');
}

export function buildWhatsAppUrl(
  whatsappDigits: string,
  message: string
): string {
  const sanitized = whatsappDigits.replace(/\D/g, '');
  if (sanitized.length < 10 || sanitized.length > 15) {
    return '#';
  }
  const safeMessage = message.slice(0, 1200);
  return sanitizeExternalUrl(
    `https://wa.me/${sanitized}?text=${encodeURIComponent(safeMessage)}`,
    ['wa.me']
  );
}
