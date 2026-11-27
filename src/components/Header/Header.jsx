import { Link } from 'react-router-dom';
import Slider from '../Slider/Slider';
import MainMenu from '../MainMenu/MainMenu';
import SearchBox from '../SearchBox/SearchBox';
import { HEADER_SLIDES } from '../../config/slides';
import { MAIN_MENU } from '../../config/navigation';
import { SITE } from '../../config/site';
import './Header.css';

export default function Header() {
  return (
    <div className="header">
      <Slider slides={HEADER_SLIDES} label="Популярні напрямки" />
      <div className="header__bar">
        <div className="header__inner container">
          <Link to="/" className="header__logo">
            <img src="/favicon.svg" alt="" width="28" height="28" />
            <span>{SITE.name}</span>
          </Link>
          <MainMenu items={MAIN_MENU} />
          <SearchBox className="header__search" />
        </div>
      </div>
    </div>
  );
}
