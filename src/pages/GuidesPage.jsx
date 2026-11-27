import { usePageMeta } from '../context/PageMetaContext';
import useAsync from '../hooks/useAsync';
import { getGuides } from '../services/dataService';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import { LANGUAGES } from '../config/dictionaries';
import { plural } from '../utils/format';
import './GuidesPage.css';

const getInitials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);

export default function GuidesPage() {
  usePageMeta('Наші гіди', [{ label: 'Про бюро', to: '/about' }, { label: 'Наші гіди' }]);
  const { data, loading, error, reload } = useAsync(getGuides, []);

  return (
    <div className="container page">
      <h1>Наші гіди</h1>
      {loading && <Loader />}
      {error && <ErrorMessage message={error.message} onRetry={reload} />}

      <ul className="guides">
        {(data || []).map((guide) => (
          <li key={guide.id} className="guides__item card">
            <span className="guides__avatar" aria-hidden="true">
              {getInitials(guide.name)}
            </span>
            <div className="guides__body">
              <h2 className="guides__name">{guide.name}</h2>
              <p className="guides__meta">
                Досвід {guide.experience} {plural(guide.experience, ['рік', 'роки', 'років'])} ·{' '}
                {guide.languages.map((l) => LANGUAGES[l] || l).join(', ')}
              </p>
              <p className="guides__bio">{guide.bio}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
