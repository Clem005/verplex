import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

/** True once the element has scrolled into view. */
function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, seen };
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** 'up' fades and rises; 'tilt' also swings in from a 3D angle. */
  effect?: 'up' | 'tilt';
};

/** Fades content in as it scrolls into view, like the original Framer site. */
export function Reveal({ children, className = '', delay = 0, effect = 'up' }: RevealProps) {
  const { ref, seen } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal reveal-${effect} ${seen ? 'is-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/**
 * 3D scroll effect: the content starts tilted back in perspective and
 * flattens out as it scrolls up the screen.
 */
export function ScrollTilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', '1');
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top edge is at the bottom of the screen, 1 when it reaches 35% from the top.
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.65)));
      el.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="[perspective:1400px]">
      <div ref={ref} className={`scroll-tilt ${className}`}>
        {children}
      </div>
    </div>
  );
}

/**
 * Gives every card and photo below the fold the scroll-in animation,
 * so pages do not need to wrap each one in <Reveal>. Re-runs on each page.
 */
export function useAutoReveal(key: string) {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = Array.from(document.querySelectorAll<HTMLElement>('main .card, main [data-reveal]')).filter((el) => {
      // Skip anything inside an animated wrapper (but not the element itself).
      if (el.parentElement?.closest('.reveal') || el.closest('.scroll-tilt')) return false;
      // Already hidden by an earlier run of this effect and not shown yet: watch it again.
      if (el.classList.contains('reveal')) return !el.classList.contains('is-in');
      // Otherwise only animate what starts below the fold, so nothing visible flickers.
      return el.getBoundingClientRect().top > window.innerHeight;
    });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    for (const el of targets) {
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      el.style.transitionDelay = `${(siblings.indexOf(el) % 4) * 90}ms`;
      el.classList.add('reveal', 'reveal-up');
      io.observe(el);
    }
    return () => io.disconnect();
  }, [key]);
}
