import { usePageMeta } from '../context/PageMetaContext';

export default function GuidesPage() {
  usePageMeta('Наші гіди', [{ label: 'Про бюро', to: '/about' }, { label: 'Наші гіди' }]);

  return (
    <div className="container page">
      <h1>Наші гіди</h1>
      <p>Сторінка в розробці.</p>
    </div>
  );
}
