const priceFormatter = new Intl.NumberFormat('uk-UA', {
  style: 'currency',
  currency: 'UAH',
  maximumFractionDigits: 0,
});
const dateFormatter = new Intl.DateTimeFormat('uk-UA', { day: 'numeric', month: 'long', year: 'numeric' });
const shortDateFormatter = new Intl.DateTimeFormat('uk-UA', { day: 'numeric', month: 'short', weekday: 'short' });
const timeFormatter = new Intl.DateTimeFormat('uk-UA', { hour: '2-digit', minute: '2-digit' });
const monthFormatter = new Intl.DateTimeFormat('uk-UA', { month: 'long', year: 'numeric' });

export const formatPrice = (value) => priceFormatter.format(value);
export const formatDate = (date) => dateFormatter.format(date);
export const formatShortDate = (date) => shortDateFormatter.format(date);
export const formatTime = (date) => timeFormatter.format(date);
export const formatMonth = (date) => {
  const text = monthFormatter.format(date);
  return text.charAt(0).toUpperCase() + text.slice(1);
};

/** Обирає правильну форму слова: plural(5, ['місце', 'місця', 'місць']). */
export function plural(count, [one, few, many]) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export function formatDuration(hours) {
  const whole = Math.floor(hours);
  const minutes = Math.round((hours - whole) * 60);
  const parts = [];
  if (whole) parts.push(`${whole} год`);
  if (minutes) parts.push(`${minutes} хв`);
  return parts.join(' ') || '—';
}

/** Ключ дня у форматі YYYY-MM-DD за місцевим часом. */
export function toDayKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
