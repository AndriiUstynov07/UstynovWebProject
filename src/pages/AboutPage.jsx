import { usePageMeta } from '../context/PageMetaContext';

export default function AboutPage() {
  usePageMeta('Про нас', [{ label: 'Про бюро', to: '/about' }, { label: 'Про нас' }]);

  return (
    <div className="container page">
      <h1>Про нас</h1>
      <p>Сторінка в розробці.</p>
    </div>
  );
}
