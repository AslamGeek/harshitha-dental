import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildTelHref,
  buildWhatsAppHref,
  formatWorkingHoursLine,
  getTimeSlotOptionsForDate,
  isValidEnquiryPhone,
  validateAppointmentEnquiry,
} from './clinicLogic';

test('buildTelHref cleans formatting into tel URI', () => {
  assert.equal(buildTelHref('+91 98494 12200'), 'tel:+919849412200');
  assert.equal(buildTelHref('+91-85642-53636'), 'tel:+918564253636');
});

test('isValidEnquiryPhone validates Indian mobile numbers properly', () => {
  assert.equal(isValidEnquiryPhone('9849412200'), true);
  assert.equal(isValidEnquiryPhone('+91 98494 12200'), true);
  assert.equal(isValidEnquiryPhone('09652717597'), true);
  assert.equal(isValidEnquiryPhone('12345'), false);
  assert.equal(isValidEnquiryPhone('5849412200'), false);
  assert.equal(isValidEnquiryPhone(''), false);
});

test('validateAppointmentEnquiry rejects empty or past-dated enquiries', () => {
  const emptyErrors = validateAppointmentEnquiry(
    {
      patientName: '',
      phone: '',
      branch: '',
      treatment: '',
      preferredDate: '',
      preferredTime: '',
      message: '',
    },
    '2026-12-23'
  );
  assert.ok(emptyErrors.patientName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.branch);
  assert.ok(emptyErrors.treatment);
  assert.ok(emptyErrors.preferredDate);
  assert.ok(emptyErrors.preferredTime);

  const pastDateErrors = validateAppointmentEnquiry(
    {
      patientName: 'Ananya Rao',
      phone: '+91 98494 12200',
      branch: 'proddatur',
      treatment: 'Dental Implants',
      preferredDate: '2026-12-01',
      preferredTime: 'Morning (09:30 AM – 11:30 AM)',
      message: '',
    },
    '2026-12-23'
  );
  assert.ok(pastDateErrors.preferredDate);
  assert.equal(pastDateErrors.patientName, undefined);
});

test('validateAppointmentEnquiry passes valid enquiry', () => {
  const errors = validateAppointmentEnquiry(
    {
      patientName: 'Suresh Reddy',
      phone: '9652717597',
      branch: 'yerraguntla',
      treatment: 'Root Canal Treatment',
      preferredDate: '2026-12-28',
      preferredTime: 'Evening (05:30 PM – 07:30 PM)',
      message: 'Mild sensitivity on lower right molar.',
    },
    '2026-12-23'
  );
  assert.deepEqual(errors, {});
});

test('buildWhatsAppHref stays disabled until explicitly verified', () => {
  assert.equal(
    buildWhatsAppHref({
      enabled: false,
      verifiedNumberDigits: '919849412200',
      branchName: 'Proddatur Branch',
      treatmentName: 'Dental Implants',
    }),
    null
  );
  assert.equal(
    buildWhatsAppHref({
      enabled: true,
      verifiedNumberDigits: null,
      branchName: 'Yerraguntla Branch',
    }),
    null
  );
  const href = buildWhatsAppHref({
    enabled: true,
    verifiedNumberDigits: '919849412200',
    branchName: 'Proddatur Branch',
    treatmentName: 'Dental Implants',
  });
  assert.ok(href && href.startsWith('https://wa.me/919849412200?text='));
  assert.ok(href && href.includes('Dental%20Implants'));
});

test('getTimeSlotOptionsForDate restricts Sunday to morning hours only', () => {
  // 2026-12-27 is a Sunday
  const sundaySlots = getTimeSlotOptionsForDate('2026-12-27');
  assert.equal(sundaySlots.length, 2);
  assert.ok(sundaySlots.every((slot) => slot.includes('Morning')));

  // 2026-12-28 is a Monday
  const mondaySlots = getTimeSlotOptionsForDate('2026-12-28');
  assert.equal(mondaySlots.length, 4);
});

test('formatWorkingHoursLine joins multiple sessions cleanly', () => {
  assert.equal(
    formatWorkingHoursLine({
      days: 'Monday to Saturday',
      sessions: [
        { label: 'Morning', start: '09:30 AM', end: '02:00 PM' },
        { label: 'Evening', start: '05:30 PM', end: '09:00 PM' },
      ],
    }),
    'Monday to Saturday: 09:30 AM – 02:00 PM & 05:30 PM – 09:00 PM'
  );
});
