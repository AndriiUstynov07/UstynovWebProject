import { usePageMeta } from '../context/PageMetaContext';

export default function ContactsPage() {
  usePageMeta('Контакти', [{ label: 'Контакти' }]);

  return (
    <div className="container page">
      <h1>Контакти</h1>
      <p>Сторінка в розробці.</p>
    </div>
  );
}
