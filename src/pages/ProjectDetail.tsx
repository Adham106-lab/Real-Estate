import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Car, Check, ConciergeBell, MoveVertical, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ui } from '../data/content';
import { getProject, projectSections, type Facility, type SectionId, type UnitType } from '../data/projects';
import { useRegister } from '../components/shared/RegisterModal';
import NotFound from './NotFound';

const icons: Record<Facility['icon'], ReactNode> = {
  car: <Car />, shield: <ShieldCheck />, elevator: <MoveVertical />, reception: <ConciergeBell />, power: <Check />, accessibility: <Check />,
};

function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const { t } = useLanguage();
  const label = projectSections.find((s) => s.id === id)!.label;
  return (
    <section id={id} className="section-y scroll-mt-32 border-t border-primary/15 first:border-t-0">
      <div className="container-x">
        <h2 className="h-section mb-8">{t(label)}</h2>
        {children}
      </div>
    </section>
  );
}

function Pending() {
  const { t } = useLanguage();
  return <p className="border border-dashed border-primary/30 p-8 text-center opacity-75">{t(ui.contentPending)}</p>;
}

function Units({ items }: { items: UnitType[] }) {
  const { t } = useLanguage();
  if (!items.length) return <Pending />;
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {items.map((u) => (
        <li key={u.id} className="border border-primary/25 p-6">
          <h3 className="text-xl text-primary">{t(u.label)}</h3>
          {u.areaRange && <p className="mt-1 text-sm" dir="ltr">{u.areaRange} m²</p>}
          {u.note && <p className="mt-2 text-sm opacity-80">{t(u.note)}</p>}
        </li>
      ))}
    </ul>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const { t } = useLanguage();
  const { open } = useRegister();
  const p = getProject(slug);
  if (!p) return <NotFound />;

  return (
    <div data-theme={p.theme} key={p.slug}>
      <header className="bg-primary pb-14 pt-32 text-on-primary md:pb-20 md:pt-40">
        <div className="container-x">
          <p className="text-accent">{t(p.city)}</p>
          <h1 className="h-display mt-2">{t(p.name)}</h1>
          <p className="mt-4 max-w-xl text-lg opacity-85">{t(p.tagline)}</p>
          <button onClick={() => open(p.sourceTag)} className="btn-accent mt-8">{t(ui.enquire)}</button>
        </div>
      </header>

      <nav aria-label="Project sections" className="sticky top-20 z-30 overflow-x-auto border-b border-primary/15 bg-surface">
        <ul className="container-x flex gap-6 whitespace-nowrap py-3 text-sm">
          {projectSections.map((s) => (<li key={s.id}><a href={`#${s.id}`} className="hover:text-accent">{t(s.label)}</a></li>))}
        </ul>
      </nav>

      <Section id="overview">
        <p className="max-w-3xl text-lg leading-relaxed">{t(p.overview.summary)}</p>
        <ul className="mt-6 space-y-2">
          {p.overview.highlights.map((h, i) => (<li key={i} className="flex items-start gap-3"><Check size={18} className="mt-1 shrink-0 text-accent" />{t(h)}</li>))}
        </ul>
      </Section>

      <Section id="gallery">
        {p.gallery.length ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {p.gallery.map((g) => (<img key={g.src} src={g.src} alt={t(g.alt)} loading="lazy" className="aspect-[4/3] w-full object-cover" />))}
          </div>
        ) : <Pending />}
      </Section>

      <Section id="floor-plans">
        {p.floorPlans.length ? (
          <ul className="grid gap-4 md:grid-cols-3">
            {p.floorPlans.map((f) => (
              <li key={f.id} className="border border-primary/25 p-5">
                <h3 className="text-lg text-primary">{t(f.label)}</h3>
                {f.pdfSrc && <a href={f.pdfSrc} download className="mt-3 inline-block text-sm text-accent underline">PDF</a>}
              </li>
            ))}
          </ul>
        ) : <Pending />}
      </Section>

      <Section id="commercial"><Units items={p.commercial} /></Section>
      <Section id="medical"><Units items={p.medical} /></Section>

      <Section id="video">
        {p.video.youtubeId ? (
          <div className="aspect-video"><iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${p.video.youtubeId}`} title={t(p.name)} allowFullScreen loading="lazy" /></div>
        ) : p.video.mp4Src ? (
          <video controls poster={p.video.posterSrc} className="w-full"><source src={p.video.mp4Src} type="video/mp4" /></video>
        ) : <Pending />}
      </Section>

      <Section id="facilities">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p.facilities.map((f) => (<li key={f.id} className="flex items-center gap-3 border border-primary/25 p-5 text-primary"><span className="text-accent">{icons[f.icon]}</span><span className="text-ink">{t(f.label)}</span></li>))}
        </ul>
      </Section>

      <Section id="location">
        <p className="mb-6 text-lg">{t(p.location.address)}</p>
        {p.location.mapEmbedUrl ? (
          <iframe src={p.location.mapEmbedUrl} title={t(ui.location)} loading="lazy" className="h-96 w-full border-0" />
        ) : <Pending />}
        {p.location.advantages.length > 0 && (
          <ul className="mt-6 space-y-2">{p.location.advantages.map((a, i) => (<li key={i} className="flex gap-3"><Check size={18} className="mt-1 text-accent" />{t(a)}</li>))}</ul>
        )}
      </Section>

      <section id="enquire" className="scroll-mt-32 bg-primary py-16 text-center text-on-primary md:py-24">
        <div className="container-x">
          <h2 className="text-3xl md:text-4xl">{t(ui.form.title)}</h2>
          <p className="mx-auto mt-3 max-w-lg opacity-85">{t(ui.form.intro)}</p>
          <button onClick={() => open(p.sourceTag)} className="btn-accent mt-8">{t(ui.enquire)}</button>
          <p className="mt-6"><Link to="/projects" className="text-sm underline hover:text-accent">{t(ui.projects)}</Link></p>
        </div>
      </section>
    </div>
  );
}
