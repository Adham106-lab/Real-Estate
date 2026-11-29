import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { nav, ui } from '../../data/content';
import { projects } from '../../data/projects';
import Logo from '../shared/Logo';
import { useRegister } from '../shared/RegisterModal';

export default function Navbar() {
  const { t, lang, toggle } = useLanguage();
  const { open } = useRegister();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const link = ({ isActive }: { isActive: boolean }) =>
    `text-sm transition-colors hover:text-accent ${isActive ? 'text-accent' : ''}`;
  const solid = scrolled || menu;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${solid ? 'bg-primary text-on-primary shadow-md' : 'bg-transparent text-on-primary'}`}>
      <div className="container-x flex h-20 items-center justify-between gap-6">
        <Logo inverse />
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
          {nav.map((n) =>
            n.dropdown ? (
              <div key={n.id} className="group relative">
                <NavLink to={n.to} end className={link}><span className="inline-flex items-center gap-1">{t(n.label)}<ChevronDown size={14} /></span></NavLink>
                <div className="invisible absolute start-0 top-full min-w-56 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="bg-primary py-2 shadow-lg">
                    {projects.map((p) => (
                      <li key={p.slug}><Link to={`/projects/${p.slug}`} className="block px-5 py-2 text-sm hover:text-accent">{t(p.name)}</Link></li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <NavLink key={n.id} to={n.to} end={n.to === '/'} className={link}>{t(n.label)}</NavLink>
            ),
          )}
        </nav>
        <div className="flex items-center gap-3">
          <button onClick={toggle} className="px-2 py-1 text-sm hover:text-accent" aria-label="Switch language">{lang === 'ar' ? 'EN' : 'AR'}</button>
          <button onClick={() => open('general')} className="btn-accent !px-5 !py-2">{t(ui.register)}</button>
          <button className="xl:hidden" onClick={() => setMenu((m) => !m)} aria-label="Menu" aria-expanded={menu}>{menu ? <X /> : <Menu />}</button>
        </div>
      </div>
      {menu && (
        <nav className="container-x flex flex-col gap-1 pb-6 xl:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <div key={n.id}>
              <NavLink to={n.to} end={n.to === '/'} className={(s) => `block py-2 ${link(s)}`}>{t(n.label)}</NavLink>
              {n.dropdown && projects.map((p) => (
                <Link key={p.slug} to={`/projects/${p.slug}`} className="block py-1.5 ps-5 text-sm opacity-80 hover:text-accent">{t(p.name)}</Link>
              ))}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}
