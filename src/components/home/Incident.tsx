import { useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';

const COLUMNS = 29;
const SQUARES = 377;
const SURVIVOR = Math.floor(SQUARES / 2);

const waits = Array.from({ length: SQUARES }, (_, i) => {
  const dx = (i % COLUMNS) - (SURVIVOR % COLUMNS);
  const dy = Math.floor(i / COLUMNS) - Math.floor(SURVIVOR / COLUMNS);
  return Math.round((16 - Math.hypot(dx, dy)) * 45);
});

const Incident = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [fixed, setFixed] = useState(false);
  const touched = useRef(false);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const timer = window.setTimeout(() => {
      if (!touched.current) setFixed(true);
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [inView, reduceMotion]);

  const choose = (value: boolean) => {
    touched.current = true;
    setFixed(value);
  };

  return (
    <section id="incident" className="bg-night text-white">
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-12 px-6 py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:py-28">
        <div>
          <h2 className="text-[clamp(2.2rem,4.4vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            753 million database reads, overnight
          </h2>
          <p className="mt-6 max-w-[48ch] text-[1.0625rem] leading-[1.7] text-white/75">
            GoBig was live when its read count exploded. I didn't restart it and hope. I traced it to
            an unconditional scheduled job combined with a broken pagination cache key,
            fixed both, and added a layer to stop it happening again.
          </p>
          <Link
            to="/projects#gobig"
            className="group mt-8 inline-flex items-center gap-2 text-[16px] font-medium text-gold"
          >
            Read the GoBig case study
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-5">
            <p aria-live="polite" className="font-display text-[clamp(2.2rem,4.4vw,3.3rem)] leading-none font-semibold tracking-[-0.03em] text-gold">
              {fixed ? '2 million' : '753 million'}
            </p>
            <div role="group" aria-label="Database reads" className="flex rounded-full bg-white/10 p-1">
              {[
                { label: 'Before', value: false },
                { label: 'After the fix', value: true },
              ].map((option) => (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={fixed === option.value}
                  onClick={() => choose(option.value)}
                  className={`pressable rounded-full px-4 py-2 text-[14px] font-medium ${
                    fixed === option.value ? 'bg-white text-night' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
          <div ref={gridRef} className="reads" data-fixed={fixed} aria-hidden="true">
            {waits.map((wait, i) => (
              <span
                key={i}
                data-survivor={i === SURVIVOR ? '' : undefined}
                style={{ '--wait': `${fixed ? wait : 0}ms` } as CSSProperties}
              />
            ))}
          </div>
          <p className="mt-5 text-[14px] text-white/60">Each square is two million row reads.</p>
        </div>
      </div>
    </section>
  );
};

export default Incident;
