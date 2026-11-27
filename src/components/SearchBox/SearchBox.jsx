import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchBox.css';

/** Пошук у шапці: переводить на каталог екскурсій з введеним запитом. */
export default function SearchBox({ className = '' }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/excursions?q=${encodeURIComponent(trimmed)}` : '/excursions');
    setQuery('');
  };

  return (
    <form className={`search-box ${className}`} role="search" onSubmit={handleSubmit}>
      <label htmlFor="header-search" className="visually-hidden">
        Пошук екскурсій
      </label>
      <input
        id="header-search"
        className="search-box__input"
        type="search"
        placeholder="Пошук екскурсій…"
        value={query}
        maxLength={100}
        onChange={(event) => setQuery(event.target.value)}
      />
      <button type="submit" className="search-box__button" aria-label="Шукати">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </form>
  );
}
