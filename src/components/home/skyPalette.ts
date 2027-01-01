import { mix, type Colour } from './figure';

const hex = (value: string): Colour => [
  parseInt(value.slice(1, 3), 16) / 255,
  parseInt(value.slice(3, 5), 16) / 255,
  parseInt(value.slice(5, 7), 16) / 255,
];

export type Hour = {
  top: Colour;
  middle: Colour;
  low: Colour;
  /** The disc and the glow around it. */
  sun: Colour;
  /** Direct light on the figure, then the light the sky fills in. */
  key: Colour;
  fill: Colour;
  night: number;
};

const hour = (
  sky: [string, string, string],
  sun: string,
  key: Colour,
  fill: Colour,
  night: number
): Hour => ({
  top: hex(sky[0]),
  middle: hex(sky[1]),
  low: hex(sky[2]),
  sun: hex(sun),
  key,
  fill,
  night,
});

export const PREDAWN = hour(['#aab4bd', '#c3c8cb', '#d3d1cc'], '#9ca3af', [0.1, 0.1, 0.11], [0.5, 0.54, 0.6], 0);

const NIGHT = hour(['#04070e', '#070c17', '#0a111f'], '#fff1d6', [1.5, 1.95, 2.9], [0.07, 0.1, 0.17], 1);

/** The sky at each point of the opening scene, from 0 (morning) to 1 (night). */
const DAY: [number, Hour][] = [
  [0, hour(['#c4d8e8', '#e6ecec', '#f7ecdc'], '#ffdc7d', [2.3, 1.95, 1.5], [1.2, 1.27, 1.38], 0)],
  [0.28, hour(['#86b4dc', '#bcd7ea', '#e9f1f3'], '#fff0b8', [2.35, 2.2, 2], [1.3, 1.42, 1.58], 0)],
  [0.47, hour(['#8aa6c8', '#ecd3c0', '#f3b493'], '#ffd07a', [3.5, 2.3, 1.15], [0.85, 0.85, 0.95], 0)],
  [0.59, hour(['#2c3560', '#96587a', '#e67a60'], '#ffb066', [4, 1.35, 0.5], [0.42, 0.36, 0.5], 0.15)],
  [0.68, hour(['#0c1330', '#2c2548', '#7c3a4c'], '#ff8a55', [0.5, 0.25, 0.3], [0.14, 0.14, 0.26], 0.6)],
  [0.78, NIGHT],
];

/** First light behind the contact form, so the page ends where it began. */
const DAWN = hour(['#0a1530', '#20284a', '#74443f'], '#ffc48a', [0, 0, 0], [0, 0, 0], 0.35);

export const blend = (a: Hour, b: Hour, t: number): Hour => ({
  top: mix(a.top, b.top, t),
  middle: mix(a.middle, b.middle, t),
  low: mix(a.low, b.low, t),
  sun: mix(a.sun, b.sun, t),
  key: mix(a.key, b.key, t),
  fill: mix(a.fill, b.fill, t),
  night: a.night + (b.night - a.night) * t,
});

const smooth = (t: number) => t * t * (3 - 2 * t);

export const skyAt = (day: number, dawn: number): Hour => {
  const next = DAY.findIndex(([at]) => at > day);
  if (next === -1) return dawn > 0 ? blend(NIGHT, DAWN, smooth(dawn)) : NIGHT;
  const [from, before] = DAY[next - 1];
  const [to, after] = DAY[next];
  return blend(before, after, smooth((day - from) / (to - from)));
};

const SUNSET = 0.64;
const MOONRISE = 0.68;

/** Positions are fractions of the viewport. */
export const sunAt = (day: number) => {
  const u = Math.min(day / SUNSET, 1.15);
  return {
    x: 0.1 + 0.84 * Math.min(u, 1.02),
    y: 0.19 - 0.06 * Math.sin(Math.PI * Math.min(u, 1)) + 4 * Math.max(0, u - 0.55) ** 2,
  };
};

/** Rises where the sun went down, drifts while the work is on screen, then climbs out of view. */
export const moonAt = (day: number, rest: number) => {
  const rise = Math.min(Math.max((day - MOONRISE) / 0.2, 0), 1);
  return {
    x: 0.9 - 0.16 * rest,
    y: 1.15 - 0.95 * (1 - (1 - rise) ** 2.4) - 2.4 * Math.max(0, rest - 0.62) ** 2,
  };
};

export const isNight = (day: number) => day >= MOONRISE;
