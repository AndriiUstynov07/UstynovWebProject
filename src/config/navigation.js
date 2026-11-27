// Структура головного меню. Пункти з children відображаються з підменю.
export const MAIN_MENU = [
  { label: 'Головна', to: '/' },
  {
    label: 'Про бюро',
    to: '/about',
    children: [
      { label: 'Про нас', to: '/about' },
      { label: 'Наші гіди', to: '/about/guides' },
      { label: 'Галерея', to: '/gallery' },
    ],
  },
  {
    label: 'Екскурсії',
    to: '/excursions',
    children: [
      { label: 'Усі екскурсії', to: '/excursions' },
      { label: 'Пішохідні', to: '/excursions?type=walking' },
      { label: 'Автобусні', to: '/excursions?type=bus' },
      { label: 'Музейні', to: '/excursions?type=museum' },
      { label: 'Події', to: '/excursions?type=event' },
    ],
  },
  { label: 'Розклад', to: '/schedule' },
  { label: 'Мій календар', to: '/my-calendar' },
  { label: 'Контакти', to: '/contacts' },
];
