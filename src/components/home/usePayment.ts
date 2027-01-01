import { useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { SCENARIOS } from '../../content/settlement';

const FRAME_MS = 1500;
const DROP_MS = 1300;
const RETURN_MS = 1100;

/** Steps through a scenario. `home` is true while the coin sits in the headline. */
export const usePayment = () => {
  const reduceMotion = useReducedMotion();
  const [run, setRun] = useState({ index: 0, frame: -1, started: false });
  const scenario = SCENARIOS[run.index];
  const last = scenario.frames.length - 1;
  const settles = scenario.frames[last].state !== 'held';
  const finished = run.frame > last || (run.frame === last && !settles);

  useEffect(() => {
    if (!run.started || finished) return;
    if (reduceMotion) {
      setRun((r) => ({ ...r, frame: settles ? last + 1 : last }));
      return;
    }
    const wait = run.frame === -1 ? 60 : run.frame === 0 ? DROP_MS : run.frame === last ? RETURN_MS : FRAME_MS;
    const timer = window.setTimeout(() => setRun((r) => ({ ...r, frame: r.frame + 1 })), wait);
    return () => window.clearTimeout(timer);
  }, [run, last, settles, finished, reduceMotion]);

  return {
    scenario,
    index: run.index,
    frame: scenario.frames[Math.min(Math.max(run.frame, 0), last)],
    dropping: run.frame === 0,
    home: run.frame === -1 || run.frame > last,
    finished,
    started: run.started,
    play: (index: number) => setRun({ index, frame: -1, started: true }),
  };
};
