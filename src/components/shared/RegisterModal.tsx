import { createContext, useCallback, useContext, useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { ui } from '../../data/content';
import type { SourceTag } from '../../data/types';
import { submitLead, type LeadPayload } from '../../lib/leads';

interface RegisterCtx { open: (source?: SourceTag) => void }
const Ctx = createContext<RegisterCtx | null>(null);
export const useRegister = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useRegister must be used inside <RegisterProvider>');
  return c;
};

type Errors = Partial<Record<'name' | 'phone' | 'email' | 'send', string>>;

export function RegisterProvider({ children }: { children: ReactNode }) {
  const [source, setSource] = useState<SourceTag | null>(null);
  const open = useCallback((s: SourceTag = 'general') => setSource(s), []);
  const value = useMemo(() => ({ open }), [open]);
  return (
    <Ctx.Provider value={value}>
      {children}
      {source && <RegisterModal sourceTag={source} onClose={() => setSource(null)} />}
    </Ctx.Provider>
  );
}

export function RegisterModal({ sourceTag, onClose }: { sourceTag: SourceTag; onClose: () => void }) {
  const { t, lang } = useLanguage();
  const f = ui.form;
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = String(d.get('name') ?? '').trim();
    const phone = String(d.get('phone') ?? '').trim();
    const email = String(d.get('email') ?? '').trim();
    const next: Errors = {};
    if (name.length < 2) next.name = t(f.errName);
    if (!/^\+?[\d\s-]{8,16}$/.test(phone)) next.phone = t(f.errPhone);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = t(f.errEmail);
    setErrors(next);
    if (Object.keys(next).length) return;

    const payload: LeadPayload = {
      name, phone, email: email || undefined,
      interest: (d.get('interest') as LeadPayload['interest']) || 'other',
      message: String(d.get('message') ?? '').trim() || undefined,
      sourceTag: d.get('sourceTag') as SourceTag,
      lang, pageUrl: window.location.href, submittedAt: new Date().toISOString(),
    };
    setBusy(true);
    try { await submitLead(payload); setDone(true); }
    catch { setErrors({ send: t(f.errSend) }); }
    finally { setBusy(false); }
  }

  const err = (k: keyof Errors) => errors[k] && <p role="alert" className="mt-1 text-xs text-accent">{errors[k]}</p>;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/60 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={t(f.title)} className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto bg-surface p-7 md:p-9">
        <button onClick={onClose} aria-label={t(ui.close)} className="absolute end-4 top-4 p-1 text-primary hover:text-accent"><X size={20} /></button>
        {done ? (
          <div className="py-10 text-center">
            <CheckCircle2 className="mx-auto mb-4 text-accent" size={44} />
            <h2 className="text-2xl text-primary">{t(f.okTitle)}</h2>
            <p className="mt-2 text-sm">{t(f.okBody)}</p>
            <button onClick={onClose} className="btn-accent mt-6">{t(ui.close)}</button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="space-y-4">
            <h2 className="text-2xl text-primary">{t(f.title)}</h2>
            <p className="text-sm opacity-80">{t(f.intro)}</p>
            <input type="hidden" name="sourceTag" value={sourceTag} />
            <label className="block text-sm">{t(f.name)}<input name="name" autoComplete="name" className="input mt-1" />{err('name')}</label>
            <label className="block text-sm">{t(f.phone)}<input name="phone" type="tel" dir="ltr" autoComplete="tel" className="input mt-1 text-start" />{err('phone')}</label>
            <label className="block text-sm">{t(f.email)}<input name="email" type="email" dir="ltr" autoComplete="email" className="input mt-1 text-start" />{err('email')}</label>
            <label className="block text-sm">{t(f.interest)}
              <select name="interest" className="input mt-1" defaultValue="commercial">
                <option value="commercial">{t(f.commercial)}</option>
                <option value="medical">{t(f.medical)}</option>
                <option value="other">{t(f.other)}</option>
              </select>
            </label>
            <label className="block text-sm">{t(f.message)}<textarea name="message" rows={3} className="input mt-1" /></label>
            {err('send')}
            <button type="submit" disabled={busy} className="btn-accent w-full disabled:opacity-60">{busy ? t(f.sending) : t(f.submit)}</button>
          </form>
        )}
      </div>
    </div>
  );
}
