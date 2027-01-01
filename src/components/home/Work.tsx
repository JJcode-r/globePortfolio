import { Link } from 'react-router-dom';
import { PROJECTS, STATUS_LABEL, type ProjectEntry } from '../../content/projects';

const shipped = PROJECTS.filter((p) => p.status === 'live' && p.media);
const upcoming = PROJECTS.filter((p) => !shipped.includes(p));

// Each live project gets a room painted in its own brand colour.
const ROOMS: Record<string, string> = {
  gobig: 'bg-[#1b0526] text-white [--accent:#ff2d83]',
  thrivewitht: 'bg-[#c9a87c] text-neutral-950 [--accent:#0a0a0a]',
};

const Room = ({ project }: { project: ProjectEntry }) => (
  <article
    className={`relative overflow-hidden tall:sticky tall:top-[68px] tall:h-[calc(100dvh-68px)] ${ROOMS[project.slug] ?? 'bg-night text-white'}`}
  >
    <div className="mx-auto flex h-full max-w-[1400px] flex-col px-5 pt-12 sm:px-10 lg:pt-14">
      <h3 className="text-[clamp(3rem,9.2vw,8.8rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
        {project.name}
      </h3>

      <div className="mt-9 grid min-h-0 flex-1 gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        <div>
          <p className="max-w-[44ch] text-[1.0625rem] leading-[1.65]">{project.outcome}</p>
          {project.quote && (
            <figure className="mt-7">
              <blockquote className="max-w-[30ch] font-display text-[1.45rem] font-medium leading-[1.3] tracking-[-0.015em]">
                “{project.quote.text}”
              </blockquote>
              <figcaption className="mt-3 text-[15px]">{project.quote.by}</figcaption>
            </figure>
          )}
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[16px] font-semibold">
            <Link
              to={`/projects#${project.slug}`}
              className="underline decoration-[var(--accent)] decoration-2 underline-offset-[7px] hover:decoration-4"
            >
              Read the case study
            </Link>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-current/30 decoration-2 underline-offset-[7px] hover:decoration-current"
            >
              Visit the site
            </a>
          </div>
        </div>

        <div className="relative -mr-5 sm:-mr-10 lg:-mr-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]">
          <img
            src={project.media!.desktopPoster}
            alt={`${project.name} homepage`}
            loading="lazy"
            className="ml-[14%] aspect-[16/10] w-[86%] rounded-tl-2xl object-cover object-left-top shadow-[0_0_0_1px_rgb(255_255_255/0.12),0_40px_90px_-20px_rgb(0_0_0/0.6)]"
          />
          <img
            src={project.media!.mobilePoster}
            alt={`${project.name} on a phone`}
            loading="lazy"
            className="absolute bottom-0 left-0 aspect-[9/16] w-[18%] rounded-t-2xl border-x-[5px] border-t-[5px] border-neutral-950 object-cover object-top lg:bottom-auto lg:top-[24%]"
          />
        </div>
      </div>
    </div>
  </article>
);

const Work = () => (
  <section id="work">
    <h2 className="sr-only">Live work</h2>
    {shipped.map((project) => (
      <Room key={project.slug} project={project} />
    ))}

    <div className="relative bg-white">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-10 lg:py-28">
        <h3 className="text-[1.5rem] font-semibold tracking-[-0.02em]">Still on the workbench</h3>
        <ul className="mt-8">
          {upcoming.map((project) => (
            <li key={project.slug}>
              <Link
                to={`/projects#${project.slug}`}
                className="group grid gap-x-12 gap-y-2 border-t border-neutral-950 py-6 transition-colors duration-200 hover:bg-gold lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center"
              >
                <h4 className="font-display text-[clamp(2.3rem,5.6vw,5.2rem)] font-semibold leading-[1] tracking-[-0.045em] transition-transform duration-300 ease-out-strong group-hover:translate-x-4">
                  {project.name.split(',')[0]}
                </h4>
                <div className="lg:pr-4">
                  <p className="max-w-[48ch] text-[16px] leading-[1.6]">{project.summary}</p>
                  <p className="mt-1.5 text-[15px] font-semibold">
                    {project.statusLabel ?? STATUS_LABEL[project.status]}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Work;
