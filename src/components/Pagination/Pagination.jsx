import './Pagination.css';

/** Повертає номери сторінок з «…» замість пропущених: [1, '…', 4, 5, 6, '…', 10]. */
function getPageList(page, totalPages) {
  const pages = new Set([1, totalPages, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);

  const result = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) {
      result.push(p - sorted[i - 1] === 2 ? p - 1 : `gap-${p}`);
    }
    result.push(p);
  });
  return result;
}

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav className="pagination" aria-label="Сторінки">
      <button
        type="button"
        className="pagination__button"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        ← <span className="pagination__label">Назад</span>
      </button>

      {getPageList(page, totalPages).map((item) =>
        typeof item === 'string' ? (
          <span key={item} className="pagination__gap" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            className={`pagination__button ${item === page ? 'pagination__button--active' : ''}`}
            aria-current={item === page ? 'page' : undefined}
            aria-label={`Сторінка ${item}`}
            onClick={() => onChange(item)}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        className="pagination__button"
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
      >
        <span className="pagination__label">Далі</span> →
      </button>
    </nav>
  );
}
