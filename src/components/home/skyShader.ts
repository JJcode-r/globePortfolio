/**
 * One sky for the whole page, with the figure standing in front of it. The sun
 * or the moon lights the figure from wherever it is in the sky.
 */
export const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uSize;
uniform vec4 uFrame;
uniform vec3 uTop, uMiddle, uLow, uSunColour, uKey, uFill;
uniform vec3 uSun, uMoon;
uniform float uNight, uGlow, uTime, uShown;
uniform vec2 uMist;
uniform sampler2D uFigure;
uniform sampler2D uRelief;
out vec4 colour;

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

float fbm(vec2 p) {
  float sum = 0.0, size = 0.5;
  for (int i = 0; i < 4; i++) {
    sum += noise(p) * size;
    p = p * 2.03 + 17.1;
    size *= 0.5;
  }
  return sum;
}

float crater(vec2 p, vec2 at, float r) {
  float d = length(p - at) / r;
  return smoothstep(1.0, 0.75, d) - 0.55 * smoothstep(0.25, 0.0, abs(d - 1.0));
}

vec3 moonFace(vec2 p) {
  float z = sqrt(max(1.0 - dot(p, p), 0.0));
  float light = 0.5 + 0.55 * max(dot(vec3(p.x, p.y, z), normalize(vec3(-0.45, -0.5, 0.8))), 0.0);
  float marks = smoothstep(0.42, 0.7, fbm(p * 1.7 + 4.0)) * 0.2;
  marks += 0.17 * crater(p, vec2(-0.32, 0.24), 0.2) + 0.15 * crater(p, vec2(0.34, -0.3), 0.16);
  marks += 0.15 * crater(p, vec2(0.16, 0.48), 0.13) + 0.13 * crater(p, vec2(-0.1, -0.42), 0.11);
  marks += 0.13 * crater(p, vec2(0.56, 0.22), 0.1) + 0.12 * crater(p, vec2(-0.6, -0.16), 0.1);
  return vec3(0.97, 0.965, 0.93) * (light - marks);
}

vec3 sky(vec2 px) {
  vec2 q = px / uSize;
  vec3 c = mix(mix(uTop, uMiddle, smoothstep(0.0, 0.62, q.y)), uLow, smoothstep(0.42, 1.0, q.y));

  float day = 1.0 - uNight;
  float toSun = length(px - uSun.xy) / uSize.y;
  if (day > 0.01) {
    vec2 drift = vec2(px.x / uSize.y * 1.7 + uTime * 0.008, q.y * 6.5 - px.x / uSize.y * 0.6);
    float cloud = smoothstep(0.5, 0.86, fbm(drift + fbm(drift * 0.6) * 0.9));
    vec3 cloudColour = mix(min(uLow * 1.08, vec3(1.0)), uSunColour, exp(-toSun * 2.2));
    c = mix(c, cloudColour, cloud * 0.5 * day * smoothstep(0.85, 0.35, q.y));
  }

  vec3 warmth = mix(uSunColour, vec3(1.0), 0.18);
  c = mix(c, warmth, clamp(exp(-toSun * 7.0) * 0.95 + exp(-toSun * 2.3) * 0.34, 0.0, 1.0) * uGlow);
  if (uSun.z > 0.0) {
    float across = length(px - uSun.xy) / uSun.z;
    vec3 face = mix(mix(uSunColour, vec3(1.0, 0.99, 0.94), 0.85 * uGlow), mix(uSunColour, uSunColour * vec3(1.0, 0.86, 0.5), uGlow), smoothstep(0.1, 1.0, across));
    c = mix(c, face, smoothstep(1.0 + 1.5 / uSun.z, 1.0 - 1.5 / uSun.z, across));
  }

  if (uNight > 0.3) {
    float stars = smoothstep(0.3, 1.0, uNight);
    float cell = uSize.y / 26.0;
    vec2 id = floor(px / cell), at = fract(px / cell);
    vec2 spot = vec2(hash(id), hash(id + 7.3)) * 0.8 + 0.1;
    float rare = step(0.72, hash(id + 3.1));
    float size = mix(0.6, 1.5, pow(hash(id + 11.0), 3.0)) * max(uSize.y / 900.0, 0.8);
    float twinkle = 0.7 + 0.3 * sin(uTime * (0.5 + hash(id)) + hash(id + 1.0) * 6.28);
    c += vec3(0.86, 0.91, 1.0) * rare * twinkle * stars * 0.75 * smoothstep(size, 0.0, length((at - spot) * cell)) * smoothstep(1.0, 0.5, q.y);

    vec2 m = (px - uMoon.xy) / uMoon.z;
    float away = length(m);
    c += vec3(0.55, 0.66, 0.95) * (exp(-max(away - 1.0, 0.0) * 1.3) * 0.16 + exp(-away * 0.26) * 0.07) * stars;
    c = mix(c, moonFace(m), smoothstep(1.0 + 1.2 / uMoon.z, 1.0 - 1.2 / uMoon.z, away) * stars);
  }
  return c;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  vec3 c = sky(px);

  vec2 uv = (px - uFrame.xy) / uFrame.zw;
  if (uShown > 0.0 && uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
    float mask = texture(uFigure, uv).a * uShown * (1.0 - smoothstep(uMist.x, uMist.y, px.y));
    if (mask > 0.0) {
      vec3 base = pow(texture(uFigure, uv).rgb, vec3(2.2));
      vec3 n = normalize(texture(uRelief, uv).xyz * 2.0 - 1.0);
      n.y = -n.y;

      vec2 p = px / uFrame.w;
      vec2 head = (uFrame.xy + uFrame.zw * vec2(0.35, 0.12)) / uFrame.w;
      vec2 source = (uNight > 0.5 ? uMoon.xy : uSun.xy) / uFrame.w - head;
      float far = max(length(source), 0.001);
      vec2 towards = source / far;
      vec3 l = normalize(vec3(head + towards * min(far, 0.48), 0.34) - vec3(p, 0.0));

      float facing = max((dot(n, l) + 0.14) / 1.14, 0.0);
      float sheen = pow(max(dot(n, normalize(l + vec3(0, 0, 1))), 0.0), 22.0);
      float edge = pow(1.0 - clamp(n.z, 0.0, 1.0), 1.6) * smoothstep(0.2, 0.95, dot(n.xy, towards));
      vec3 body = base * uFill * (0.82 - 0.3 * n.y);
      body += base * uKey * pow(facing, 1.5);
      body += uKey * sheen * (0.004 + base * 0.07);
      body += uKey * edge * (0.05 + base * 0.9);
      body = (body * (2.51 * body + 0.03)) / (body * (2.43 * body + 0.59) + 0.14);
      vec3 lit = pow(clamp(body, 0.0, 1.0), vec3(1.0 / 2.2));
      float rimOfSky = 1.0 - smoothstep(0.45, 1.0, textureLod(uFigure, uv, 3.6).a);
      lit = mix(lit, c, rimOfSky * 0.5);
      c = mix(c, lit, mask);
    }
  }

  c += (hash(px + fract(uTime) * 91.7) - 0.5) * 0.018;
  colour = vec4(c, 1.0);
}`;
