export class ApiError extends Error {
  constructor(message, { status = 0, cause } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.cause = cause;
  }
}

const DEFAULT_TIMEOUT = 10000;

/**
 * Завантажує JSON з обробкою мережевих помилок, кодів відповіді та тайм-ауту.
 * Повідомлення в ApiError одразу придатні для показу користувачу.
 */
export async function fetchJson(url, { timeout = DEFAULT_TIMEOUT } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  let response;
  try {
    response = await fetch(url, { signal: controller.signal });
  } catch (error) {
    // Запит перериває лише наш таймер, тож aborted означає тайм-аут.
    if (controller.signal.aborted) {
      throw new ApiError('Сервер не відповідає. Перевірте з’єднання та спробуйте ще раз.', { cause: error });
    }
    throw new ApiError('Не вдалося з’єднатися з сервером. Перевірте інтернет.', { cause: error });
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    const message =
      response.status === 404 ? 'Дані не знайдено.' : `Помилка сервера (код ${response.status}).`;
    throw new ApiError(message, { status: response.status });
  }

  try {
    return await response.json();
  } catch (error) {
    throw new ApiError('Сервер повернув некоректні дані.', { status: response.status, cause: error });
  }
}
