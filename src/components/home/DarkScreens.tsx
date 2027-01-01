import { useEffect, useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { STATUS_LABEL, type ProjectEntry } from '../../content/projects';

const shot = (slug: string) => `/work/${slug}-screen.webp`;

const DarkScreens = ({ projects }: { projects: ProjectEntry[] }) => {
  const row = useRef<HTMLUListElement>(null);
  const middle = (projects.length - 1) / 2;

  // A finger cannot hover, so on touch each screen switches on as it reaches the middle.
  useEffect(() => {
    if (!window.matchMedia('(hover: none)').matches) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.toggleAttribute('data-lit', true);
          observer.unobserve(target);
        }),
      { rootMargin: '-40% 0px -40% 0px' }
    );
    [...row.current!.children].forEach((screen) => observer.observe(screen));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="overflow-x-clip pt-24 pb-10 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <h2 className="text-[clamp(2rem,3.6vw,3.5rem)]">Not switched on yet</h2>
        <p className="mt-5 max-w-[48ch] text-[1.0625rem] leading-[1.65] text-paper/75">
          Four projects still being built or tested.
        </p>
        <ul
          ref={row}
          className="dark-row mt-14 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-20 lg:grid-cols-4 lg:gap-5"
        >
          {projects.map((project, i) => {
            const offset = i - middle;
            const name = project.name.split(',')[0];
            return (
              <li
                key={project.slug}
                className="dark-screen"
                style={
                  {
                    '--turn': `${offset * -13}deg`,
                    '--in': `${offset * -26}px`,
                    '--z': `${Math.abs(offset) * 30 - 75}px`,
                  } as CSSProperties
                }
              >
                <div className="dark-glass h-full">
                  <Link
                    to={`/projects#${project.slug}`}
                    className="relative flex h-full flex-col lg:aspect-[4/5]"
                  >
                    <img
                      src={shot(project.slug)}
                      alt={project.screenAlt}
                      width="960"
                      height="1200"
                      loading="lazy"
                      className="dark-shot"
                    />
                    <div className="dark-copy flex flex-1 flex-col p-6">
                      <h3 className="text-[1.75rem]">{name}</h3>
                      <p className="mt-3 text-[16px] leading-[1.6] text-paper/75 lg:mt-4">
                        {project.summary}
                      </p>
                      <p className="mt-auto pt-6 text-[15px] text-lamp">
                        {project.statusLabel ?? STATUS_LABEL[project.status]}
                      </p>
                    </div>
                  </Link>
                </div>
                <div aria-hidden="true" className="dark-glass hidden lg:block">
                  <img src={shot(project.slug)} alt="" loading="lazy" className="dark-shot" />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default DarkScreens;
