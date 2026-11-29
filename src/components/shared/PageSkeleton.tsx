import type { ReactNode } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { ui } from '../../data/content';
import type { L } from '../../data/types';

interface Props { title: L; lead?: L; children?: ReactNode }

/** Standard inner-page header + body slot. All Phase 1 skeleton routes use this. */
export default function PageSkeleton({ title, lead, children }: Props) {
  const { t } = useLanguage();
  return (
    <>
      <header className="bg-primary pb-14 pt-32 text-on-primary md:pb-20 md:pt-40">
        <div className="container-x">
          <h1 className="h-display max-w-3xl">{t(title)}</h1>
          {lead && <p className="mt-5 max-w-2xl text-lg opacity-85">{t(lead)}</p>}
        </div>
      </header>
      <section className="section-y">
        <div className="container-x">
          {children ?? (
            <div className="border border-dashed border-primary/30 p-10 text-center">
              <p className="font-serif text-2xl text-primary">{t(ui.comingSoon)}</p>
              <p className="mt-2 text-sm opacity-75">{t(ui.comingSoonBody)}</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
