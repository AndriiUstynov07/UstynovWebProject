import './common.css';

export default function ErrorMessage({ title = 'Помилка', message, onRetry }) {
  return (
    <div className="error-message" role="alert">
      <p className="error-message__title">{title}</p>
      {message && <p className="error-message__text">{message}</p>}
      {onRetry && (
        <button type="button" className="btn btn--small" onClick={onRetry}>
          Спробувати ще раз
        </button>
      )}
    </div>
  );
}
