import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { formatMonth, formatTime, toDayKey } from '../../utils/format';
import './MonthCalendar.css';

const WEEK_DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];

/** Масив днів для сітки місяця (тиждень з понеділка), включно з днями сусідніх місяців. */
function buildDays(month) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7; // 0 — понеділок
  const start = new Date(first);
  start.setDate(first.getDate() - offset);

  const lastOfMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0);
  const cells = Math.ceil((offset + lastOfMonth.getDate()) / 7) * 7;

  return Array.from({ length: cells }, (_, i) => {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    return date;
  });
}

/**
 * Календар на місяць з подіями.
 * @param {{id: string, date: Date, title: string, to?: string}[]} events
 */
export default function MonthCalendar({ month, events, onMonthChange }) {
  const days = useMemo(() => buildDays(month), [month]);
  const todayKey = toDayKey(new Date());

  const eventsByDay = useMemo(() => {
    const map = new Map();
    events.forEach((event) => {
      const key = toDayKey(event.date);
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(event);
    });
    return map;
  }, [events]);

  const shiftMonth = (delta) => onMonthChange(new Date(month.getFullYear(), month.getMonth() + delta, 1));

  return (
    <div className="calendar card">
      <div className="calendar__header">
        <button type="button" className="calendar__nav" onClick={() => shiftMonth(-1)} aria-label="Попередній місяць">
          ‹
        </button>
        <h2 className="calendar__title" aria-live="polite">
          {formatMonth(month)}
        </h2>
        <button type="button" className="calendar__nav" onClick={() => shiftMonth(1)} aria-label="Наступний місяць">
          ›
        </button>
      </div>

      <div className="calendar__grid" role="grid">
        {WEEK_DAYS.map((day) => (
          <div key={day} className="calendar__weekday" role="columnheader">
            {day}
          </div>
        ))}

        {days.map((date) => {
          const key = toDayKey(date);
          const dayEvents = eventsByDay.get(key) || [];
          const outside = date.getMonth() !== month.getMonth();
          return (
            <div
              key={key}
              role="gridcell"
              className={[
                'calendar__day',
                outside && 'calendar__day--outside',
                key === todayKey && 'calendar__day--today',
                dayEvents.length > 0 && 'calendar__day--busy',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <span className="calendar__date">{date.getDate()}</span>
              {dayEvents.map((event) => (
                <Link key={event.id} to={event.to || '#'} className="calendar__event" title={event.title}>
                  <span className="calendar__event-time">{formatTime(event.date)}</span>{' '}
                  <span className="calendar__event-title">{event.title}</span>
                </Link>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
