import { useState } from 'react';
import './common.css';

/** Зображення з лінивим завантаженням і заглушкою, якщо файл не завантажився. */
export default function SafeImage({ src, alt, className = '', ...rest }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className={`${className} safe-image__fallback`} role="img" aria-label={alt || 'Зображення недоступне'}>
        🏞
      </div>
    );
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
