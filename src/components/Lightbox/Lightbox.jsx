import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import './Lightbox.css';

/** Перегляд оригіналу зображення на весь екран з перемиканням стрілками. */
export default function Lightbox({ images, index, onClose, onChange }) {
  const image = images[index];
  const count = images.length;

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onChange((index - 1 + count) % count);
      if (event.key === 'ArrowRight') onChange((index + 1) % count);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, count, onClose, onChange]);

  if (!image) return null;

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={image.title}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button type="button" className="lightbox__close" onClick={onClose} aria-label="Закрити">
        ×
      </button>
      {count > 1 && (
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          onClick={() => onChange((index - 1 + count) % count)}
          aria-label="Попереднє фото"
        >
          ‹
        </button>
      )}
      <figure className="lightbox__figure">
        <img key={image.src} className="lightbox__image" src={image.src} alt={image.title} />
        <figcaption className="lightbox__caption">
          {image.title}
          <span>
            {index + 1} / {count} · оригінал {image.width}×{image.height}
            {image.credit && (
              <>
                {' · '}
                <a href={image.credit.page} target="_blank" rel="noreferrer">
                  {image.credit.author}, {image.credit.license}
                </a>
              </>
            )}
          </span>
        </figcaption>
      </figure>
      {count > 1 && (
        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          onClick={() => onChange((index + 1) % count)}
          aria-label="Наступне фото"
        >
          ›
        </button>
      )}
    </div>,
    document.body,
  );
}
