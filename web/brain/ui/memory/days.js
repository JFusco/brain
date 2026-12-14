import { explanations } from './skipped.js';

export const ranges = new Map([
  ['upTo2k', '0–2,000'],
  ['to8k', '2,001–8,000'],
  ['to16k', '8,001–16,000'],
  ['over16k', 'Over 16,000'],
]);

const labels = new Map(explanations.map(([code, label]) => [code, label]));

function localDay(date) {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return year + '-' + month + '-' + day;
}

function valid(row, first, last) {
  if (!row || typeof row !== 'object') return false;
  const { day, collector, outcome, band, total } = row;
  if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  if (day < first || day > last) return false;
  const parsed = Date.parse(day);
  if (!Number.isFinite(parsed) || new Date(parsed).toISOString().slice(0, 10) !== day) return false;
  if (
    !Number.isSafeInteger(collector) ||
    collector < 1 ||
    !Number.isSafeInteger(total) ||
    total < 1
  )
    return false;
  if (outcome !== 'saved' && !labels.has(outcome)) return false;
  if (['unsupportedTool', 'rejectedReport'].includes(outcome)) return band === '';
  if (band === '') return outcome === 'invalidMetadata';
  if (!ranges.has(band)) return false;
  if (collector === 2 && outcome !== 'invalidMetadata')
    return (band === 'over16k') === (outcome === 'longPrompt');
  return true;
}

// Reject inconsistent projections rather than showing a plausible partial breakdown.
export function days(rows) {
  if (!Array.isArray(rows)) return null;
  const date = new Date();
  const last = localDay(date);
  date.setDate(date.getDate() - 29);
  const first = localDay(date);
  const grouped = new Map();
  const seen = new Set();
  let sum = 0;
  for (const row of rows) {
    if (!valid(row, first, last)) return null;
    const { day, collector, outcome, band, total } = row;
    const key = day + '/' + collector;
    const id = key + '/' + outcome + '/' + band;
    sum += total;
    if (!Number.isSafeInteger(sum) || seen.has(id)) return null;
    seen.add(id);
    if (!grouped.has(key))
      grouped.set(key, {
        key,
        day,
        collector,
        skipped: 0,
        reasons: new Map(),
        sizes: new Map([...ranges.keys()].map(k => [k, { saved: 0, skipped: 0 }])),
      });
    const item = grouped.get(key);
    const saved = outcome === 'saved';
    if (!saved) {
      item.skipped += total;
      const label = labels.get(outcome);
      item.reasons.set(label, (item.reasons.get(label) ?? 0) + total);
    }
    if (band) item.sizes.get(band)[saved ? 'saved' : 'skipped'] += total;
  }
  return [...grouped.values()].sort(
    (a, b) => b.day.localeCompare(a.day) || b.collector - a.collector,
  );
}
