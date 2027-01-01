import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { STATUS_LABEL, type ProjectEntry } from '../../content/projects';

const DarkScreens = ({ projects }: { projects: ProjectEntry[] }) => {
  const middle = (projects.length - 1) / 2;

  return (
    <div className="overflow-x-clip pt-24 pb-10 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <h2 className="text-[clamp(2rem,3.6vw,3.5rem)]">Not switched on yet</h2>
        <p className="mt-5 max-w-[48ch] text-[1.0625rem] leading-[1.65] text-paper/75">
          Four projects still being built or tested. You can already read how each one works.
        </p>
        <ul className="dark-row mt-14 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-20 lg:grid-cols-4 lg:gap-5">
          {projects.map((project, i) => {
            const offset = i - middle;
            return (
              <li
                key={project.slug}
                className="dark-screen"
                style={
                  {
                    '--turn': `${offset * -13}deg`,
                    '--z': `${Math.abs(offset) * 30 - 75}px`,
                  } as CSSProperties
                }
              >
                <div className="dark-glass">
                  <Link
                    to={`/projects#${project.slug}`}
                    className="relative flex min-h-[250px] flex-col p-6 lg:min-h-[400px]"
                  >
                    <h3 className="text-[1.75rem]">{project.name.split(',')[0]}</h3>
                    <p className="mt-4 text-[16px] leading-[1.6] text-paper/75">{project.summary}</p>
                    <p className="mt-auto pt-8 text-[15px] text-lamp">
                      {project.statusLabel ?? STATUS_LABEL[project.status]}
                    </p>
                  </Link>
                </div>
                <div aria-hidden="true" className="dark-glass hidden lg:block" />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default DarkScreens;
