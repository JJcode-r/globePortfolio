import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
} from 'framer-motion';
import { useEffect, useLayoutEffect } from 'react';

/** Night falls once the work section has climbed this far up the screen. */
const NIGHTFALL = 0.7;

/** Centre of each body, in percent of the viewport, as it crosses the sky. */
const SUN = {
  at: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1],
  wide: { x: [14, 20, 29, 39, 49, 59, 69, 76], y: [12, 25, 29, 27, 23, 21, 22, 25] },
  tall: { x: [24, 25, 31, 44, 56, 69, 83, 90], y: [13, 19, 25, 27, 24, 21, 24, 27] },
};
const MOON = {
  at: [0, 0.5, 1],
  wide: { x: [95, 55, 7], y: [19, 30, 20] },
  tall: { x: [82, 62, 35], y: [21, 30, 28] },
};

const STARS = Array.from({ length: 90 }, (_, i) => {
  const spread = (step: number) => ((i + 1) * step) % 1;
  return {
    x: `${spread(0.754877) * 100}%`,
    y: `${spread(0.56984) * 100}%`,
    r: 0.5 + spread(0.38197) ** 3 * 0.9,
    opacity: 0.25 + spread(0.2763) * 0.5,
  };
});

/** The bright ones. Each twinkles at its own pace. */
const BRIGHT = Array.from({ length: 48 }, (_, i) => {
  const spread = (step: number) => ((i + 101) * step) % 1;
  return {
    left: `${spread(0.754877) * 100}%`,
    top: `${spread(0.56984) * 100}%`,
    width: 2 + Math.round(spread(0.38197) * 2),
    animationDuration: `${2.6 + spread(0.2763) * 2.6}s`,
    animationDelay: `${spread(0.6180339) * -5}s`,
  };
});

/** The sun makes its entrance once per page load, not on every return to the homepage. */
let arrived = false;

const unit = (value: number) => Math.min(Math.max(value, 0), 1);
const GLIDE = { stiffness: 45, damping: 18, restDelta: 0.0005 };

const Sky = () => {
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const day = useMotionValue(0);
  const night = useMotionValue(0);
  const dayGlide = useSpring(day, GLIDE);
  const nightGlide = useSpring(night, GLIDE);
  const sunAt = still ? day : dayGlide;
  const moonAt = still ? night : nightGlide;

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.sky = 'day';
    root.toggleAttribute('data-intro', !arrived && !window.location.hash);
    return () => {
      delete root.dataset.intro;
      delete root.dataset.sky;
      delete root.dataset.scrolled;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const work = document.getElementById('work')!;
    const bar = document.querySelector('meta[name="theme-color"]');

    const update = () => {
      const y = window.scrollY;
      const nightfall = work.offsetTop - window.innerHeight * NIGHTFALL;
      const end = root.scrollHeight - window.innerHeight;
      day.set(unit(y / nightfall));
      night.set(unit((y - nightfall) / (end - nightfall)));

      const sky = y < nightfall ? 'day' : 'night';
      if (root.dataset.sky !== sky) root.dataset.sky = sky;
      root.toggleAttribute('data-scrolled', y > 24);
      bar?.setAttribute('content', sky === 'day' ? '#f4f6f7' : '#0a111f');
    };

    update();
    const stop = scrollY.on('change', update);
    const resized = new ResizeObserver(update);
    resized.observe(document.body);
    window.addEventListener('resize', update);
    return () => {
      stop();
      resized.disconnect();
      window.removeEventListener('resize', update);
      bar?.setAttribute('content', '#0a111f');
    };
  }, [day, night, scrollY]);

  const place = (path: number[], axis: 'vw' | 'vh') => path.map((v) => `${v}${axis}`);
  // Both bodies dim wherever they have to pass behind text.
  const sun = {
    opacity: useTransform(sunAt, [0.08, 0.24], [1, 0.5]),
    '--wide-x': useTransform(sunAt, SUN.at, place(SUN.wide.x, 'vw')),
    '--wide-y': useTransform(sunAt, SUN.at, place(SUN.wide.y, 'vh')),
    '--tall-x': useTransform(sunAt, SUN.at, place(SUN.tall.x, 'vw')),
    '--tall-y': useTransform(sunAt, SUN.at, place(SUN.tall.y, 'vh')),
  } as MotionStyle;
  const moon = {
    opacity: useTransform(moonAt, [0, 0.05, 0.66, 0.78], [0.4, 1, 1, 0.22]),
    '--wide-x': useTransform(moonAt, MOON.at, place(MOON.wide.x, 'vw')),
    '--wide-y': useTransform(moonAt, MOON.at, place(MOON.wide.y, 'vh')),
    '--tall-x': useTransform(moonAt, MOON.at, place(MOON.tall.x, 'vw')),
    '--tall-y': useTransform(moonAt, MOON.at, place(MOON.tall.y, 'vh')),
  } as MotionStyle;

  return (
    <div aria-hidden="true" className="sky">
      <div className="sky-day">
        <motion.div className="sky-body" style={sun}>
          <div
            className="sun"
            onAnimationEnd={() => {
              arrived = true;
            }}
          />
        </motion.div>
      </div>
      <div className="sky-night">
        <svg className="h-full w-full" fill="#dce6ff">
          {STARS.map((star) => (
            <circle key={star.x} cx={star.x} cy={star.y} r={star.r} opacity={star.opacity} />
          ))}
        </svg>
        {BRIGHT.map((star) => (
          <span key={star.left} className="star" style={star} />
        ))}
        <motion.div className="sky-body" style={moon}>
          <img src="/moon.webp" alt="" width="360" height="360" className="moon" />
        </motion.div>
      </div>
    </div>
  );
};

export default Sky;
