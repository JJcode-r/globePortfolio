import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Code', href: '#code' },
  { label: 'About', href: '#about' },
];

const linkClass = 'text-[15px] text-neutral-600 transition-colors hover:text-neutral-950';

const SiteHeader = ({ onHire }: { onHire: () => void }) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-900/10 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-6 px-6">
        <a href="#top" className="font-display text-[1.35rem] font-semibold tracking-[-0.02em]">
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
            onClick={onHire}
            className="pressable rounded-full bg-gold px-5 py-2.5 text-[14px] font-semibold text-neutral-950 hover:bg-yellow-300"
          >
            Hire me
          </button>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
            className="-mr-2 -ml-5 grid h-11 w-11 place-items-center md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-neutral-900/10 px-6 py-2 md:hidden"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3.5 text-[17px] text-neutral-800"
            >
              {link.label}
            </a>
          ))}
          <Link to="/projects" className="block py-3.5 text-[17px] text-neutral-800">
            Case studies
          </Link>
        </nav>
      )}
    </header>
  );
};

export default SiteHeader;
