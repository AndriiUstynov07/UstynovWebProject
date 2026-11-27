import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../context/PageMetaContext';
import { useBookings } from '../context/BookingsContext';
import MonthCalendar from '../components/MonthCalendar/MonthCalendar';
import { formatDate, formatPrice, formatTime, plural } from '../utils/format';
import './MyCalendarPage.css';

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export default function MyCalendarPage() {
  usePageMeta('Мій календар', [{ label: 'Мій календар' }]);
  const { bookings, cancel } = useBookings();
  const [cancelError, setCancelError] = useState('');

  const sorted = useMemo(
    () =>
      bookings
        .map((booking) => ({ ...booking, date: new Date(booking.start) }))
        .filter((booking) => !Number.isNaN(booking.date.getTime()))
        .sort((a, b) => a.date - b.date),
    [bookings],
  );

  const now = new Date();
  const upcoming = sorted.filter((b) => b.date > now);
  const past = sorted.filter((b) => b.date <= now);

  // За замовчуванням показуємо місяць найближчої екскурсії.
  const [month, setMonth] = useState(() => startOfMonth(upcoming[0]?.date || new Date()));

  const events = useMemo(
    () =>
      sorted.map((b) => ({
        id: b.id,
        date: b.date,
        title: b.excursionTitle,
        to: `/excursions/${b.excursionId}`,
      })),
    [sorted],
  );

  const handleCancel = (booking) => {
    const ok = window.confirm(`Скасувати запис на «${booking.excursionTitle}» ${formatDate(booking.date)}?`);
    if (!ok) return;
    try {
      setCancelError('');
      cancel(booking.id);
    } catch (error) {
      setCancelError(error.message);
    }
  };

  const renderList = (list, canCancel) => (
    <ul className="my-bookings">
      {list.map((booking) => (
        <li key={booking.id} className="my-bookings__item card">
          <div className="my-bookings__date">
            <strong>{formatDate(booking.date)}</strong>
            <span>{formatTime(booking.date)}</span>
          </div>
          <div className="my-bookings__info">
            <Link to={`/excursions/${booking.excursionId}`}>{booking.excursionTitle}</Link>
            <span>
              Зустріч: {booking.startPoint} · {booking.seats}{' '}
              {plural(booking.seats, ['особа', 'особи', 'осіб'])} · {formatPrice(booking.price)}
            </span>
          </div>
          {canCancel && (
            <button type="button" className="btn btn--outline btn--small" onClick={() => handleCancel(booking)}>
              Скасувати
            </button>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="container page">
      <h1>Мій календар</h1>

      {sorted.length === 0 ? (
        <div className="empty-state card">
          <p>Ви ще не записались на жодну екскурсію.</p>
          <Link to="/excursions" className="btn">
            Обрати екскурсію
          </Link>
        </div>
      ) : (
        <>
          <MonthCalendar month={month} events={events} onMonthChange={setMonth} />

          {cancelError && (
            <p className="field__error" role="alert">
              {cancelError}
            </p>
          )}

          <section className="my-calendar__section">
            <h2>Найближчі екскурсії ({upcoming.length})</h2>
            {upcoming.length ? renderList(upcoming, true) : <p>Немає запланованих екскурсій.</p>}
          </section>

          {past.length > 0 && (
            <section className="my-calendar__section">
              <h2>Минулі екскурсії</h2>
              {renderList(past, false)}
            </section>
          )}
        </>
      )}
    </div>
  );
}
