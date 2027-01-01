/** Shared by every scene that lights the portrait. */
export const FIGURE = '/portrait/figure.webp';
export const RELIEF = '/portrait/relief.webp';
const PHOTO_RATIO = 580 / 1404;

export type Colour = [number, number, number];

/** Where the figure stands: the centre of the head, and the full height of the photo, in pixels. */
export type Framing = (width: number, height: number) => { x: number; y: number; height: number };

export const HEAD = { x: 0.35, y: 0.12 };

export const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

export const frameFor = (framing: Framing, width: number, height: number) => {
  const spot = framing(width, height);
  const photoWidth = spot.height * PHOTO_RATIO;
  return [
    spot.x - photoWidth * HEAD.x,
    spot.y - spot.height * HEAD.y,
    photoWidth,
    spot.height,
  ] as const;
};

export const loadImage = async (src: string) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
};

const VERTEX = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`;

export const compile = (gl: WebGL2RenderingContext, fragment: string) => {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? 'Portrait lighting failed to compile');
  }
  return program;
};

export const addTexture = (gl: WebGL2RenderingContext, unit: number, image: HTMLImageElement) => {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
};

export const mix = (a: Colour, b: Colour, t: number) =>
  a.map((channel, i) => channel + (b[i] - channel) * t) as Colour;
