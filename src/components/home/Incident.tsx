import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';

const COLUMNS = 29;
const BLOCKS = 377;
// Lands in clear space in both grids: right of the copy on desktop, below it on phones.
const SURVIVOR = 314;

const waits = Array.from({ length: BLOCKS }, (_, i) => {
  const dx = (i % COLUMNS) - (SURVIVOR % COLUMNS);
  const dy = Math.floor(i / COLUMNS) - Math.floor(SURVIVOR / COLUMNS);
  return Math.round((26 - Math.hypot(dx, dy)) * 32);
});

const Incident = () => {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [collapsed, setCollapsed] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => setCollapsed(v > 0.3));
  const fixed = collapsed || Boolean(reduceMotion);

  return (
    <section ref={ref} id="incident" className={reduceMotion ? 'bg-night' : 'h-[240vh] bg-night'}>
      <div className="sticky top-[68px] h-[calc(100dvh-68px)] min-h-[560px] overflow-hidden">
        <div
          className={`mx-auto flex h-full max-w-[1400px] flex-col px-5 pt-10 text-white transition-opacity sm:px-10 md:justify-center md:pt-0 ${
            fixed ? 'opacity-100 delay-500 duration-700' : 'opacity-0 duration-200'
          }`}
        >
          <p className="font-display text-[clamp(3.6rem,11vw,10rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-gold">
            2 million
          </p>
          <p className="mt-7 max-w-[46ch] text-[1.125rem] leading-[1.65] text-white/85 lg:text-[1.25rem]">
            I didn't restart GoBig and hope. I traced it to an unconditional scheduled job combined
            with a broken pagination cache key, fixed both, and added a layer to stop it happening
            again.
          </p>
          <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.6] text-white/70">
            Every block was two million row reads. The one still here is what the same database
            reads now.
          </p>
          <Link
            to="/projects#gobig"
            tabIndex={fixed ? 0 : -1}
            className="mt-7 w-fit text-[16px] font-semibold text-gold underline decoration-2 underline-offset-[7px] hover:text-white"
          >
            Read how I found it
          </Link>
        </div>

        <div
          className="blocks pointer-events-none absolute inset-0"
          data-fixed={fixed}
          aria-hidden="true"
        >
          {waits.map((wait, i) => (
            <span
              key={i}
              data-survivor={i === SURVIVOR ? '' : undefined}
              style={{ '--wait': `${fixed ? wait : 0}ms` } as CSSProperties}
            />
          ))}
        </div>

        <h2
          className={`pointer-events-none absolute inset-0 mx-auto flex max-w-[1400px] flex-col justify-center px-5 text-night transition-opacity duration-300 sm:px-10 ${
            fixed ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <span className="text-[clamp(4rem,15.5vw,15rem)] font-semibold leading-[0.85] tracking-[-0.055em]">
            753 million
          </span>
          <span className="mt-6 w-fit bg-gold py-1 pr-4 text-[clamp(1.6rem,3.4vw,3.2rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
            database reads, overnight
          </span>
        </h2>
      </div>
    </section>
  );
};

export default Incident;
