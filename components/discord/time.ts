import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const getClientTimeZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
const getServerTimeZone = () => undefined;

export function useResolvedTimeZone(explicit?: string): string | undefined {
  const clientTz = useSyncExternalStore(subscribe, getClientTimeZone, getServerTimeZone);
  return explicit ?? clientTz;
}

export function useIsMounted(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

// Normalize ICU thin/narrow/NBSP spaces (Node vs browser) so SSR and client match
export const normalizeSpaces = (s: string) => s.replace(/[\u00a0\u2009\u202f]/g, ' ');

export function resolveTimeZone(timeZone?: string): string {
  return timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
}

export function formatMessageTimestamp(ts?: string, timeZone?: string): string {
  if (!ts) return '';
  const num = Number(ts);
  const date = Number.isFinite(num) ? new Date(num) : new Date(ts);
  if (Number.isNaN(date.getTime())) return ts;
  return normalizeSpaces(
    date.toLocaleString('zh-TW', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: resolveTimeZone(timeZone),
    })
  );
}

export function formatRelativeTime(date: Date): string {
  const diffSec = Math.round((date.getTime() - Date.now()) / 1000);
  const abs = Math.abs(diffSec);
  const rtf = new Intl.RelativeTimeFormat('zh-TW', { numeric: 'auto' });
  if (abs < 60) return rtf.format(diffSec, 'second');
  if (abs < 3600) return rtf.format(Math.round(diffSec / 60), 'minute');
  if (abs < 86400) return rtf.format(Math.round(diffSec / 3600), 'hour');
  if (abs < 2592000) return rtf.format(Math.round(diffSec / 86400), 'day');
  if (abs < 31536000) return rtf.format(Math.round(diffSec / 2592000), 'month');
  return rtf.format(Math.round(diffSec / 31536000), 'year');
}

export function formatDiscordTimestamp(unix: number, style = 'f', timeZone?: string): { label: string; title: string } | null {
  const date = new Date(unix * 1000);
  if (Number.isNaN(date.getTime())) return null;
  const tz = resolveTimeZone(timeZone);

  const title = normalizeSpaces(
    date.toLocaleString('zh-TW', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: tz,
    })
  );

  let label = title;
  switch (style) {
    case 't':
      label = date.toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', timeZone: tz });
      break;
    case 'T':
      label = date.toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: tz });
      break;
    case 'd':
      label = date.toLocaleDateString('zh-TW', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: tz });
      break;
    case 'D':
      label = date.toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric', timeZone: tz });
      break;
    case 'F':
      label = title;
      break;
    case 'R':
      label = formatRelativeTime(date);
      break;
    case 'f':
    default:
      label = date.toLocaleString('zh-TW', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: tz,
      });
      break;
  }

  return { label: normalizeSpaces(label), title };
}
