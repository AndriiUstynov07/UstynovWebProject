import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../context/PageMetaContext';
import useExcursionItems from '../hooks/useExcursionItems';
import ExcursionCard from '../components/ExcursionCard/ExcursionCard';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import { EXCURSION_TYPES_PLURAL } from '../config/dictionaries';
import './HomePage.css';

const ADVANTAGES = [
  { icon: '🧭', title: 'Досвідчені гіди', text: 'Історики, мистецтвознавці та місцеві жителі, які люблять своє місто.' },
  { icon: '👥', title: 'Невеликі групи', text: 'Кількість місць обмежена, тому кожен чує гіда і встигає поставити запитання.' },
  { icon: '📅', title: 'Запис онлайн', text: 'Обирайте дату, бачте вільні місця і керуйте записами у своєму календарі.' },
];

export default function HomePage() {
  usePageMeta('', []);
  const { items, loading, error, reload } = useExcursionItems();

  // Найпопулярніші екскурсії, на які ще можна записатися.
  const popular = useMemo(
    () =>
      items
        .filter((item) => item.nextSession)
        .sort((a, b) => b.excursion.rating - a.excursion.rating)
        .slice(0, 3),
    [items],
  );

  return (
    <div className="home">
      <section className="home__intro container page">
        <h1>Екскурсійне бюро «Стежки»</h1>
        <p className="home__lead">
          Пішохідні, автобусні та музейні екскурсії Києвом і Україною. Обирайте маршрут, дивіться
          розклад і записуйтесь онлайн.
        </p>
        <div className="home__actions">
          <Link to="/excursions" className="btn">
            Переглянути екскурсії
          </Link>
          <Link to="/schedule" className="btn btn--outline">
            Розклад
          </Link>
        </div>
      </section>

      <section className="container home__section">
        <h2>Типи екскурсій</h2>
        <ul className="home__types">
          {Object.entries(EXCURSION_TYPES_PLURAL).map(([type, label]) => (
            <li key={type}>
              <Link to={`/excursions?type=${type}`} className={`home__type home__type--${type}`}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container home__section">
        <h2>Популярні екскурсії</h2>
        {loading && <Loader />}
        {error && <ErrorMessage message={error.message} onRetry={reload} />}
        <div className="home__popular">
          {popular.map((item) => (
            <ExcursionCard
              key={item.excursion.id}
              excursion={item.excursion}
              nextSession={item.nextSession}
              freeSeats={item.freeSeats}
            />
          ))}
        </div>
      </section>

      <section className="container home__section home__section--last">
        <h2>Чому обирають нас</h2>
        <ul className="home__advantages">
          {ADVANTAGES.map((item) => (
            <li key={item.title} className="card">
              <span className="home__advantage-icon" aria-hidden="true">
                {item.icon}
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
