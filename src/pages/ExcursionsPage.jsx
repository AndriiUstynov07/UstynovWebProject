import { useMemo, useRef } from 'react';
import { usePageMeta } from '../context/PageMetaContext';
import useExcursionItems from '../hooks/useExcursionItems';
import useUrlParams from '../hooks/useUrlParams';
import useDebounce from '../hooks/useDebounce';
import ExcursionFilters from '../components/ExcursionFilters/ExcursionFilters';
import ExcursionCard from '../components/ExcursionCard/ExcursionCard';
import Pagination from '../components/Pagination/Pagination';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import { EXCURSION_TYPES_PLURAL, PAGE_SIZE } from '../config/dictionaries';
import { filterExcursions, paginate, sortExcursions } from '../utils/excursions';
import { plural } from '../utils/format';
import './ExcursionsPage.css';

const DEFAULT_PARAMS = {
  q: '',
  type: '',
  city: '',
  lang: '',
  maxPrice: '',
  available: '',
  sort: 'date',
  page: '1',
};

export default function ExcursionsPage() {
  const { items, excursions, loading, error, reload } = useExcursionItems();
  const [params, setParams] = useUrlParams(DEFAULT_PARAMS);
  const listRef = useRef(null);

  const typeLabel = EXCURSION_TYPES_PLURAL[params.type];
  usePageMeta(
    typeLabel ? `${typeLabel} екскурсії` : 'Екскурсії',
    typeLabel ? [{ label: 'Екскурсії', to: '/excursions' }, { label: typeLabel }] : [{ label: 'Екскурсії' }],
  );

  // Поле пошуку оновлюється миттєво, а фільтрація — з невеликою затримкою.
  const q = useDebounce(params.q, 300);
  const handleSearchChange = (value) => setParams({ q: value, page: 1 }, { replace: true });

  const cities = useMemo(
    () => [...new Set(excursions.map((e) => e.city))].sort((a, b) => a.localeCompare(b, 'uk')),
    [excursions],
  );

  // Фільтруємо лише при зміні даних або самих фільтрів, а не сторінки чи сортування.
  const { type, city, lang, maxPrice, available } = params;
  const filters = useMemo(
    () => ({ q, type, city, lang, maxPrice, available }),
    [q, type, city, lang, maxPrice, available],
  );
  const filtered = useMemo(() => filterExcursions(items, filters), [items, filters]);
  const sorted = useMemo(() => sortExcursions(filtered, params.sort), [filtered, params.sort]);
  const { pageItems, page, totalPages, from, to } = paginate(sorted, Number(params.page) || 1, PAGE_SIZE);

  const handleFilterChange = (key, value) => setParams({ [key]: value, page: 1 });

  const handleReset = () => {
    setParams({ q: '', type: '', city: '', lang: '', maxPrice: '', available: '', page: 1 });
  };

  const handlePageChange = (nextPage) => {
    setParams({ page: nextPage });
    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="container page">
      <h1>{typeLabel ? `${typeLabel} екскурсії` : 'Каталог екскурсій'}</h1>

      <ExcursionFilters
        search={params.q}
        onSearchChange={handleSearchChange}
        filters={params}
        cities={cities}
        onChange={handleFilterChange}
        onReset={handleReset}
      />

      <div className="excursions__list-anchor" ref={listRef} />

      {loading && !excursions.length && <Loader text="Завантажуємо екскурсії…" />}
      {error && <ErrorMessage message={error.message} onRetry={reload} />}

      {!loading && !error && (
        <>
          <p className="excursions__summary" aria-live="polite">
            {sorted.length
              ? `Знайдено ${sorted.length} ${plural(sorted.length, ['екскурсію', 'екскурсії', 'екскурсій'])} · показано ${from}–${to}`
              : 'Нічого не знайдено'}
          </p>

          {sorted.length === 0 ? (
            <div className="empty-state">
              <p>За вашим запитом екскурсій немає. Спробуйте змінити фільтри.</p>
              <button type="button" className="btn btn--outline" onClick={handleReset}>
                Скинути фільтри
              </button>
            </div>
          ) : (
            <div className="excursions__grid">
              {pageItems.map((item) => (
                <ExcursionCard
                  key={item.excursion.id}
                  excursion={item.excursion}
                  nextSession={item.nextSession}
                  freeSeats={item.freeSeats}
                />
              ))}
            </div>
          )}

          <Pagination page={page} totalPages={totalPages} onChange={handlePageChange} />
        </>
      )}
    </div>
  );
}
