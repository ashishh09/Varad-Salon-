import { BUSINESS_INFO, TIME_SLOTS } from '../data/salonData';

export interface AppointmentFormValues {
  customerName: string;
  mobileNumber: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

export interface AppointmentValidationErrors {
  customerName?: string;
  mobileNumber?: string;
  service?: string;
  preferredDate?: string;
  preferredTime?: string;
}

export function getTodayLocalISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return isoDate;
  }
  const [year, month, day] = isoDate.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function normalizeIndianMobile(raw: string): {
  isValid: boolean;
  normalized10: string;
  formatted: string;
} {
  const digitsOnly = raw.replace(/\D/g, '');
  let tenDigits = digitsOnly;

  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    tenDigits = digitsOnly.slice(2);
  } else if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    tenDigits = digitsOnly.slice(1);
  }

  const isValid = /^[6-9]\d{9}$/.test(tenDigits);
  const formatted = isValid
    ? `+91 ${tenDigits.slice(0, 5)} ${tenDigits.slice(5)}`
    : raw.trim();

  return {
    isValid,
    normalized10: tenDigits,
    formatted,
  };
}

export function isTimeSlotInPastForDate(dateISO: string, timeLabel: string): boolean {
  if (!dateISO || dateISO !== getTodayLocalISO()) {
    return false;
  }
  const slot = TIME_SLOTS.find((item) => item.label === timeLabel);
  if (!slot) {
    return false;
  }
  const [hours, minutes] = slot.value24h.split(':').map(Number);
  const now = new Date();
  const slotDate = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    hours,
    minutes,
    0,
    0
  );
  return slotDate.getTime() <= now.getTime();
}

export function validateAppointmentForm(
  values: AppointmentFormValues
): AppointmentValidationErrors {
  const errors: AppointmentValidationErrors = {};

  const trimmedName = values.customerName.trim();
  if (!trimmedName) {
    errors.customerName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.customerName = 'Name must be at least 2 characters.';
  }

  if (!values.mobileNumber.trim()) {
    errors.mobileNumber = 'Please enter your Indian mobile number.';
  } else {
    const mobileResult = normalizeIndianMobile(values.mobileNumber);
    if (!mobileResult.isValid) {
      errors.mobileNumber =
        'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.';
    }
  }

  if (!values.service.trim()) {
    errors.service = 'Please choose a service.';
  }

  const todayISO = getTodayLocalISO();
  if (!values.preferredDate) {
    errors.preferredDate = 'Please select your preferred appointment date.';
  } else if (values.preferredDate < todayISO) {
    errors.preferredDate = 'Past dates cannot be selected. Choose today or an upcoming date.';
  }

  if (!values.preferredTime) {
    errors.preferredTime = 'Please choose a preferred time between 9:00 AM and 9:00 PM.';
  } else if (
    values.preferredDate === todayISO &&
    isTimeSlotInPastForDate(values.preferredDate, values.preferredTime)
  ) {
    errors.preferredTime = 'That time slot has already passed today. Please pick an upcoming time.';
  }

  return errors;
}

export function buildWhatsAppMessage(values: AppointmentFormValues): string {
  const mobile = normalizeIndianMobile(values.mobileNumber).formatted;
  const formattedDate = formatReadableDate(values.preferredDate);
  const additionalNote = values.message.trim() ? values.message.trim() : 'None';

  return [
    'Hello Varad Salon!',
    'I would like to request an appointment.',
    '',
    `Customer Name: ${values.customerName.trim()}`,
    `Mobile Number: ${mobile}`,
    `Selected Service: ${values.service.trim()}`,
    `Preferred Date: ${formattedDate}`,
    `Preferred Time: ${values.preferredTime}`,
    `Additional Message: ${additionalNote}`,
    '',
    'Please confirm my appointment.',
    'Thank you!',
  ].join('\n');
}

export function buildWhatsAppUrl(values: AppointmentFormValues): string {
  const message = buildWhatsAppMessage(values);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
