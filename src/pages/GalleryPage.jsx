import { usePageMeta } from '../context/PageMetaContext';

export default function GalleryPage() {
  usePageMeta('Галерея', [{ label: 'Про бюро', to: '/about' }, { label: 'Галерея' }]);

  return (
    <div className="container page">
      <h1>Галерея</h1>
      <p>Сторінка в розробці.</p>
    </div>
  );
}
