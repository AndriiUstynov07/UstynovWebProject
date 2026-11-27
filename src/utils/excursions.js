import { getFreeSeats } from '../context/BookingsContext';

/** Найближчий майбутній сеанс, на який ще є місця (або null). */
export function getNextAvailableSession(excursion, seatsBySession, now = new Date()) {
  return (
    excursion.sessions.find(
      (session) => session.startDate > now && getFreeSeats(session, seatsBySession) > 0,
    ) || null
  );
}

/** Рядок для пошуку будується один раз для кожної екскурсії. */
export function buildSearchText(excursion) {
  return [excursion.title, excursion.city, excursion.shortDescription, excursion.startPoint?.name]
    .join(' ')
    .toLowerCase();
}

export function filterExcursions(items, filters) {
  const query = filters.q.trim().toLowerCase();
  const maxPrice = Number(filters.maxPrice) || Infinity;

  return items.filter(({ excursion, searchText, nextSession }) => {
    if (query && !searchText.includes(query)) return false;
    if (filters.type && excursion.type !== filters.type) return false;
    if (filters.city && excursion.city !== filters.city) return false;
    if (filters.lang && !excursion.languages.includes(filters.lang)) return false;
    if (excursion.price > maxPrice) return false;
    if (filters.available && !nextSession) return false;
    return true;
  });
}

const FAR_FUTURE = Number.MAX_SAFE_INTEGER;
const collator = new Intl.Collator('uk');

const COMPARATORS = {
  date: (a, b) =>
    (a.nextSession?.startDate.getTime() ?? FAR_FUTURE) - (b.nextSession?.startDate.getTime() ?? FAR_FUTURE),
  'price-asc': (a, b) => a.excursion.price - b.excursion.price,
  'price-desc': (a, b) => b.excursion.price - a.excursion.price,
  rating: (a, b) => b.excursion.rating - a.excursion.rating,
  duration: (a, b) => a.excursion.duration - b.excursion.duration,
  title: (a, b) => collator.compare(a.excursion.title, b.excursion.title),
};

export function sortExcursions(items, sort) {
  const compare = COMPARATORS[sort] || COMPARATORS.date;
  // Копія, щоб не змінювати вихідний масив.
  return [...items].sort(compare);
}

export function paginate(items, page, pageSize) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * pageSize;
  return {
    pageItems: items.slice(start, start + pageSize),
    page: current,
    totalPages,
    from: items.length ? start + 1 : 0,
    to: Math.min(start + pageSize, items.length),
  };
}
