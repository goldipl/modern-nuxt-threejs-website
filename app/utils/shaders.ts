/**
 * Shadery GLSL dla sceny 3D (blob + cząsteczki).
 * Simplex noise: Ian McEwan, Ashima Arts / Stefan Gustavson (MIT).
 */

const simplexNoise = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`

export const blobVertexShader = /* glsl */ `
uniform float uTime;
uniform float uDistort;
uniform float uFreq;
uniform float uSpeed;

varying vec3 vNormal;
varying vec3 vViewPos;
varying float vNoise;

${simplexNoise}

float field(vec3 p) {
  float t = uTime * uSpeed;
  float n = snoise(p * uFreq + vec3(t, t * 0.7, -t * 0.4));
  n += 0.22 * snoise(p * uFreq * 2.1 + vec3(-t * 1.2, t * 0.5, t));
  return n;
}

vec3 displaced(vec3 dir, float radius, out float n) {
  n = field(dir);
  return dir * (radius + n * uDistort);
}

vec3 orthogonal(vec3 v) {
  return normalize(abs(v.x) > abs(v.z) ? vec3(-v.y, v.x, 0.0) : vec3(0.0, -v.z, v.y));
}

void main() {
  float radius = length(position);
  vec3 dir = position / radius;

  // Przeliczenie normalnych po deformacji (metoda sąsiednich punktów).
  vec3 t = orthogonal(dir);
  vec3 b = normalize(cross(dir, t));
  float eps = 0.01;
  float n0; float n1; float n2;
  vec3 p0 = displaced(dir, radius, n0);
  vec3 p1 = displaced(normalize(dir + t * eps), radius, n1);
  vec3 p2 = displaced(normalize(dir + b * eps), radius, n2);
  vec3 dn = normalize(cross(p1 - p0, p2 - p0));

  vNoise = n0;
  vNormal = normalize(normalMatrix * dn);
  vec4 mv = modelViewMatrix * vec4(p0, 1.0);
  vViewPos = mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`

export const blobFragmentShader = /* glsl */ `
uniform float uTime;
uniform vec3 uBase;
uniform vec3 uWarm;
uniform vec3 uHot;
uniform vec3 uCool;

varying vec3 vNormal;
varying vec3 vViewPos;
varying float vNoise;

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(-vViewPos);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = pow(1.0 - ndv, 2.6);

  vec3 Lk = normalize(vec3(0.75, 0.65, 0.55));  // ciepłe światło kluczowe (prawa-góra)
  vec3 Lr = normalize(vec3(-1.0, 0.25, 0.15));  // chłodny kontur (lewa)
  vec3 Lb = normalize(vec3(0.2, -1.0, 0.35));   // gorące odbicie od dołu

  float dk = max(dot(N, Lk), 0.0);
  float dr = max(dot(N, Lr), 0.0);
  float db = max(dot(N, Lb), 0.0);
  float sk = pow(max(dot(N, normalize(Lk + V)), 0.0), 90.0);
  float sr = pow(max(dot(N, normalize(Lr + V)), 0.0), 28.0);

  // Ciemna, błyszcząca bryła z ciepłym i chłodnym konturem
  vec3 col = uBase;
  col += uWarm * pow(dk, 2.0) * 0.5;
  col += uHot * pow(db, 1.5) * 0.35;
  col += uCool * pow(dr, 2.5) * 0.9;
  col += uCool * fres * smoothstep(0.35, -0.75, N.x) * 1.5;
  col += uWarm * fres * smoothstep(-0.35, 0.75, N.x) * 1.25;

  float bands = 0.5 + 0.5 * sin(vNoise * 7.0 - uTime * 0.8);
  col += mix(uHot, uCool, bands) * fres * 0.15;

  col += vec3(1.0, 0.94, 0.95) * sk * 1.1;
  col += uCool * sr * 0.35;
  col *= 0.82 + 0.3 * smoothstep(-0.8, 0.9, vNoise);

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

export const pointsVertexShader = /* glsl */ `
uniform float uTime;
uniform float uSize;
uniform float uPixelRatio;
attribute float aScale;
varying float vAlpha;

void main() {
  vec3 p = position;
  p.y += sin(uTime * 0.6 + aScale * 12.0) * 0.08;
  p.x += cos(uTime * 0.4 + aScale * 8.0) * 0.05;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (0.35 + aScale) * uPixelRatio / -mv.z;
  vAlpha = 0.25 + 0.65 * aScale;
}
`

export const pointsFragmentShader = /* glsl */ `
varying float vAlpha;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.05, d);
  gl_FragColor = vec4(1.0, 0.94, 0.9, a * vAlpha);
}
`
