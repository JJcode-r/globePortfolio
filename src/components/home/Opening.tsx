import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { DAY_STORY, HERO } from '../../content/site';

const Line = ({
  progress,
  from,
  to,
  children,
}: {
  progress: MotionValue<number>;
  from: number;
  to: number;
  children: ReactNode;
}) => {
  const range = [from, from + 0.045, to - 0.045, to];
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  const y = useTransform(progress, range, [28, 0, 0, -28]);
  return (
    <motion.div style={{ opacity, y }} className="pointer-events-none absolute inset-x-5 bottom-14 sm:inset-x-10 lg:bottom-24">
      {children}
    </motion.div>
  );
};

const storyClass =
  'max-w-[15ch] text-[clamp(2rem,10vw,2.75rem)] font-medium leading-[1.04] tracking-[-0.035em] [font-stretch:112%] [text-wrap:balance] lg:max-w-[13ch] lg:text-[clamp(3rem,4.5vw,4.5rem)]';

const Opening = ({ onHire, onProject }: { onHire: () => void; onProject: () => void }) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const opacity = useTransform(scrollYProgress, [0.07, 0.15], [1, 0]);
  const visibility = useTransform(opacity, (v) => (v < 0.02 ? 'hidden' : 'visible'));

  return (
    <section ref={ref} id="top" className="relative h-[520svh] text-[var(--ink)]">
      <div className="sticky top-0 mx-auto h-svh min-h-[560px] max-w-[1440px] overflow-hidden">
        <p className="sr-only">Joshua Igburu stands under a sky that turns from morning to night.</p>
        <motion.div
          data-clear
          style={{ opacity, visibility }}
          className="absolute inset-x-5 bottom-10 sm:inset-x-10 lg:bottom-16"
        >
          <h1 className="max-w-[11ch] text-[clamp(2rem,10.6vw,2.9rem)] leading-[1] lg:text-[clamp(3.4rem,5.3vw,5.25rem)]">
            {HERO.headline}
          </h1>
          <p className="mt-6 max-w-[44ch] text-[1.0625rem] leading-[1.6]">{HERO.pitch}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <button
              type="button"
              onClick={onHire}
              className="btn bg-[var(--ink)] text-[var(--ink-flip)] hover:opacity-85"
            >
              Hire me for a role
            </button>
            <button
              type="button"
              onClick={onProject}
              className="py-2 text-[15px] font-semibold underline decoration-current/35 decoration-1 underline-offset-[6px] hover:decoration-current"
            >
              Start a project
            </button>
          </div>
        </motion.div>

        {DAY_STORY.map((line) => (
          <Line key={line.text} progress={scrollYProgress} from={line.from} to={line.to}>
            <p className={storyClass}>{line.text}</p>
          </Line>
        ))}
      </div>
    </section>
  );
};

export default Opening;
