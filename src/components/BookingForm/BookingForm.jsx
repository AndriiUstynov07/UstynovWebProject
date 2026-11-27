import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MAX_SEATS_PER_BOOKING, getFreeSeats, useBookings } from '../../context/BookingsContext';
import SeatsIndicator from '../SeatsIndicator/SeatsIndicator';
import { formatDate, formatPrice, formatTime } from '../../utils/format';
import './BookingForm.css';

const PHONE_PATTERN = /^\+?[\d\s()-]{10,18}$/;

function validate({ name, phone }) {
  const errors = {};
  if (name.trim().length < 2) {
    errors.name = 'Вкажіть ім’я (щонайменше 2 літери).';
  }
  if (!PHONE_PATTERN.test(phone.trim())) {
    errors.phone = 'Вкажіть телефон у форматі +380 XX XXX XX XX.';
  }
  return errors;
}

export default function BookingForm({ excursion, session, onDone }) {
  const { book, seatsBySession } = useBookings();
  const [values, setValues] = useState({ name: '', phone: '', seats: '1' });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [booking, setBooking] = useState(null);

  const free = getFreeSeats(session, seatsBySession);
  const maxSeats = Math.min(free, MAX_SEATS_PER_BOOKING);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    try {
      setSubmitError('');
      setBooking(book({ excursion, session, ...values }));
    } catch (error) {
      setSubmitError(error.message);
    }
  };

  if (booking) {
    return (
      <div className="booking-form__success">
        <p className="booking-form__success-title">Ви записані! 🎉</p>
        <p>
          {excursion.title}, {formatDate(session.startDate)} о {formatTime(session.startDate)}.
          <br />
          Місць: {booking.seats}, до сплати на місці: <strong>{formatPrice(booking.price)}</strong>.
        </p>
        <div className="booking-form__actions">
          <Link to="/my-calendar" className="btn">
            Мій календар
          </Link>
          <button type="button" className="btn btn--outline" onClick={onDone}>
            Закрити
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <div className="booking-form__info">
        <p>
          <strong>{excursion.title}</strong>
          <br />
          {formatDate(session.startDate)} о {formatTime(session.startDate)}
        </p>
        <SeatsIndicator capacity={session.capacity} free={free} />
      </div>

      {free === 0 ? (
        <p className="field__error">На жаль, на цей сеанс уже немає вільних місць.</p>
      ) : (
        <>
          <div className="field">
            <label className="field__label" htmlFor="booking-name">
              Ім’я
            </label>
            <input
              id="booking-name"
              name="name"
              className="field__input"
              autoComplete="name"
              maxLength={60}
              value={values.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <span className="field__error">{errors.name}</span>}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="booking-phone">
              Телефон
            </label>
            <input
              id="booking-phone"
              name="phone"
              type="tel"
              className="field__input"
              autoComplete="tel"
              placeholder="+380 67 123 45 67"
              maxLength={18}
              value={values.phone}
              onChange={handleChange}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && <span className="field__error">{errors.phone}</span>}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="booking-seats">
              Кількість осіб
            </label>
            <select
              id="booking-seats"
              name="seats"
              className="field__input"
              value={values.seats}
              onChange={handleChange}
            >
              {Array.from({ length: maxSeats }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          <p className="booking-form__total">
            Разом: <strong>{formatPrice(excursion.price * Number(values.seats))}</strong>
          </p>

          {submitError && (
            <p className="field__error" role="alert">
              {submitError}
            </p>
          )}

          <button type="submit" className="btn">
            Записатися
          </button>
        </>
      )}
    </form>
  );
}
