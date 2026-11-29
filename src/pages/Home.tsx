import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { about, group, home, ui } from '../data/content';
import { projects } from '../data/projects';
import { useRegister } from '../components/shared/RegisterModal';

export default function Home() {
  const { t } = useLanguage();
  const { open } = useRegister();
  return (
    <>
      <section className="relative flex min-h-[88vh] items-end bg-primary pb-16 pt-32 text-on-primary">
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" aria-hidden />
        <div className="container-x relative">
          <h1 className="h-display max-w-4xl">{t(home.heroTitle)}</h1>
          <p className="mt-6 max-w-xl text-lg opacity-85">{t(home.heroBody)}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link to="/projects/golden-era-plaza" className="btn-accent">{t(ui.exploreProjects)}<ArrowRight size={16} className="rtl:rotate-180" /></Link>
            <button onClick={() => open('general')} className="btn-outline">{t(ui.register)}</button>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x grid gap-10 md:grid-cols-5">
          <h2 className="h-section md:col-span-2">{t(home.introTitle)}</h2>
          <div className="space-y-5 leading-relaxed md:col-span-3">
            {about.paragraphs.slice(0, 2).map((p, i) => <p key={i}>{t(p)}</p>)}
            <Link to="/our-story" className="inline-flex items-center gap-2 font-medium text-primary hover:text-accent">{t(ui.readStory)}<ArrowRight size={16} className="rtl:rotate-180" /></Link>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24" aria-label={t(ui.projects)}>
        <div className="container-x"><h2 className="h-section mb-8">{t(ui.projects)}</h2></div>
        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:px-10">
          {projects.map((p) => (
            <Link key={p.slug} to={`/projects/${p.slug}`} data-theme={p.theme}
              className="group relative flex min-h-[26rem] w-[85vw] max-w-xl shrink-0 snap-center flex-col justify-end bg-primary p-8 text-on-primary md:w-[40rem]">
              <div className="absolute inset-x-0 top-0 h-1 bg-accent" aria-hidden />
              <p className="text-sm text-accent">{t(p.city)}</p>
              <h3 className="mt-1 text-4xl md:text-5xl">{t(p.name)}</h3>
              <p className="mt-3 opacity-85">{t(p.tagline)}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm group-hover:text-accent">{t(ui.explore)}<ArrowRight size={16} className="rtl:rotate-180" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-16 text-on-primary md:py-20">
        <div className="container-x grid items-center gap-8 md:grid-cols-3">
          <p className="font-serif text-7xl text-accent md:text-8xl" dir="ltr">{group.years}+</p>
          <div className="md:col-span-2">
            <h2 className="text-3xl md:text-4xl">{t(home.heritageTitle)}</h2>
            <p className="mt-3 max-w-2xl opacity-85">{t(group.heritageBody)}</p>
          </div>
        </div>
      </section>

      <section className="section-y text-center">
        <div className="container-x">
          <h2 className="h-section">{t(home.ctaTitle)}</h2>
          <p className="mx-auto mt-3 max-w-xl">{t(home.ctaBody)}</p>
          <button onClick={() => open('general')} className="btn-accent mt-8">{t(ui.register)}</button>
        </div>
      </section>
    </>
  );
}
