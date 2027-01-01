import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { HERO } from '../../content/site';
import StudioPortrait, { type Framing, type Light } from './StudioPortrait';

const TUNGSTEN: Light = { key: [1, 0.74, 0.5], rim: [0.42, 0.6, 0.85] };
// The colour of the GoBig screen that comes on next.
const SCREEN: Light = { key: [0.5, 0.05, 0.3], rim: [1, 0.1, 0.48] };

const framing: Framing = (width, height) =>
  width / height > 1.05
    ? { x: width * 0.69, y: height * 0.27, height: height * 1.5 }
    : { x: width * 0.52, y: height * 0.21, height: height * 1.02 };

const Hero = ({ onHire, onProject }: { onHire: () => void; onProject: () => void }) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const shift = useTransform(scrollYProgress, [0.15, 0.85], [0, 1]);
  const copy = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const dim = useTransform(scrollYProgress, [0.7, 1], [0, 0.75]);

  return (
    <section ref={ref} id="top" className="relative h-[170svh]">
      <div className="sticky top-0 h-svh min-h-[560px] overflow-hidden">
        <StudioPortrait
          framing={framing}
          light={TUNGSTEN}
          becomes={SCREEN}
          progress={shift}
          side={1}
          className="absolute inset-0"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-room via-room/75 to-transparent lg:hidden" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-room to-transparent lg:block" />
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-room" />

        <motion.div
          style={{ opacity: copy }}
          className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-10 sm:px-10 lg:pb-16"
        >
          <h1 className="max-w-[11ch] text-[clamp(2rem,10.6vw,2.9rem)] leading-[1] lg:text-[clamp(3.4rem,5.3vw,5.25rem)]">
            {HERO.headline}
          </h1>
          <p className="mt-6 max-w-[44ch] text-[1.0625rem] leading-[1.6] text-paper/80">
            {HERO.pitch}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <button type="button" onClick={onHire} className="btn bg-paper text-room hover:bg-white">
              Hire me for a role
            </button>
            <button type="button" onClick={onProject} className="link py-2 text-[15px] font-semibold">
              Start a project
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
