import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { ProjectEntry } from '../../content/projects';

const LINES_START = 0.24;
const LINES_END = 0.94;

const ProjectLinks = ({ project }: { project: ProjectEntry }) => (
  <div className="flex flex-wrap gap-x-7 gap-y-3 text-[15px] font-semibold">
    <Link to={`/projects#${project.slug}`} className="link">
      Read the case study
    </Link>
    <a href={project.live} target="_blank" rel="noopener noreferrer" className="link">
      Visit the site
    </a>
  </div>
);

const Screen = ({ project, phone = false }: { project: ProjectEntry; phone?: boolean }) => {
  const src = phone ? project.media!.mobilePoster : project.media!.desktopPoster;
  const shape = phone ? 'aspect-[9/18.5] rounded-[26px]' : 'aspect-[16/10] rounded-[10px]';
  return (
    <>
      <img
        src={src}
        alt={`${project.name} ${phone ? 'on a phone' : 'homepage'}`}
        loading="lazy"
        className={`relative w-full object-cover object-top shadow-[0_0_0_1px_rgb(255_255_255/0.14)] ${shape}`}
      />
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className={`screen-reflection object-cover object-top ${shape}`}
      />
    </>
  );
};

/** One project, shown as a lit screen the camera moves towards while its story plays underneath. */
const Screening = ({
  project,
  lines,
  turn,
}: {
  project: ProjectEntry;
  lines: string[];
  turn: 1 | -1;
}) => {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [line, setLine] = useState(-1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const camera = useSpring(scrollYProgress, { stiffness: 70, damping: 24, mass: 0.6 });

  const z = useTransform(camera, [0.05, 0.42, 1], [-1500, 0, 90]);
  const rotateY = useTransform(camera, [0.05, 0.42, 1], [turn * 34, turn * 7, turn * -3]);
  const rotateX = useTransform(camera, [0.05, 0.42], [9, 0]);
  const transform = useTransform(
    [z, rotateY, rotateX],
    ([depth, spin, tilt]) => `translateZ(${depth}px) rotateX(${tilt}deg) rotateY(${spin}deg)`
  );
  const phone = useTransform(
    camera,
    [0.3, 0.52, 1],
    ['translate3d(60%, 12%, 60px)', 'translate3d(0%, 0%, 150px)', 'translate3d(-6%, -1%, 210px)']
  );
  const phoneLight = useTransform(camera, [0.3, 0.46], [0, 1]);
  const power = useTransform(camera, [0.06, 0.34], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const t = (v - LINES_START) / (LINES_END - LINES_START);
    setLine(t < 0 ? -1 : Math.min(Math.floor(t * lines.length), lines.length - 1));
  });

  const glow = { backgroundImage: `url(/work/${project.slug}-glow.webp)` };

  if (reduceMotion) {
    return (
      <article className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10">
        <div className="relative mb-[22%]">
          <div className="screen-glow" style={glow} />
          <Screen project={project} />
        </div>
        <h3 className="text-[2rem]">{project.name}</h3>
        {lines.map((text) => (
          <p key={text} className="mt-3 max-w-[56ch] text-[1.125rem] leading-[1.6] text-paper/85">
            {text}
          </p>
        ))}
        <div className="mt-6">
          <ProjectLinks project={project} />
        </div>
      </article>
    );
  }

  return (
    <article
      ref={ref}
      className="relative"
      style={{ height: `${150 + lines.length * 70}svh` }}
      aria-labelledby={`${project.slug}-name`}
    >
      <div className="stage sticky top-0 flex h-svh min-h-[560px] flex-col overflow-hidden">
        <div className="relative flex min-h-0 flex-1 items-center justify-center pt-[68px] [transform-style:preserve-3d]">
          <motion.div
            style={{ transform, opacity: power }}
            className="screen hidden w-[min(66vw,104svh)] sm:block"
          >
            <div className="screen-glow" style={glow} />
            <Screen project={project} />
            <motion.div
              style={{ transform: phone, opacity: phoneLight }}
              className={`absolute bottom-0 w-[17%] ${turn === 1 ? '-right-[9%]' : '-left-[9%]'}`}
            >
              <Screen project={project} phone />
            </motion.div>
          </motion.div>

          <motion.div
            style={{ transform, opacity: power }}
            className="screen w-[min(56vw,25svh)] sm:hidden"
          >
            <div className="screen-glow" style={glow} />
            <Screen project={project} phone />
          </motion.div>
        </div>

        <div className="relative z-10 bg-[linear-gradient(to_top,transparent,rgb(7_12_23/0.85)_25%,rgb(7_12_23/0.8)_58%,transparent)]">
          <div className="mx-auto grid max-w-[1440px] gap-x-10 gap-y-4 px-5 pt-16 pb-9 sm:px-10 lg:grid-cols-[1fr_minmax(0,2fr)_1fr] lg:items-end lg:pb-12">
            <h3 id={`${project.slug}-name`} className="text-[1.5rem] leading-tight">
              {project.name}
            </h3>
            <div className="h-[6.2rem] sm:h-[4.6rem] lg:flex lg:items-end lg:justify-center lg:text-center">
              <p className="sr-only">{lines.join(' ')}</p>
              <AnimatePresence mode="wait" initial={false}>
                {line >= 0 && (
                  <motion.p
                    key={line}
                    aria-hidden="true"
                    initial={{ opacity: 0, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, filter: 'blur(6px)' }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="max-w-[36ch] text-[clamp(1.25rem,1.75vw,1.65rem)] font-medium leading-[1.35] tracking-[-0.015em] [text-wrap:balance]"
                  >
                    {lines[line]}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            <div className="lg:flex lg:justify-end">
              <ProjectLinks project={project} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default Screening;
