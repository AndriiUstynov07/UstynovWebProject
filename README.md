# Стежки — екскурсійне бюро

Персональний проєкт з веб-програмування (тема 4 «Екскурсійне бюро»).
Front-End на React; дані зберігаються локально в JSON-файлах і в `localStorage`.

## Запуск

Потрібен [Node.js](https://nodejs.org/) 18 або новіший.

```bash
npm install
npm run dev
```

Сайт відкриється на http://localhost:5173.

Зібрати продакшн-версію: `npm run build`, переглянути її: `npm run preview`.

## Що реалізовано

| Вимога | Де |
|---|---|
| Слайдер зображень з автопрокруткою | `src/components/Slider` |
| Горизонтальне меню з вертикальними розділювачами і підменю | `src/components/MainMenu`, `src/config/navigation.js` |
| Хлібні крихти | `src/components/Breadcrumbs`, хук `usePageMeta` |
| Шапка нерухома, прокручується лише контент, без горизонтального скролу | `src/components/Layout` |
| Адаптивність (меню-«бургер» на мобільних) | CSS кожного компонента |
| Галерея 300×300 для оригіналів різного розміру | `src/pages/GalleryPage.jsx`, `src/components/Lightbox` |
| Клієнтська пагінація (10 на сторінку) | `src/components/Pagination`, каталог і розклад |
| Сортування і фільтрація | `src/pages/ExcursionsPage.jsx`, `src/utils/excursions.js` |
| Пошук | у шапці, у каталозі, у розкладі, у галереї |
| Карта на сторінці «Контакти» | `src/components/MapView` (Leaflet + OpenStreetMap) |
| Запис на екскурсію з обмеженою кількістю місць | `src/components/BookingForm`, `src/context/BookingsContext.jsx` |
| Календар записів користувача | `src/pages/MyCalendarPage.jsx`, `src/components/MonthCalendar` |
| Обробка помилок | `src/services/api.js`, `ErrorBoundary`, `ErrorMessage`, `SafeImage` |

## Структура

```
public/data/        JSON з екскурсіями, гідами і галереєю
src/components/     компоненти, які використовуються на різних сторінках
src/pages/          сторінки сайту
src/hooks/          власні хуки (завантаження даних, debounce, параметри URL)
src/services/       завантаження даних і робота з localStorage
src/context/        глобальний стан: хлібні крихти, записи користувача
src/utils/          форматування, фільтрація, сортування, пагінація
src/config/         меню, слайди, довідники, контакти
```

## Швидкодія

- сторінки завантажуються окремими файлами (`React.lazy`);
- JSON завантажується один раз і кешується;
- пошук з затримкою (debounce), фільтрація і сортування через `useMemo`;
- зображення завантажуються ліниво (`loading="lazy"`);
- у галереї та на картках показуються мініатюри шириною 500px, оригінал (1280px)
  завантажується лише при відкритті фото.

Розклад у `public/data/excursions.json` містить сеанси з грудня 2026 по лютий 2027.

Фото взято з [Wikimedia Commons](https://commons.wikimedia.org/) під вільними ліцензіями;
автор і ліцензія кожного фото вказані на сторінці екскурсії та в галереї.
