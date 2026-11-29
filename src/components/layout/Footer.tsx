import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { brand, group, nav, offices, social, ui } from '../../data/content';
import Logo from '../shared/Logo';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-secondary text-on-primary">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div>
          <Logo inverse />
          <p className="mt-4 text-sm text-accent">{t(brand.endorsement)}</p>
          <a href={`tel:${brand.hotline}`} className="mt-6 inline-flex items-center gap-2 text-2xl font-serif" dir="ltr"><Phone size={20} className="text-accent" />{brand.hotline}</a>
          <p className="mt-1 text-xs opacity-70">{t(ui.hotline)}</p>
        </div>
        <div>
          <h3 className="mb-3 text-lg text-accent">{t(ui.companies)}</h3>
          <ul className="space-y-2 text-sm">
            {group.subsidiaries.filter((s) => s.id !== 'quick-era').map((s) => (
              <li key={s.id}>{s.domain ? <a className="hover:text-accent" href={`https://${s.domain}`} target="_blank" rel="noopener noreferrer">{s.name}</a> : s.name}</li>
            ))}
            <li><a className="hover:text-accent" href={`https://${group.domain}`} target="_blank" rel="noopener noreferrer">{group.name}</a></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-lg text-accent">{t(ui.offices)}</h3>
          <ul className="space-y-4 text-sm">
            {offices.map((o) => (<li key={o.id}><strong className="block font-medium">{t(o.name)}</strong><span className="opacity-80">{t(o.address)}</span></li>))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-lg text-accent">{t(ui.projects)}</h3>
          <ul className="space-y-2 text-sm">
            {nav.filter((n) => n.id !== 'home').map((n) => (<li key={n.id}><Link className="hover:text-accent" to={n.to}>{t(n.label)}</Link></li>))}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-4 text-sm">
            {social.map((s) => (<li key={s.id}><a className="hover:text-accent" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>))}
          </ul>
        </div>
      </div>
      <div className="border-t border-on-primary/15 py-5 text-center text-xs opacity-70">
        © {new Date().getFullYear()} {brand.name}. {t(ui.rights)}.
      </div>
    </footer>
  );
}
