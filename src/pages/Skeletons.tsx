import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { about, brand, founder, group, mission, nav, offices, philosophy, ui, values, vision } from '../data/content';
import { projects } from '../data/projects';
import PageSkeleton from '../components/shared/PageSkeleton';

const label = (id: string) => nav.find((n) => n.id === id)!.label;

export function OurStory() {
  const { t } = useLanguage();
  return (
    <PageSkeleton title={label('story')} lead={about.lead}>
      <div className="grid gap-16">
        <div className="max-w-3xl space-y-5 leading-relaxed">{about.paragraphs.map((p, i) => <p key={i}>{t(p)}</p>)}<p className="font-serif text-2xl text-primary">{t(about.motto)}</p></div>
        <div className="max-w-3xl"><h2 className="h-section">{t(founder.title)}</h2>
          <p className="mt-3 text-lg text-accent">{t(founder.headline)}</p>
          <div className="mt-5 space-y-4">{founder.paragraphs.map((p, i) => <p key={i}>{t(p)}</p>)}</div>
          <p className="mt-6 font-serif text-xl text-primary">{t(founder.name)}</p><p className="text-sm opacity-75">{t(founder.role)}</p></div>
        <div className="grid gap-10 md:grid-cols-2">
          {[vision, mission].map((v) => (<div key={v.title.en}><h2 className="h-section">{t(v.title)}</h2><p className="mt-3 text-lg">{t(v.headline)}</p></div>))}
        </div>
        <div><h2 className="h-section">{t(philosophy.title)}</h2><p className="mt-3 max-w-3xl">{t(philosophy.body)}</p></div>
        <ul className="grid gap-6 md:grid-cols-3">{values.map((v) => (<li key={v.id} className="border-t-2 border-accent pt-4"><h3 className="text-xl text-primary">{t(v.title)}</h3><p className="mt-2 text-sm">{t(v.body)}</p></li>))}</ul>
        <div><h2 className="h-section">{t(group.heritageTitle)}</h2><p className="mt-3 max-w-3xl">{t(group.heritageBody)}</p>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">{group.subsidiaries.map((s) => (<li key={s.id} className="border border-primary/25 p-6"><h3 className="text-xl text-primary">{s.name}</h3><p className="text-sm text-accent">{t(s.role)}</p><p className="mt-2 text-sm">{t(s.description)}</p>{s.domain && <a className="mt-3 inline-block text-sm underline" href={`https://${s.domain}`} target="_blank" rel="noopener noreferrer">{t(ui.visitSite)}</a>}</li>))}</ul></div>
      </div>
    </PageSkeleton>
  );
}

export const EServices = () => <PageSkeleton title={label('eservices')} />;
export const BrokerRelations = () => <PageSkeleton title={label('brokers')} />;
export const MediaRoom = () => <PageSkeleton title={label('media')} />;

export function Contact() {
  const { t } = useLanguage();
  return (
    <PageSkeleton title={label('contact')}>
      <p className="font-serif text-4xl text-primary" dir="ltr">{brand.hotline}</p><p className="text-sm opacity-75">{t(ui.hotline)}</p>
      <ul className="mt-8 grid gap-6 md:grid-cols-2">{offices.map((o) => (<li key={o.id}><h3 className="text-xl text-primary">{t(o.name)}</h3><p className="mt-1">{t(o.address)}</p></li>))}</ul>
    </PageSkeleton>
  );
}

export function ProjectsIndex() {
  const { t } = useLanguage();
  return (
    <PageSkeleton title={ui.projects}>
      <ul className="grid gap-6 md:grid-cols-2">{projects.map((p) => (<li key={p.slug} data-theme={p.theme}><Link to={`/projects/${p.slug}`} className="block bg-primary p-8 text-on-primary hover:bg-secondary"><p className="text-sm text-accent">{t(p.city)}</p><h2 className="text-3xl">{t(p.name)}</h2><p className="mt-2 opacity-85">{t(p.tagline)}</p></Link></li>))}</ul>
    </PageSkeleton>
  );
}
