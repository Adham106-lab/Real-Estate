import { Link } from 'react-router-dom';

/** Text wordmark. Replace with the supplied SVG logo when available (keep the same props). */
export default function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link to="/" aria-label="Quick Era Developments" dir="ltr" className={`inline-block leading-none ${inverse ? 'text-on-primary' : 'text-primary'}`}>
      <span className="block font-serif text-2xl font-medium tracking-[0.28em]">QUICK ERA</span>
      <span className="mt-1 block text-[0.6rem] tracking-[0.5em] opacity-80">DEVELOPMENTS</span>
    </Link>
  );
}
