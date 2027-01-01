import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
  addTexture,
  clamp,
  compile,
  FIGURE,
  frameFor,
  HEAD,
  loadImage,
  RELIEF,
  type Colour,
  type Framing,
} from './figure';
import { FRAGMENT } from './studioShader';

const MAX_PIXEL_RATIO = 1.5;
// Below about 25 frames a second the canvas drops resolution, down to MIN_QUALITY.
const SLOW_FRAME_MS = 40;
const SLOW_FRAME_LIMIT = 20;
const MIN_QUALITY = 0.65;

export type Light = { key: Colour; rim: Colour };

type Props = {
  framing: Framing;
  light: Light;
  /** Which side the lamp rests on. 1 is right. */
  side: 1 | -1;
  className?: string;
};

// The lamp hangs from a boom that swings in an arc over the head, in radians from overhead.
const REST_SWING = 0.95;
const MAX_SWING = 1.15;

const onBoom = (swing: number, drop: number) => ({
  x: Math.sin(swing) * 0.42,
  y: -Math.cos(swing) * 0.34 + drop,
});

const StudioPortrait = ({
  framing,
  light,
  side,
  className = '',
}: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();
  const [flat, setFlat] = useState<readonly number[] | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const box = canvas.parentElement!;
    let stopped = false;
    let cleanup = () => {};

    const showFlat = () => setFlat(frameFor(framing, box.clientWidth, box.clientHeight));

    const start = async () => {
      const gl = canvas.getContext('webgl2', { alpha: false, antialias: false });
      if (!gl) return showFlat();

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

      const at = (name: string) => gl.getUniformLocation(program, name);
      const uniform = {
        size: at('uSize'),
        frame: at('uFrame'),
        lamp: at('uLamp'),
        key: at('uKey'),
        rim: at('uRim'),
        rimSide: at('uRimSide'),
        power: at('uPower'),
        time: at('uTime'),
      };
      gl.uniform1i(at('uFigure'), 0);
      gl.uniform1i(at('uRelief'), 1);

      let quality = 1;
      let slowFrames = 0;
      const lamp = onBoom(side * REST_SWING, 0);
      let target = { ...lamp };
      let handled = false;
      let first = 0;
      let last = 0;
      let request = 0;

      const resize = () => {
        const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO) * quality;
        canvas.width = Math.round(box.clientWidth * ratio);
        canvas.height = Math.round(box.clientHeight * ratio);
        gl.viewport(0, 0, canvas.width, canvas.height);
      };

      const draw = (now: number) => {
        first ||= now;
        const seconds = (now - first) / 1000;
        const step = Math.min((now - last) / 1000, 0.1);
        last = now;

        if (!handled && !reduceMotion) {
          target = onBoom(side * REST_SWING + Math.sin(seconds * 0.28) * 0.2, 0);
        }
        const follow = 1 - Math.exp(-step * 2.2);
        lamp.x += (target.x - lamp.x) * follow;
        lamp.y += (target.y - lamp.y) * follow;

        const frame = frameFor(framing, canvas.width, canvas.height);
        const head = [
          (frame[0] + frame[2] * HEAD.x) / frame[3],
          (frame[1] + frame[3] * HEAD.y) / frame[3],
        ];
        gl.uniform2f(uniform.size, canvas.width, canvas.height);
        gl.uniform4f(uniform.frame, ...frame);
        gl.uniform3f(uniform.lamp, head[0] + lamp.x, head[1] + lamp.y, 0.36);
        gl.uniform1f(uniform.rimSide, clamp(-lamp.x / 0.2, 1));
        gl.uniform3f(uniform.key, ...light.key);
        gl.uniform3f(uniform.rim, ...light.rim);
        gl.uniform1f(uniform.power, reduceMotion ? 1 : Math.min(seconds / 3, 1));
        gl.uniform1f(uniform.time, reduceMotion ? 0 : seconds);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };

      const loop = (now: number) => {
        slowFrames = now - last > SLOW_FRAME_MS ? slowFrames + 1 : 0;
        if (slowFrames > SLOW_FRAME_LIMIT && quality > MIN_QUALITY) {
          quality = Math.max(quality * 0.8, MIN_QUALITY);
          slowFrames = 0;
          resize();
        }
        draw(now);
        request = requestAnimationFrame(loop);
      };

      const moveLamp = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        const bounds = box.getBoundingClientRect();
        const frame = frameFor(framing, bounds.width, bounds.height);
        handled = true;
        const x = (event.clientX - bounds.left - frame[0] - frame[2] * HEAD.x) / frame[3];
        const y = (event.clientY - bounds.top - frame[1] - frame[3] * HEAD.y) / frame[3];
        target = onBoom(clamp(x * 2.6, MAX_SWING), clamp(y * 0.15, 0.06));
      };

      resize();
      const sizes = new ResizeObserver(() => {
        resize();
        draw(performance.now());
      });
      sizes.observe(box);

      const visible = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(request);
        if (entry.isIntersecting && !reduceMotion) request = requestAnimationFrame(loop);
      });
      visible.observe(box);
      if (!reduceMotion) window.addEventListener('pointermove', moveLamp, { passive: true });

      cleanup = () => {
        cancelAnimationFrame(request);
        sizes.disconnect();
        visible.disconnect();
        window.removeEventListener('pointermove', moveLamp);
      };
    };

    start().catch((error) => {
      console.error(error);
      if (!stopped) showFlat();
    });

    return () => {
      stopped = true;
      cleanup();
    };
  }, [framing, light, side, reduceMotion]);

  return (
    <div className={`overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Joshua Igburu standing in a dark studio"
        className="block h-full w-full"
      />
      {flat && (
        <img
          src={FIGURE}
          alt=""
          className="absolute max-w-none brightness-75"
          style={{ left: flat[0], top: flat[1], width: flat[2], height: flat[3] }}
        />
      )}
    </div>
  );
};

export default StudioPortrait;
