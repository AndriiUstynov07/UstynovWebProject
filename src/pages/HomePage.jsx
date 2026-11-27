import { usePageMeta } from '../context/PageMetaContext';

export default function HomePage() {
  usePageMeta('', []);

  return (
    <div className="container page">
      <h1>Екскурсійне бюро «Стежки»</h1>
      <p>Сторінка в розробці.</p>
    </div>
  );
}
