# Quick Era Developments — Phase 1 Foundation Handoff

Stack: React 18 + TS + Vite SPA, React Router 6, Tailwind 3.4 (CSS-variable tokens, logical properties), lucide-react. Run: `npm i && npm run dev`.

## Structure
- `src/styles/theme.css` — tokens + `.btn-*`, `.input`, `.container-x`, `.section-y`, `.h-display`, `.h-section`.
- `src/context/LanguageContext.tsx` — `useLanguage()` → `{lang, dir, t(L), toggle}`. Default `ar`; persisted in `localStorage` (`qe-lang`); sets `<html lang dir>`.
- `src/data/types.ts` — `L {ar,en}`, `SourceTag`, `ThemeName`.
- `src/data/content.ts` — brand, offices, nav, `ui` strings, home/about/founder/vision/mission/philosophy/values, group + 4 subsidiaries.
- `src/data/projects.ts` — typed `Project` schema (9 sections), 2 projects, `projectSections`.
- `src/lib/leads.ts` — `submitLead()`; POSTs to `VITE_LEAD_WEBHOOK_URL`, else console.
- `src/components/layout` — `Layout` (corporate theme wrapper, ScrollToTop, WhatsApp), `Navbar`, `Footer`.
- `src/components/shared` — `RegisterModal` (+`RegisterProvider`, `useRegister().open(sourceTag)`), `WhatsAppButton`, `Logo`, `PageSkeleton`.
- `src/pages` — `Home`, `ProjectDetail`, `NotFound`, `Skeletons` (OurStory, ProjectsIndex, EServices, BrokerRelations, MediaRoom, Contact).

## Theming
Tokens are semantic: `primary, secondary, accent, surface, ink, on-primary` (Tailwind: `bg-primary`, `text-accent`…).
- `corporate`: primary Navy #1e2a47, secondary Royal Green #002b27, accent Antique Gold #b8962e, surface #f1e4d1.
- `era-plaza`: primary Dark Scarlet #480902, secondary Olive #937b25, accent Copper #b54b11, surface #f1e4d1.
Apply with `data-theme="…"` on any wrapper (ProjectDetail does it from `project.theme`). Golden Era Plaza uses `corporate`.

## Conventions
- Every visible string is `L {ar,en}`; render with `t(x)`. New shared UI strings go in `ui`.
- Use logical utilities only (`ms-/me-/ps-/pe-/start-/end-/text-start`); use `rtl:rotate-180` on directional icons. Phones/URLs: `dir="ltr"`.
- Lead forms: always `open(sourceTag)` with `general | golden-era-plaza | era-plaza | broker`.

## Open items / assumptions
- Founder name set to "Mahmoud Hussein / محمود حسين" per brief; PDF signature OCRs as "محمود شحيش" — confirm.
- Project facilities, addresses, units, floor plans, gallery, video, social URLs, WhatsApp number are placeholders (`Pending` blocks render when empty). Hopes International domain is TBC.
- Sitemap lists "twin era plaza"; profile names the project "Era Plaza" — slug kept `era-plaza`.
- Logo is a text wordmark; swap `Logo.tsx` for the supplied SVG.

## Next steps
1. Fill `projects.ts` data (images in `public/projects/<slug>/`), wire real map embeds.
2. Build real Our Story page (split Experience Quick Era / Quick Era Foundation per sitemap).
3. E-Services hub, Broker Relations (use `sourceTag: 'broker'`), Media Room, Contact form.
4. Connect `VITE_LEAD_WEBHOOK_URL`; add analytics/conversion events on `submitLead`.
5. Add SEO (`<title>`/meta per route) and Arabic/English copy review.
