// Flat shaders for the workspace scene. The solid parts (phone body, editor
// slab, service tiles) use three's standard material instead.

export const backdropVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`

export const backdropFragment = /* glsl */ `
  uniform vec3 uTop;
  uniform vec3 uBottom;
  uniform vec3 uGlowA;
  uniform vec3 uGlowB;
  uniform vec3 uGlowC;
  uniform float uTime;
  uniform vec2 uFocus;
  uniform float uAspect;
  uniform float uGlowPower;
  varying vec2 vUv;

  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }

  void main() {
    vec3 color = mix(uBottom, uTop, smoothstep(0.0, 0.85, vUv.y));
    vec2 p = (vUv - uFocus) * vec2(uAspect, 1.0);
    // Bend the space a little, so the glows drift like light through haze.
    float t = uTime * 0.12;
    p += 0.09 * vec2(sin(p.y * 3.1 + t * 1.7), cos(p.x * 2.3 - t * 1.3));
    p += 0.05 * vec2(sin(p.y * 5.7 - t * 2.1), cos(p.x * 4.9 + t));
    vec2 b = p - vec2(-0.62 + 0.06 * sin(t), -0.4);
    vec2 c = p - vec2(0.3, 0.52 + 0.05 * cos(t * 1.4));
    color = mix(color, uGlowB, exp(-dot(b, b) * 3.4) * uGlowPower * 0.75);
    color = mix(color, uGlowC, exp(-dot(c, c) * 5.0) * uGlowPower * 0.45);
    color = mix(color, uGlowA, exp(-dot(p, p) * 5.0) * uGlowPower);
    color += (hash(gl_FragCoord.xy) - 0.5) / 255.0; // dither, so the gradient never bands
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`

// Rounded rectangles: every piece of interface and every "word" of code.
// uBuild runs from 0 to 1; each piece appears between aTiming.x and aTiming.y.
export const pieceVertex = /* glsl */ `
  attribute vec3 aCenter;
  attribute vec2 aSize;
  attribute vec3 aDark;
  attribute vec3 aLight;
  attribute vec2 aTiming;
  attribute vec3 aStyle; // x: corner radius, y: 1.0 when typed, z: fill, see FILLS
  uniform float uBuild;
  uniform float uNight;
  varying vec2 vPoint;
  varying vec2 vHalf;
  varying vec3 vColor;
  varying vec3 vStyle;
  varying float vAlpha;

  void main() {
    float t = clamp((uBuild - aTiming.x) / max(aTiming.y - aTiming.x, 0.0001), 0.0, 1.0);
    float eased = 1.0 - pow(1.0 - t, 3.0);
    vec2 size = aSize;
    vec3 center = aCenter;
    if (aStyle.y > 0.5) {
      // Typed: grows from its left edge.
      size.x *= t;
      center.x += (size.x - aSize.x) * 0.5;
      vAlpha = step(0.001, t);
    } else {
      // Placed: drops onto the screen from in front of it.
      center.z += (1.0 - eased) * 1.5;
      size *= mix(0.86, 1.0, eased);
      vAlpha = eased;
    }
    vHalf = size * 0.5;
    vPoint = position.xy * size;
    vColor = mix(aLight, aDark, uNight);
    vStyle = aStyle;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(center + vec3(vPoint, 0.0), 1.0);
  }
`

export const pieceFragment = /* glsl */ `
  uniform float uTime;
  uniform float uNight;
  varying vec2 vPoint;
  varying vec2 vHalf;
  varying vec3 vColor;
  varying vec3 vStyle;
  varying float vAlpha;

  float segment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0));
  }
  float fill(float d) {
    return clamp(0.5 - d / fwidth(d), 0.0, 1.0); // an edge one pixel wide
  }

  void main() {
    float r = min(vStyle.x, min(vHalf.x, vHalf.y));
    vec2 q = abs(vPoint) - vHalf + r;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
    vec3 color = vColor;

    float alpha = fill(d);
    vec2 at = vPoint / vHalf; // -1 to 1 across the piece

    if (vStyle.z > 3.5) {
      color *= 1.0 + 0.22 * (at.y - at.x) * 0.5;
    } else if (vStyle.z > 2.5) {
      // Light catching the glass: a soft diagonal band.
      float band = at.x * 0.45 + at.y;
      alpha *= smoothstep(0.1, 1.3, band) * 0.09 + smoothstep(0.34, 0.35, band) * 0.025;
    } else if (vStyle.z > 1.5) {
      alpha *= smoothstep(-1.0, 1.0, at.x) * 0.6;
    } else if (vStyle.z > 0.5) {
      vec2 p = vPoint;
      vec3 road = mix(vec3(1.0), vec3(0.10, 0.19, 0.42), uNight);
      float roads = min(segment(p, vec2(-1.6, -0.34), vec2(1.6, 0.1)), segment(p, vec2(-0.55, -1.0), vec2(-0.25, 1.0)));
      roads = min(roads, segment(p, vec2(0.45, -1.0), vec2(0.8, 1.0)));
      roads = min(roads, segment(p, vec2(-1.6, 0.36), vec2(1.6, 0.52)));
      color = mix(color, road, fill(roads - 0.045));
      vec2 a = vec2(-0.95, -0.25), b = vec2(-0.43, -0.18), c = vec2(-0.32, 0.42), e = vec2(0.7, 0.475);
      float route = min(segment(p, a, b), min(segment(p, b, c), segment(p, c, e)));
      color = mix(color, vec3(1.0, 0.46, 0.03), fill(route - 0.032));
      color = mix(color, vec3(1.0), fill(length(p - a) - 0.085));
      color = mix(color, vec3(0.03, 0.22, 0.9), fill(length(p - a) - 0.055));
      float ping = fract(uTime * 0.5);
      color = mix(color, vec3(1.0, 0.46, 0.03), fill(length(p - e) - 0.07 - ping * 0.16) * (1.0 - ping) * 0.5);
      color = mix(color, vec3(1.0, 0.46, 0.03), fill(length(p - e) - 0.085));
      color = mix(color, vec3(1.0), fill(length(p - e) - 0.035));
    }

    gl_FragColor = vec4(color, alpha * vAlpha);
    #include <colorspace_fragment>
  }
`
