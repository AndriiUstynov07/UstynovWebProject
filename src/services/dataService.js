import { ApiError, fetchJson } from './api';

const DATA_URL = '/data';

/**
 * Створює функцію завантаження з кешем: файл завантажується один раз,
 * а при помилці кеш скидається, щоб можна було повторити запит.
 */
function createCachedResource(url, normalize = (data) => data) {
  let promise = null;

  return function load() {
    if (!promise) {
      promise = fetchJson(url)
        .then((data) => {
          if (!Array.isArray(data)) {
            throw new ApiError('Дані мають неочікуваний формат.');
          }
          return normalize(data);
        })
        .catch((error) => {
          promise = null;
          throw error;
        });
    }
    return promise;
  };
}

function normalizeExcursions(list) {
  return list
    .filter((item) => item && item.id && item.title)
    .map((item) => {
      const sessions = Array.isArray(item.sessions) ? item.sessions : [];
      return {
        ...item,
        // Для карток потрібна легша мініатюра; якщо її немає, беремо основне фото.
        thumb: item.thumb || item.image,
        price: Number(item.price) || 0,
        duration: Number(item.duration) || 0,
        rating: Number(item.rating) || 0,
        languages: Array.isArray(item.languages) ? item.languages : [],
        program: Array.isArray(item.program) ? item.program : [],
        sessions: sessions
          .map((session) => ({ ...session, startDate: new Date(session.start) }))
          .filter((session) => !Number.isNaN(session.startDate.getTime()))
          .sort((a, b) => a.startDate - b.startDate),
      };
    });
}

export const getExcursions = createCachedResource(`${DATA_URL}/excursions.json`, normalizeExcursions);
export const getGuides = createCachedResource(`${DATA_URL}/guides.json`);
export const getGallery = createCachedResource(`${DATA_URL}/gallery.json`, (list) =>
  list
    .filter((item) => item && item.id && item.src)
    .map((item) => ({ ...item, thumb: item.thumb || item.src })),
);

export async function getExcursionById(id) {
  const excursions = await getExcursions();
  const excursion = excursions.find((item) => item.id === id);
  if (!excursion) {
    throw new ApiError('Такої екскурсії не існує або її було видалено.', { status: 404 });
  }
  return excursion;
}
