import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AFFECTED_AREA_OPTIONS,
  CLINIC_INFO,
  CONDITION_GROUPS,
  REAL_CASE_GALLERY,
  SPECIALTIES,
  buildAssessmentSummary,
  buildWhatsAppUrl,
  filterSpecialties,
  getDefaultAreasForService,
  sanitizeExternalUrl,
  sanitizePlainText,
  validateAssessmentInput,
} from './assessment';

test('CLINIC_INFO and REAL_CASE_GALLERY expose verified local assets and specialist details', () => {
  assert.match(CLINIC_INFO.specialist, /Nidal Nofal/);
  assert.equal(CLINIC_INFO.email, 'nidal_1nofal@yahoo.com');
  assert.equal(REAL_CASE_GALLERY.length, 4);
  for (const item of REAL_CASE_GALLERY) {
    assert.ok(item.image.startsWith('/src/assets/real/'));
    assert.ok(item.imageAlt.length > 10);
  }
});

test('CONDITION_GROUPS and getDefaultAreasForService map to valid intake options', () => {
  assert.equal(CONDITION_GROUPS.length, 3);
  for (const group of CONDITION_GROUPS) {
    assert.ok(group.items.length >= 3);
    for (const item of group.items) {
      assert.ok(item.areas.length > 0);
      for (const area of item.areas) {
        assert.ok(AFFECTED_AREA_OPTIONS.includes(area));
      }
    }
  }
  assert.deepEqual(getDefaultAreasForService('protesis'), ['Miembro inferior']);
  assert.deepEqual(getDefaultAreasForService('ortesis'), ['Rodilla']);
});

test('filterSpecialties returns all items for "all" and narrows by category', () => {
  assert.equal(filterSpecialties(SPECIALTIES, 'all').length, 3);
  const plantillas = filterSpecialties(SPECIALTIES, 'plantillas');
  assert.equal(plantillas.length, 1);
  assert.equal(plantillas[0].id, 'plantillas-medida');

  const protesis = filterSpecialties(SPECIALTIES, 'protesis');
  assert.equal(protesis.length, 1);
  assert.equal(protesis[0].id, 'protesis-extremidades');
});

test('validateAssessmentInput flags missing name, invalid phone, and empty affected areas', () => {
  const invalid = validateAssessmentInput({
    patientName: ' ',
    patientPhone: '49212',
    service: 'plantillas',
    profile: 'adulto',
    affectedAreas: [],
    schedule: 'manana',
    notes: '',
  });

  assert.ok(invalid.patientName);
  assert.ok(invalid.patientPhone);
  assert.ok(invalid.affectedAreas);
});

test('validateAssessmentInput passes with valid patient name, optional empty phone, and selected area', () => {
  const valid = validateAssessmentInput({
    patientName: 'María González',
    patientPhone: '',
    service: 'ortesis',
    profile: 'mayor',
    affectedAreas: ['Rodilla'],
    schedule: 'sabado',
    notes: 'Dolor al caminar',
  });

  assert.deepEqual(valid, {});
});

test('buildAssessmentSummary and buildWhatsAppUrl format clinic WhatsApp payload accurately', () => {
  const summary = buildAssessmentSummary({
    patientName: 'Carlos Ramírez',
    patientPhone: '492 555 0199',
    service: 'plantillas',
    profile: 'deportista',
    affectedAreas: ['Pie plano / Arco', 'Talón / Planta del pie'],
    schedule: 'tarde',
    notes: 'Corredor amateur',
  });

  assert.match(summary, /Ortopedia Nofal/);
  assert.match(summary, /Carlos Ramírez/);
  assert.match(summary, /Pie plano \/ Arco, Talón \/ Planta del pie/);
  assert.match(summary, /492 555 0199/);

  const url = buildWhatsAppUrl(CLINIC_INFO.whatsappDigits, summary);
  assert.ok(url.startsWith('https://wa.me/524922257244?text='));
  assert.ok(url.includes(encodeURIComponent('Carlos Ramírez')));
});

test('security helpers sanitize control characters, HTML tags, allowlists, and external URLs', () => {
  const cleaned = sanitizePlainText('<script>alert(1)</script>\u202EJuan Pérez\u0007', 80);
  assert.equal(cleaned.includes('<'), false);
  assert.equal(cleaned.includes('>'), false);
  assert.equal(cleaned.includes('\u202E'), false);
  assert.match(cleaned, /Juan Pérez/);

  assert.equal(
    sanitizeExternalUrl('javascript:alert(1)', ['wa.me']),
    '#'
  );
  assert.equal(
    sanitizeExternalUrl('http://wa.me/524922257244', ['wa.me']),
    '#'
  );
  assert.equal(
    sanitizeExternalUrl('https://evil.example/phish', ['wa.me']),
    '#'
  );

  const summary = buildAssessmentSummary({
    patientName: '<img src=x>Ana López',
    patientPhone: '',
    service: 'plantillas',
    profile: 'adulto',
    affectedAreas: ['Pie plano / Arco', '<script>bad</script>'],
    schedule: 'manana',
    notes: 'Nota\ncon\u0000control',
  });
  assert.equal(summary.includes('<'), false);
  assert.equal(summary.includes('bad'), false);
});
