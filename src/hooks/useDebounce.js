import { useEffect, useState } from 'react';

/** Повертає значення із затримкою, щоб не фільтрувати дані на кожне натискання клавіші. */
export default function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
