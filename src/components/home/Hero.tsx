import { useInView } from 'framer-motion';
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { HERO } from '../../content/site';
import { SCENARIOS } from '../../content/settlement';
import { usePayment } from './usePayment';

const COIN = 96;
const RAIL_COIN = 44;

type Spot = { x: number; y: number; size: number };

const Hero = ({ onHire, onProject }: { onHire: () => void; onProject: () => void }) => {
  const rootRef = useRef<HTMLElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [spots, setSpots] = useState<{ slot: Spot; stops: Spot[] } | null>(null);
  const railInView = useInView(railRef, { once: true, amount: 0.6 });
  const { scenario, index, frame, home, dropping, finished, started, play } = usePayment();

  useLayoutEffect(() => {
    const root = rootRef.current!;
    const measure = () => {
      const origin = root.getBoundingClientRect();
      const spot = (el: Element, size?: number): Spot => {
        const box = el.getBoundingClientRect();
        return {
          x: box.left - origin.left + box.width / 2,
          y: box.top - origin.top + box.height / 2,
          size: size ?? box.width,
        };
      };
      setSpots({
        slot: spot(slotRef.current!),
        stops: [...railRef.current!.querySelectorAll('.rail-dot')].map((el) => spot(el, RAIL_COIN)),
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    observer.observe(slotRef.current!.parentElement!);
    document.fonts.addEventListener('loadingdone', measure);
    window.addEventListener('load', measure);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener('loadingdone', measure);
      window.removeEventListener('load', measure);
    };
  }, []);

  useEffect(() => {
    if (!railInView || started) return;
    const timer = window.setTimeout(() => play(0), 1400);
    return () => window.clearTimeout(timer);
  }, [railInView, started, play]);

  const coin = (spot: Spot, state: string, drop = false, visible = true) => (
    <div
      aria-hidden="true"
      className="coin-x"
      style={{ transform: `translateX(${spot.x}px)`, opacity: visible ? 1 : 0 }}
    >
      <div className="coin-y" data-drop={drop} style={{ transform: `translateY(${spot.y}px)` }}>
        <div
          style={{
            transform: `scale(${spot.size / COIN})`,
            transformOrigin: '0 0',
            transition: 'transform 700ms var(--ease-in-out-strong)',
          }}
        >
          <div className="coin" data-state={state}>
            ₦
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section ref={rootRef} id="top" className="relative overflow-x-clip bg-gold text-neutral-950">
      <div className="mx-auto max-w-[1400px] px-5 pt-8 pb-14 sm:px-10 lg:pt-10">
        <h1
          aria-label={HERO.headline}
          className="text-[clamp(3.1rem,8.1vw,7.6rem)] font-semibold leading-[0.93] tracking-[-0.045em] [text-wrap:wrap]"
        >
          <span aria-hidden="true">
            I find the quiet failures in software that moves{' '}
            <span className="inline-block whitespace-nowrap">
              m
              <span ref={slotRef} className="coin-slot" data-empty={!home} />
              ney.
            </span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[58ch] text-[1.125rem] leading-[1.6]">{HERO.pitch}</p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onHire}
              className="pressable rounded-full bg-neutral-950 px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-neutral-800"
            >
              Hire me for a role
            </button>
            <button
              type="button"
              onClick={onProject}
              className="pressable rounded-full border-2 border-neutral-950 px-6 py-3 text-[15px] font-semibold hover:bg-neutral-950 hover:text-white"
            >
              Start a project
            </button>
          </div>
        </div>

        <h2 className="sr-only">Break a payment and see what happens</h2>
        <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-1 border-t-2 border-neutral-950 pt-4">
          {SCENARIOS.map((item, i) => (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={i === index && started}
                onClick={() => play(i)}
                className={`py-2 text-left font-display text-[1.25rem] font-semibold tracking-[-0.015em] decoration-2 underline-offset-[7px] transition-opacity duration-200 ${
                  i === index && started ? 'underline' : 'opacity-65 hover:opacity-100'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div ref={railRef} className="rail mt-6">
          <div className="rail-line">
            <div
              className="rail-fill"
              style={{ '--done': started ? frame.at / 4 : 0 } as CSSProperties}
            />
          </div>
          {scenario.stops.map((stop, i) => {
            const reached = started && frame.at >= i;
            return (
              <div key={i} className="rail-stop">
                <span className="rail-dot">
                  <span
                    className={`absolute inset-4 rounded-full border-2 border-neutral-950 transition-colors duration-300 ${
                      reached ? 'bg-neutral-950' : 'bg-gold'
                    }`}
                  />
                </span>
                <span className={`text-[15px] leading-tight ${reached ? 'font-semibold' : ''}`}>
                  {stop}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
          <p
            aria-live="polite"
            className="min-h-[3em] max-w-[34ch] font-display text-[1.45rem] font-medium leading-[1.3] tracking-[-0.015em]"
          >
            {started
              ? finished && !home
                ? `${frame.note} Until then, something above stays missing.`
                : frame.note
              : 'Pick a way for this payment to go wrong.'}
          </p>
          <dl className="flex gap-10">
            <div>
              <dt className="text-[14px]">Wallet balance</dt>
              <dd className="font-display text-[2rem] font-semibold leading-tight tabular-nums">
                ₦{frame.balance.toLocaleString('en-NG')}
              </dd>
            </div>
            <div>
              <dt className="text-[14px]">{scenario.tallyLabel}</dt>
              <dd className="font-display text-[2rem] font-semibold leading-tight tabular-nums">
                {frame.tally}
              </dd>
            </div>
          </dl>
        </div>
        <p className="mt-4 text-[14px]">
          A simplified model of the wallet flow I built for GoBig MarketPlace.
        </p>
      </div>

      {spots && (
        <>
          {coin(
            spots.stops[frame.repeatAt ?? 0],
            frame.repeatAt === 2 ? 'ignored' : 'moving',
            false,
            frame.repeatAt !== undefined && !home
          )}
          {coin(
            home ? spots.slot : spots.stops[frame.at],
            home ? 'moving' : (frame.state ?? 'moving'),
            dropping
          )}
        </>
      )}
    </section>
  );
};

export default Hero;
