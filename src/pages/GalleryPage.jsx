import { useCallback, useMemo, useState } from 'react';
import { usePageMeta } from '../context/PageMetaContext';
import useAsync from '../hooks/useAsync';
import useDebounce from '../hooks/useDebounce';
import { getGallery } from '../services/dataService';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import SafeImage from '../components/common/SafeImage';
import Lightbox from '../components/Lightbox/Lightbox';
import './GalleryPage.css';

export default function GalleryPage() {
  usePageMeta('Галерея', [{ label: 'Про бюро', to: '/about' }, { label: 'Галерея' }]);
  const { data, loading, error, reload } = useAsync(getGallery, []);
  const [search, setSearch] = useState('');
  const query = useDebounce(search.trim().toLowerCase(), 200);
  const [openIndex, setOpenIndex] = useState(null);

  const images = useMemo(
    () => (data || []).filter((img) => !query || img.title.toLowerCase().includes(query)),
    [data, query],
  );

  const close = useCallback(() => setOpenIndex(null), []);

  return (
    <div className="container page">
      <h1>Галерея</h1>
      <p>Кадри з наших екскурсій. Натисніть на фото, щоб переглянути його в повному розмірі.</p>

      <div className="field gallery__search">
        <label className="field__label" htmlFor="gallery-search">
          Пошук фото
        </label>
        <input
          id="gallery-search"
          className="field__input"
          type="search"
          placeholder="Наприклад, «замок»"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error.message} onRetry={reload} />}

      {!loading && !error && images.length === 0 && (
        <p className="empty-state">Фото за запитом не знайдено.</p>
      )}

      <ul className="gallery">
        {images.map((image, index) => (
          <li key={image.id} className="gallery__item">
            <button
              type="button"
              className="gallery__button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Відкрити фото «${image.title}»`}
            >
              {/* У плитці — мініатюра 500px, оригінал відкривається лише в переглядачі */}
              <SafeImage className="gallery__image" src={image.thumb} alt={image.title} />
              <span className="gallery__title">{image.title}</span>
            </button>
          </li>
        ))}
      </ul>

      {openIndex !== null && (
        <Lightbox images={images} index={openIndex} onClose={close} onChange={setOpenIndex} />
      )}
    </div>
  );
}
