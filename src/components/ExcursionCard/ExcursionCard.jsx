import { memo } from 'react';
import { Link } from 'react-router-dom';
import SafeImage from '../common/SafeImage';
import { EXCURSION_TYPES } from '../../config/dictionaries';
import { formatDuration, formatPrice, formatShortDate, formatTime, plural } from '../../utils/format';
import './ExcursionCard.css';

function ExcursionCard({ excursion, nextSession, freeSeats }) {
  const link = `/excursions/${excursion.id}`;

  return (
    <article className="excursion-card card">
      <Link to={link} className="excursion-card__image-link" tabIndex={-1} aria-hidden="true">
        <SafeImage className="excursion-card__image" src={excursion.thumb} alt="" />
        <span className={`excursion-card__badge excursion-card__badge--${excursion.type}`}>
          {EXCURSION_TYPES[excursion.type]}
        </span>
      </Link>

      <div className="excursion-card__body">
        <h3 className="excursion-card__title">
          <Link to={link}>{excursion.title}</Link>
        </h3>
        <p className="excursion-card__meta">
          <span>📍 {excursion.city}</span>
          <span>⏱ {formatDuration(excursion.duration)}</span>
          <span>★ {excursion.rating.toFixed(1)}</span>
        </p>
        <p className="excursion-card__text">{excursion.shortDescription}</p>

        <div className="excursion-card__footer">
          <div className="excursion-card__session">
            {nextSession ? (
              <>
                <span>
                  {formatShortDate(nextSession.startDate)}, {formatTime(nextSession.startDate)}
                </span>
                <span className="excursion-card__seats">
                  {freeSeats} {plural(freeSeats, ['вільне місце', 'вільні місця', 'вільних місць'])}
                </span>
              </>
            ) : (
              <span className="excursion-card__no-seats">Немає вільних дат</span>
            )}
          </div>
          <span className="excursion-card__price">{formatPrice(excursion.price)}</span>
        </div>
      </div>
    </article>
  );
}

// Картки перемальовуються лише коли змінились їхні дані.
export default memo(ExcursionCard);
