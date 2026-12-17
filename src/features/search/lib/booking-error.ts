import type { useStrings } from '@/constants/strings';

type Strings = ReturnType<typeof useStrings>;

/** Turns the server's booking error into a message parents and students can act on. */
export function bookingErrorMessage(err: unknown, tr: Strings, fallback: string): string {
  const raw =
    (err as { response?: { data?: { message?: string } } })?.response?.data?.message ??
    (err as Error)?.message ??
    '';
  const m = raw.toLowerCase();
  if (m.includes('insufficient')) return tr.bookingErrNoCredits;
  if (m.includes('mentor_calendar_not_connected')) return tr.bookingErrMentorCalendar;
  if (
    m.includes('slot_not_available') ||
    m.includes('booking_conflict') ||
    m.includes('no longer available') ||
    m.includes('no longer reserved')
  ) {
    return tr.bookingErrSlotTaken;
  }
  if (m.includes('listing_not_found') || m.includes('mentor not found')) return tr.bookingErrMentorUnavailable;
  return raw && !/^[A-Z_]+$/.test(raw) ? raw : fallback;
}
