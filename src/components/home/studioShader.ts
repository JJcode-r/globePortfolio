export const VERTEX = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`;

/**
 * Relights the portrait. `uFigure` carries the photo with its background cut out
 * and `uRelief` carries the direction each pixel faces. Distances are measured in
 * figure heights so the lighting looks the same at every size.
 */
export const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uSize;
uniform vec4 uFrame;
uniform vec3 uLamp;
uniform vec3 uKey;
uniform vec3 uRim;
uniform float uRimSide;
uniform float uPower;
uniform float uTime;
uniform sampler2D uFigure;
uniform sampler2D uRelief;
out vec4 color;

const float WALL = 0.42;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

vec2 toPhoto(vec2 p) { return (p * uFrame.w - uFrame.xy) / uFrame.zw; }

float cover(vec2 uv, float lod) {
  vec2 inside = step(vec2(0.0), uv) * step(uv, vec2(1.0));
  return textureLod(uFigure, uv, lod).a * inside.x * inside.y;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  vec2 p = px / uFrame.w;
  vec2 uv = toPhoto(p);
  vec2 middle = (uFrame.xy + uFrame.zw * vec2(0.42, 0.2)) / uFrame.w;

  float key = smoothstep(0.25, 1.0, uPower);
  float back = smoothstep(0.0, 0.55, uPower);

  // Studio wall, with the figure's own shadow thrown across it.
  vec3 toWall = vec3(p, -WALL) - uLamp;
  float wall = 0.017 / pow(dot(toWall, toWall), 1.5);
  vec2 onFigure = mix(uLamp.xy, p, uLamp.z / (uLamp.z + WALL));
  float shadow = cover(toPhoto(onFigure), 5.0);
  wall *= 1.0 - 0.9 * shadow;
  wall *= 0.86 + 0.28 * noise(p * 5.0);
  vec3 lit = uKey * wall * key;

  // A faint back light separates the figure from the dark.
  vec2 behind = p - middle - vec2(uRimSide * 0.34, 0.06);
  lit += uRim * 0.03 * exp(-dot(behind, behind) * 13.0) * back;

  // Haze in the beam.
  vec2 aim = normalize(middle + vec2(0.0, 0.16) - uLamp.xy);
  vec2 ray = p - uLamp.xy;
  float ahead = dot(ray, aim);
  float along = max(ahead, 0.001);
  float across = abs(ray.x * aim.y - ray.y * aim.x);
  float beam = pow(smoothstep(0.3, 0.0, across / along), 1.4) * exp(-along * 1.9) * smoothstep(0.0, 0.14, ahead);
  float drift = noise(p * 3.2 + vec2(uTime * 0.035, -uTime * 0.02)) * 0.6 + noise(p * 8.0 - uTime * 0.03) * 0.4;
  vec3 haze = uKey * beam * (0.35 + drift) * 0.2 * key;
  lit += haze;

  float mask = cover(uv, 0.0);
  if (mask > 0.0) {
    vec3 base = pow(texture(uFigure, uv).rgb, vec3(2.2));
    vec3 n = normalize(texture(uRelief, uv).xyz * 2.0 - 1.0);
    n.y = -n.y;
    vec3 toLamp = uLamp - vec3(p, 0.0);
    float reach = 1.0 / (0.35 + dot(toLamp, toLamp) * 1.3);
    vec3 l = normalize(toLamp);
    float facing = max((dot(n, l) + 0.16) / 1.16, 0.0);
    float sheen = pow(max(dot(n, normalize(l + vec3(0, 0, 1))), 0.0), 22.0);
    vec3 body = base * uKey * (0.06 + 0.94 * pow(facing, 1.6)) * reach * 3.7 * key;
    body += uKey * sheen * (0.006 + base * 0.1) * reach * key;
    float edge = pow(1.0 - clamp(n.z, 0.0, 1.0), 1.6) * smoothstep(0.25, 0.95, n.x * uRimSide - n.y * 0.25);
    body += uRim * edge * (0.16 + base * 2.6) * 1.7 * back;
    body += base * mix(uRim, uKey, 0.5) * 0.05 * back;
    lit = mix(lit, body + haze * 0.3, mask);
  }

  lit *= 1.0 - 0.45 * smoothstep(0.45, 1.05, length(px / uSize - 0.5));
  lit = (lit * (2.51 * lit + 0.03)) / (lit * (2.43 * lit + 0.59) + 0.14);
  lit = pow(clamp(lit, 0.0, 1.0), vec3(1.0 / 2.2));
  lit += (hash(px + fract(uTime) * 91.7) - 0.5) * 0.028;
  color = vec4(max(lit, vec3(0.0275, 0.0275, 0.0314)), 1.0);
}`;
