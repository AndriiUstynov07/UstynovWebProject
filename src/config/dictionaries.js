export const EXCURSION_TYPES = {
  walking: 'Пішохідна',
  bus: 'Автобусна',
  museum: 'Музейна',
  event: 'Подія',
};

export const EXCURSION_TYPES_PLURAL = {
  walking: 'Пішохідні',
  bus: 'Автобусні',
  museum: 'Музейні',
  event: 'Події',
};

export const PRICE_LIMITS = [500, 1000, 1500];

export const LANGUAGES = {
  uk: 'Українська',
  en: 'English',
  pl: 'Polski',
};

export const SORT_OPTIONS = [
  { value: 'date', label: 'Найближчі за датою' },
  { value: 'price-asc', label: 'Спочатку дешевші' },
  { value: 'price-desc', label: 'Спочатку дорожчі' },
  { value: 'rating', label: 'За рейтингом' },
  { value: 'duration', label: 'За тривалістю' },
  { value: 'title', label: 'За назвою (А–Я)' },
];

export const PAGE_SIZE = 10;
