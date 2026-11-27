import { usePageMeta } from '../context/PageMetaContext';

export default function NotFoundPage() {
  usePageMeta('Сторінку не знайдено', [{ label: 'Сторінку не знайдено' }]);

  return (
    <div className="container page">
      <h1>Сторінку не знайдено</h1>
      <p>Сторінка в розробці.</p>
    </div>
  );
}
