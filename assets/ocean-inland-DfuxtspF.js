import{bV as x,a9 as a,bW as c,bX as w}from"./session-5_0ovRM9.js";import{S as i}from"./storm-shade-DioNFsBH.js";import{C as r}from"./night-sky-BBvNXfcW.js";import{v as y,V as f,l as b,D as k}from"./three.core-CYXtygng.js";const l=18,p=12,d=4,h=e=>`
  a = (${e.calm} + ${e.storm} * state.b * state.b)
      * (0.65 + 0.35 * dot(vec2(${e.x.toFixed(2)}, ${e.z.toFixed(2)}), state.rg * 2.0 - 1.0));
  d = vec2(${e.x.toFixed(2)}, ${e.z.toFixed(2)});
  phase = ${e.k} * dot(d, p) - ${e.speed} * elapsed + ${e.phase.toFixed(2)};
`,z=a.map(e=>`
  ${h(e)}
  displacement += vec3(d.x * ${c} * cos(phase), sin(phase), d.y * ${c} * cos(phase)) * a;
`).join(""),m=`
  vec3 gerstner(vec2 p, vec4 state) {
    vec3 displacement = vec3(0.0);
    float a, phase;
    vec2 d;
    ${z}
    return displacement;
  }
`,W=a.map(e=>`
    ${h(e)}
    curvature = a * ${e.k*e.k};
    height += a * sin(phase);
    peak += a;
    convexity += curvature * sin(phase);
    maxConvexity += curvature;
    slope += d * a * ${e.k} * cos(phase);
`).join(""),S=`
#ifdef INLAND
  varying vec2 waterFlow;
  varying vec4 cascade;
  uniform vec2 current;
  uniform float useFlowUV;
  varying vec3 waterTint;
  varying float inland;
#endif
  uniform float elapsed, weatherBlend;
  uniform sampler2D weatherA, weatherB;
  uniform vec4 weatherMap;
  varying vec3 vWorld;
  varying vec4 vWeather;
  varying float vWindFoam;
  varying vec2 vWavePosition;

  ${m}

  void main() {
    vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
    vec2 p = vec2(vWorld.x, -vWorld.z);
#ifdef INLAND
    // Read the mesh flow before the weather lookup takes the name uv.
    waterFlow = mix(current, uv, useFlowUV);
    cascade = vec4(0.);
    // Home river cross sections and spray share the inland water batch.
    if (waterFlow.y >= 10.) {
      // UV.y is 10 + foam on a slope, 12 + foam in a plunge
      // pool, 20 + height on the spray rising from it.
      float intensity = mod(waterFlow.y, 10.);
      cascade = vec4(waterFlow.x, mod(intensity, 2.), floor(waterFlow.y / 10.), step(2., intensity));
      waterFlow = vec2(0., -.2 - 3.8 * cascade.y);
      if (cascade.z > 1.5) {
        float gust = sin(elapsed * 1.3 + position.z * .37);
        vWorld.xy += vec2(2.4 * gust, 1.6 * gust) * cascade.y;
      }
    }
#endif
    vec2 uv = (p - weatherMap.xy) * weatherMap.z + weatherMap.w;
    uv.x = clamp(uv.x, weatherMap.w, 1.0 - weatherMap.w) * 0.5;
    vWeather = mix(texture2D(weatherA, uv), texture2D(weatherB, uv), weatherBlend);
    uv.x += 0.5;
    vWindFoam = mix(texture2D(weatherA, uv).r, texture2D(weatherB, uv).r, weatherBlend);
    vec2 q = p;
    for (int i = 0; i < ${x}; ++i) q = p - gerstner(q, vWeather).xz;
    vWavePosition = q;
    // The expanding outer mesh cannot resolve crests. Retain their light only.
    float height = gerstner(q, vWeather).y * (1.0 - smoothstep(55.0, 195.0, length(vWorld.xz - cameraPosition.xz)));
#ifdef INLAND
    waterTint = color;
    inland = smoothstep(0.0, 0.53, vWorld.y);
    // Coming down to the sea, the river rides on its waves. They never break through it in patches.
    vWorld.y = mix(height, max(vWorld.y, height), inland) + 0.1 * smoothstep(0.0, 0.25, inland) * (1.0 - smoothstep(0.6, 1.0, inland));
#else
    vWorld.y += height;
#endif
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
  }
`,F=`
  uniform vec3 nightSea;
  uniform float moonlight, moonIllum;
  // The weather shared with the sky: closed cover, falling rain and the colour of the grey air.
  uniform vec4 uAir;
  uniform vec3 uAirHaze, uWet;
  vec3 greySea(vec3 color, float mirror) {
    float value = dot(color, vec3(0.2126, 0.7152, 0.0722));
    vec3 slate = mix(vec3(value), color, 0.30) * vec3(0.72, 0.86, 0.90);
    return mix(color, mix(slate, uAirHaze * 0.74, mirror), uAir.x * 0.94);
  }

  vec3 moonlitWater(vec3 color) {
    float brightness = dot(color, vec3(0.2126, 0.7152, 0.0722));
    return nightSea * (0.66 + 1.35 * sqrt(max(0.0, brightness))) + color * vec3(0.08, 0.21, 0.31);
  }
`,D=`
  float hash(vec2 point) {
    vec3 p = fract(vec3(point.xyx) * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float noise(vec2 p) {
    vec2 cell = floor(p);
    vec2 f = fract(p);
    f *= f * (3.0 - 2.0 * f);
    return mix(mix(hash(cell), hash(cell + vec2(1, 0)), f.x),
               mix(hash(cell + vec2(0, 1)), hash(cell + vec2(1, 1)), f.x), f.y);
  }
`,A=`
  uniform int oceanFrontCount;
  uniform vec4 oceanFrontCenter[${i}], oceanFrontAxis[${i}];
  float stormFootprint(vec2 point) {
    if (oceanFrontCount == 0) return 1.0;
    float strength = 0.0;
    for (int i = 0; i < ${i}; i++) {
      if (i >= oceanFrontCount) break;
      vec4 center = oceanFrontCenter[i], axis = oceanFrontAxis[i];
      vec2 delta = point - center.xy;
      vec2 local = vec2(dot(delta, axis.xy), dot(delta, vec2(-axis.y, axis.x))) * axis.zw;
      strength = max(strength, (1.0 - smoothstep(0.42, 1.0, length(local))) * center.z);
    }
    return strength;
  }
`,v=e=>`
  ${w}
#ifdef INLAND
  varying vec3 waterTint;
  varying float inland;
  varying vec2 waterFlow;
  varying vec4 cascade;
  uniform float roughness;
  uniform vec4 clearPool;
#endif
  uniform float elapsed, daylight, golden, evening;
  uniform vec3 sky, sun, moon;
  uniform vec3 constellations[${r}];
  uniform float drownedCalm;
  uniform float traced[${r}];
  ${F}
  uniform sampler2D nearShore, farShore;
  uniform vec4 nearMap, farMap;
  uniform int contactCount, schoolCount, splashCount;
  uniform vec4 contacts[${l}], schools[${p}], splashes[${d}];
  uniform float headings[${l}];
  uniform vec4 wake;
  uniform vec4 plankton;
  uniform vec4 whaleWash;
  uniform vec2 wakeDirection;
  uniform vec2 wingWake;
  uniform vec4 primaries;
  uniform vec2 primaryHeights;
  varying vec3 vWorld;
#ifndef INLAND
  uniform vec4 launchWash;
#endif
  varying vec4 vWeather;
  varying float vWindFoam;
#ifdef INLAND
  const bool stormSea = false, seaReflections = true;
#else
  uniform bool stormSea, seaReflections;
#endif
  varying vec2 vWavePosition;
  ${m}

  ${D}

  vec3 shore(vec2 p, sampler2D tex, vec4 mapping) {
    vec2 uv = (p - mapping.xy) * mapping.z + mapping.w;
    vec2 nearestEdge = min(uv, 1.0 - uv);
    float blend = smoothstep(0.0, 0.07, min(nearestEdge.x, nearestEdge.y));
    vec3 encoded = texture2D(tex, uv).rgb;
    return mix(vec3(-24.0, 24.0, 0.0), vec3(encoded.rg * 32.0 + vec2(-24.0, -8.0), encoded.b), blend);
  }

  float line(float dist, float width) {
    float edge = min(fwidth(dist) * 0.75, width);
    return 1.0 - smoothstep(max(0.0, width - edge), width + edge + 0.001, abs(dist));
  }

  float filteredSin(float phase) {
    return sin(phase) * (1.0 - smoothstep(0.70, 3.0, fwidth(phase)));
  }

  vec3 noiseSlope(vec2 p) {
    vec2 cell = floor(p), f = fract(p);
    vec2 curve = f * f * (3.0 - 2.0 * f);
    vec2 derivative = 6.0 * f * (1.0 - f);
    float a = hash(cell), b = hash(cell + vec2(1.0, 0.0));
    float c = hash(cell + vec2(0.0, 1.0)), d = hash(cell + vec2(1.0, 1.0));
    return vec3(
      derivative.x * mix(b - a, d - c, curve.y),
      derivative.y * mix(c - a, d - b, curve.x),
      mix(mix(a, b, curve.x), mix(c, d, curve.x), curve.y)
    );
  }

  vec4 wavePacket(vec2 p, vec2 dx, vec2 dy, vec2 id, vec2 wind, float gust) {
    float angle = mix(-0.55, 1.11, hash(id + vec2(17.0, 45.0)));
    vec2 heading = vec2(cos(angle), sin(angle));
    vec2 across = vec2(-heading.y, heading.x);
    float waveNumber = mix(0.98, 2.56, hash(id + vec2(91.0, 10.0)));
    float speed = sqrt(9.81 * waveNumber);
    float phase = dot(p, heading) * waveNumber - elapsed * speed + 6.2832 * hash(id);
    float footprint = (abs(dot(dx, heading)) + abs(dot(dy, heading))) * waveNumber;
    float visible = 1.0 - smoothstep(0.9, 3.0, footprint);
    float fineVisible = 1.0 - smoothstep(0.42, 1.5, footprint);
    float side = dot(p, across);
    float tooth = cos(phase * 2.11 + side * 0.64 + elapsed * 1.11);
    float face = cos(phase) + 0.32 * cos(2.0 * phase + 0.55);
    float bend = smoothstep(0.07, 0.43 + footprint * 0.12, face);
    float lightFace = (0.60 * face + 0.40 * (bend * 2.0 - 1.0)) * visible;
    float crest = smoothstep(0.72, 0.994, sin(phase)) * visible;
    float breaks = cos(side * 1.56 + 2.2 * sin(phase * 0.28) + 1.3 * sin(side * 0.65 - phase * 0.47));
    float fragments = smoothstep(-0.36, 0.63, breaks);
    float alignment = 0.83 + 0.17 * dot(heading, wind);
    vec2 slope = heading * (0.072 * face * visible + 0.039 * tooth * fineVisible)
      + across * (0.020 * tooth * fineVisible);
    return vec4(slope * alignment * gust * mix(0.55, 1.0, fragments), lightFace * mix(0.38, 1.0, fragments), crest * fragments);
  }

  vec4 surfaceRipples(vec2 p, vec2 wind, float gust) {
    // Neighboring wave packets have distinct periods and bearings. The triangular weights meet
    // continuously at the cell boundary and keep the strongest wave direction local.
    vec2 skew = vec2(p.x - p.y * 0.5773503, p.y * 1.1547005) * 0.087;
    vec2 cell = floor(skew), f = fract(skew);
    float upper = step(1.0, f.x + f.y);
    vec3 weights = mix(vec3(1.0 - f.x - f.y, f.x, f.y), vec3(f.x + f.y - 1.0, 1.0 - f.y, 1.0 - f.x), upper);
    weights = weights * weights * (3.0 - 2.0 * weights);
    vec2 dx = dFdx(p), dy = dFdy(p);
    vec4 a = wavePacket(p, dx, dy, cell + vec2(upper), wind, gust);
    vec4 b = wavePacket(p, dx, dy, cell + vec2(1.0, 0.0), wind, gust);
    vec4 c = wavePacket(p, dx, dy, cell + vec2(0.0, 1.0), wind, gust);
    return (a * weights.x + b * weights.y + c * weights.z) / (weights.x + weights.y + weights.z);
  }

  // The difference between the two nearest cells picks out the borders of the foam bubbles.
  float cellBorder(vec2 p) {
    vec2 cell = floor(p);
    vec2 local = fract(p);
    float nearest = 8.0;
    float nextNearest = 8.0;
    for (int z = -1; z <= 1; ++z) {
      for (int x = -1; x <= 1; ++x) {
        vec2 neighbor = vec2(float(x), float(z));
        vec2 id = cell + neighbor;
        vec2 point = neighbor + 0.12 + 0.76 * vec2(hash(id), hash(id + vec2(37.1, 19.7))) - local;
        float d = dot(point, point);
        nextNearest = min(nextNearest, max(nearest, d));
        nearest = min(nearest, d);
      }
    }
    return nextNearest - nearest;
  }

  float crestFoam(vec2 p, vec2 direction, float phase, float strength) {
    vec2 axes = vec2(dot(p, direction), dot(p, vec2(-direction.y, direction.x)));
    float foamGroup = noise(axes * vec2(0.13, 0.072) + vec2(-elapsed * 0.18, 0.0));
    float fray = noise(axes * vec2(1.08, 0.30) + vec2(-elapsed * 0.31, 0.3));
    float crest = filteredSin(phase + 0.41 + (foamGroup - 0.5) * 1.2 + (fray - 0.5) * 0.62);
    float leadingEdge = smoothstep(0.72, 0.96, crest * .56 + foamGroup * .44);
    return leadingEdge * smoothstep(0.35, 0.76, fray) * strength;
  }

${A}
  vec4 stormSurface(vec2 p, vec4 state) {
    float a, phase, curvature;
    float height = 0.0, peak = 0.0, convexity = 0.0, maxConvexity = 0.0;
    vec2 d, slope = vec2(0.0);
    ${W}
    return vec4(slope, height / max(peak, 0.001), convexity / max(maxConvexity, 0.001));
  }

  // Independently oriented scales break up the clumps along each physical crest.
  const mat2 foamTurn = mat2(0.80, 0.60, -0.60, 0.80);
  const mat2 laceTurn = mat2(0.91, -0.42, 0.42, 0.91);

  vec2 stormCaps(vec2 p, vec4 surface, vec2 wind, float force, float pixel) {
    vec2 drift = p - wind * elapsed * 0.91;
    vec2 warp = vec2(noise(foamTurn * drift * 0.29), noise(laceTurn * drift * 0.23 + 13.0));
    vec2 windNormal = vec2(-wind.y, wind.x);
    vec2 windSpace = vec2(dot(drift, wind), dot(drift, windNormal));
    float groups = noise(foamTurn * (windSpace * vec2(0.36, 0.23)) + warp * 1.38);
    float clumps = smoothstep(mix(0.55, 0.40, force), 0.71, groups);
    vec3 froth = noiseSlope(laceTurn * (windSpace * vec2(.64, 3.8)) + warp * 1.65);
    float strands = froth.z;
    float fine = 1.0 - smoothstep(0.15, 0.75, pixel);
    // Let steepness bias the chance of breaking, without tracing every
    // intersection of the four periodic wave trains in white.
    float crest = smoothstep(.08, .74, surface.z * .65 + surface.w * .18 + warp.x * .38);
    float face = dot(surface.xy, wind);
    float breaker = crest * (.24 + .76 * clumps) - .24 * face;
    float coverage = smoothstep(.34, .68, breaker + .53 * (strands - .5) * fine);
    // A dense curling lip breaks down into threaded spindrift in the lee.
    float lip = (1. - smoothstep(.025,.135,abs(face + .08 + .08 * (warp.y - .5))))
      * smoothstep(.52,.84,breaker);
    float bubbles = smoothstep(.43, .73, strands);
    float thickness = mix(.26, .035 + .51 * bubbles, fine);
    float light = clamp(.58 - face * .68 + .34 * lip + fine * (.23 * froth.x - .21 * froth.y), .0, 1.);
    float resolve = 1.0 - smoothstep(0.58, 2.3, pixel);
    return vec2(coverage * mix(thickness, .97, lip * (.52 + .48 * bubbles)) * force * resolve, light);
  }

  vec4 stormRipples(vec2 p, vec2 wind, float pixel) {
    vec2 bend = vec2(noise(foamTurn * p * 0.31), noise(laceTurn * p * 0.38 + 9.0));
    vec2 first = normalize(vec2(0.88, 0.48) + wind * 0.18);
    vec2 second = laceTurn * first;
    float a = 3.65 * dot(p, first) + 10.0 * bend.x - elapsed * 5.3;
    float b = 6.75 * dot(p, second) + 12.0 * bend.y - elapsed * 8.9;
    float coarse = 1.0 - smoothstep(0.18, 0.63, pixel);
    float fine = 1.0 - smoothstep(0.09, 0.34, pixel);
    float fineFold = cos(b) * fine;
    float fold = cos(a) * 0.68 + fineFold * 0.32;
    float flecks = smoothstep(0.32, 0.69, noise(laceTurn * p * 0.86 + bend * 2.3));
    float lightFace = fold * coarse * (0.13 + 0.46 * flecks);
    float edges = smoothstep(0.44, 0.86, fold) * coarse * flecks * 0.62;
    vec2 slope = first * fold * coarse * (0.025 + 0.050 * flecks) + second * fineFold * (0.014 + 0.023 * flecks);
    return vec4(slope, lightFace, edges);
  }

  void main() {
    vec2 p = vec2(vWorld.x, -vWorld.z);
    vec2 dx = dFdx(p), dy = dFdy(p);
    float pixel = max(length(dx), length(dy));
    vec3 view = normalize(cameraPosition - vWorld) * vec3(1.0, 1.0, -1.0);
    float distanceToEye = length(cameraPosition - vWorld);
    float distanceFade = 1.0 - smoothstep(270.0, 1900.0, distanceToEye);
    float swell = vWeather.b;
    float shade = vWeather.a;
    vec2 wind = vWeather.rg * 2.0 - 1.0;
    vec2 nearUV = (p - nearMap.xy) * nearMap.z + nearMap.w;
    vec2 nearEdge = min(nearUV, 1.0 - nearUV);
    vec3 shoreData = mix(shore(p, farShore, farMap), shore(p, nearShore, nearMap),
      smoothstep(0.07, 0.18, min(nearEdge.x, nearEdge.y)));
    float shelter = 0.0;
    vec2 flow = vec2(0.0);
#ifdef INLAND
    shelter = inland;
    flow = waterFlow * inland;
    shoreData = mix(shoreData, vec3(-5.2, 24.0, 0.0), inland);
#endif
    // The atlas can lag a tile swap and interpolates across narrow channels.
    // Only the depth buffer knows where terrain actually covers this sheet.
    float depth = max(0.0, -shoreData.x);

    float detail = 1.0 - smoothstep(0.6, 3.8, pixel);
    vec2 moving = p;
#ifdef INLAND
    // Two short, overlapping advections avoid stretching a bend in the
    // channel indefinitely or reversing the river when the phase resets.
    float travel = fract(elapsed * .18);
    moving -= flow * travel * 5.55;
#endif
    float warp = mix(0.5, noise(moving * 0.12 - wind * elapsed * 0.052), detail);
    float drift = noise(p * 0.009 + vec2(0.006, -0.004) * elapsed);
    float packet = noise(p * 0.024 + vec2(drift * 2.5, -elapsed * 0.013));
    float farView = smoothstep(95.0, 540.0, distanceToEye);
    vec2 primaryDir = vec2(${a[0].x.toFixed(2)}, ${a[0].z.toFixed(2)});
    vec2 crossDir = vec2(${a[1].x.toFixed(2)}, ${a[1].z.toFixed(2)});
    float primary = dot(p, primaryDir) * ${a[0].k} - elapsed * ${a[0].speed} + ${a[0].phase.toFixed(2)};
    float crossing = dot(p, crossDir) * ${a[1].k} - elapsed * ${a[1].speed} + ${a[1].phase.toFixed(2)};
    // Break the long parallel crest lines into local groups from the air.
    // Keep the near-field shading locked to the displaced mesh.
    float aerial = smoothstep(25.0, 100.0, cameraPosition.y) * (1.0 - shelter);
    primary += mix(2.6 * aerial, 5.0, farView) * (packet - 0.5)
      + aerial * (warp - 0.5) * 1.3;
    crossing += farView * (drift - 0.5) * 6.0;
    float broad = (filteredSin(primary) * 0.68 + filteredSin(crossing) * 0.32) * (1.0 - 0.85 * farView);
    float grain = mix(packet, noise(moving * 0.34 - wind * elapsed * 0.14), detail);
#ifdef INLAND
    vec2 other = p - flow * fract(travel + .5) * 5.55;
    float blend = abs(travel * 2.0 - 1.0);
    grain = mix(grain, mix(packet, noise(other * 0.34 - wind * elapsed * 0.14), detail), blend);
    warp = mix(warp, mix(0.5, noise(other * 0.12 - wind * elapsed * 0.052), detail), blend);
    moving = p;
#endif
    vec2 warped = moving + vec2(warp * 1.65 + grain * 0.62, drift * 2.30 + broad * 0.75);
    // Bend both axes before sampling the packet and facet grids. Otherwise
    // the unwarped cross-axis lines read as a weave from above.
    warped += aerial * vec2((packet - 0.5) * 4.0, (warp - 0.5) * 2.8 + (grain - 0.5) * 0.83);
    vec4 ripples = surfaceRipples(warped, wind, 0.79 + 0.52 * swell);
    float ripple = ripples.z;
    float waveEdges = ripples.w * smoothstep(0.32, 0.69, grain * 0.69 + warp * 0.31);
    vec2 facetAxis = vec2(0.90, 0.44);
    vec2 facetAcross = vec2(-0.44, 0.90);
    vec2 facetSpace = vec2(dot(warped, facetAxis), dot(warped, facetAcross));
    vec3 facets = noiseSlope(facetSpace * vec2(1.10, 0.59) - vec2(elapsed * 1.97, elapsed * 0.26));
    float facetVisibility = 1.0 - smoothstep(0.46, 1.50, pixel);
    vec2 slope = (primaryDir * filteredSin(primary + 1.5708) * (0.035 + 0.119 * swell * swell)
      + crossDir * filteredSin(crossing + 1.5708) * (0.028 + 0.118 * swell * swell)) * distanceFade;
    float footprint = stormSea ? stormFootprint(p) : 0.0;
    float closeDetail = 1.0 - smoothstep(145.0, 345.0, distanceToEye);
    float stormDetail = footprint * closeDetail;
    vec4 surface = vec4(0.0);
    if (stormDetail > 0.0) {
      // Refine the interpolated inverse Gerstner position before evaluating the crest.
      vec2 phasePosition = p - gerstner(vWavePosition, vWeather).xz;
      surface = stormSurface(phasePosition, vWeather);
      vec4 rough = stormRipples(p, wind, pixel);
      broad = mix(broad, surface.z, stormDetail);
      ripples = mix(ripples, rough, stormDetail);
      ripple = ripples.z;
      waveEdges = ripples.w;
      facetVisibility *= 1.0 - stormDetail;
    }
    if (stormSea) slope = mix(slope, surface.xy, stormDetail);
    slope *= (1.0 - farView * 0.79) * (1.0 - shelter);
    slope += ripples.xy;
    slope += (facetAxis * facets.x * 0.065 + facetAcross * facets.y * 0.040) * facetVisibility;
#ifdef INLAND
    slope *= mix(1.0, roughness, inland);
#endif
    vec3 normal = normalize(vec3(-slope.x, 1.0, -slope.y));
    float facing = max(dot(normal, view), 0.0);
    float fresnel = pow(1.0 - facing, 4.2);

    vec3 bed = mix(vec3(0.68, 0.57, 0.39), vec3(0.78, 0.69, 0.50), warp * 0.72 + drift * 0.28);
    vec2 rippleAxis = vec2(0.88, 0.47);
    float ridgeWarp = noise(p * 0.065 + vec2(wind.y, -wind.x) * elapsed * 0.012);
    float ripplePhase = dot(p, rippleAxis) * 1.85 + (ridgeWarp - 0.5) * 1.25 + drift * 0.18;
    float sandRidges = sin(ripplePhase) * 0.026;
    bed *= 1.0 + sandRidges * (1.0 - smoothstep(0.0, 20.0, depth));
    bed = mix(bed, bed * vec3(0.30, 0.80, 0.88), 1.0 - exp(-depth * 0.45));
    vec3 shelf = vec3(0.007, 0.30, 0.37);
    vec3 channel = vec3(0.005, 0.179, 0.345);
    vec3 deep = mix(vec3(0.004, 0.074, 0.218), vec3(0.011, 0.112, 0.293), drift);
    vec3 color = mix(bed, shelf, smoothstep(0.2, 6.0, depth));
    color = mix(color, channel, smoothstep(3.0, 15.0, depth));
    color = mix(color, deep, smoothstep(12.0, 24.0, depth));
#ifdef INLAND
    color = mix(color, waterTint, inland * 0.82);
#endif
    float bands = smoothstep(-0.68, 0.77, broad);
    float faceLight = ripple * (0.56 + 0.44 * warp);
    float facetLight = smoothstep(-0.08, 0.44, facets.x) * smoothstep(0.38, 0.73, facets.z) * facetVisibility;
    color *= (0.88 + 0.24 * bands) * (1.0 + (0.16 + 0.11 * swell) * faceLight);
    color += vec3(0.013, 0.072, 0.108) * max(waveEdges * 0.62, facetLight * 0.72) * distanceFade;
    float cloudShade = smoothstep(0.14, 0.86, shade) * (1.0 - 0.88 * uAir.x);
    color = mix(color * vec3(0.94, 0.70, 0.61), color, cloudShade);
    if (seaReflections) {
      vec3 reflectedSky = mix(vec3(0.031, 0.104, 0.216), vec3(0.048, 0.190, 0.445), cloudShade);
      reflectedSky = mix(reflectedSky, sky * vec3(0.35, 0.55, 0.85), 0.23);
      color = mix(color, reflectedSky, fresnel * (0.31 + 0.13 * clamp(faceLight, -0.5, 0.5)));
    }

    vec2 shoreGradient = dFdx(shoreData.y) * vec2(dy.y, -dy.x)
      + dFdy(shoreData.y) * vec2(-dx.y, dx.x);
    shoreGradient *= sign(dx.x * dy.y - dx.y * dy.x);
    vec2 outward = shoreGradient / max(length(shoreGradient), 0.00001);
    float onshore = -dot(outward, wind);
    float exposure = clamp(0.36 + onshore * 0.39 + swell * 0.47, 0.04, 1.0);

    float beach = 0.0;
    if (shoreData.y < 20.0 || depth < 20.0) {
      vec2 causticP = p * 0.38 + vec2(warp * 1.2, drift * 1.6) + vec2(elapsed * 0.025, -elapsed * 0.019);
      float netA = sin(causticP.x * 1.65 + sin(causticP.y * 1.05) * 0.68);
      float netB = sin(causticP.y * 1.48 + sin(causticP.x * 0.94) * 0.62);
      float caustic = detail * (1.0 - smoothstep(0.12, 0.43, abs(netA * netB))) * exp(-depth * 0.105);
      color += vec3(0.029, 0.038, 0.023) * caustic * (0.44 + 0.56 * cloudShade) * (1.0 - smoothstep(15.0, 21.0, depth));

      vec2 shorePoint = p - shoreData.y * outward;
      float breaking = noise(shorePoint * 0.14 + vec2(0.08 * elapsed, 1.5 * drift));
      float tangle = noise(p * 0.69 + vec2(-0.13 * elapsed, 0.22 * elapsed));
      float runupPhase = elapsed * ${a[0].speed} - dot(shorePoint, primaryDir) * ${a[0].k};
      float pulse = sin(runupPhase + 2.9 * drift);
      float runup = shoreData.y - (0.77 + 1.05 * exposure) - pulse * (0.53 + 0.70 * exposure);
      runup += (tangle - 0.5) * 0.58 + (warp - 0.5) * 1.16;
      float groups = smoothstep(mix(0.43, 0.27, exposure), 0.68, breaking);
      float edgeWidth = 0.13 + exposure * 0.19 + tangle * 0.13;
      float leading = 1.0 - smoothstep(edgeWidth, edgeWidth + min(0.28, pixel * 0.35), abs(runup));
      float backwash = smoothstep(-1.9 - exposure, -0.22, runup) * (1.0 - smoothstep(-0.12, 0.66, runup));
      float slack = smoothstep(-0.77, 0.50, pulse);
      float washTexture = 0.25 + 0.75 * tangle;
      beach = groups * (leading * (0.35 + 0.57 * tangle) + backwash * washTexture * (0.55 + slack * 0.34));

      float second = runup - (1.3 + exposure * 2.0) + 0.32 * sin(elapsed * 2.11 + 8.0 * warp);
      float secondLip = 1.0 - smoothstep(0.12 + exposure * 0.18, 0.37 + min(0.23, pixel * 0.3), abs(second));
      float secondWash = smoothstep(-1.6, -0.20, second) * (1.0 - smoothstep(0.0, 0.42, second));
      beach += (secondLip * (0.28 + tangle * 0.48) + secondWash * washTexture * 0.62)
        * smoothstep(0.35, 0.76, breaking * 0.73 + (1.0 - tangle) * 0.27) * (0.34 + 0.61 * exposure);
      // A broken front travels shoreward and leaves a thinning wake.
      float toBeach = mix(depth * 2.7, shoreData.y, smoothstep(0.0, 1.0, shoreData.y) *
        (1.0 - smoothstep(12.0, 22.0, shoreData.y)));
      float cycle = fract(toBeach / 10.0 + elapsed * 0.155 + breaking * 0.12);
      float comb = smoothstep(0.68, 0.98, cycle) + 1.0 - smoothstep(0.0, 0.08, cycle);
      float shoal = smoothstep(0.0, 1.8, toBeach) * (1.0 - smoothstep(4.0, 12.0, toBeach));
      beach += comb * shoal * (0.32 + 0.68 * exposure) * smoothstep(0.18, 0.62, tangle + breaking * 0.33);
      beach *= smoothstep(-0.45, 0.22, vWorld.y - shoreData.x);
    }
    float windy = smoothstep(0.10, 0.76, vWindFoam);
    float breaking = crestFoam(p, primaryDir, primary + (packet - .5) * 2.7, 1.);
    float caps = breaking * (0.08 + 0.88 * windy);
    caps *= mix(1.0, smoothstep(0.35, 0.69, warp * 0.6 + grain * 0.4), aerial * (1.0 - windy));
    caps *= mix(0.38, 1.0, smoothstep(-0.04, 0.39, vWorld.y)) * distanceFade;
    float sprayGroups = smoothstep(mix(0.71, 0.50, windy), 0.83, noise(p * 0.13 - wind * elapsed * 0.27));
    caps += waveEdges * sprayGroups * windy * 0.51 * distanceFade;
    vec2 roughCaps = vec2(0.0);
    if (stormDetail > 0.0) {
      roughCaps = stormCaps(p, surface, wind, windy, pixel);
      caps = mix(caps, roughCaps.x, stormDetail);
    }
    float stormBreaker = max(caps, breaking * distanceFade * (.48 + .52 * grain));
    if (cameraPosition.y < vWorld.y) stormBreaker = 0.;
    float contactWash = 0.0;
    if (shoreData.z > 0.025) {
      float lip = smoothstep(0.16, 0.66, shoreData.z);
      float breaks = smoothstep(0.30, 0.68, grain * 0.38 + facets.z * 0.42 + warp * 0.20);
      float spray = smoothstep(0.53, 0.83, facets.z) * smoothstep(0.09, 0.53, shoreData.z);
      contactWash = lip * (0.31 + 0.75 * breaks) * (0.68 + 0.32 * bands) + 0.19 * spray;
    }
    float foam = max(max(beach, caps), contactWash);
#ifdef INLAND
    if (cascade.z > .5) {
      // Height and northing both decrease downstream. Keep strands attached
      // to the bend even where the sheet turns nearly vertical.
      float run = (p.y + vWorld.y) * .15 + elapsed * 2.05;
      float crossStream = cascade.x + warp * .8 + grain * .32;
      float strands = noise(vec2(crossStream * .72, run));
      float silk = noise(vec2(crossStream * 3.8, run * 2.3)) * detail;
      float froth = smoothstep(.31, .87, strands + .36 * silk);
      float whiteness = cascade.y * mix(.18 + .78 * froth, .74 + .20 * strands, farView);
      // Break into smaller rolling patches on impact. Feather the tail
      // unevenly across the deep water instead of ending on a straight line.
      if (cascade.w > 0.) {
        float churn = noise(p * .61 + vec2(grain * 1.8, elapsed * 1.8));
        float lace = smoothstep(.26, .71, churn * .56 + grain * .44);
        whiteness = mix(whiteness, .55 + .44 * lace, cascade.w);
        whiteness += (lace - .5) * 1.15 * cascade.w * (1. - cascade.w);
      }
      foam = max(foam, whiteness);
      if (cascade.z > 1.5) foam = 1.;
    }
#endif
#ifndef INLAND
    if (launchWash.z > 0. && launchWash.z < 13.) {
      vec2 local = (p - launchWash.xy) * vec2(1., -1.);
      float aft = launchWash.w - local.y;
      float age = min(launchWash.z, max(0., (aft + 68.) / 31.));
      float side = abs(local.x);
      float churn = noise(vec2(side - age * 6., local.y) * .19 + warp);
      float reach = length(vec2(max(0., side - 15.), max(0., abs(aft) - 62.)));
      float flecks = smoothstep(.42, .69, .58 * churn + .42 * grain);
      foam = max(foam, flecks * (1. - smoothstep(.18, 1., reach / (7. + age * 5.)))
        * smoothstep(-8., 4., local.y) * (1. - smoothstep(8., 13., launchWash.z)));
    }
#endif
    if (whaleWash.w > 0.0) {
      float r = length(p - whaleWash.xy) + (grain - .5) * 2.4;
      float lip = 1.0 - smoothstep(.16, 1.4, abs(r - whaleWash.z));
      float froth = (1.0 - smoothstep(.55, 1.0, r / whaleWash.z)) * smoothstep(.32, .76, grain);
      foam = max(foam, whaleWash.w * (lip * (.42 + .58 * warp) + froth));
    }

    for (int i = 0; i < ${l}; ++i) {
      if (i >= contactCount) break;
      vec4 contact = contacts[i];
      vec2 offset = p - contact.xy;
      if (max(abs(offset.x), abs(offset.y)) > max(contact.z, contact.w) + 3.0) continue;
      vec2 direction = vec2(sin(headings[i]), cos(headings[i]));
      vec2 hull = vec2(dot(offset, vec2(direction.y, -direction.x)), dot(offset, direction));
      float ring = (length(hull / contact.zw) - 1.0) * min(contact.z, contact.w);
      foam = max(foam, line(ring - 0.35 + (warp - 0.46) * 1.15, 0.46) * (0.57 + 0.41 * warp));
    }

    float rings = 0.0;
    for (int i = 0; i < ${p}; ++i) {
      if (i >= schoolCount) break;
      vec4 school = schools[i];
      float radius = length(p - school.xy);
      if (radius > school.z) continue;
      float ring = sin(radius * 4.2 - elapsed * 5.8 + school.w);
      rings = max(rings, smoothstep(0.78, 0.97, ring) * (1.0 - smoothstep(school.z * 0.24, school.z, radius)));
    }
    for (int i = 0; i < ${d}; ++i) {
      if (i >= splashCount) break;
      vec4 splash = splashes[i];
      float age = elapsed - splash.z;
      float radius = length(p - splash.xy);
      if (radius > 16.0 || age < 0.0) continue;
      float ring = radius - age * 4.6 + (warp - 0.5) * age * 0.95;
      float circle = max(line(ring, 0.32), line(ring + 1.25, 0.22) * smoothstep(0.3, 0.55, age));
      foam = max(foam, circle * (1.0 - smoothstep(0.25, 2.6, age)) * splash.w);
    }
    float cut = 0.0;
    if (wake.w > 0.0) {
      vec2 offset = p - wake.xy;
      float aft = -dot(offset, wakeDirection);
      float lateral = dot(offset, vec2(wakeDirection.y, -wakeDirection.x));
      float across = abs(lateral);
      float churn = noise(p * 4.7 - wind * elapsed * 1.3);
      if (wingWake.x > .5) {
        vec2 trail = p - (lateral < 0.0 ? primaries.xy : primaries.zw);
        // The wing spans different wave heights. Join the first few
        // centimetres of the stroke to the feather along the viewing ray.
        float tipY = lateral < 0.0 ? primaryHeights.x : primaryHeights.y;
        float gap = clamp(tipY - vWorld.y, 0., .12);
        trail += view.xz * (gap / max(.24, view.y)) * (1. - smoothstep(.1, .9, dot(trail, trail)));
        float back = -dot(trail, wakeDirection);
        float spread = smoothstep(0.0, 1.9, back);
        float outwards = sign(lateral) * dot(trail, vec2(wakeDirection.y, -wakeDirection.x));
        float ridge = outwards - .14 * back + (churn - .5) * .19 * spread;
        float width = .009 + spread * (.015 + .059 * churn);
        float rim = 1.0 - smoothstep(width, width + .008, abs(ridge));
        float lace = smoothstep(.46, .55, churn + .29 * sin(back * 28.0 + 5.0 * churn));
        cut = rim * mix(1.0, lace, spread) * step(-.01, back) * (1.0 - smoothstep(1.5, wake.z, back))
          * wake.w * (1.0 - max(0.0, -sign(lateral) * wingWake.y));
      } else {
        float crest = across - .28 - .21 * aft + (churn - .5) * .19;
        float edge = 1.0 - smoothstep(0.0, 0.12 + 0.22 * churn, abs(crest));
        foam = max(foam, edge * smoothstep(0.0, 0.48, aft) * (1.0 - smoothstep(0.5, wake.z, aft))
          * smoothstep(0.18, 0.8, churn) * wake.w);
      }
    }
    color = mix(color, vec3(0.64, 0.91, 0.88), rings * 0.53);
    vec3 foamLight = mix(vec3(0.39, 0.61, 0.76), vec3(0.95, 0.99, 1.0), cloudShade);
    foamLight *= mix(vec3(1.), mix(vec3(.32,.54,.67), vec3(1.32,1.30,1.23), roughCaps.y),
      stormDetail * smoothstep(.01,.20,roughCaps.x));
    color = mix(color, foamLight, min(0.96, foam));
    color = mix(color, vec3(1.42, 1.51, 1.48), cut);

    float sunAxis = dot(normalize(-view.xz + vec2(1e-6)), normalize(sun.xz));
    if (evening > 0.0) {
      float reflectedHeight = abs(view.y - sun.y);
      float path = smoothstep(0.95, 0.999, sunAxis) * (1.0 - smoothstep(0.018, 0.22, reflectedHeight));
      // At grazing angles a pixel may span several metres of water.
      // Filter the distant wavelets in angular space along the sun path.
      float cuts = noise(vec2(dot(view.xz, vec2(-sun.z,sun.x)) * 66., view.y * 295. - elapsed * .68) + grain);
      color += vec3(1.0, 0.47, 0.066) * path * (.12 + .64 * smoothstep(.43,.82,cuts)) * evening * cloudShade * daylight;
    }
    if (seaReflections && sunAxis > .948 && daylight > 0.) {
      vec3 halfAngle = normalize(sun + view);
      float spec = max(0.0, dot(halfAngle, normal));
      float lane = smoothstep(0.948, 0.9996, sunAxis);
      float glaze = pow(spec, 48.0) * (0.030 + 0.08 * golden);
      // Short bright strokes across the reflection. Average unresolved
      // strokes into a soft path instead of magnifying distant noise.
      vec2 axis = normalize(sun.xz + vec2(1e-6));
      vec2 glintUV = vec2(dot(p, vec2(-axis.y, axis.x)), dot(p, axis));
      float shimmer = noise(glintUV * vec2(.58, 3.1) + vec2(grain, elapsed * .92 + warp * 1.6));
      float resolved = 1.0 - smoothstep(.12, .72, pixel);
      float flashes = mix(.14, smoothstep(.56,.82,shimmer),resolved);
      float glitter = pow(spec, mix(150., 330., resolved)) * flashes * (2.1 + 6.5 * golden) * mix(.26, 1., detail);
      vec3 highlight = mix(vec3(0.64, 0.83, 0.99), vec3(1.0, 0.58, 0.14), golden);
      color += highlight * (glaze + glitter) * lane * cloudShade * daylight;
    }
    vec3 horizon = mix(vec3(0.024, 0.145, 0.38), sky * vec3(0.44, 0.70, 1.0), 0.31 + 0.12 * golden);
    horizon *= mix(vec3(0.72, 0.73, 0.75), vec3(1.0), cloudShade);
    float haze = 1.0 - exp(-distanceToEye * mix(0.00030, 0.00015, cloudShade));
    if (stormSea) {
      // Keep the distant shelf colour as the surface detail drops out offshore.
      horizon = mix(horizon, mix(shelf, channel, smoothstep(3.0, 9.0, depth)) * 0.80,
        footprint * (1.0 - smoothstep(7.0, 17.0, depth)));
      haze = mix(haze, max(haze, smoothstep(430.0, 2300.0, distanceToEye)), footprint * 0.6);
    }
    float rim = smoothstep(3800.0, 20000.0, distanceToEye) * 0.29;
    color = mix(color, mix(horizon, sky * vec3(0.72, 0.87, 1.0), rim), haze);
    color *= mix(vec3(0.12, 0.13, 0.11), vec3(1.0), daylight);
    if (moonlight > 0.0) {
      vec3 nightHorizon = mix(nightSea, sky, rim);
      color = mix(color, mix(moonlitWater(color), nightHorizon, haze), moonlight);
      vec3 lunarHalf = normalize(moon + view);
      float spec = max(0.0, dot(lunarHalf, normal));
      float nightBreaks = smoothstep(0.30, 0.68, grain * 0.38 + facets.z * 0.42 + warp * 0.20);
      float glint = (0.012 * pow(spec, 16.0) + 0.27 * pow(spec, 160.0) * nightBreaks * mix(0.16, 1.0, detail)) * moonIllum + 0.004 * nightBreaks * detail;
      // Far off the waves are smaller than a pixel. Together they still mirror the moon, all the way to the horizon.
      float unresolved = 1.0 - detail;
      glint += pow(max(0.0, lunarHalf.y), 26.0) * unresolved * (0.05 + 0.24 * fresnel) * (0.35 + 0.65 * nightBreaks) * moonIllum;
      color += glint * cloudShade * moonlight * (1.0 - haze * 0.2) * vec3(0.54, 0.78, 1.0);
      // The drowned constellations: each figure's stars reflect as soft broken glints, only on calm clear nights.
      if (drownedCalm * moonlight > 0.0) {
        float drowned = 0.0;
        for (int c = 0; c < ${r}; c++) {
          float starSpec = max(0.0, dot(normalize(constellations[c] + view), normal));
          drowned += 0.006 * pow(starSpec, 64.0) + 0.14 * pow(starSpec, 420.0) * nightBreaks * detail;
          drowned += 2.8 * traced[c] * pow(starSpec, 225.0) * nightBreaks;
        }
        color += drowned * drownedCalm * cloudShade * moonlight * (1.0 - haze) * vec3(0.78, 0.86, 1.0);
      }
      // Only the waterline wash draws a shore; wave crests stay dark at night.
      float shoreFoam = max(beach, contactWash);
      float nightFoam = smoothstep(0.12, 0.55, shoreFoam) * moonlight;
      color = mix(color, vec3(0.075, 0.095, 0.13), nightFoam * 0.66);
    }
    if (uAir.x > 0.0) color = greySea(color, 0.10 + 0.62 * fresnel + 0.10 * faceLight);
    if (uWet.y > 0.02 && distanceToEye < 110.0) {
      // Every drop leaves a ring, two sizes of them, out of step.
      float drops = 0.0;
      for (int i = 0; i < 2; i++) {
        vec2 q = p * (i == 0 ? 1.15 : 2.1) + float(i) * 7.7;
        vec2 cell = floor(q);
        float age = fract(elapsed * 1.25 + hash(cell));
        vec2 jitter = 0.24 * (vec2(hash(cell + 3.1), hash(cell + 8.7)) - 0.5);
        float ring = abs(length(fract(q) - 0.5 - jitter) - 0.36 * age);
        drops += (1.0 - smoothstep(0.0, 0.05 + pixel, ring)) * (1.0 - age) * step(0.35, hash(cell + floor(elapsed * 1.25 + hash(cell))));
      }
      color += uAirHaze * drops * uWet.y * 0.42 * (1.0 - smoothstep(35.0, 110.0, distanceToEye));
    }
    // A valley observer sees the face of the falls from below the lip.
    if (cameraPosition.y < vWorld.y
#ifdef INLAND
        && (cascade.z < .5 || (cascade.z < 1.5 && !gl_FrontFacing && distanceToEye < 180.))
#endif
    ) {
      float ceilingWarp = noise(p * 0.11 + vec2(elapsed * 0.014, -elapsed * 0.009));
      float ceilingPatches = noise(p * 0.23 + vec2(ceilingWarp * 1.8, -ceilingWarp * 1.2));
      float surfaceFade = 1.0 - smoothstep(70.0, 220.0, distanceToEye);
      float skyOpenings = smoothstep(0.41, 0.65, ceilingPatches) * surfaceFade;
      vec2 streakPoint = vec2(p.x * 0.22 + p.y * 0.12 + sin(p.y * 0.09 + elapsed * 0.16) * 0.9,
        p.y * 0.20 - p.x * 0.07 + sin(p.x * 0.12 - elapsed * 0.11) * 0.8);
      float streakField = noise(streakPoint + vec2(ceilingWarp * 1.9, -ceilingWarp * 1.5));
      float causticStreaks = smoothstep(0.78, 0.96, streakField) * (0.30 + 0.38 * ceilingWarp) * surfaceFade;
      vec3 ceiling = mix(vec3(0.025, 0.29, 0.38), sky * vec3(0.92, 0.99, 1.08), skyOpenings * 0.96);
      ceiling += vec3(0.34, 0.72, 0.75) * causticStreaks * 0.58;
      vec2 ceilingOffset = p - vec2(cameraPosition.x, -cameraPosition.z);
      float shafts = 0.0;
      for (int i = 0; i < 6; i++) {
        float n = float(i);
        float drift = sin(elapsed * 0.055 + n * 1.7) * 0.24;
        float center = (n - 2.5) * 1.25 + ceilingOffset.y * 0.12 + drift;
        float shaft = exp(-pow((ceilingOffset.x - center) / 0.82, 2.0));
        shafts += shaft;
      }
      shafts *= exp(-length(ceilingOffset) * 0.014) * exp(min(0.0, cameraPosition.y) * 0.075);
      ceiling += vec3(0.56, 0.82, 0.9) * shafts * (0.34 + skyOpenings * 0.48);
      float ceilingHaze = smoothstep(80.0, 240.0, distanceToEye);
      color = mix(ceiling, vec3(0.048, 0.456, 0.552), ceilingHaze * 0.86);
    }
    float opacity = 1.0;
#ifdef INLAND
    ${e}
    // Still, clear water over something worth seeing: center and inverse radii.
    if (clearPool.z > 0.0 && cameraPosition.y > vWorld.y)
      opacity -= 0.52 * (1.0 - smoothstep(0.65, 1.1, length((p - clearPool.xy) * clearPool.zw))) * (1.0 - foam);
#endif
    if (plankton.w > 0. && cameraPosition.y > vWorld.y) {
      float planktonPatch = noise(p*.036 + elapsed*.026);
      float glitter = noise(p*1.35 - wind*elapsed*.45);
      float shoal = smoothstep(.49,.86,planktonPatch) * smoothstep(.31,.8,glitter);
      float pulse = .68+.32*sin(elapsed*1.8+p.x*.18+p.y*.23);
      vec2 offset = p-plankton.xy;
      float aft = -dot(offset,wakeDirection);
      float side = abs(dot(offset,vec2(wakeDirection.y,-wakeDirection.x)));
      float skim = 1.-smoothstep(.5,2.,abs(plankton.z-vWorld.y));
      // Two tip vortices and a much shorter kick from the feet. Advect
      // the points in sea space so the gull leaves the light behind.
      float trail = 0.;
      if (skim>0. && aft>-.55 && aft<10. && side<3.5) {
        float age = max(0.,aft);
        float phase = age*4.8-elapsed*3.1+glitter*3.;
        float curl = side-.82-.115*age-(.04+.045*age)*sin(phase);
        float tips = 1.-smoothstep(.012,.13+.06*age,abs(curl));
        float feet = (1.-smoothstep(.015,.15,abs(side-.085)))*(1.-smoothstep(.3,2.4,age));
        vec2 drift = p+vec2(.07*cos(phase),.05*sin(phase))-wind*elapsed*.09;
        float flecks = noise(drift*19.);
        float sparks = smoothstep(.57,.84,flecks);
        float eddy = noise(drift*5.7);
        float fire = .055 + smoothstep(.35,.8,eddy)*.38 + sparks*3.6;
        float touch = exp(-age*3.)*(tips+feet);
        trail = skim*smoothstep(-.48,.04,aft)*(1.-smoothstep(.1,9.9,age))
          *(touch*2.7 + fire*(tips+feet+.16*exp(-abs(curl)*3.)));
      }
      float surf = max(foam,max(rings*.84,max(beach,contactWash)*1.23));
      float glow = surf*(.45+1.6*glitter)+shoal*pulse*.28+trail;
      color += vec3(.015,.87,1.24)*glow + vec3(.18,.95,.52)*glow*glow;
    }
    gl_FragColor = vec4(color * (1.0 - gullShadowAt(p)), opacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,V=v(""),N=v(`
    if (cascade.z > 1.5) {
      vec2 plume = vec2(cascade.x, cascade.y);
      float billow = noise(plume * 3.5 - vec2(.23, .79) * elapsed);
      billow = .66 * billow + .34 * noise(plume * 8. + vec2(billow, -elapsed * 1.33));
      float radius = length(vec2(plume.x, plume.y - .15));
      opacity = (1. - smoothstep(.24, 1., radius + .41 * (billow - .5)))
        * (1. - smoothstep(.76, 1., max(abs(plume.x), plume.y)))
        * (.30 + .54 * billow);
      if (opacity < .025) discard;
    }
`),T=new WeakMap;function B(e,g=!1,t){const s=new y({defines:{INLAND:1},vertexColors:!0,side:k,transparent:!!t,vertexShader:S,fragmentShader:N,uniforms:{current:{value:new b(e.flow.x,e.flow.z)},clearPool:{value:t?new f(t.x,t.z,1/t.rx,1/t.rz):new f},useFlowUV:{value:Number(g)},roughness:{value:e.look?.roughness??1}}});let n;return s.onBeforeRender=($,u)=>{const o=T.get(u);o&&o!==n&&(Object.assign(s.uniforms,o),n=o)},s}export{l as M,S as a,T as b,d as c,p as d,B as i,F as n,V as o,A as s,D as w};
