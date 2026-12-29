const e=8,t=16,a=`
uniform vec3 uMoon, uMoonSun;
uniform float uMoonIllum;
uniform float uStarPixelAngle;
uniform float uSkyTime;
uniform highp sampler2D uConstStar;
uniform vec4 uConstHead[8];
uniform float uConstLines[8];
uniform float uAurora;
uniform float uCorona;
uniform vec3 uAuroraDir;
uniform float uMeteors;

vec3 nightGradient(float height) {
  float airglow = exp(-max(height, 0.0) * 1.8);
  // Linear equivalents of the navy zenith and slate-blue horizon in the night palette.
  return mix(vec3(0.004, 0.007, 0.019), vec3(0.021, 0.034, 0.069), airglow);
}

vec3 starHash(vec3 cell) {
  cell = fract(cell * vec3(0.1031, 0.1030, 0.0973));
  cell += dot(cell, cell.yxz + 33.33);
  return fract((cell.xxy + cell.yxx) * cell.zyx);
}

// Equi-angular faces: each grid cell covers about the same patch of sky, so stars spread evenly.
vec3 starField(vec3 ray, float grid, float seconds) {
  vec3 axis = abs(ray);
  vec3 face;
  if (axis.x >= max(axis.y, axis.z)) face = vec3(ray.zy / axis.x, sign(ray.x));
  else if (axis.y >= axis.z) face = vec3(ray.xz / axis.y, 3.0 + sign(ray.y));
  else face = vec3(ray.xy / axis.z, 6.0 + sign(ray.z));
  vec2 field = (atan(face.xy) * 0.63662 + 0.5) * grid;
  vec3 random = starHash(vec3(floor(field), face.z));
  vec2 offset = fract(field) - mix(vec2(0.29), vec2(0.71), random.xy);
  float brightness = clamp((random.z - 0.65) / 0.35, 0.0, 1.0);
  // Project the offset onto the tangent plane to keep stars round across cube faces.
  vec3 faceRay = vec3(face.xy, 1.0);
  float projected = dot(offset, face.xy) / length(faceRay);
  float distanceToStar = sqrt(max(0.0, dot(offset, offset) - projected * projected)) / length(faceRay);
  float size = mix(0.019, 0.060, brightness * brightness);
#ifndef DETAILED_NIGHT_SKY
  size *= 0.90;
#endif
  float pixel = min(0.12, uStarPixelAngle * grid * 0.5);
  float point = 1.0 - smoothstep(max(0.0, size - pixel * 0.25), size + pixel * 0.55, distanceToStar);
  float intensity = point * brightness * brightness * (0.16 + 0.86 * brightness * brightness);
  float extinction = smoothstep(0.012, 0.19, ray.y);
#ifdef DETAILED_NIGHT_SKY
  float twinkle = sin(seconds * mix(3.0, 7.0, random.x) + random.y * 47.0);
  intensity *= 1.0 + 0.30 * twinkle * (1.0 - smoothstep(0.08, 0.35, ray.y));
  vec3 tint = mix(vec3(1.0, 0.81, 0.65), vec3(0.68, 0.82, 1.0), random.y);
  return tint * intensity * extinction;
#else
  return vec3(0.71, 0.78, 0.92) * intensity * extinction;
#endif
}

float galacticDust(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = smoothstep(vec2(0.0), vec2(1.0), fract(p));
  float a = starHash(vec3(cell, 7.0)).x;
  float b = starHash(vec3(cell + vec2(1.0, 0.0), 7.0)).x;
  float c = starHash(vec3(cell + vec2(0.0, 1.0), 7.0)).x;
  float d = starHash(vec3(cell + 1.0, 7.0)).x;
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

#ifdef DETAILED_NIGHT_SKY
vec3 milkyWay(vec3 ray) {
  float latitude = dot(ray, vec3(0.73, 0.53, 0.43));
  vec2 region = vec2(dot(ray, vec3(0.51, 0.0, -0.86)), dot(ray, vec3(-0.46, 0.85, -0.27)));
  float broad = galacticDust(region * 9.0);
  float fine = galacticDust(region * 29.0 + 3.0);
  float band = 1.0 - smoothstep(0.025, 0.22 + 0.07 * broad, abs(latitude + 0.025 * (fine - 0.5)));
  float rift = smoothstep(0.009, 0.05, abs(latitude + 0.032 * (broad - 0.5)));
  return vec3(0.012, 0.014, 0.022) * band * (0.25 + 0.75 * rift) * (0.25 + 0.52 * broad + 0.23 * fine)
    * smoothstep(0.04, 0.28, ray.y);
}
#endif

// Constellation points are in gnomonic coordinates about each constellation's centre, where great circles are straight.
vec3 constellationGlow(vec3 ray) {
  vec3 light = vec3(0.0);
  for (int c = 0; c < 8; c++) {
    vec4 head = uConstHead[c];
    if (dot(ray, head.xyz) < head.w) continue;
    vec3 q = ray / dot(ray, head.xyz) - head.xyz;
    float stars = 0.0;
    float lines = 0.0;
    vec3 previous = vec3(0.0);
    float linked = 0.0;
    for (int i = 0; i < 16; i++) {
      vec4 s = texelFetch(uConstStar, ivec2(i, c), 0);
      if (s.w == 0.0) break;
      vec3 p = s.xyz / dot(s.xyz, head.xyz) - head.xyz;
      vec3 toStar = q - p;
      stars = max(stars, exp(-dot(toStar, toStar) * 52000.0));
      if (linked > 0.0) {
        vec3 ab = p - previous;
        float t = clamp(dot(q - previous, ab) / dot(ab, ab), 0.0, 1.0);
        vec3 r = q - previous - ab * t;
        lines = max(lines, exp(-dot(r, r) * 90000.0));
      }
      previous = p;
      linked = s.w - 1.0;
    }
    float drawn = smoothstep(0.0, 1.0, uConstLines[c]);
    light += vec3(0.80, 0.86, 1.0) * (lines * 0.16 * drawn + stars * 0.5);
  }
  return light * smoothstep(0.012, 0.19, ray.y);
}

vec3 auroraGlow(vec3 ray) {
  if (uAurora <= 0.0 || ray.y < 0.10 || ray.y > 0.90) return vec3(0.0);
  float azimuth = atan(ray.x, -ray.z);
  float bearing = dot(normalize(ray.xz), uAuroraDir.xz);
  float reach = 0.12 + 0.88 * smoothstep(-0.2, 1.0, bearing);
  float folds = 0.5 + 0.5 * sin(azimuth * 9.0 + 1.7 * sin(azimuth * 4.0 - uSkyTime * 0.21) + uSkyTime * 0.13);
  // Noise on a ring around the viewer: no seam at due south, and rays run radially up the sky.
  vec2 ring = vec2(cos(azimuth), sin(azimuth)) * (5.0 + 3.0 * ray.y + 0.7*sin(uSkyTime*.19));
  float rays = 0.6 * galacticDust(ring) + 0.4 * galacticDust(ring * 2.3 + 7.0);
  float streaks = smoothstep(0.25, 0.75, rays);
  float height = smoothstep(0.10, 0.30, ray.y) * (1.0 - smoothstep(0.50, 0.90, ray.y));
  float curtain = height * folds * folds * (0.25 + 0.75 * streaks) * mix(reach,1.,uCorona);
  float hem = 1.0 - smoothstep(0.12, 0.34, ray.y);
  float fringe = (1.-smoothstep(0.20, 0.55, folds)) * 0.55 + hem * 0.9 + smoothstep(0.55, 0.90, ray.y) * 0.2;
  vec3 colour = mix(vec3(0.20, 1.0, 0.55), vec3(0.62, 0.36, 1.0), clamp(fringe, 0.0, 1.0));
  // A scalloped lower edge sweeps up from the horizon over the ice.
  // Integer harmonics meet at the south seam.
  float wave = sin(3.0*azimuth + 1.3*sin(5.0*azimuth + uSkyTime*.28) - uSkyTime*.37);
  float edge = .19 + .065*wave + .055*folds + .12*uCorona;
  float above = ray.y - edge;
  float pleats = .5 + .5*sin(azimuth*96.0 + 8.0*wave + 4.0*ray.y + uSkyTime);
  float silk = smoothstep(-.024,.012,above) * exp(-max(above,0.)*7.0)
    * (.28 + .42*streaks + .30*pleats) * (1.-smoothstep(.65,.9,ray.y));
  vec3 rim = mix(vec3(.78,.24,.64),vec3(.09,.95,.66),smoothstep(-.01,.035,above));
  float spread = mix(reach,1.,uCorona);
  return uAurora * (colour * curtain * .55 + rim * silk * spread * (.38 + uCorona));
}

vec3 meteorStreaks(vec3 ray) {
  if (uMeteors <= 0.0 || ray.y < 0.05) return vec3(0.0);
  float slot = floor(uSkyTime / 3.0);
  float light = 0.0;
  for (int k = 0; k < 2; k++) {
    float id = slot - float(k);
    vec3 h = starHash(vec3(id, 3.0, 17.0));
    float age = uSkyTime - (id * 3.0 + h.x * 2.2);
    if (age < 0.0 || age > 1.0) continue;
    float azimuth = h.y * 6.2832;
    float altitude = 0.25 + 0.5 * h.z;
    vec3 centre = vec3(cos(altitude) * cos(azimuth), sin(altitude), cos(altitude) * sin(azimuth));
    if (dot(ray, centre) < 0.3) continue;
    vec3 tangent = normalize(cross(centre, normalize(vec3(h.z - 0.5, 0.2, h.x - 0.5))));
    vec3 head = normalize(centre + tangent * 0.5 * age);
    vec3 tail = normalize(centre + tangent * 0.5 * max(age - 0.18, 0.0));
    vec3 q = ray / dot(ray, centre) - centre;
    vec3 a = head / dot(head, centre) - centre;
    vec3 b = tail / dot(tail, centre) - centre;
    vec3 ab = a - b;
    float t = clamp(dot(q - b, ab) / dot(ab, ab), 0.0, 1.0);
    vec3 r = q - b - ab * t;
    light += exp(-dot(r, r) * 300000.0) * t * t * (1.0 - 0.6 * age);
  }
  return vec3(1.0, 0.96, 0.85) * light * uMeteors * 1.1;
}

float moonDisc(float lunarDistance) {
  return 1.0 - smoothstep(0.023, 0.026, lunarDistance);
}

vec3 nightStars(vec3 ray, float grid, float seconds) {
  if (ray.y <= 0.012) return vec3(0.0);
  vec3 starlight = starField(ray, grid, seconds);
#ifdef DETAILED_NIGHT_SKY
  starlight += milkyWay(ray);
#endif
  starlight += constellationGlow(ray) + auroraGlow(ray) + meteorStreaks(ray);
  return starlight * (1.0 - moonDisc(length(ray - uMoon)));
}

vec3 moonGlow(vec3 ray) {
  vec3 offset = ray - uMoon;
  float lunarDistance = length(offset);
  float disc = moonDisc(lunarDistance);
  vec3 across = normalize(cross(vec3(0.0, 1.0, 0.0), uMoon));
  vec3 upward = cross(uMoon, across);
  // The disc as a sphere facing the viewer (z), lit from uMoonSun: its terminator is where the normal turns from the sun.
  vec2 planar = vec2(dot(offset, across), dot(offset, upward)) / 0.025;
  vec3 normal = vec3(planar, sqrt(max(0.0, 1.0 - dot(planar, planar))));
  vec3 toSun = vec3(dot(uMoonSun, across), dot(uMoonSun, upward), -dot(uMoonSun, uMoon));
  float lit = smoothstep(-0.05, 0.05, dot(normal, toSun));
  vec3 litColour = mix(vec3(0.95, 0.87, 0.69), vec3(2.4, 2.2, 1.8), lit);
  float halo = (0.076 * exp(-lunarDistance * 36.0) + 0.018 * exp(-lunarDistance * 11.0)) * (0.35 + 0.65 * uMoonIllum);
  return disc * mix(vec3(0.035, 0.04, 0.06), litColour, lit) + halo * vec3(0.73, 0.83, 1.0);
}
`;export{e as C,t as a,a as n};
