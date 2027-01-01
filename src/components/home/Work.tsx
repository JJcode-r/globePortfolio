import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS, STATUS_LABEL, type ProjectEntry } from '../../content/projects';
import Reveal from './Reveal';

const shipped = PROJECTS.filter((p) => p.status === 'live' && p.media);
const upcoming = PROJECTS.filter((p) => !shipped.includes(p));

const Shipped = ({ project, flip }: { project: ProjectEntry; flip: boolean }) => (
  <Reveal className="grid items-center gap-x-14 gap-y-8 lg:grid-cols-12">
    <Link
      to={`/projects#${project.slug}`}
      aria-label={`${project.name} case study`}
      className={`group relative block lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}
    >
      <div className="overflow-hidden rounded-xl border border-neutral-900/10">
        <img
          src={project.media!.desktopPoster}
          alt=""
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out-strong group-hover:scale-[1.02]"
        />
      </div>
      <img
        src={project.media!.mobilePoster}
        alt=""
        loading="lazy"
        className="absolute -right-2 -bottom-6 aspect-[9/19] w-[17%] rounded-[14px] border-4 border-neutral-900 object-cover object-top shadow-xl lg:-right-6"
      />
    </Link>

    <div className="pt-4 lg:col-span-5 lg:pt-0">
      <h3 className="text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.025em]">
        {project.name}
      </h3>
      <p className="mt-4 max-w-[46ch] text-[1.0625rem] leading-[1.7] text-neutral-700">
        {project.outcome}
      </p>
      {project.quote && (
        <figure className="mt-6 border-l-2 border-gold pl-5">
          <blockquote className="font-display text-[1.2rem] leading-[1.5] text-neutral-900">
            “{project.quote.text}”
          </blockquote>
          <figcaption className="mt-3 text-[14px] text-neutral-600">{project.quote.by}</figcaption>
        </figure>
      )}
      <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-[15px] font-medium">
        <Link
          to={`/projects#${project.slug}`}
          className="inline-flex items-center gap-1.5 underline decoration-gold decoration-2 underline-offset-[6px] hover:decoration-neutral-900"
        >
          Read the case study
        </Link>
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-neutral-600 hover:text-neutral-950"
        >
          Visit the site
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  </Reveal>
);

const Work = () => (
  <section id="work" className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
    <h2 className="text-[clamp(2.2rem,4.4vw,3.5rem)] font-semibold tracking-[-0.03em]">
      Live work
    </h2>
    <div className="mt-12 space-y-24 lg:space-y-32">
      {shipped.map((project, i) => (
        <Shipped key={project.slug} project={project} flip={i % 2 === 1} />
      ))}
    </div>

    <h2 className="mt-28 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.025em]">
      Being built now
    </h2>
    <ul className="mt-8 border-b border-neutral-900/10">
      {upcoming.map((project) => (
        <li key={project.slug} className="border-t border-neutral-900/10">
          <Link
            to={`/projects#${project.slug}`}
            className="group grid gap-x-10 gap-y-2 py-6 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_minmax(0,15rem)_auto] md:items-baseline"
          >
            <h3 className="text-[1.3rem] font-semibold tracking-[-0.015em]">{project.name}</h3>
            <p className="text-[15px] leading-[1.65] text-neutral-700">{project.summary}</p>
            <p className="text-[14px] text-neutral-600 md:text-right">
              {project.statusLabel ?? STATUS_LABEL[project.status]}
            </p>
            <ArrowRight
              className="hidden h-4 w-4 self-center text-neutral-400 transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-neutral-950 md:block"
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default Work;
