import { usePageMeta } from '../context/PageMetaContext';

export default function SchedulePage() {
  usePageMeta('Розклад', [{ label: 'Розклад' }]);

  return (
    <div className="container page">
      <h1>Розклад</h1>
      <p>Сторінка в розробці.</p>
    </div>
  );
}
