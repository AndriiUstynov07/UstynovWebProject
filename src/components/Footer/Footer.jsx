import { Link } from 'react-router-dom';
import { SITE } from '../../config/site';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <p className="footer__copy">
          © {new Date().getFullYear()} {SITE.fullName}
        </p>
        <p className="footer__contacts">
          <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a>
          <span aria-hidden="true"> · </span>
          <Link to="/contacts">Контакти</Link>
        </p>
      </div>
    </footer>
  );
}
