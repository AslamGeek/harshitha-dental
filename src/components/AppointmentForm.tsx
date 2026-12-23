import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Phone } from 'lucide-react';
import { CLINIC_CONFIG, getLocationById } from '../config/clinic';
import type { BranchId } from '../config/clinic';
import {
  buildTelHref,
  getLocalTodayIso,
  getTimeSlotOptionsForDate,
  validateAppointmentEnquiry,
} from '../utils/clinicLogic';
import type { AppointmentValidationErrors } from '../utils/clinicLogic';

interface SubmissionResult {
  referenceId: string;
  branchName: string;
  patientName: string;
  preferredDate: string;
  preferredTime: string;
  treatment: string;
  notice: string;
}

export function AppointmentForm() {
  const [searchParams] = useSearchParams();
  const initialBranch = useMemo<BranchId | ''>(() => {
    const b = searchParams.get('branch');
    return b === 'proddatur' || b === 'yerraguntla' ? b : 'proddatur';
  }, [searchParams]);

  const initialTreatment = useMemo(() => {
    const t = searchParams.get('treatment');
    if (!t) return '';
    const matchBySlug = CLINIC_CONFIG.treatments.find((item) => item.slug === t);
    if (matchBySlug) return matchBySlug.name;
    const matchByName = CLINIC_CONFIG.treatments.find(
      (item) => item.name.toLowerCase() === t.toLowerCase()
    );
    return matchByName ? matchByName.name : t;
  }, [searchParams]);

  const initialMessage = useMemo(() => {
    const doctorId = searchParams.get('doctor');
    if (!doctorId) return '';
    const doc = CLINIC_CONFIG.doctors.find((d) => d.id === doctorId);
    return doc ? `Consultation preference: ${doc.name} (${doc.designation}).` : '';
  }, [searchParams]);

  const todayIso = useMemo(() => getLocalTodayIso(), []);

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [branch, setBranch] = useState<BranchId | ''>(initialBranch);
  const [treatment, setTreatment] = useState(initialTreatment);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [message, setMessage] = useState(initialMessage);
  const [errors, setErrors] = useState<AppointmentValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const timeSlots = useMemo(() => getTimeSlotOptionsForDate(preferredDate), [preferredDate]);

  useEffect(() => {
    const branchParam = searchParams.get('branch');
    if (branchParam === 'proddatur' || branchParam === 'yerraguntla') {
      setBranch(branchParam);
    }
    if (initialTreatment) {
      setTreatment(initialTreatment);
    }
    if (initialMessage) {
      setMessage(initialMessage);
    }
  }, [searchParams, initialTreatment, initialMessage]);

  useEffect(() => {
    if (preferredTime && !timeSlots.includes(preferredTime)) {
      setPreferredTime('');
    }
  }, [timeSlots, preferredTime]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError(null);

    const payload = {
      patientName: patientName.trim(),
      phone: phone.trim(),
      branch,
      treatment: treatment.trim(),
      preferredDate,
      preferredTime,
      message: message.trim(),
    };

    const nextErrors = validateAppointmentEnquiry(payload, todayIso);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.errors && typeof data.errors === 'object') {
          setErrors(data.errors as AppointmentValidationErrors);
        }
        setSubmitError(
          typeof data.error === 'string'
            ? data.error
            : 'Unable to submit your enquiry right now. Please call our branch desk directly.'
        );
        return;
      }

      const branchDetails = getLocationById((branch || 'proddatur') as BranchId);
      setResult({
        referenceId: data.referenceId,
        branchName: branchDetails.name,
        patientName: payload.patientName,
        preferredDate: payload.preferredDate,
        preferredTime: payload.preferredTime,
        treatment: payload.treatment,
        notice:
          data.notice ||
          'Your request has been received. Our clinic desk will call you to confirm availability.',
      });
    } catch {
      setSubmitError(
        'A network error interrupted your submission. Please try again or call our branch support desk.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setResult(null);
    setPatientName('');
    setPhone('');
    setTreatment('');
    setPreferredDate('');
    setPreferredTime('');
    setMessage('');
    setErrors({});
    setSubmitError(null);
  }

  if (result) {
    const chosenBranch = getLocationById(
      result.branchName.toLowerCase().includes('yerraguntla') ? 'yerraguntla' : 'proddatur'
    );
    return (
      <div
        id="request-appointment"
        className="scroll-mt-20 md:scroll-mt-24 bg-white border border-[#E6ECEF] rounded-lg p-7 sm:p-10"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#176B61] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#122023]">
              Enquiry Received
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#526266]">{result.notice}</p>
          </div>
        </div>

        <dl className="mt-7 divide-y divide-[#E8EEF1] border-t border-b border-[#E8EEF1] text-sm">
          <div className="py-3 flex justify-between gap-4">
            <dt className="text-[#526266]">Reference ID</dt>
            <dd className="font-medium text-[#123F47] tabular-nums">{result.referenceId}</dd>
          </div>
          <div className="py-3 flex justify-between gap-4">
            <dt className="text-[#526266]">Patient Name</dt>
            <dd className="font-medium text-[#122023] text-right">{result.patientName}</dd>
          </div>
          <div className="py-3 flex justify-between gap-4">
            <dt className="text-[#526266]">Branch</dt>
            <dd className="font-medium text-[#122023] text-right">{result.branchName}</dd>
          </div>
          <div className="py-3 flex justify-between gap-4">
            <dt className="text-[#526266]">Reason for Visit</dt>
            <dd className="font-medium text-[#122023] text-right">{result.treatment}</dd>
          </div>
          <div className="py-3 flex justify-between gap-4">
            <dt className="text-[#526266]">Requested Date</dt>
            <dd className="font-medium text-[#122023] tabular-nums text-right">
              {result.preferredDate}
            </dd>
          </div>
          <div className="py-3 flex justify-between gap-4">
            <dt className="text-[#526266]">Preferred Session</dt>
            <dd className="font-medium text-[#122023] text-right">{result.preferredTime}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-2.5 text-sm font-medium text-white bg-[#123F47] hover:bg-[#0D2F35] rounded-md transition-colors"
          >
            Submit Another Enquiry
          </button>
          <a
            href={buildTelHref(chosenBranch.phones[0].e164)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#123F47] hover:text-[#176B61] tabular-nums"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Need urgent help? Call {chosenBranch.phones[0].display}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      id="request-appointment"
      onSubmit={handleSubmit}
      noValidate
      className="scroll-mt-20 md:scroll-mt-24 bg-white border border-[#E6ECEF] rounded-lg p-6 sm:p-9 space-y-6"
    >
      <div>
        <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#122023]">
          Request an Appointment
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#526266]">
          This form submits an appointment request only. Our clinic team will contact you by phone to confirm slot availability.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-4 rounded-md bg-[#FDF2F2] border border-[#E5B8B8] text-sm text-[#7A2020]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="patient-name" className="block text-sm font-medium text-[#122023] mb-1.5">
            Patient name <span className="text-[#8B2C2C]">*</span>
          </label>
          <input
            id="patient-name"
            name="patientName"
            type="text"
            autoComplete="name"
            value={patientName}
            onChange={(e) => {
              setPatientName(e.target.value);
              if (errors.patientName) setErrors((prev) => ({ ...prev, patientName: undefined }));
            }}
            aria-invalid={Boolean(errors.patientName)}
            aria-describedby={errors.patientName ? 'patient-name-error' : undefined}
            placeholder="Full name"
            className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#122023] placeholder:text-[#8A9292] focus:border-[#123F47] focus:outline-none ${
              errors.patientName ? 'border-[#9B2C2C]' : 'border-[#E6ECEF]'
            }`}
          />
          {errors.patientName && (
            <p id="patient-name-error" className="mt-1.5 text-xs text-[#8B2C2C]">
              {errors.patientName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="patient-phone" className="block text-sm font-medium text-[#122023] mb-1.5">
            Phone number <span className="text-[#8B2C2C]">*</span>
          </label>
          <input
            id="patient-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'patient-phone-error' : undefined}
            placeholder="+91 98494 00000"
            className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#122023] placeholder:text-[#8A9292] tabular-nums focus:border-[#123F47] focus:outline-none ${
              errors.phone ? 'border-[#9B2C2C]' : 'border-[#E6ECEF]'
            }`}
          />
          {errors.phone && (
            <p id="patient-phone-error" className="mt-1.5 text-xs text-[#8B2C2C]">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="preferred-branch" className="block text-sm font-medium text-[#122023] mb-1.5">
            Preferred branch <span className="text-[#8B2C2C]">*</span>
          </label>
          <select
            id="preferred-branch"
            name="branch"
            value={branch}
            onChange={(e) => {
              setBranch(e.target.value as BranchId | '');
              if (errors.branch) setErrors((prev) => ({ ...prev, branch: undefined }));
            }}
            aria-invalid={Boolean(errors.branch)}
            aria-describedby={errors.branch ? 'preferred-branch-error' : undefined}
            className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#122023] focus:border-[#123F47] focus:outline-none ${
              errors.branch ? 'border-[#9B2C2C]' : 'border-[#E6ECEF]'
            }`}
          >
            <option value="">Select branch</option>
            {CLINIC_CONFIG.locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}
              </option>
            ))}
          </select>
          {errors.branch && (
            <p id="preferred-branch-error" className="mt-1.5 text-xs text-[#8B2C2C]">
              {errors.branch}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="treatment-select" className="block text-sm font-medium text-[#122023] mb-1.5">
            Treatment or reason for visit <span className="text-[#8B2C2C]">*</span>
          </label>
          <select
            id="treatment-select"
            name="treatment"
            value={treatment}
            onChange={(e) => {
              setTreatment(e.target.value);
              if (errors.treatment) setErrors((prev) => ({ ...prev, treatment: undefined }));
            }}
            aria-invalid={Boolean(errors.treatment)}
            aria-describedby={errors.treatment ? 'treatment-select-error' : undefined}
            className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#122023] focus:border-[#123F47] focus:outline-none ${
              errors.treatment ? 'border-[#9B2C2C]' : 'border-[#E6ECEF]'
            }`}
          >
            <option value="">Select treatment</option>
            <option value="General Consultation / Check-up">General Consultation / Check-up</option>
            {CLINIC_CONFIG.treatments.map((item) => (
              <option key={item.slug} value={item.name}>
                {item.name}
              </option>
            ))}
            <option value="Tooth Pain / Urgent Concern">Tooth Pain / Urgent Concern</option>
          </select>
          {errors.treatment && (
            <p id="treatment-select-error" className="mt-1.5 text-xs text-[#8B2C2C]">
              {errors.treatment}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="preferred-date" className="block text-sm font-medium text-[#122023] mb-1.5">
            Preferred appointment date <span className="text-[#8B2C2C]">*</span>
          </label>
          <input
            id="preferred-date"
            name="preferredDate"
            type="date"
            min={todayIso}
            value={preferredDate}
            onChange={(e) => {
              setPreferredDate(e.target.value);
              if (errors.preferredDate) setErrors((prev) => ({ ...prev, preferredDate: undefined }));
            }}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? 'preferred-date-error' : undefined}
            className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#122023] tabular-nums focus:border-[#123F47] focus:outline-none ${
              errors.preferredDate ? 'border-[#9B2C2C]' : 'border-[#E6ECEF]'
            }`}
          />
          {errors.preferredDate && (
            <p id="preferred-date-error" className="mt-1.5 text-xs text-[#8B2C2C]">
              {errors.preferredDate}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="preferred-time" className="block text-sm font-medium text-[#122023] mb-1.5">
            Preferred time <span className="text-[#8B2C2C]">*</span>
          </label>
          <select
            id="preferred-time"
            name="preferredTime"
            value={preferredTime}
            onChange={(e) => {
              setPreferredTime(e.target.value);
              if (errors.preferredTime) setErrors((prev) => ({ ...prev, preferredTime: undefined }));
            }}
            aria-invalid={Boolean(errors.preferredTime)}
            aria-describedby={errors.preferredTime ? 'preferred-time-error' : undefined}
            className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#122023] focus:border-[#123F47] focus:outline-none ${
              errors.preferredTime ? 'border-[#9B2C2C]' : 'border-[#E6ECEF]'
            }`}
          >
            <option value="">Select session</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p id="preferred-time-error" className="mt-1.5 text-xs text-[#8B2C2C]">
              {errors.preferredTime}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="patient-message" className="block text-sm font-medium text-[#122023] mb-1.5">
          Optional message
        </label>
        <textarea
          id="patient-message"
          name="message"
          rows={3}
          maxLength={1000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share any symptoms, preferred specialist, or questions before your visit."
          className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#E6ECEF] bg-white text-[#122023] placeholder:text-[#8A9292] focus:border-[#123F47] focus:outline-none resize-y"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#123F47] hover:bg-[#0D2F35] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap"
        >
          {submitting ? 'Submitting Enquiry…' : 'Send Appointment Enquiry'}
        </button>
        <p className="text-xs text-[#526266]">
          Sunday visits operate morning session only (09:30 AM – 02:00 PM).
        </p>
      </div>
    </form>
  );
}
