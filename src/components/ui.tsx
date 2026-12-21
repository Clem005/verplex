import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Minus, X } from 'lucide-react';
import { site } from '../config';
import { trackEvent } from '../lib/analytics';
import { Reveal } from './Motion';

export function Badge({ children, tone = 'fix' }: { children: ReactNode; tone?: 'fix' | 'leak' }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface-raised px-4 py-1.5 text-sm text-neutral-300">
      <span className={`h-2 w-2 rounded-full ${tone === 'fix' ? 'bg-fix' : 'bg-leak'}`} />
      {children}
    </span>
  );
}

export function SectionHeading({
  badge,
  title,
  intro,
  align = 'center',
  as: Tag = 'h2',
}: {
  badge?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'center' | 'left';
  as?: 'h1' | 'h2';
}) {
  const centered = align === 'center';
  // Page titles (h1) are visible straight away; section titles fade in on scroll.
  const Wrap = Tag === 'h1' ? 'div' : Reveal;
  return (
    <Wrap className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl`}>
      {badge && (
        <div className="mb-5">
          <Badge>{badge}</Badge>
        </div>
      )}
      <Tag
        className={`text-silver font-medium tracking-tight ${
          Tag === 'h1' ? 'text-4xl sm:text-5xl md:text-6xl' : 'text-3xl sm:text-4xl md:text-5xl'
        } leading-[1.08]`}
      >
        {title}
      </Tag>
      {intro && <p className={`mt-5 text-lg leading-relaxed text-neutral-400 ${centered ? 'mx-auto' : ''} max-w-2xl`}>{intro}</p>}
    </Wrap>
  );
}

const btnBase =
  'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[0.95rem] font-semibold transition-colors';

/** The main call to action. Opens the booking link if set, otherwise the Book page. */
export function BookButton({ label = 'Book a free Leak Check', className = '' }: { label?: string; className?: string }) {
  const cls = `${btnBase} bg-brand text-white shadow-[0_8px_30px_rgba(27,23,255,0.4)] hover:bg-brand-hover ${className}`;
  const onClick = () => trackEvent('Book click');
  if (site.bookingUrl) {
    return (
      <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>
        {label}
      </a>
    );
  }
  return (
    <Link to="/book" className={cls} onClick={onClick}>
      {label}
    </Link>
  );
}

export function GhostLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className={`${btnBase} border border-white/15 bg-white/[0.03] text-neutral-200 hover:border-white/30 hover:text-white`}
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

export function Section({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-fix/15 text-fix">
        <Check className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
      <span>{children}</span>
    </li>
  );
}

export function CellMark({ value }: { value: boolean | 'partly' }) {
  if (value === 'partly')
    return (
      <span className="inline-flex items-center gap-1.5 text-sm text-neutral-500">
        <Minus className="h-4 w-4" /> Partly
      </span>
    );
  return value ? (
    <Check className="mx-auto h-5 w-5 text-fix" strokeWidth={2.5} aria-label="Yes" />
  ) : (
    <X className="mx-auto h-5 w-5 text-leak/80" strokeWidth={2.5} aria-label="No" />
  );
}

export function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div data-reveal className={`relative overflow-hidden rounded-2xl border border-white/10 ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
    </div>
  );
}
