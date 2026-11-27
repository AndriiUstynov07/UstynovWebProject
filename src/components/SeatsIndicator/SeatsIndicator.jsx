import { plural } from '../../utils/format';
import './SeatsIndicator.css';

/** Показує загальну кількість місць, вільні місця та заповненість смужкою. */
export default function SeatsIndicator({ capacity, free }) {
  const takenPercent = capacity ? Math.round(((capacity - free) / capacity) * 100) : 100;
  const level = free === 0 ? 'full' : free / capacity <= 0.2 ? 'low' : 'ok';

  return (
    <div className={`seats seats--${level}`}>
      <span className="seats__text">
        {free === 0
          ? `Місць немає (усього ${capacity})`
          : `Вільно ${free} ${plural(free, ['місце', 'місця', 'місць'])} з ${capacity}`}
      </span>
      <span
        className="seats__bar"
        role="progressbar"
        aria-label="Заповненість групи"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={takenPercent}
      >
        <span className="seats__fill" style={{ width: `${takenPercent}%` }} />
      </span>
    </div>
  );
}
