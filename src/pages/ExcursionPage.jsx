import { useCallback, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePageMeta } from '../context/PageMetaContext';
import { getFreeSeats, useBookings } from '../context/BookingsContext';
import useAsync from '../hooks/useAsync';
import { getExcursionById, getGuides } from '../services/dataService';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import SafeImage from '../components/common/SafeImage';
import SeatsIndicator from '../components/SeatsIndicator/SeatsIndicator';
import Modal from '../components/Modal/Modal';
import BookingForm from '../components/BookingForm/BookingForm';
import MapView from '../components/MapView/MapView';
import { EXCURSION_TYPES, EXCURSION_TYPES_PLURAL, LANGUAGES } from '../config/dictionaries';
import { formatDuration, formatPrice, formatShortDate, formatTime, plural } from '../utils/format';
import './ExcursionPage.css';

async function loadExcursionPage(id) {
  const excursion = await getExcursionById(id);
  // Гід — додаткова інформація: якщо список гідів не завантажився, сторінка все одно працює.
  const guides = await getGuides().catch(() => []);
  return { excursion, guide: guides.find((g) => g.id === excursion.guideId) || null };
}

export default function ExcursionPage() {
  const { id } = useParams();
  const { data, loading, error, reload } = useAsync(() => loadExcursionPage(id), [id]);
  const { seatsBySession } = useBookings();
  const [selectedSession, setSelectedSession] = useState(null);

  const excursion = data?.excursion;
  usePageMeta(
    excursion?.title || 'Екскурсія',
    excursion
      ? [
          { label: 'Екскурсії', to: '/excursions' },
          { label: EXCURSION_TYPES_PLURAL[excursion.type], to: `/excursions?type=${excursion.type}` },
          { label: excursion.title },
        ]
      : [{ label: 'Екскурсії', to: '/excursions' }, { label: 'Екскурсія' }],
  );

  const upcomingSessions = useMemo(() => {
    const now = new Date();
    return (excursion?.sessions || []).filter((s) => s.startDate > now);
  }, [excursion]);

  const closeModal = useCallback(() => setSelectedSession(null), []);

  if (loading && !data) {
    return <Loader text="Завантажуємо екскурсію…" />;
  }

  if (error) {
    return (
      <div className="container page">
        <ErrorMessage
          title={error.status === 404 ? 'Екскурсію не знайдено' : 'Помилка завантаження'}
          message={error.message}
          onRetry={error.status === 404 ? undefined : reload}
        />
        <p>
          <Link to="/excursions">← До каталогу екскурсій</Link>
        </p>
      </div>
    );
  }

  const { guide } = data;

  return (
    <div className="container page excursion">
      <div className="excursion__top">
        <figure className="excursion__figure">
          <SafeImage className="excursion__image" src={excursion.image} alt={excursion.title} />
          {excursion.imageCredit && (
            <figcaption className="excursion__credit">
              Фото:{' '}
              <a href={excursion.imageCredit.page} target="_blank" rel="noreferrer">
                {excursion.imageCredit.author}
              </a>
              , {excursion.imageCredit.license}
            </figcaption>
          )}
        </figure>

        <div className="excursion__summary card">
          <span className="excursion__type">{EXCURSION_TYPES[excursion.type]}</span>
          <h1 className="excursion__title">{excursion.title}</h1>
          <dl className="excursion__facts">
            <dt>Місто</dt>
            <dd>{excursion.city}</dd>
            <dt>Тривалість</dt>
            <dd>{formatDuration(excursion.duration)}</dd>
            <dt>Мова</dt>
            <dd>{excursion.languages.map((l) => LANGUAGES[l] || l).join(', ')}</dd>
            <dt>Рейтинг</dt>
            <dd>
              ★ {excursion.rating.toFixed(1)} ({excursion.reviews}{' '}
              {plural(excursion.reviews, ['відгук', 'відгуки', 'відгуків'])})
            </dd>
            <dt>Старт</dt>
            <dd>{excursion.startPoint.name}</dd>
            {guide && (
              <>
                <dt>Гід</dt>
                <dd>{guide.name}</dd>
              </>
            )}
          </dl>
          <p className="excursion__price">
            {formatPrice(excursion.price)} <span>/ особа</span>
          </p>
        </div>
      </div>

      <section className="excursion__section">
        <h2>Про екскурсію</h2>
        <p>{excursion.description}</p>
        {excursion.program.length > 0 && (
          <>
            <h3>Програма</h3>
            <ol className="excursion__program">
              {excursion.program.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </>
        )}
      </section>

      <section className="excursion__section" id="sessions">
        <h2>Розклад і запис</h2>
        {upcomingSessions.length === 0 ? (
          <p className="empty-state">Найближчих сеансів поки немає. Слідкуйте за оновленнями!</p>
        ) : (
          <ul className="sessions">
            {upcomingSessions.map((session) => {
              const free = getFreeSeats(session, seatsBySession);
              const mine = seatsBySession.get(session.id) || 0;
              return (
                <li key={session.id} className="sessions__item card">
                  <div className="sessions__date">
                    <strong>{formatShortDate(session.startDate)}</strong>
                    <span>{formatTime(session.startDate)}</span>
                  </div>
                  <SeatsIndicator capacity={session.capacity} free={free} />
                  <div className="sessions__action">
                    {mine > 0 && (
                      <span className="sessions__mine">
                        Ви записані ({mine} {plural(mine, ['місце', 'місця', 'місць'])})
                      </span>
                    )}
                    <button
                      type="button"
                      className="btn btn--small"
                      disabled={free === 0}
                      onClick={() => setSelectedSession(session)}
                    >
                      {free === 0 ? 'Місць немає' : 'Записатися'}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="excursion__section">
        <h2>Місце зустрічі</h2>
        <MapView
          markers={[{ ...excursion.startPoint, title: excursion.startPoint.name, text: excursion.title }]}
        />
      </section>

      {selectedSession && (
        <Modal title="Запис на екскурсію" onClose={closeModal}>
          <BookingForm excursion={excursion} session={selectedSession} onDone={closeModal} />
        </Modal>
      )}
    </div>
  );
}
