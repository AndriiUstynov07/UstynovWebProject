import { useCallback, useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';

/**
 * Зберігає параметри (фільтри, сортування, сторінку) в адресному рядку,
 * щоб посиланням можна було поділитися, а кнопка «Назад» працювала.
 * @param {Record<string, string>} defaults значення за замовчуванням (в URL не пишуться)
 */
export default function useUrlParams(defaults) {
  const [searchParams, setSearchParams] = useSearchParams();
  // Значення за замовчуванням не змінюються, тому тримаємо їх у ref.
  const defaultsRef = useRef(defaults);

  const params = useMemo(() => {
    const result = { ...defaultsRef.current };
    Object.keys(result).forEach((key) => {
      const value = searchParams.get(key);
      if (value !== null) result[key] = value;
    });
    return result;
  }, [searchParams]);

  const update = useCallback(
    (changes, { replace = false } = {}) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          Object.entries(changes).forEach(([key, value]) => {
            if (value === '' || value === null || value === undefined || String(value) === defaultsRef.current[key]) {
              next.delete(key);
            } else {
              next.set(key, String(value));
            }
          });
          return next;
        },
        { replace },
      );
    },
    [setSearchParams],
  );

  return [params, update];
}
