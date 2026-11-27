import { usePageMeta } from '../context/PageMetaContext';

export default function MyCalendarPage() {
  usePageMeta('Мій календар', [{ label: 'Мій календар' }]);

  return (
    <div className="container page">
      <h1>Мій календар</h1>
      <p>Сторінка в розробці.</p>
    </div>
  );
}
