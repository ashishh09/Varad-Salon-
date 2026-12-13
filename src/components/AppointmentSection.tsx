import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Loader2,
  MessageSquare,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  TIME_SLOTS,
} from '../data/salonData';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  getTodayLocalISO,
  isTimeSlotInPastForDate,
  validateAppointmentForm,
  type AppointmentFormValues,
  type AppointmentValidationErrors,
} from '../utils/booking';

interface AppointmentSectionProps {
  selectedService: string;
  bookingTriggerCount: number;
}

export default function AppointmentSection({
  selectedService,
  bookingTriggerCount,
}: AppointmentSectionProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const minDate = getTodayLocalISO();

  const [values, setValues] = useState<AppointmentFormValues>({
    customerName: '',
    mobileNumber: '',
    service: selectedService || SALON_SERVICES[0].name,
    preferredDate: minDate,
    preferredTime: '',
    message: '',
  });

  const [errors, setErrors] = useState<AppointmentValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [readyUrl, setReadyUrl] = useState<string | null>(null);
  const [readyMessage, setReadyMessage] = useState<string>('');
  const [copiedMessage, setCopiedMessage] = useState(false);

  // Sync service when user clicks "Book Now" on any service card
  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      setReadyUrl(null);
    }
  }, [selectedService, bookingTriggerCount]);

  // Focus customer name when user triggers booking CTA from header/hero/service card
  useEffect(() => {
    if (bookingTriggerCount > 0) {
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
      return () => window.clearTimeout(timer);
    }
  }, [bookingTriggerCount]);

  const handleFieldChange = (
    field: keyof AppointmentFormValues,
    newValue: string
  ) => {
    setValues((prev) => {
      const updated = { ...prev, [field]: newValue };
      // Clear preferredTime if switching date to today and current slot already passed
      if (
        field === 'preferredDate' &&
        updated.preferredTime &&
        isTimeSlotInPastForDate(newValue, updated.preferredTime)
      ) {
        updated.preferredTime = '';
      }
      return updated;
    });

    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (readyUrl) {
      setReadyUrl(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const validationErrors = validateAppointmentForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const whatsappUrl = buildWhatsAppUrl(values);
    const formattedMsg = buildWhatsAppMessage(values);

    // Brief intentional processing state to prevent accidental duplicate clicks
    window.setTimeout(() => {
      setReadyUrl(whatsappUrl);
      setReadyMessage(formattedMsg);
      setIsSubmitting(false);

      // Open WhatsApp click-to-chat via temporary anchor (no window.open usage)
      const anchor = document.createElement('a');
      anchor.href = whatsappUrl;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    }, 350);
  };

  const handleCopyMessage = async () => {
    if (!readyMessage) return;
    try {
      await navigator.clipboard.writeText(readyMessage);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted contexts; user can still click Open WhatsApp directly
    }
  };

  return (
    <section id="appointment" className="bg-[#141312] py-20 text-[#FAF7F2] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Booking Guidance */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C5A059]">
                WhatsApp Appointment Request
              </p>

              <h2
                className="mt-4 font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.01em] text-white"
                style={{ textWrap: 'balance' }}
              >
                Reserve Your Visit With Varad Salon.
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#FAF7F2]/75">
                Fill in your preferred service, date, and time. Submitting opens WhatsApp directly
                with your pre-filled appointment request addressed to our front desk.
              </p>

              <div className="mt-10 space-y-6 border-t border-[#FAF7F2]/15 pt-8">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#C5A059]">
                    01. Prepare Your Request
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#FAF7F2]/70">
                    Choose your desired hair, beauty, or occasion service and an upcoming date.
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#C5A059]">
                    02. Send via WhatsApp
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#FAF7F2]/70">
                    Review the pre-filled message in WhatsApp and press Send to reach{' '}
                    <span className="tabular-nums text-[#FAF7F2]">
                      {BUSINESS_INFO.phoneDisplay}
                    </span>
                    .
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#C5A059]">
                    03. Salon Confirmation
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#FAF7F2]/70">
                    Our team confirms your exact time slot and shares any pricing or preparation
                    details directly on WhatsApp.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-[#FAF7F2]/15 pt-6 text-xs text-[#FAF7F2]/60">
              <p>
                Salon Hours: <span className="tabular-nums">{BUSINESS_INFO.hoursDisplay}</span> ·{' '}
                {BUSINESS_INFO.hoursNote}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Appointment Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#FAF7F2] p-6 text-[#141312] sm:p-10">
              {readyUrl ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-6"
                >
                  <div className="flex items-start gap-3 border-b border-[#141312]/12 pb-6">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#A6823D]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-serif text-2xl font-medium text-[#141312]">
                        Appointment Request Ready
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#141312]/80">
                        Your appointment request is ready! Please send the message on WhatsApp to
                        Varad Salon. Your appointment will be confirmed by the salon.
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#EFE9DF] p-5">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#141312]/60">
                      Prepared WhatsApp Message
                    </p>
                    <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#141312]">
                      {readyMessage}
                    </pre>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={readyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#141312] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] transition-colors hover:bg-[#C5A059] hover:text-[#141312] whitespace-nowrap"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>Open WhatsApp &amp; Send</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#141312]/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#141312] transition-colors hover:border-[#141312] whitespace-nowrap cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copiedMessage ? 'Copied Message' : 'Copy Message'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setReadyUrl(null)}
                      className="inline-flex min-h-[48px] items-center justify-center px-4 py-3 text-xs font-medium text-[#141312]/70 underline-offset-4 hover:text-[#141312] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="border-b border-[#141312]/10 pb-4">
                    <h3 className="font-serif text-2xl font-medium text-[#141312]">
                      Appointment Request Details
                    </h3>
                    <p className="mt-1 text-xs text-[#141312]/60">
                      Fields marked with * are required.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* 1. Customer Full Name */}
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#141312]"
                      >
                        Customer Full Name *
                      </label>
                      <input
                        ref={nameInputRef}
                        id="booking-name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Aarav Deshmukh"
                        value={values.customerName}
                        onChange={(e) => handleFieldChange('customerName', e.target.value)}
                        aria-invalid={Boolean(errors.customerName)}
                        aria-describedby={errors.customerName ? 'booking-name-error' : undefined}
                        className={`mt-2 block w-full min-h-[46px] border bg-white px-3.5 py-2.5 text-sm text-[#141312] placeholder:text-[#141312]/40 focus:outline-none ${
                          errors.customerName
                            ? 'border-red-700 focus:border-red-700'
                            : 'border-[#141312]/20 focus:border-[#141312]'
                        }`}
                      />
                      {errors.customerName && (
                        <p
                          id="booking-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.customerName}</span>
                        </p>
                      )}
                    </div>

                    {/* 2. Mobile Number */}
                    <div>
                      <label
                        htmlFor="booking-mobile"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#141312]"
                      >
                        Mobile Number (India) *
                      </label>
                      <input
                        id="booking-mobile"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        placeholder="e.g. 98765 43210"
                        value={values.mobileNumber}
                        onChange={(e) => handleFieldChange('mobileNumber', e.target.value)}
                        aria-invalid={Boolean(errors.mobileNumber)}
                        aria-describedby={errors.mobileNumber ? 'booking-mobile-error' : undefined}
                        className={`mt-2 block w-full min-h-[46px] border bg-white px-3.5 py-2.5 text-sm text-[#141312] tabular-nums placeholder:text-[#141312]/40 focus:outline-none ${
                          errors.mobileNumber
                            ? 'border-red-700 focus:border-red-700'
                            : 'border-[#141312]/20 focus:border-[#141312]'
                        }`}
                      />
                      {errors.mobileNumber && (
                        <p
                          id="booking-mobile-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.mobileNumber}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 3. Select Service */}
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#141312]"
                    >
                      Select Service *
                    </label>
                    <select
                      id="booking-service"
                      value={values.service}
                      onChange={(e) => handleFieldChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'booking-service-error' : undefined}
                      className={`mt-2 block w-full min-h-[46px] border bg-white px-3.5 py-2.5 text-sm text-[#141312] focus:outline-none ${
                        errors.service
                          ? 'border-red-700 focus:border-red-700'
                          : 'border-[#141312]/20 focus:border-[#141312]'
                      }`}
                    >
                      <option value="">Select a service</option>
                      {SERVICE_CATEGORIES.map((category) => (
                        <optgroup key={category} label={category}>
                          {SALON_SERVICES.filter((s) => s.category === category).map((service) => (
                            <option key={service.id} value={service.name}>
                              {service.name}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                      <option value="General Salon Consultation">General Salon Consultation</option>
                    </select>
                    {errors.service && (
                      <p
                        id="booking-service-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* 4. Preferred Appointment Date */}
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#141312]"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#A6823D]" aria-hidden="true" />
                        <span>Preferred Appointment Date *</span>
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={minDate}
                        value={values.preferredDate}
                        onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={errors.preferredDate ? 'booking-date-error' : undefined}
                        className={`mt-2 block w-full min-h-[46px] border bg-white px-3.5 py-2.5 text-sm text-[#141312] tabular-nums focus:outline-none ${
                          errors.preferredDate
                            ? 'border-red-700 focus:border-red-700'
                            : 'border-[#141312]/20 focus:border-[#141312]'
                        }`}
                      />
                      {errors.preferredDate && (
                        <p
                          id="booking-date-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.preferredDate}</span>
                        </p>
                      )}
                    </div>

                    {/* 5. Preferred Appointment Time */}
                    <div>
                      <label
                        htmlFor="booking-time"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#141312]"
                      >
                        <Clock className="h-3.5 w-3.5 text-[#A6823D]" aria-hidden="true" />
                        <span>Preferred Appointment Time *</span>
                      </label>
                      <select
                        id="booking-time"
                        value={values.preferredTime}
                        onChange={(e) => handleFieldChange('preferredTime', e.target.value)}
                        aria-invalid={Boolean(errors.preferredTime)}
                        aria-describedby={errors.preferredTime ? 'booking-time-error' : undefined}
                        className={`mt-2 block w-full min-h-[46px] border bg-white px-3.5 py-2.5 text-sm text-[#141312] tabular-nums focus:outline-none ${
                          errors.preferredTime
                            ? 'border-red-700 focus:border-red-700'
                            : 'border-[#141312]/20 focus:border-[#141312]'
                        }`}
                      >
                        <option value="">Select preferred time</option>
                        {TIME_SLOTS.map((slot) => {
                          const isPast = isTimeSlotInPastForDate(
                            values.preferredDate,
                            slot.label
                          );
                          return (
                            <option key={slot.value24h} value={slot.label} disabled={isPast}>
                              {slot.label}
                              {isPast ? ' (Passed)' : ''}
                            </option>
                          );
                        })}
                      </select>
                      {errors.preferredTime && (
                        <p
                          id="booking-time-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.preferredTime}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 6. Additional Message (Optional) */}
                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#141312]"
                    >
                      Additional Message (Optional)
                    </label>
                    <textarea
                      id="booking-message"
                      rows={3}
                      placeholder="Any hair length notes, skin preferences, or occasion timing..."
                      value={values.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      className="mt-2 block w-full border border-[#141312]/20 bg-white px-3.5 py-2.5 text-sm text-[#141312] placeholder:text-[#141312]/40 focus:border-[#141312] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 bg-[#141312] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF7F2] transition-colors duration-150 hover:bg-[#C5A059] hover:text-[#141312] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Preparing WhatsApp Request...</span>
                        </>
                      ) : (
                        <>
                          <MessageSquare className="h-4 w-4" aria-hidden="true" />
                          <span>Request Appointment via WhatsApp</span>
                        </>
                      )}
                    </button>
                    <p className="mt-3 text-center text-xs text-[#141312]/60">
                      Opens WhatsApp with your details pre-filled. Please tap Send in WhatsApp to
                      submit your request.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
