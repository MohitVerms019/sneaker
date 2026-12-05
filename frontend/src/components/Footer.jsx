import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Collection', to: '/collection' },
      { label: '3D Studio', to: '/studio/air-force-1' },
      { label: 'My Designs', to: '/designs' },
    ],
  },
  {
    title: 'The Studio',
    links: [
      { label: 'Air Force 1', to: '/studio/air-force-1' },
      { label: 'Air Jordan 1', to: '/studio/air-jordan-1' },
      { label: 'Dunk Low', to: '/studio/dunk-low' },
      { label: 'Air Max', to: '/studio/air-max' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-black/10 bg-ink text-paper">
      <div className="container-page py-14">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl font-black uppercase leading-[0.9] tracking-[-0.03em] sm:text-5xl">
              Design your
              <br />
              next icon<span className="text-volt">.</span>
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-400">
              A compact 3D sneaker viewer and colour studio built with React, Three.js, Express and MongoDB.
            </p>
            <Link
              to="/studio/air-force-1"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] transition hover:border-volt hover:text-volt"
            >
              Open the studio
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-neutral-500">{column.title}</p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.label}`}>
                    <Link
                      to={link.to}
                      className="text-sm text-neutral-300 transition hover:text-volt"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[0.14em] text-neutral-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Nike 3D Studio — educational concept</p>
          <p className="max-w-2xl normal-case tracking-normal text-neutral-500">
            Independent student project. Not affiliated with, endorsed by, or produced by Nike. Nike names and product
            designs belong to their respective owners. 3D assets are original stylised placeholders.
          </p>
        </div>
      </div>
    </footer>
  );
}
