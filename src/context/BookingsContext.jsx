import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { readJson, writeJson } from '../services/storage';

const STORAGE_KEY = 'stezhky.bookings';
export const MAX_SEATS_PER_BOOKING = 6;

const BookingsContext = createContext(null);

function loadBookings() {
  const stored = readJson(STORAGE_KEY, []);
  return Array.isArray(stored) ? stored.filter((b) => b && b.id && b.sessionId) : [];
}

/** Кількість вільних місць з урахуванням записів поточного користувача. */
export function getFreeSeats(session, seatsBySession) {
  const taken = session.booked + (seatsBySession.get(session.id) || 0);
  return Math.max(0, session.capacity - taken);
}

export function BookingsProvider({ children }) {
  const [bookings, setBookings] = useState(loadBookings);

  // Синхронізація між вкладками браузера.
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === STORAGE_KEY) setBookings(loadBookings());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const seatsBySession = useMemo(() => {
    const map = new Map();
    bookings.forEach((b) => map.set(b.sessionId, (map.get(b.sessionId) || 0) + b.seats));
    return map;
  }, [bookings]);

  const save = useCallback((next) => {
    if (!writeJson(STORAGE_KEY, next)) {
      throw new Error('Не вдалося зберегти запис у браузері. Перевірте, чи не вимкнене сховище сайту.');
    }
    setBookings(next);
  }, []);

  const book = useCallback(
    ({ excursion, session, seats, name, phone }) => {
      const count = Number(seats);
      if (!Number.isInteger(count) || count < 1 || count > MAX_SEATS_PER_BOOKING) {
        throw new Error(`Можна записати від 1 до ${MAX_SEATS_PER_BOOKING} осіб.`);
      }
      if (session.startDate <= new Date()) {
        throw new Error('Цей сеанс уже розпочався, запис закрито.');
      }
      const free = getFreeSeats(session, seatsBySession);
      if (count > free) {
        throw new Error(
          free === 0 ? 'На жаль, вільних місць не залишилось.' : `Залишилось лише ${free} вільних місць.`,
        );
      }

      const booking = {
        id: `${session.id}-${Date.now()}`,
        excursionId: excursion.id,
        excursionTitle: excursion.title,
        sessionId: session.id,
        start: session.start,
        startPoint: excursion.startPoint?.name || '',
        seats: count,
        price: excursion.price * count,
        name: name.trim(),
        phone: phone.trim(),
        createdAt: new Date().toISOString(),
      };
      save([...bookings, booking]);
      return booking;
    },
    [bookings, seatsBySession, save],
  );

  const cancel = useCallback(
    (bookingId) => save(bookings.filter((b) => b.id !== bookingId)),
    [bookings, save],
  );

  const value = useMemo(
    () => ({ bookings, seatsBySession, book, cancel }),
    [bookings, seatsBySession, book, cancel],
  );

  return <BookingsContext.Provider value={value}>{children}</BookingsContext.Provider>;
}

export function useBookings() {
  const context = useContext(BookingsContext);
  if (!context) {
    throw new Error('useBookings потрібно використовувати всередині BookingsProvider');
  }
  return context;
}
