import { Link } from 'react-router-dom';
import { usePageMeta } from '../context/PageMetaContext';

export default function NotFoundPage() {
  usePageMeta('Сторінку не знайдено', [{ label: 'Сторінку не знайдено' }]);

  return (
    <div className="container page empty-state">
      <h1>404</h1>
      <p>Такої сторінки немає. Можливо, посилання застаріло або в адресі помилка.</p>
      <Link to="/" className="btn">
        На головну
      </Link>
    </div>
  );
}
