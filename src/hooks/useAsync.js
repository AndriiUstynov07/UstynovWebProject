import { useCallback, useEffect, useState } from 'react';

/**
 * Виконує асинхронну функцію і повертає стан завантаження.
 * Результат застарілого запиту ігнорується, якщо залежності встигли змінитись.
 */
export default function useAsync(asyncFn, deps = []) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  const [attempt, setAttempt] = useState(0);

  // Функція перестворюється лише при зміні deps, як у useEffect.
  const run = useCallback(asyncFn, deps);

  useEffect(() => {
    let cancelled = false;
    setState((prev) => ({ data: prev.data, error: null, loading: true }));

    run()
      .then((data) => {
        if (!cancelled) setState({ data, error: null, loading: false });
      })
      .catch((error) => {
        if (cancelled) return;
        console.error(error);
        setState({ data: null, error, loading: false });
      });

    return () => {
      cancelled = true;
    };
  }, [run, attempt]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);

  return { ...state, reload };
}
