import { INITIAL_STORE } from '../data/seedData';
import { InstituteStore, Publication } from '../types/thinktank';

const STORAGE_KEY = 'sepri_institute_store_v1';
const LEGACY_STORAGE_KEY = 'sepi_institute_store_v2';

export function loadStore(): InstituteStore {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return INITIAL_STORE;
    const isLegacy = !window.localStorage.getItem(STORAGE_KEY);
    const parsed = JSON.parse(raw) as Partial<InstituteStore>;
    if (
      !Array.isArray(parsed.publications) ||
      !Array.isArray(parsed.policies) ||
      !Array.isArray(parsed.macroSeries) ||
      !Array.isArray(parsed.srbSeries)
    ) {
      return INITIAL_STORE;
    }
    const publications = isLegacy
      ? parsed.publications.map((p) => ({
          ...p,
          refCode: typeof p.refCode === 'string' ? p.refCode.replace(/^SEPI-/, 'SEPRI-') : '',
        }))
      : parsed.publications;
    const events = Array.isArray(parsed.events)
      ? isLegacy
        ? parsed.events.map((e) => ({
            ...e,
            location: typeof e.location === 'string' ? e.location.replace(/\bSEPI\b/g, 'SEPRI') : '',
          }))
        : parsed.events
      : INITIAL_STORE.events;
    return {
      publications,
      policies: parsed.policies,
      events,
      macroSeries: parsed.macroSeries,
      srbSeries: parsed.srbSeries,
      rsvpedEventIds: Array.isArray(parsed.rsvpedEventIds) ? parsed.rsvpedEventIds : [],
      subscribedEmails: Array.isArray(parsed.subscribedEmails) ? parsed.subscribedEmails : [],
      lastUpdated: parsed.lastUpdated || new Date().toISOString(),
    };
  } catch {
    return INITIAL_STORE;
  }
}

export function saveStore(store: InstituteStore): void {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...store, lastUpdated: new Date().toISOString() })
    );
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function downloadCsvFile(
  filename: string,
  headers: string[],
  rows: (string | number | null | undefined)[][]
): void {
  const esc = (v: string | number | null | undefined) => {
    const s = v === null || v === undefined ? '' : String(v);
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };
  const csv = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatDateEditorial(dateStr: string): string {
  if (!dateStr) return 'Undated';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  return dt.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatDateShort(dateStr: string): { month: string; day: string; year: string } {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return { month: 'TBD', day: '--', year: '' };
  }
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  return {
    month: dt.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }),
    day: String(parts[2]).padStart(2, '0'),
    year: String(parts[0]),
  };
}

export function formatCitation(pub: Publication): string {
  const year = pub.publishedDate.slice(0, 4) || '2026';
  return `${pub.author} (${year}). "${pub.title}." ${pub.type}, ${pub.refCode}. Sindh Economic Policy Research Institute.`;
}
