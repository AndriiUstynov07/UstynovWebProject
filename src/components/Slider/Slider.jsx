import { useCallback, useEffect, useState } from 'react';
import './Slider.css';

/**
 * Слайдер зображень з автопрокручуванням.
 * Автопрокрутка зупиняється, поки курсор над слайдером або вкладка неактивна.
 */
export default function Slider({ slides, interval = 5000, label = 'Слайдер' }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(false);
  const count = slides.length;

  const goTo = useCallback((next) => setIndex(((next % count) + count) % count), [count]);

  useEffect(() => {
    if (hovered || hidden || count < 2) {
      return undefined;
    }
    const timer = setTimeout(() => goTo(index + 1), interval);
    return () => clearTimeout(timer);
  }, [index, hovered, hidden, interval, count, goTo]);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  if (count === 0) {
    return null;
  }

  return (
    <section
      className="slider"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="slider__track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className="slider__slide"
            aria-hidden={i !== index}
            aria-roledescription="slide"
            aria-label={`${i + 1} з ${count}`}
          >
            <img
              className="slider__image"
              src={slide.image}
              alt=""
              onError={(event) => {
                event.currentTarget.style.visibility = 'hidden';
              }}
            />
            <div className="slider__caption">
              <p className="slider__title">{slide.title}</p>
              <p className="slider__text">{slide.text}</p>
            </div>
          </div>
        ))}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            className="slider__arrow slider__arrow--prev"
            onClick={() => goTo(index - 1)}
            aria-label="Попередній слайд"
          >
            ‹
          </button>
          <button
            type="button"
            className="slider__arrow slider__arrow--next"
            onClick={() => goTo(index + 1)}
            aria-label="Наступний слайд"
          >
            ›
          </button>
          <div className="slider__dots">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                className={`slider__dot ${i === index ? 'slider__dot--active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Слайд ${i + 1}`}
                aria-current={i === index}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
