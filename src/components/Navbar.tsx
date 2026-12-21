import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { BookButton } from './ui';

const links = [
  { to: '/how-it-works', label: 'How it works' },
  { to: '/services', label: 'Services' },
  { to: '/why-verplex', label: 'Why Verplex' },
  { to: '/results', label: 'Results' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `text-[0.95rem] font-medium transition-colors ${isActive ? 'text-white' : 'text-neutral-400 hover:text-white'}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-[#0d0d0d]/85 px-4 py-3 backdrop-blur-md sm:px-6"
      >
        <Link to="/" aria-label="Verplex home">
          <Logo />
        </Link>
        <div className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkCls}>
              {l.label}
            </NavLink>
          ))}
        </div>
        <div className="hidden lg:block">
          <BookButton label="Book a Leak Check" className="!py-2.5" />
        </div>
        <button
          type="button"
          className="rounded-lg p-2 text-neutral-300 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <div
          id="mobile-menu"
          className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-[#0d0d0d]/95 p-5 backdrop-blur-md lg:hidden"
        >
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkCls}>
                {l.label}
              </NavLink>
            ))}
            <BookButton className="mt-2 w-full" />
          </div>
        </div>
      )}
    </header>
  );
}
