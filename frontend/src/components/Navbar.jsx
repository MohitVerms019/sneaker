import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/collection', label: 'Collection' },
  { to: '/studio/air-force-1', label: 'Studio' },
  { to: '/designs', label: 'My Designs' },
];

function Mark() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-paper">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M2.6 16.6c3.6-.9 6.1-3.1 8.3-6.1 1.5-2 3.2-3.7 5.1-2.9 1.8.8 1.2 2.9-.7 4.2-1.9 1.3-4.4 1.4-6.3 2.4-.9.5-1.3 1.2-.8 1.7.8.8 3.6-.2 5.8-1.4.7-.4 1.4-.9 2-1.3-.7 1.1-1.5 2.1-2.4 3-2.2 2.1-5.1 3.6-8.1 3.6-2.2 0-3.8-.9-3.8-2.2 0-.4.3-.8.9-1Z" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block font-display text-[17px] font-black uppercase tracking-[-0.02em]">Nike</span>
        <span className="block text-[9px] font-semibold uppercase tracking-[0.34em] text-neutral-500">3D Studio</span>
      </span>
    </span>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname, location.search]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/[0.07] bg-paper/85 backdrop-blur-xl">
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <Link to="/" aria-label="Nike 3D Studio home" className="shrink-0">
          <Mark />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.16em] transition ${
                  isActive ? 'bg-ink text-paper' : 'text-neutral-600 hover:bg-black/[0.05] hover:text-ink'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/studio/air-force-1"
            className="group inline-flex items-center gap-1.5 rounded-full bg-volt px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-ink hover:text-paper"
          >
            Start creating
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-full border border-black/10 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-black/[0.07] bg-paper md:hidden">
          <nav className="container-page flex flex-col py-3" aria-label="Mobile">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.14em] ${
                    isActive ? 'bg-ink text-paper' : 'text-neutral-700'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/studio/air-force-1"
              className="mt-2 flex items-center justify-between rounded-xl bg-volt px-4 py-3 text-sm font-bold uppercase tracking-[0.14em]"
            >
              Start creating
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
