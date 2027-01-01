import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, SOCIALS } from '../../content/site';

const linkClass = 'transition-colors hover:text-white';

const SiteFooter = () => (
  <footer className="border-t border-white/10 bg-night text-white/65">
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-[15px] md:flex-row md:items-center md:justify-between">
      <p>© {new Date().getFullYear()} Joshua Igburu, Globe the Dev</p>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3">
        <Link to="/projects" className={linkClass}>
          Case studies
        </Link>
        {SOCIALS.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {social.label}
          </a>
        ))}
        <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
          Email
        </a>
      </nav>
    </div>
  </footer>
);

export default SiteFooter;
