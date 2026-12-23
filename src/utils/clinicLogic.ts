import type { BranchId, WorkingHoursGroup } from '../config/clinic';

export interface AppointmentEnquiryInput {
  patientName: string;
  phone: string;
  branch: BranchId | '';
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

export interface AppointmentValidationErrors {
  patientName?: string;
  phone?: string;
  branch?: string;
  treatment?: string;
  preferredDate?: string;
  preferredTime?: string;
}

/**
 * Formats an Indian or international phone string into a tel: URI.
 */
export function buildTelHref(e164: string): string {
  const cleaned = e164.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

/**
 * Normalizes a user-typed phone number by stripping spaces, dashes, and parentheses.
 */
export function normalizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

/**
 * Validates Indian 10-digit mobile numbers (with optional +91 / 91 / 0 prefix).
 */
export function isValidEnquiryPhone(raw: string): boolean {
  const digits = normalizePhoneDigits(raw);
  if (digits.length === 10) {
    return /^[6-9]\d{9}$/.test(digits);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return /^[6-9]\d{9}$/.test(digits.slice(1));
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return /^[6-9]\d{9}$/.test(digits.slice(2));
  }
  return false;
}

/**
 * Validates appointment enquiry form input and returns accessible field-level errors.
 */
export function validateAppointmentEnquiry(
  input: AppointmentEnquiryInput,
  todayIso?: string
): AppointmentValidationErrors {
  const errors: AppointmentValidationErrors = {};

  if (!input.patientName || input.patientName.trim().length < 2) {
    errors.patientName = 'Please enter the patient’s full name.';
  }

  if (!input.phone || !input.phone.trim()) {
    errors.phone = 'Please enter a mobile number so the clinic can confirm your slot.';
  } else if (!isValidEnquiryPhone(input.phone)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (input.branch !== 'proddatur' && input.branch !== 'yerraguntla') {
    errors.branch = 'Please choose your preferred clinic branch.';
  }

  if (!input.treatment || !input.treatment.trim()) {
    errors.treatment = 'Please select a treatment or reason for your visit.';
  }

  if (!input.preferredDate || !/^\d{4}-\d{2}-\d{2}$/.test(input.preferredDate)) {
    errors.preferredDate = 'Please choose a preferred appointment date.';
  } else if (todayIso && input.preferredDate < todayIso) {
    errors.preferredDate = 'Please select today or a future date.';
  }

  if (!input.preferredTime || !input.preferredTime.trim()) {
    errors.preferredTime = 'Please select a preferred session or time window.';
  }

  return errors;
}

/**
 * Builds a prefilled WhatsApp URL only when the branch number has been verified.
 * Returns null if WhatsApp is disabled or the branch number is unconfirmed.
 */
export function buildWhatsAppHref(params: {
  enabled: boolean;
  verifiedNumberDigits: string | null;
  branchName: string;
  treatmentName?: string;
}): string | null {
  if (!params.enabled || !params.verifiedNumberDigits) {
    return null;
  }
  const cleanDigits = params.verifiedNumberDigits.replace(/\D/g, '');
  if (cleanDigits.length < 10) {
    return null;
  }
  const parts = [`Hello Harshitha Dental Clinic (${params.branchName}).`];
  if (params.treatmentName) {
    parts.push(`I would like to enquire about ${params.treatmentName}.`);
  } else {
    parts.push('I would like to enquire about an appointment.');
  }
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(parts.join(' '))}`;
}

/**
 * Returns formatted local today date as YYYY-MM-DD for date input min validation.
 */
export function getLocalTodayIso(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Formats available session choices depending on whether a date falls on Sunday.
 */
export function getTimeSlotOptionsForDate(dateIso: string): string[] {
  const baseMorning = [
    'Morning (09:30 AM – 11:30 AM)',
    'Late Morning (11:30 AM – 02:00 PM)',
  ];
  const evening = [
    'Evening (05:30 PM – 07:30 PM)',
    'Late Evening (07:30 PM – 09:00 PM)',
  ];

  if (!dateIso || !/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) {
    return [...baseMorning, ...evening];
  }

  const [y, m, d] = dateIso.split('-').map(Number);
  const weekday = new Date(y, m - 1, d).getDay();
  // Sunday (0) operates morning session only.
  return weekday === 0 ? baseMorning : [...baseMorning, ...evening];
}

/**
 * Flattens centralized working hours into accessible readable text lines.
 */
export function formatWorkingHoursLine(group: WorkingHoursGroup): string {
  const ranges = group.sessions.map((s) => `${s.start} – ${s.end}`).join(' & ');
  return `${group.days}: ${ranges}`;
}

/**
 * Generates a simple non-cryptographic enquiry reference ID for patient acknowledgement.
 */
export function generateEnquiryReference(branch: BranchId, now: Date = new Date()): string {
  const prefix = branch === 'proddatur' ? 'HDC-P' : 'HDC-Y';
  const datePart = `${String(now.getFullYear()).slice(-2)}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  const timePart = `${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;
  const rand = String(Math.floor(100 + Math.random() * 900));
  return `${prefix}-${datePart}-${timePart}${rand}`;
}
