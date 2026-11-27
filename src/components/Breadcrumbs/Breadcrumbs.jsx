import { Link } from 'react-router-dom';
import { useBreadcrumbItems } from '../../context/PageMetaContext';
import './Breadcrumbs.css';

export default function Breadcrumbs() {
  const items = useBreadcrumbItems();

  // На головній сторінці крихти не потрібні.
  if (items.length === 0) {
    return null;
  }

  const all = [{ label: 'Головна', to: '/' }, ...items];

  return (
    <nav className="breadcrumbs" aria-label="Хлібні крихти">
      <ol className="breadcrumbs__list container">
        {all.map((item, index) => {
          const isLast = index === all.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="breadcrumbs__item">
              {isLast || !item.to ? (
                <span aria-current={isLast ? 'page' : undefined}>{item.label}</span>
              ) : (
                <Link to={item.to}>{item.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
