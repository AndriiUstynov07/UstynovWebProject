import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import './MainMenu.css';

/**
 * Головне меню сайту з підменю.
 * На десктопі підменю відкривається при наведенні або кліку на стрілку,
 * на мобільних меню ховається за кнопкою-«бургером».
 */
export default function MainMenu({ items }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const menuRef = useRef(null);
  const location = useLocation();

  // Після переходу на іншу сторінку закриваємо меню.
  useEffect(() => {
    setMobileOpen(false);
    setOpenSubmenu(null);
  }, [location.pathname, location.search]);

  // Закриття по кліку поза меню та по Escape.
  useEffect(() => {
    const onClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenSubmenu(null);
        setMobileOpen(false);
      }
    };
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpenSubmenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const toggleSubmenu = (label) => {
    setOpenSubmenu((current) => (current === label ? null : label));
  };

  return (
    <nav className="main-menu" ref={menuRef} aria-label="Головне меню">
      <button
        type="button"
        className="main-menu__burger"
        aria-expanded={mobileOpen}
        aria-controls="main-menu-list"
        onClick={() => setMobileOpen((open) => !open)}
      >
        <span className="main-menu__burger-line" />
        <span className="main-menu__burger-line" />
        <span className="main-menu__burger-line" />
        <span className="visually-hidden">Меню</span>
      </button>

      <ul
        id="main-menu-list"
        className={`main-menu__list ${mobileOpen ? 'main-menu__list--open' : ''}`}
      >
        {items.map((item) => {
          const hasChildren = Boolean(item.children?.length);
          const isOpen = openSubmenu === item.label;

          return (
            <li
              key={item.label}
              className={`main-menu__item ${hasChildren ? 'main-menu__item--parent' : ''} ${
                isOpen ? 'main-menu__item--open' : ''
              }`}
            >
              <div className="main-menu__row">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `main-menu__link ${isActive ? 'main-menu__link--active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
                {hasChildren && (
                  <button
                    type="button"
                    className="main-menu__toggle"
                    aria-expanded={isOpen}
                    aria-label={`Підменю «${item.label}»`}
                    onClick={() => toggleSubmenu(item.label)}
                  >
                    ▾
                  </button>
                )}
              </div>

              {hasChildren && (
                <ul className="main-menu__submenu">
                  {item.children.map((child) => (
                    <li key={child.to}>
                      <NavLink to={child.to} end className="main-menu__sublink">
                        {child.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
