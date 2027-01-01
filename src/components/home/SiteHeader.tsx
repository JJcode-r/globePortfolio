import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Code', href: '#code' },
  { label: 'About', href: '#about' },
];

const linkClass = 'text-[15px] transition-opacity hover:opacity-70';
const menuClass = 'block py-3 text-[1.75rem] font-medium tracking-[-0.03em]';

const SiteHeader = ({ onHire }: { onHire: () => void }) => {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 ${open ? 'bg-room/95 text-paper backdrop-blur-lg' : 'text-[var(--ink)]'}`}
    >
      {!open && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-[var(--bar)] from-55% to-transparent"
        />
      )}
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-10">
        <a href="#top" className="text-[16px] font-semibold tracking-[-0.01em]">
          Joshua Igburu
        </a>

        <div className="flex items-center gap-8">
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </a>
            ))}
            <Link to="/projects" className={linkClass}>
              Case studies
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onHire();
            }}
            className={`pressable rounded-[9px] px-4 py-2 text-[14px] font-semibold hover:opacity-85 ${
              open ? 'bg-paper text-room' : 'bg-[var(--ink)] text-[var(--ink-flip)]'
            }`}
          >
            Hire me
          </button>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
            className="-mr-3 -ml-6 grid h-11 w-11 place-items-center md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="px-5 pb-6 md:hidden">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className={menuClass}>
              {link.label}
            </a>
          ))}
          <Link to="/projects" className={menuClass}>
            Case studies
          </Link>
        </nav>
      )}
    </header>
  );
};

export default SiteHeader;
