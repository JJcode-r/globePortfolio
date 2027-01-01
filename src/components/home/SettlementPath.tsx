import { useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { useEffect, useState, type CSSProperties } from 'react';
import { SCENARIOS } from '../../content/settlement';

const FRAME_MS = 1500;
const FIRST_FRAME_MS = 900;

const at = (position: number) => ({ '--at': position }) as CSSProperties;

const SettlementPath = () => {
  const reduceMotion = useReducedMotion();
  const [run, setRun] = useState({ index: 0, frame: 0, id: 0 });
  const scenario = SCENARIOS[run.index];
  const last = scenario.frames.length - 1;
  const frameIndex = reduceMotion ? last : run.frame;
  const frame = scenario.frames[frameIndex];
  const done = frameIndex === last;

  useEffect(() => {
    if (reduceMotion || run.frame >= last) return;
    const timer = window.setTimeout(
      () => setRun((r) => ({ ...r, frame: r.frame + 1 })),
      run.frame === 0 ? FIRST_FRAME_MS : FRAME_MS
    );
    return () => window.clearTimeout(timer);
  }, [run, last, reduceMotion]);

  const play = (index: number) => setRun((r) => ({ index, frame: 0, id: r.id + 1 }));

  return (
    <div className="border-t border-neutral-900/10 pt-9 pb-16 lg:pb-20">
      <h2 className="text-[1.7rem] font-semibold tracking-[-0.02em]">
        Break a payment and see what happens
      </h2>

      <div className="mt-7 grid gap-x-14 gap-y-10 lg:grid-cols-[250px_minmax(0,1fr)]">
        <ul className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-1">
          {SCENARIOS.map((item, i) => {
            const active = i === run.index;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => play(i)}
                  className={`pressable flex h-full w-full items-center justify-between gap-3 rounded-lg px-4 py-3 text-left text-[15px] leading-snug ${
                    active
                      ? 'bg-neutral-950 font-medium text-white'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 lg:bg-transparent lg:hover:bg-neutral-100'
                  }`}
                >
                  {item.label}
                  {active && done && !reduceMotion && (
                    <RotateCcw className="h-4 w-4 flex-none text-white/60" aria-label="Play again" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div>
          <div className="path" key={run.id}>
            <div className="path-rail">
              <div className="path-rail-fill" style={at(frame.at)} />
            </div>
            {scenario.stops.map((stop, i) => (
              <div key={stop} className="path-stop" style={{ '--i': i } as CSSProperties}>
                <span className="path-dot">
                  <span
                    className={`h-3 w-3 rounded-full border-2 transition-colors duration-300 ${
                      frame.at >= i ? 'border-gold bg-gold' : 'border-neutral-300 bg-white'
                    }`}
                  />
                </span>
                <span
                  className={`text-[14px] leading-tight transition-colors duration-300 ${
                    frame.at >= i ? 'font-medium text-neutral-900' : 'text-neutral-500'
                  }`}
                >
                  {stop}
                </span>
              </div>
            ))}
            <div
              className="path-runner"
              style={{ ...at(frame.repeatAt ?? 0), opacity: frame.repeatAt === undefined ? 0 : 1 }}
            >
              <span className="coin" data-state={frame.repeatAt === 2 ? 'ignored' : 'moving'} />
            </div>
            <div className="path-runner" style={at(frame.at)}>
              <span className="coin" data-state={frame.state ?? 'moving'} />
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-6 border-t md:mt-9 border-neutral-900/10 pt-6 sm:flex-row sm:items-start sm:justify-between">
            <p
              aria-live="polite"
              className="min-h-[3.2em] max-w-[40ch] text-[1.0625rem] leading-[1.6] text-neutral-800"
            >
              {frame.note}
            </p>
            <dl className="flex gap-10">
              <div>
                <dt className="text-[14px] text-neutral-500">Wallet balance</dt>
                <dd className="mt-0.5 font-mono text-[1.35rem] font-medium tabular-nums">
                  ₦{frame.balance.toLocaleString('en-NG')}
                </dd>
              </div>
              <div>
                <dt className="text-[14px] text-neutral-500">{scenario.tallyLabel}</dt>
                <dd className="mt-0.5 font-mono text-[1.35rem] font-medium tabular-nums">
                  {frame.tally}
                </dd>
              </div>
            </dl>
          </div>
          <p className="mt-5 text-[14px] text-neutral-500">
            A simplified model of the wallet flow I built for GoBig MarketPlace.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SettlementPath;
