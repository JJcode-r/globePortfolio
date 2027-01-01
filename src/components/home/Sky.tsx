import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
  addTexture,
  clamp,
  compile,
  FIGURE,
  frameFor,
  loadImage,
  RELIEF,
  type Colour,
  type Framing,
} from './figure';
import { blend, isNight, moonAt, PREDAWN, skyAt, sunAt, type Hour } from './skyPalette';
import { FRAGMENT } from './skyShader';

const MAX_PIXEL_RATIO = 1.5;
const MIN_QUALITY = 0.65;
const SLOW_FRAME_MS = 40;
const SLOW_FRAME_LIMIT = 20;
const SUNRISE_SECONDS = 2.6;
/** Where the chin sits on tall screens, as a fraction of the height. */
const CHIN = 0.34;
const DARK_INK = '#0b111c';
const LIGHT_INK = '#f1ece4';

const standing: Framing = (width, height) =>
  width / height > 1.05
    ? { x: width * 0.69, y: height * 0.3, height: height * 1.46 }
    : { x: width * 0.55, y: height * 0.25, height: height * 0.98 };

const easeInOut = (t: number) =>
  t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 2 ** (20 * t - 10) / 2 : (2 - 2 ** (10 - 20 * t)) / 2;
const unit = (value: number) => Math.min(Math.max(value, 0), 1);
const rgb = (c: Colour) => `rgb(${c.map((channel) => Math.round(channel * 255)).join(' ')})`;
const gradient = (hour: Hour) =>
  `linear-gradient(${rgb(hour.top)}, ${rgb(hour.middle)} 55%, ${rgb(hour.low)})`;

/**
 * Fixed behind the homepage. Reads `#top` for the time of day, `#contact` for
 * first light, and `[data-clear]` for where text needs the figure to fade out.
 */
const Sky = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flatRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLImageElement>(null);
  const reduceMotion = useReducedMotion();
  const [sky, setSky] = useState<'loading' | 'drawn' | 'flat'>('loading');

  useEffect(() => {
    const canvas = canvasRef.current!;
    const root = document.documentElement;
    const scene = document.getElementById('top')!;
    const contact = document.getElementById('contact')!;
    const about = document.getElementById('about')!;
    const clear = scene.querySelector('[data-clear]')!;
    let stopped = false;
    let request = 0;
    let quality = 1;
    let slowFrames = 0;
    let first = 0;
    let last = 0;
    let shownDay = -1;
    let paint: ((view: ReturnType<typeof look>) => void) | null = null;

    const look = (now: number) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const box = scene.getBoundingClientRect();
      const travel = box.height - height;
      const wanted = unit(-box.top / travel);
      const step = Math.min((now - last) / 1000, 0.1);
      shownDay =
        shownDay < 0 || reduceMotion
          ? wanted
          : shownDay + (wanted - shownDay) * (1 - Math.exp(-step * 9));

      const wide = width / height > 1.05;
      const untilAbout = about.getBoundingClientRect().top;
      const night = unit(box.bottom < height ? (height - box.bottom) / (height - box.bottom + Math.max(untilAbout, 1)) : 0);
      const rest = wide ? night : unit(night * 1.5);
      const dawn = unit(1 - contact.getBoundingClientRect().top / height);
      const seconds = (now - first) / 1000;
      const rise = reduceMotion || shownDay > 0.1 ? 1 : easeInOut(seconds / SUNRISE_SECONDS);
      const warm = reduceMotion || shownDay > 0.1 ? 1 : unit((seconds - 0.8) / 1.8);

      const hour = blend(PREDAWN, skyAt(shownDay, dawn), warm);
      const sun = sunAt(shownDay);
      const moon = moonAt(shownDay, rest);
      const lift = Math.min(box.bottom - height, 0);
      const textTop = clear.getBoundingClientRect().top;
      const chin = height * CHIN;
      // On short phones the text climbs over the face, so the figure moves up with it.
      const tuck = wide ? 0 : Math.min(textTop - lift - 12 - chin, 0);
      const size = clamp(width * 0.04 + 26, 58);
      return {
        width,
        height,
        hour,
        warm,
        seconds: reduceMotion ? 0 : seconds,
        sun: {
          x: (0.5 + (sun.x - 0.5) * rise) * width,
          y: (0.5 + (sun.y - 0.5) * rise) * height,
          r: isNight(shownDay) ? 0 : size * (1 + 0.35 * unit((shownDay - 0.4) / 0.2)),
        },
        glow: isNight(shownDay) ? dawn * 0.9 : warm * (1 - hour.night * 0.7),
        moon: { x: moon.x * width, y: moon.y * height, r: size * 0.86 },
        lift,
        figureTop: lift + tuck,
        // Leaving the scene, the figure dissolves above its edge instead of trailing over the work.
        mist: wide
          ? [box.bottom - Math.min(-lift * 1.5, height * 0.4), box.bottom + 1]
          : [Math.max(textTop - 70, lift + chin + tuck), textTop + 50],
        presence: 1 - unit((-lift / height - 0.3) / 0.45),
      };
    };

    const ink = ({ night, top }: Hour) => {
      const light = night > 0.08;
      root.style.setProperty('--ink', light ? LIGHT_INK : DARK_INK);
      root.style.setProperty('--ink-flip', light ? DARK_INK : LIGHT_INK);
      root.style.setProperty('--bar', light ? rgb(top) : 'transparent');
    };

    const paintFlat = ({ width, height, hour, sun, moon, figureTop, mist, presence }: ReturnType<typeof look>) => {
      const body = sun.r ? sun : moon;
      const colour = sun.r ? rgb(hour.sun) : '#e9e7df';
      flatRef.current!.style.background = `radial-gradient(circle ${body.r}px at ${body.x}px ${body.y}px, ${colour} 98%, transparent), ${gradient(hour)}`;
      const [x, y, w, h] = frameFor(standing, width, height);
      const top = y + figureTop;
      const fade = `linear-gradient(#000 ${mist[0] - top}px, transparent ${mist[1] - top}px)`;
      Object.assign(figureRef.current!.style, {
        width: `${w}px`,
        height: `${h}px`,
        transform: `translate(${x}px, ${top}px)`,
        filter: `brightness(${1 - hour.night * 0.6})`,
        maskImage: fade,
        opacity: presence,
      });
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO) * quality;
      canvas.width = Math.round(window.innerWidth * ratio);
      canvas.height = Math.round(window.innerHeight * ratio);
    };

    const start = async () => {
      const gl = canvas.getContext('webgl2', { alpha: false, antialias: false });
      if (!gl) throw new Error('WebGL is not available');
      const [figure, relief] = await Promise.all([loadImage(FIGURE), loadImage(RELIEF)]);
      if (stopped) return;

      const program = compile(gl, FRAGMENT);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const corner = gl.getAttribLocation(program, 'a');
      gl.enableVertexAttribArray(corner);
      gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
      addTexture(gl, 0, figure);
      addTexture(gl, 1, relief);

      const found = new Map<string, WebGLUniformLocation | null>();
      const set = (name: string, ...v: number[]) => {
        if (!found.has(name)) found.set(name, gl.getUniformLocation(program, name));
        const at = found.get(name)!;
        if (v.length === 1) gl.uniform1f(at, v[0]);
        else if (v.length === 2) gl.uniform2f(at, v[0], v[1]);
        else if (v.length === 3) gl.uniform3f(at, v[0], v[1], v[2]);
        else gl.uniform4f(at, v[0], v[1], v[2], v[3]);
      };
      gl.uniform1i(gl.getUniformLocation(program, 'uFigure'), 0);
      gl.uniform1i(gl.getUniformLocation(program, 'uRelief'), 1);

      resize();
      setSky('drawn');
      paint = (view) => {
        const scale = canvas.width / view.width;
        const { hour, sun, moon } = view;
        const [x, y, w, h] = frameFor(standing, canvas.width, canvas.height);
        gl.viewport(0, 0, canvas.width, canvas.height);
        set('uSize', canvas.width, canvas.height);
        set('uFrame', x, y + view.figureTop * scale, w, h);
        set('uTop', ...hour.top);
        set('uMiddle', ...hour.middle);
        set('uLow', ...hour.low);
        set('uSunColour', ...hour.sun);
        set('uKey', ...hour.key);
        set('uFill', ...hour.fill);
        set('uNight', hour.night);
        set('uGlow', view.glow);
        set('uTime', view.seconds);
        set('uShown', view.presence);
        set('uMist', view.mist[0] * scale, view.mist[1] * scale);
        // At first light the sun is still under the horizon.
        if (view.lift < -view.height) set('uSun', canvas.width * 0.3, canvas.height * 1.05, 0);
        else set('uSun', sun.x * scale, sun.y * scale, sun.r * scale);
        set('uMoon', moon.x * scale, moon.y * scale, moon.r * scale);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
    };

    const loop = (now: number) => {
      request = requestAnimationFrame(loop);
      if (!paint) return;
      first ||= now;
      slowFrames = now - last > SLOW_FRAME_MS ? slowFrames + 1 : 0;
      if (paint !== paintFlat && slowFrames > SLOW_FRAME_LIMIT && quality > MIN_QUALITY) {
        quality = Math.max(quality * 0.8, MIN_QUALITY);
        slowFrames = 0;
        resize();
      }
      const view = look(now);
      last = now;
      paint(view);
      ink(view.hour);
    };

    start().catch((error) => {
      console.warn('Showing the plain sky.', error);
      if (stopped) return;
      setSky('flat');
      paint = paintFlat;
    });
    request = requestAnimationFrame(loop);
    window.addEventListener('resize', resize);

    return () => {
      stopped = true;
      cancelAnimationFrame(request);
      window.removeEventListener('resize', resize);
      for (const name of ['--ink', '--ink-flip', '--bar']) root.style.removeProperty(name);
    };
  }, [reduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden"
      style={{ background: gradient(PREDAWN) }}
    >
      <canvas ref={canvasRef} className={`block h-full w-full transition-opacity duration-500 ${sky === 'drawn' ? '' : 'opacity-0'}`} />
      <div ref={flatRef} className={`absolute inset-0 ${sky === 'flat' ? '' : 'hidden'}`}>
        <img ref={figureRef} src={FIGURE} alt="" className="absolute left-0 top-0 max-w-none" />
      </div>
    </div>
  );
};

export default Sky;
