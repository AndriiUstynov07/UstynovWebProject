import { Link } from 'react-router-dom';
import { usePageMeta } from '../context/PageMetaContext';
import SafeImage from '../components/common/SafeImage';
import './AboutPage.css';

const FACTS = [
  { value: '2014', label: 'рік заснування' },
  { value: '40+', label: 'маршрутів' },
  { value: '12', label: 'міст України' },
  { value: '25 000', label: 'задоволених гостей' },
];

export default function AboutPage() {
  usePageMeta('Про нас', [{ label: 'Про бюро', to: '/about' }, { label: 'Про нас' }]);

  return (
    <div className="container page about">
      <h1>Про бюро «Стежки»</h1>

      <div className="about__intro">
        <div>
          <p>
            «Стежки» почалися з невеликої групи друзів-істориків, які водили знайомих Подолом у
            вихідні. Сьогодні ми — екскурсійне бюро з командою професійних гідів, власними
            маршрутами та автобусними турами Україною.
          </p>
          <p>
            Ми віримо, що екскурсія — це не перелік дат, а жива розповідь про людей і місця. Тому
            тримаємо групи невеликими, а кожен маршрут перевіряємо особисто.
          </p>
          <p>
            Познайомтесь з <Link to="/about/guides">нашими гідами</Link> або подивіться{' '}
            <Link to="/gallery">фото з екскурсій</Link>.
          </p>
        </div>
        <SafeImage
          className="about__image"
          src="https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/St_Sophia_bell_tower_Kiev_dome_2018_G3.jpg/960px-St_Sophia_bell_tower_Kiev_dome_2018_G3.jpg"
          alt="Дзвіниця Софійського собору в Києві"
        />
      </div>

      <ul className="about__facts">
        {FACTS.map((fact) => (
          <li key={fact.label} className="card">
            <strong>{fact.value}</strong>
            <span>{fact.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
