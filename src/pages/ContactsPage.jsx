import { usePageMeta } from '../context/PageMetaContext';
import MapView from '../components/MapView/MapView';
import { SITE } from '../config/site';
import './ContactsPage.css';

export default function ContactsPage() {
  usePageMeta('Контакти', [{ label: 'Контакти' }]);

  return (
    <div className="container page">
      <h1>Контакти</h1>

      <div className="contacts">
        <div className="contacts__info card">
          <h2>{SITE.fullName}</h2>
          <dl className="contacts__list">
            <dt>Адреса</dt>
            <dd>{SITE.address}</dd>
            <dt>Телефон</dt>
            <dd>
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a>
            </dd>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </dd>
            <dt>Графік</dt>
            <dd>{SITE.workHours}</dd>
          </dl>
          <p className="contacts__note">
            Офіс розташований за 5 хвилин пішки від станції метро «Золоті ворота». Тут можна
            оплатити екскурсію, отримати квитки та поставити запитання гідам.
          </p>
        </div>

        <MapView
          className="contacts__map"
          zoom={16}
          markers={[{ ...SITE.office, title: SITE.fullName, text: SITE.address }]}
        />
      </div>
    </div>
  );
}
