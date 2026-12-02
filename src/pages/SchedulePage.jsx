import { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../context/PageMetaContext';
import { getFreeSeats, useBookings } from '../context/BookingsContext';
import useAsync from '../hooks/useAsync';
import useUrlParams from '../hooks/useUrlParams';
import useDebounce from '../hooks/useDebounce';
import { getExcursions } from '../services/dataService';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import Pagination from '../components/Pagination/Pagination';
import SeatsIndicator from '../components/SeatsIndicator/SeatsIndicator';
import Modal from '../components/Modal/Modal';
import BookingForm from '../components/BookingForm/BookingForm';
import { EXCURSION_TYPES, PAGE_SIZE } from '../config/dictionaries';
import { paginate } from '../utils/excursions';
import { formatDate, formatPrice, formatTime, toDayKey } from '../utils/format';
import './SchedulePage.css';

const DEFAULT_PARAMS = { q: '', type: '', from: '', page: '1' };

export default function SchedulePage() {
  usePageMeta('Розклад', [{ label: 'Розклад' }]);
  const { data, loading, error, reload } = useAsync(getExcursions, []);
  const { seatsBySession } = useBookings();
  const [params, setParams] = useUrlParams(DEFAULT_PARAMS);
  // Поле пошуку оновлюється миттєво, а фільтрація — з невеликою затримкою.
  const query = useDebounce(params.q, 300);
  const [selected, setSelected] = useState(null);

  // Усі майбутні сеанси всіх екскурсій одним списком, відсортовані за часом.
  const allSessions = useMemo(() => {
    const now = new Date();
    return (data || [])
      .flatMap((excursion) =>
        excursion.sessions
          .filter((session) => session.startDate > now)
          .map((session) => ({ excursion, session, searchText: excursion.title.toLowerCase() })),
      )
      .sort((a, b) => a.session.startDate - b.session.startDate);
  }, [data]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allSessions.filter(({ excursion, session, searchText }) => {
      if (q && !searchText.includes(q) && !excursion.city.toLowerCase().includes(q)) return false;
      if (params.type && excursion.type !== params.type) return false;
      if (params.from && toDayKey(session.startDate) < params.from) return false;
      return true;
    });
  }, [allSessions, query, params.type, params.from]);

  const { pageItems, page, totalPages } = paginate(filtered, Number(params.page) || 1, PAGE_SIZE);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <div className="container page">
      <h1>Розклад екскурсій</h1>

      <div className="schedule__filters card">
        <div className="field">
          <label className="field__label" htmlFor="schedule-q">
            Пошук
          </label>
          <input
            id="schedule-q"
            className="field__input"
            type="search"
            placeholder="Назва або місто"
            value={params.q}
            maxLength={100}
            onChange={(event) => setParams({ q: event.target.value, page: 1 }, { replace: true })}
          />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="schedule-type">
            Тип
          </label>
          <select
            id="schedule-type"
            className="field__input"
            value={params.type}
            onChange={(event) => setParams({ type: event.target.value, page: 1 })}
          >
            <option value="">Усі типи</option>
            {Object.entries(EXCURSION_TYPES).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label className="field__label" htmlFor="schedule-from">
            Починаючи з дати
          </label>
          <input
            id="schedule-from"
            className="field__input"
            type="date"
            value={params.from}
            onChange={(event) => setParams({ from: event.target.value, page: 1 })}
          />
        </div>
      </div>

      {loading && <Loader text="Завантажуємо розклад…" />}
      {error && <ErrorMessage message={error.message} onRetry={reload} />}

      {!loading && !error && filtered.length === 0 && (
        <p className="empty-state">На обрані дати сеансів немає.</p>
      )}

      {pageItems.length > 0 && (
        <ul className="schedule">
          {pageItems.map(({ excursion, session }, index) => {
            const dayKey = toDayKey(session.startDate);
            const showDay = index === 0 || toDayKey(pageItems[index - 1].session.startDate) !== dayKey;
            const free = getFreeSeats(session, seatsBySession);
            return (
              <li key={session.id} className="schedule__row-wrap">
                {showDay && <h2 className="schedule__day">{formatDate(session.startDate)}</h2>}
                <div className="schedule__row card">
                  <span className="schedule__time">{formatTime(session.startDate)}</span>
                  <div className="schedule__info">
                    <Link to={`/excursions/${excursion.id}`} className="schedule__title">
                      {excursion.title}
                    </Link>
                    <span className="schedule__meta">
                      {EXCURSION_TYPES[excursion.type]} · {excursion.city} · {formatPrice(excursion.price)}
                    </span>
                  </div>
                  <SeatsIndicator capacity={session.capacity} free={free} />
                  <button
                    type="button"
                    className="btn btn--small"
                    disabled={free === 0}
                    onClick={() => setSelected({ excursion, session })}
                  >
                    {free === 0 ? 'Місць немає' : 'Записатися'}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <Pagination page={page} totalPages={totalPages} onChange={(next) => setParams({ page: next })} />

      {selected && (
        <Modal title="Запис на екскурсію" onClose={closeModal}>
          <BookingForm excursion={selected.excursion} session={selected.session} onDone={closeModal} />
        </Modal>
      )}
    </div>
  );
}
