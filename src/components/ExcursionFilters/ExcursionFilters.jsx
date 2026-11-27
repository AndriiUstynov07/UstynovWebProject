import { EXCURSION_TYPES, LANGUAGES, PRICE_LIMITS, SORT_OPTIONS } from '../../config/dictionaries';
import { formatPrice } from '../../utils/format';
import './ExcursionFilters.css';

/** Панель пошуку, фільтрів і сортування для каталогу. Стан зберігає батьківський компонент. */
export default function ExcursionFilters({ search, onSearchChange, filters, cities, onChange, onReset }) {
  const hasActiveFilters =
    search || filters.type || filters.city || filters.lang || filters.maxPrice || filters.available;

  return (
    <form className="filters card" role="search" onSubmit={(event) => event.preventDefault()}>
      <div className="field filters__search">
        <label className="field__label" htmlFor="filter-q">
          Пошук
        </label>
        <input
          id="filter-q"
          className="field__input"
          type="search"
          placeholder="Назва, місто або місце зустрічі"
          value={search}
          maxLength={100}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="field">
        <label className="field__label" htmlFor="filter-type">
          Тип
        </label>
        <select
          id="filter-type"
          className="field__input"
          value={filters.type}
          onChange={(event) => onChange('type', event.target.value)}
        >
          <option value="">Усі типи</option>
          {Object.entries(EXCURSION_TYPES).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="filter-city">
          Місто
        </label>
        <select
          id="filter-city"
          className="field__input"
          value={filters.city}
          onChange={(event) => onChange('city', event.target.value)}
        >
          <option value="">Усі міста</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="filter-lang">
          Мова
        </label>
        <select
          id="filter-lang"
          className="field__input"
          value={filters.lang}
          onChange={(event) => onChange('lang', event.target.value)}
        >
          <option value="">Будь-яка</option>
          {Object.entries(LANGUAGES).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="filter-price">
          Ціна
        </label>
        <select
          id="filter-price"
          className="field__input"
          value={filters.maxPrice}
          onChange={(event) => onChange('maxPrice', event.target.value)}
        >
          <option value="">Будь-яка</option>
          {PRICE_LIMITS.map((limit) => (
            <option key={limit} value={limit}>
              до {formatPrice(limit)}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="filter-sort">
          Сортування
        </label>
        <select
          id="filter-sort"
          className="field__input"
          value={filters.sort}
          onChange={(event) => onChange('sort', event.target.value)}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filters__bottom">
        <label className="filters__checkbox">
          <input
            type="checkbox"
            checked={Boolean(filters.available)}
            onChange={(event) => onChange('available', event.target.checked ? '1' : '')}
          />
          Лише з вільними місцями
        </label>
        {hasActiveFilters && (
          <button type="button" className="btn btn--outline btn--small" onClick={onReset}>
            Скинути фільтри
          </button>
        )}
      </div>
    </form>
  );
}
