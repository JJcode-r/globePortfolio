import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, SOCIALS } from '../../content/site';

const linkClass = 'transition-colors hover:text-paper';

const SiteFooter = () => (
  <footer className="border-t border-paper/10 text-paper/70">
    <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 sm:px-10 py-10 text-[15px] md:flex-row md:items-center md:justify-between">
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
