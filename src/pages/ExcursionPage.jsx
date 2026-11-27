import { usePageMeta } from '../context/PageMetaContext';

export default function ExcursionPage() {
  usePageMeta('Екскурсія', [{ label: 'Екскурсії', to: '/excursions' }, { label: 'Екскурсія' }]);

  return (
    <div className="container page">
      <h1>Екскурсія</h1>
      <p>Сторінка в розробці.</p>
    </div>
  );
}
