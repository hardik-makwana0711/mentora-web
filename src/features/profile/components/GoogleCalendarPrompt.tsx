import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { CalendarPlus } from 'lucide-react';
import { toast } from 'sonner';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useStrings } from '@/constants/strings';
import { useMentorVerificationGate } from '@/features/mentor-verification/hooks/useMentorVerificationGate';
import { GOOGLE_CALENDAR_STATUS_KEY } from '@/features/profile/components/GoogleCalendarCard';
import {
  fetchGoogleCalendarStatus,
  startGoogleCalendarConnect,
} from '@/services/google-calendar.service';

/**
 * Asks a verified mentor to connect Google Calendar. Shown on every visit until it is connected;
 * "Later" only closes it for the current visit. Comes back if Google access is removed.
 */
export function GoogleCalendarPrompt() {
  const tr = useStrings();
  const { enabled, isRestricted } = useMentorVerificationGate();
  const [closed, setClosed] = useState(false);
  const [redirecting, setRedirecting] = useState(false);

  const status = useQuery({
    queryKey: GOOGLE_CALENDAR_STATUS_KEY,
    queryFn: fetchGoogleCalendarStatus,
    staleTime: 60_000,
    enabled: enabled && !isRestricted,
  });

  const connect = useMutation({
    mutationFn: startGoogleCalendarConnect,
    onSuccess: (url) => {
      setRedirecting(true);
      window.location.assign(url);
    },
    onError: () => toast.error(tr.googleCalendarFailedToast),
  });

  const s = status.data;
  const open = enabled && !isRestricted && !closed && Boolean(s?.available) && !s?.connected;

  return (
    <Modal
      open={open}
      title={tr.googleCalendarConnect}
      onClose={() => setClosed(true)}
      footer={
        <div className="flex flex-wrap justify-end gap-2">
          <Button type="button" variant="secondary" onClick={() => setClosed(true)}>
            {tr.googleCalendarLater}
          </Button>
          <Button
            type="button"
            isLoading={connect.isPending || redirecting}
            onClick={() => connect.mutate()}
          >
            {s?.needs_reconnect ? tr.googleCalendarReconnect : tr.googleCalendarConnect}
          </Button>
        </div>
      }
    >
      <div className="flex items-start gap-3">
        <span
          className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-m-primary)]/10 text-[var(--color-m-primary-text)]"
          aria-hidden
        >
          <CalendarPlus className="size-6" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm leading-relaxed text-[var(--color-m-text)]">
            {s?.needs_reconnect ? tr.googleCalendarNeedsReconnect : tr.googleCalendarNotConnected}
          </p>
          {s?.needs_reconnect ? null : (
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-m-text-secondary)]">
              {tr.googleCalendarPromptAllow}
            </p>
          )}
          <p className="mt-3 text-xs leading-relaxed text-[var(--color-m-text-muted)]">
            {tr.googleCalendarPrivacyNote}
          </p>
        </div>
      </div>
    </Modal>
  );
}
