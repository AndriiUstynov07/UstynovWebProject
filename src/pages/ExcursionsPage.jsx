import { usePageMeta } from '../context/PageMetaContext';

export default function ExcursionsPage() {
  usePageMeta('Екскурсії', [{ label: 'Екскурсії' }]);

  return (
    <div className="container page">
      <h1>Екскурсії</h1>
      <p>Сторінка в розробці.</p>
    </div>
  );
}
