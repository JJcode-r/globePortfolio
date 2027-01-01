import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Code', href: '#code' },
  { label: 'About', href: '#about' },
];

const linkClass = 'text-[15px] font-medium underline-offset-[6px] hover:underline';

const SiteHeader = ({ onHire }: { onHire: () => void }) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-gold text-neutral-950">
      <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-10">
        <a href="#top" className="font-display text-[1.4rem] font-semibold tracking-[-0.02em]">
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
            className="pressable rounded-full bg-neutral-950 px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-neutral-800"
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
        <nav id="mobile-menu" aria-label="Mobile" className="px-5 pb-5 md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 font-display text-[2rem] font-semibold tracking-[-0.02em]"
            >
              {link.label}
            </a>
          ))}
          <Link
            to="/projects"
            className="block py-2 font-display text-[2rem] font-semibold tracking-[-0.02em]"
          >
            Case studies
          </Link>
        </nav>
      )}
    </header>
  );
};

export default SiteHeader;
