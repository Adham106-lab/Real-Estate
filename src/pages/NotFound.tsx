import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { ui } from '../data/content';
import PageSkeleton from '../components/shared/PageSkeleton';

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <PageSkeleton title={ui.notFound}>
      <Link to="/" className="btn-accent">{t(ui.backHome)}</Link>
    </PageSkeleton>
  );
}
