import{g as ve,f as k,h as ue,i as Z,l as xe,b as ge,c as we,e as ye,j as T,k as K,n as Y,o as Me,O as be,S as ze,p as Se}from"./session-DFj-5yQO.js";import{S as R}from"./storm-shade-qfqqFiqj.js";import{av as j,g as ke,V as A,C as G,a as W,ak as L,D as U,an as ie,cA as F,al as ne,am as Fe,cy as We,dl as Ce,a3 as Pe,c7 as q,cW as Ae,cj as Q,cm as re,cX as Re,cL as Ee,M as De,ck as Te,P as $e}from"./three.core-DSvoxMT2.js";import{c as J}from"./storm-cloud-BthPacAZ.js";import"./table-DHI8VQN9.js";import"./saves-DVCwV3p0.js";import"./index-uvnA34-L.js";import"./three-renderer-BLoKYU91.js";import"./settings-BUR2F6sa.js";import"./credits-page-Dl8Y2MQs.js";import"./modules-CEtJ1ko1.js";const E=18,H=12,B=4,ce=s=>`
  a = (${s.calm} + ${s.storm} * state.b * state.b)
      * (0.65 + 0.35 * dot(vec2(${s.x.toFixed(2)}, ${s.z.toFixed(2)}), state.rg * 2.0 - 1.0));
  d = vec2(${s.x.toFixed(2)}, ${s.z.toFixed(2)});
  phase = ${s.k} * dot(d, p) - ${s.speed} * elapsed + ${s.phase.toFixed(2)};
`,Oe=k.map(s=>`
  ${ce(s)}
  displacement += vec3(d.x * ${Z} * cos(phase), sin(phase), d.y * ${Z} * cos(phase)) * a;
`).join(""),le=`
  vec3 gerstner(vec2 p, vec4 state) {
    vec3 displacement = vec3(0.0);
    float a, phase;
    vec2 d;
    ${Oe}
    return displacement;
  }
`,_e=k.map(s=>`
    ${ce(s)}
    curvature = a * ${s.k*s.k};
    height += a * sin(phase);
    peak += a;
    convexity += curvature * sin(phase);
    maxConvexity += curvature;
    slope += d * a * ${s.k} * cos(phase);
`).join(""),Ie=`
  uniform float elapsed, weatherBlend;
  uniform sampler2D weatherA, weatherB;
  uniform vec4 weatherMap;
  varying vec3 vWorld;
  varying vec4 vWeather;
  varying float vWindFoam;
#ifdef STORM_SEA
  varying vec2 vWavePosition;
#endif

  ${le}

  void main() {
    vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
    vec2 p = vec2(vWorld.x, -vWorld.z);
    vec2 uv = (p - weatherMap.xy) * weatherMap.z + weatherMap.w;
    uv.x = clamp(uv.x, weatherMap.w, 1.0 - weatherMap.w) * 0.5;
    vWeather = mix(texture2D(weatherA, uv), texture2D(weatherB, uv), weatherBlend);
    uv.x += 0.5;
    vWindFoam = mix(texture2D(weatherA, uv).r, texture2D(weatherB, uv).r, weatherBlend);
    vec2 q = p;
    for (int i = 0; i < ${ue}; ++i) q = p - gerstner(q, vWeather).xz;
#ifdef STORM_SEA
    vWavePosition = q;
#endif
    vWorld.y += gerstner(q, vWeather).y;
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
  }
`,he=`
  uniform vec3 nightSea;
  uniform float moonlight;

  vec3 moonlitWater(vec3 color) {
    float brightness = dot(color, vec3(0.2126, 0.7152, 0.0722));
    return nightSea * (0.48 + 0.52 * sqrt(brightness));
  }
`,fe=`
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
`,Be=`
  ${ve}
  uniform float elapsed, daylight, golden, evening;
  uniform vec3 sky, sun, moon;
  ${he}
  uniform sampler2D nearShore, farShore;
  uniform vec4 nearMap, farMap;
  uniform int contactCount, schoolCount, splashCount;
  uniform vec4 contacts[${E}], schools[${H}], splashes[${B}];
  uniform float headings[${E}];
  uniform vec4 wake;
  uniform vec2 wakeDirection;
  varying vec3 vWorld;
  varying vec4 vWeather;
  varying float vWindFoam;
#ifdef STORM_SEA
  varying vec2 vWavePosition;

  ${le}
#endif

  ${fe}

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
    float crest = filteredSin(phase + 0.41 + (foamGroup - 0.5) * 0.75 + (fray - 0.5) * 0.34);
    float leadingEdge = smoothstep(0.89, 0.995, crest + (foamGroup - 0.65) * 0.21);
    return leadingEdge * smoothstep(0.51, 0.73, foamGroup) * mix(0.46, 1.0, fray) * strength;
  }

#ifdef STORM_SEA
  uniform int oceanFrontCount;
  uniform vec4 oceanFrontCenter[${R}], oceanFrontAxis[${R}];
  float stormFootprint(vec2 point) {
    if (oceanFrontCount == 0) return 1.0;
    float strength = 0.0;
    for (int i = 0; i < ${R}; i++) {
      if (i >= oceanFrontCount) break;
      vec4 center = oceanFrontCenter[i], axis = oceanFrontAxis[i];
      vec2 delta = point - center.xy;
      vec2 local = vec2(dot(delta, axis.xy), dot(delta, vec2(-axis.y, axis.x))) * axis.zw;
      strength = max(strength, (1.0 - smoothstep(0.42, 1.0, length(local))) * center.z);
    }
    return strength;
  }
  vec4 stormSurface(vec2 p, vec4 state) {
    float a, phase, curvature;
    float height = 0.0, peak = 0.0, convexity = 0.0, maxConvexity = 0.0;
    vec2 d, slope = vec2(0.0);
    ${_e}
    return vec4(slope, height / max(peak, 0.001), convexity / max(maxConvexity, 0.001));
  }

  // Independently oriented scales break up the clumps along each physical crest.
  const mat2 foamTurn = mat2(0.80, 0.60, -0.60, 0.80);
  const mat2 laceTurn = mat2(0.91, -0.42, 0.42, 0.91);

  float stormCaps(vec2 p, vec4 surface, vec2 wind, float force, float pixel) {
    float crest = smoothstep(0.37, 0.71, surface.z) * smoothstep(0.08, 0.52, surface.w);
    vec2 drift = p - wind * elapsed * 0.91;
    vec2 warp = vec2(noise(foamTurn * drift * 0.29), noise(laceTurn * drift * 0.23 + 13.0));
    vec2 windNormal = vec2(-wind.y, wind.x);
    vec2 windSpace = vec2(dot(drift, wind), dot(drift, windNormal));
    float groups = noise(foamTurn * (windSpace * vec2(0.36, 0.23)) + warp * 1.38);
    float clumps = smoothstep(mix(0.55, 0.40, force), 0.71, groups);
    float strands = noise(laceTurn * drift * 1.81 + warp * 3.7);
    float lace = 1.0 - smoothstep(0.032, 0.16, abs(strands - 0.52));
    float fine = 1.0 - smoothstep(0.10, 0.52, pixel);
    float coverage = smoothstep(0.08, 0.66, crest * clumps - (1.0 - lace) * fine * 0.20);
    float resolve = 1.0 - smoothstep(0.58, 2.3, pixel);
    return coverage * mix(0.58, 0.33 + 0.59 * lace, fine) * force * resolve;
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
#endif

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
    float depth = max(0.0, -shoreData.x);

    float warp = noise(p * 0.12 - wind * elapsed * 0.052);
    float drift = noise(p * 0.036 + vec2(0.017, -0.011) * elapsed);
    vec2 primaryDir = vec2(${k[0].x.toFixed(2)}, ${k[0].z.toFixed(2)});
    vec2 crossDir = vec2(${k[1].x.toFixed(2)}, ${k[1].z.toFixed(2)});
    float primary = dot(p, primaryDir) * ${k[0].k} - elapsed * ${k[0].speed} + ${k[0].phase.toFixed(2)};
    float crossing = dot(p, crossDir) * ${k[1].k} - elapsed * ${k[1].speed} + ${k[1].phase.toFixed(2)};
    float broad = filteredSin(primary + warp * 1.2) * 0.68 + filteredSin(crossing + drift * 1.6) * 0.32;
    float grain = noise(p * 0.34 + vec2(0.27, 0.1) - wind * elapsed * 0.14);
    vec2 warped = p + vec2(warp * 1.65 + grain * 0.62, drift * 2.30 + broad * 0.75);
    vec4 ripples = surfaceRipples(warped, wind, 0.79 + 0.52 * swell);
    float ripple = ripples.z;
    float waveEdges = ripples.w * smoothstep(0.32, 0.69, grain * 0.69 + warp * 0.31);
    vec2 facetAxis = vec2(0.90, 0.44);
    vec2 facetAcross = vec2(-0.44, 0.90);
    vec2 facetSpace = vec2(dot(warped, facetAxis), dot(warped, facetAcross));
    vec3 facets = noiseSlope(facetSpace * vec2(1.10, 0.59) - vec2(elapsed * 1.97, elapsed * 0.26));
    float facetVisibility = 1.0 - smoothstep(0.46, 1.50, pixel);
    vec2 slope = (primaryDir * filteredSin(primary + 1.5708) * (0.048 + 0.20 * swell * swell)
      + crossDir * filteredSin(crossing + 1.5708) * (0.033 + 0.11 * swell * swell)) * distanceFade;
#ifdef STORM_SEA
    float footprint = stormFootprint(p);
    float closeDetail = 1.0 - smoothstep(145.0, 345.0, distanceToEye);
    float stormDetail = footprint * closeDetail;
    vec4 surface = vec4(0.0);
    if (stormDetail > 0.0) {
      // Refine the interpolated inverse Gerstner position before evaluating the crest.
      vec2 phasePosition = p - gerstner(vWavePosition, vWeather).xz;
      surface = stormSurface(phasePosition, vWeather);
      vec4 rough = stormRipples(p, wind, pixel);
      broad = oceanFrontCount == 0 ? surface.z * stormDetail : mix(broad, surface.z, stormDetail);
      ripples = oceanFrontCount == 0 ? rough * stormDetail : mix(ripples, rough, stormDetail);
      ripple = ripples.z;
      waveEdges = ripples.w;
      facetVisibility *= oceanFrontCount == 0 ? 0.0 : 1.0 - stormDetail;
    }
    slope = oceanFrontCount == 0 ? surface.xy * stormDetail : mix(slope, surface.xy, stormDetail);
#endif
    slope += ripples.xy;
    slope += (facetAxis * facets.x * 0.065 + facetAcross * facets.y * 0.040) * facetVisibility;
    vec3 normal = normalize(vec3(-slope.x, 1.0, -slope.y));
    float facing = max(dot(normal, view), 0.0);
    float fresnel = pow(1.0 - facing, 4.2);

    vec3 bed = mix(vec3(0.68, 0.57, 0.39), vec3(0.78, 0.69, 0.50), warp * 0.72 + drift * 0.28);
    vec2 rippleAxis = vec2(0.88, 0.47);
    float ridgeWarp = noise(p * 0.065 + vec2(wind.y, -wind.x) * elapsed * 0.012);
    float ripplePhase = dot(p, rippleAxis) * 1.85 + (ridgeWarp - 0.5) * 1.25 + drift * 0.18;
    float sandRidges = sin(ripplePhase) * 0.026;
    bed *= 1.0 + sandRidges * (1.0 - smoothstep(0.0, 20.0, depth));
    vec3 shelf = vec3(0.007, 0.30, 0.37);
    vec3 channel = vec3(0.005, 0.179, 0.345);
    vec3 deep = mix(vec3(0.004, 0.060, 0.235), vec3(0.011, 0.127, 0.355), drift);
    vec3 color = mix(bed, shelf, smoothstep(12.0, 23.0, depth));
    color = mix(color, channel, smoothstep(15.0, 26.0, depth));
    color = mix(color, deep, smoothstep(9.0, 23.0, depth));
    float bands = smoothstep(-0.68, 0.77, broad);
    float faceLight = ripple * (0.56 + 0.44 * warp);
    float facetLight = smoothstep(-0.08, 0.44, facets.x) * smoothstep(0.38, 0.73, facets.z) * facetVisibility;
    color *= (0.78 + 0.36 * bands) * (1.0 + (0.16 + 0.11 * swell) * faceLight);
    color += vec3(0.013, 0.072, 0.108) * max(waveEdges * 0.62, facetLight * 0.72) * distanceFade;
    float cloudShade = smoothstep(0.14, 0.86, shade);
    color = mix(color * vec3(0.94, 0.70, 0.61), color, cloudShade);
#ifndef NO_REFLECTIONS
    vec3 reflectedSky = mix(vec3(0.031, 0.104, 0.216), vec3(0.048, 0.190, 0.445), cloudShade);
    reflectedSky = mix(reflectedSky, sky * vec3(0.35, 0.55, 0.85), 0.23);
    color = mix(color, reflectedSky, fresnel * (0.31 + 0.13 * clamp(faceLight, -0.5, 0.5)));
#endif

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
      float caustic = (1.0 - smoothstep(0.12, 0.43, abs(netA * netB))) * exp(-depth * 0.105);
      color += vec3(0.065, 0.075, 0.045) * caustic * (0.44 + 0.56 * cloudShade) * (1.0 - smoothstep(15.0, 21.0, depth));

      vec2 shorePoint = p - shoreData.y * outward;
      float breaking = noise(shorePoint * 0.14 + vec2(0.08 * elapsed, 1.5 * drift));
      float tangle = noise(p * 0.69 + vec2(-0.13 * elapsed, 0.22 * elapsed));
      float runupPhase = elapsed * ${k[0].speed} - dot(shorePoint, primaryDir) * ${k[0].k};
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
      beach *= smoothstep(-0.45, 0.22, vWorld.y - shoreData.x);
    }
    float windy = smoothstep(0.10, 0.76, vWindFoam);
    float caps = crestFoam(p, primaryDir, primary, 0.08 + 0.99 * windy);
    float betweenCrests = 1.0 - smoothstep(0.45, 0.92, sin(primary + 0.41));
    caps += crestFoam(p, crossDir, crossing, (0.026 + 0.41 * windy) * betweenCrests);
    caps *= mix(0.38, 1.0, smoothstep(-0.04, 0.39, vWorld.y)) * distanceFade;
    float sprayGroups = smoothstep(mix(0.71, 0.50, windy), 0.83, noise(p * 0.13 - wind * elapsed * 0.27));
    caps += waveEdges * sprayGroups * windy * 0.51 * distanceFade;
#ifdef STORM_SEA
    float roughCaps = stormDetail > 0.0 ? stormCaps(p, surface, wind, windy, pixel) : 0.0;
    if (oceanFrontCount == 0) caps = roughCaps * stormDetail;
    else caps = mix(caps, roughCaps, stormDetail);
#endif
    float contactWash = 0.0;
    if (shoreData.z > 0.025) {
      float lip = smoothstep(0.16, 0.66, shoreData.z);
      float breaks = smoothstep(0.30, 0.68, grain * 0.38 + facets.z * 0.42 + warp * 0.20);
      float spray = smoothstep(0.53, 0.83, facets.z) * smoothstep(0.09, 0.53, shoreData.z);
      contactWash = lip * (0.31 + 0.75 * breaks) * (0.68 + 0.32 * bands) + 0.19 * spray;
    }
    float foam = max(max(beach, caps), contactWash);

    for (int i = 0; i < ${E}; ++i) {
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
    for (int i = 0; i < ${H}; ++i) {
      if (i >= schoolCount) break;
      vec4 school = schools[i];
      float radius = length(p - school.xy);
      if (radius > school.z) continue;
      float ring = sin(radius * 4.2 - elapsed * 5.8 + school.w);
      rings = max(rings, smoothstep(0.78, 0.97, ring) * (1.0 - smoothstep(school.z * 0.24, school.z, radius)));
    }
    for (int i = 0; i < ${B}; ++i) {
      if (i >= splashCount) break;
      vec4 splash = splashes[i];
      float age = elapsed - splash.z;
      float radius = length(p - splash.xy);
      if (radius > 16.0 || age < 0.0) continue;
      float ring = radius - age * 4.6 + (warp - 0.5) * age * 0.95;
      float circle = max(line(ring, 0.32), line(ring + 1.25, 0.22) * smoothstep(0.3, 0.55, age));
      foam = max(foam, circle * (1.0 - smoothstep(0.25, 2.6, age)) * splash.w);
    }
    if (wake.w > 0.0) {
      vec2 offset = p - wake.xy;
      float aft = -dot(offset, wakeDirection);
      float across = abs(dot(offset, vec2(wakeDirection.y, -wakeDirection.x)));
      float edge = line(across - 0.22 - 0.23 * aft + (warp - 0.5) * 0.68, 0.24);
      foam = max(foam, edge * smoothstep(-0.3, 0.4, aft) * (1.0 - smoothstep(0.5, wake.z, aft))
        * (0.33 + 0.66 * ripple * ripple) * wake.w);
    }
    color = mix(color, vec3(0.64, 0.91, 0.88), rings * 0.53);
    color = mix(color, mix(vec3(0.39, 0.61, 0.76), vec3(0.95, 0.99, 1.0), cloudShade), min(0.96, foam));

    float sunAxis = dot(normalize(-view.xz + vec2(1e-6)), normalize(sun.xz));
    if (evening > 0.0) {
      float reflectedHeight = abs(view.y - sun.y);
      float path = smoothstep(0.95, 0.999, sunAxis) * (1.0 - smoothstep(0.018, 0.22, reflectedHeight));
      float flicker = smoothstep(0.34, 0.76, bands * 0.49 + grain * 0.22 + waveEdges * 0.43);
      color += vec3(1.0, 0.47, 0.066) * path * (0.12 + 1.30 * flicker) * evening * cloudShade * daylight;
    }
#ifndef NO_REFLECTIONS
    vec3 halfAngle = normalize(sun + view);
    float spec = max(0.0, dot(halfAngle, normal));
    float lane = smoothstep(0.948, 0.9996, sunAxis);
    float glaze = pow(spec, 48.0) * (0.030 + 0.08 * golden);
    float flashes = smoothstep(0.25, 0.72, bands * 0.30 + grain * 0.24 + waveEdges * 0.32 + facets.z * 0.28);
    float glitter = pow(spec, mix(225.0, 230.0, golden)) * flashes * (0.82 + 4.25 * golden);
    vec3 highlight = mix(vec3(0.64, 0.83, 0.99), vec3(1.0, 0.58, 0.14), golden);
    color += highlight * (glaze + glitter) * lane * cloudShade * daylight;
#endif
    vec3 horizon = mix(vec3(0.024, 0.145, 0.38), sky * vec3(0.44, 0.70, 1.0), 0.31 + 0.12 * golden);
    horizon *= mix(vec3(0.72, 0.73, 0.75), vec3(1.0), cloudShade);
    float haze = 1.0 - exp(-distanceToEye * mix(0.00030, 0.00015, cloudShade));
#ifdef STORM_SEA
    // Keep the distant shelf colour as the surface detail drops out offshore.
    horizon = mix(horizon, mix(shelf, channel, smoothstep(3.0, 9.0, depth)) * 0.80,
      footprint * (1.0 - smoothstep(7.0, 17.0, depth)));
    if (oceanFrontCount == 0) haze = max(haze, 1.0 - stormDetail);
#endif
    float rim = smoothstep(3800.0, 20000.0, distanceToEye) * 0.29;
    color = mix(color, mix(horizon, sky * vec3(0.72, 0.87, 1.0), rim), haze);
    color *= mix(vec3(0.12, 0.13, 0.11), vec3(1.0), daylight);
    if (moonlight > 0.0) {
      vec3 nightHorizon = mix(nightSea, sky, rim);
      color = mix(color, mix(moonlitWater(color), nightHorizon, haze), moonlight);
      vec3 lunarHalf = normalize(moon + view);
      float spec = max(0.0, dot(lunarHalf, normal));
      float nightBreaks = smoothstep(0.30, 0.68, grain * 0.38 + facets.z * 0.42 + warp * 0.20);
      float glint = 0.012 * pow(spec, 16.0) + 0.45 * pow(spec, 90.0) * nightBreaks + 0.028 * nightBreaks;
      color += glint * cloudShade * moonlight * (1.0 - haze * 0.2) * vec3(1.0, 0.95, 0.82);
      // Only the waterline wash draws a shore; wave crests stay dark at night.
      float shoreFoam = max(beach, contactWash);
      float nightFoam = smoothstep(0.12, 0.55, shoreFoam) * moonlight;
      color = mix(color, vec3(0.075, 0.095, 0.13), nightFoam * 0.66);
    }
    if (cameraPosition.y < vWorld.y) {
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
    gl_FragColor = vec4(color * (1.0 - gullShadowAt(p)), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,S=40,Ne=144,Ve=3,$=s=>Math.round(255*Math.max(0,Math.min(1,s))),X=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z);function*ee(s,t,e,o){const i=[];for(const a of s)for(const n of a){const r=X(n.position,t);if(r<e){const c=i.findIndex(h=>h.range>r);c>=0?i.splice(c,0,{value:n,range:r}):i.length<o&&i.push({value:n,range:r}),i.length>o&&i.pop()}yield}return i.map(a=>a.value)}function pe(s,t=s){const e=new Uint8Array(t*s*4),o=new Ce(e,t,s);return o.minFilter=o.magFilter=Pe,{data:e,texture:o,size:s,x:1/0,z:1/0,revision:-1/0}}function te(s){return{...pe(s),nextData:new Uint8Array(s*s*4),floor:new Uint8Array(s*s),nextFloor:new Uint8Array(s*s),coast:new Float64Array(s*s),nextCoast:new Float64Array(s*s),foamRevision:-1,refresh:void 0}}function Ge(){const s=pe(S,S*2);for(let t=0;t<S;t++)for(let e=0;e<S;e++)s.data.set([128,128,0,255],(t*S*2+e)*4);return s.texture.needsUpdate=!0,s}function Le(){const s=[0];let t=.85;for(;s[s.length-1]<22e3;){const n=s[s.length-1];s.push(n+t),n>=400?t*=1.36:n>=44&&(t*=1.14)}const e=[...s.slice(1).reverse().map(n=>-n),...s],o=e.length-1,i=new j(1,1,o,o);i.rotateX(-Math.PI/2);const a=i.getAttribute("position");for(let n=0;n<=o;n++)for(let r=0;r<=o;r++)a.setXYZ(n*(o+1)+r,e[r],0,e[n]);return i}const O=s=>Array.from({length:s},()=>new A),de=18;function He(){const s=new ne;s.setAttribute("position",new Fe(new Float32Array(B*de*3),3));const t=new L({transparent:!0,depthWrite:!1,vertexShader:`
      void main() {
        vec4 p = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * p;
        gl_PointSize = clamp(42.0 / -p.z, 1.5, 7.0);
      }
    `,fragmentShader:`
      void main() {
        float opacity = 1.0 - smoothstep(0.23, 0.5, length(gl_PointCoord - 0.5));
        gl_FragColor = vec4(0.74, 0.91, 0.89, 0.85 * opacity);
        #include <colorspace_fragment>
      }
    `}),e=new We(s,t);return e.visible=!1,e.frustumCulled=!1,e}class Ue{detailedGeometry=Le();flatGeometry=new j(44e3,44e3).rotateX(-Math.PI/2);weather=Array.from({length:4},Ge);weatherPair=[this.weather[0],this.weather[1]];weatherRefresh;contactRefresh;weatherSlot=0;near=te(Ne);far=te(208);footprints=new Map;foamBands=new Set;foamRevision=0;source;weatherRevision=-1;shoreRefreshMaxMs=0;splashes=[];lastBird;uniforms={elapsed:{value:0},daylight:{value:1},golden:{value:0},evening:{value:0},sky:{value:new G},sun:{value:new W},moon:{value:new W},moonlight:{value:0},gullShadow:{value:new A},nightSea:{value:new G(xe.night.sea)},weatherA:{value:this.weather[0].texture},weatherB:{value:this.weather[1].texture},weatherMap:{value:new A},weatherBlend:{value:0},nearShore:{value:this.near.texture},nearMap:{value:new A},farShore:{value:this.far.texture},farMap:{value:new A},contacts:{value:O(E)},contactCount:{value:0},headings:{value:new Float32Array(E)},oceanFrontCount:{value:0},oceanFrontCenter:{value:O(R)},oceanFrontAxis:{value:O(R)},schools:{value:O(H)},schoolCount:{value:0},splashes:{value:O(B)},splashCount:{value:0},wake:{value:new A},wakeDirection:{value:new ke}};detailedMaterial=new L({uniforms:this.uniforms,vertexShader:Ie,fragmentShader:Be,side:U});flatMaterial=new L({uniforms:{...this.uniforms,simple:{value:0}},side:U,vertexShader:`
      uniform vec3 sun;
      varying vec3 vWorld;
      varying vec3 vSunPath;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        vec2 toWater = (vWorld.xz - cameraPosition.xz) * vec2(1.0, -1.0);
        float forward = dot(toWater, sun.xz);
        vSunPath = vec3(forward, toWater.x * sun.z - toWater.y * sun.x, forward * sun.y);
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      uniform vec3 sky;
      uniform float daylight, elapsed, simple, evening;
      uniform vec3 moon;
      ${he}
      uniform sampler2D nearShore, farShore;
      uniform vec4 nearMap, farMap;
      varying vec3 vWorld;
      varying vec3 vSunPath;
      varying vec3 vMoonPath;

      ${fe}

      float shoreFloor(sampler2D shore, vec2 uv) {
        vec2 edge = min(uv, 1.0 - uv);
        float blend = smoothstep(0.0, 0.07, min(edge.x, edge.y));
        return -24.0 + texture2D(shore, uv).r * 32.0 * blend;
      }

      void main() {
        vec2 p = vec2(vWorld.x, -vWorld.z);
        vec2 nearUV = (p - nearMap.xy) * nearMap.z + nearMap.w;
        vec2 farUV = (p - farMap.xy) * farMap.z + farMap.w;
        vec2 nearEdge = min(nearUV, 1.0 - nearUV);
        float floorHeight = mix(shoreFloor(farShore, farUV), shoreFloor(nearShore, nearUV),
          smoothstep(0.07, 0.18, min(nearEdge.x, nearEdge.y)));
        if (floorHeight > 0.12) discard;
        float range = length(cameraPosition - vWorld);
        vec3 color = mix(vec3(0.014, 0.074, 0.13), vec3(0.032, 0.29, 0.42), daylight);
        vec3 shallows = mix(vec3(0.045, 0.12, 0.11), vec3(0.23, 0.46, 0.31), daylight);
        color = mix(shallows, color, smoothstep(0.0, 3.5, -floorHeight));
        if (simple > 0.5) {
          float path = 0.0;
          float forward = vSunPath.x;
          float across = abs(vSunPath.y);
          if (evening > 0.0 && forward > 4.0 && across < 0.14 * forward) {
            // The flat sea catches the sun where the reflected ray reaches the eye.
            float eyeHeight = max(0.5, cameraPosition.y);
            float lift = vSunPath.z;
            float reach = smoothstep(0.34 * eyeHeight, 0.79 * eyeHeight, lift)
              * (1.0 - smoothstep(2.1 * eyeHeight, 5.0 * eyeHeight, lift));
            path = reach * (1.0 - smoothstep(0.006 * forward, 0.14 * forward, across)) * evening;
          }
          bool nearWaves = range < 180.0;
          if (nearWaves || path > 0.0) {
            float wave = sin(dot(p, vec2(0.74, 1.1)) + elapsed * 1.4);
            wave *= sin(dot(p, vec2(0.13, -0.61)) - elapsed * 0.8);
            if (nearWaves) {
              color *= 1.0 + wave * 0.13 * (1.0 - smoothstep(32.0, 180.0, range));
              float wash = 1.0 - smoothstep(0.015, 0.095, abs(floorHeight + 0.18 + wave * 0.095));
              color = mix(color, vec3(0.32, 0.37, 0.46), wash * (0.20 + wave * 0.11) * max(daylight, 0.34 * moonlight));
            }
            if (path > 0.0) {
              float glint = mix(smoothstep(0.12, 0.64, wave), 0.16, smoothstep(320.0, 850.0, range));
              color += vec3(0.72, 0.32, 0.050) * path * (0.035 + 0.965 * glint) * daylight;
            }
          }
        }
        float haze = smoothstep(90.0, 4800.0, range) * 0.93;
        if (moonlight > 0.0) {
          color = mix(color, moonlitWater(color), moonlight);
          vec3 moonView = normalize(cameraPosition - vWorld) * vec3(1.0, 1.0, -1.0);
          vec2 slope = vec2(0.0);
          slope += vec2(0.74, 1.1) * cos(dot(p, vec2(0.74, 1.1)) + elapsed * 1.4) * 0.07;
          slope += vec2(0.13, -0.61) * cos(dot(p, vec2(0.13, -0.61)) - elapsed * 0.8) * 0.05;
          slope += vec2(-1.7, 0.9) * cos(dot(p, vec2(-1.7, 0.9)) + elapsed * 2.3) * 0.03;
          vec3 moonNormal = normalize(vec3(-slope.x, 1.0, -slope.y));
          float moonSpec = max(0.0, dot(normalize(moon + moonView), moonNormal));
          float dash = 1.0;
          if (simple > 0.5) {
            dash = smoothstep(0.30, 0.68, 0.5 * noise(p * 0.9 + vec2(-elapsed * 0.5, elapsed * 0.2))
              + 0.5 * noise(p * 0.31 + vec2(elapsed * 0.1, -elapsed * 0.3)));
          }
          float moonGlint = 0.012 * pow(moonSpec, 16.0) + 0.45 * pow(moonSpec, 90.0) * dash;
          color += vec3(1.0, 0.95, 0.82) * moonGlint * moonlight;
        }
        color = mix(color, sky, haze);
        if (cameraPosition.y < vWorld.y) {
          float drift = elapsed * 0.02;
          float warp = noise(p * 0.10 + vec2(drift, -drift * 0.63));
          float patches = noise(p * 0.22 + vec2(warp * 1.65, -warp * 1.15));
          float surfaceFade = 1.0 - smoothstep(70.0, 220.0, length(vWorld.xz - cameraPosition.xz));
          float openings = smoothstep(0.41, 0.65, patches) * surfaceFade;
          vec2 flowPoint = vec2(p.x * 0.22 + p.y * 0.12 + sin(p.y * 0.09 + drift) * 0.9,
            p.y * 0.20 - p.x * 0.07 + sin(p.x * 0.12 - drift * 0.8) * 0.8);
          float ribbons = smoothstep(0.78, 0.96, noise(flowPoint + vec2(warp * 1.9, -warp * 1.5))) * surfaceFade;
          vec3 ceiling = mix(vec3(0.025, 0.29, 0.38), sky * vec3(0.92, 0.99, 1.08), openings * 0.96);
          ceiling += vec3(0.34, 0.72, 0.75) * ribbons * (0.30 + warp * 0.38);
          vec2 ceilingOffset = p - vec2(cameraPosition.x, -cameraPosition.z);
          float shafts = 0.0;
          for (int i = 0; i < 6; i++) {
            float n = float(i);
            float shaftDrift = sin(elapsed * 0.055 + n * 1.7) * 0.24;
            float center = (n - 2.5) * 1.25 + ceilingOffset.y * 0.12 + shaftDrift;
            float shaft = exp(-pow((ceilingOffset.x - center) / 0.82, 2.0));
            shafts += shaft;
          }
          shafts *= exp(-length(ceilingOffset) * 0.014) * exp(min(0.0, cameraPosition.y) * 0.075);
          ceiling += vec3(0.56, 0.82, 0.9) * shafts * (0.34 + openings * 0.48);
          float ceilingHaze = smoothstep(80.0, 240.0, length(vWorld.xyz - cameraPosition));
          color = mix(ceiling, vec3(0.048, 0.456, 0.552), ceilingHaze * 0.86);
        }
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `});mesh=new ie(this.detailedGeometry,this.detailedMaterial);spray=He();constructor(t,e){this.uniforms.sky.value=t,e&&(this.uniforms.gullShadow.value=e.value),this.mesh.frustumCulled=!1,this.mesh.name="Sea",this.mesh.material.userData.stormWorldPosition="vWorld",this.mesh.material.userData.stormWater=!0,this.spray.name="Sea spray"}mountContact(t){if(t.isEmpty()||t.min.y>.8||t.max.y<-.8)return()=>{};const e=Symbol(),o=t.getCenter(new W),i=t.getSize(new W);return this.footprints.set(e,{position:{x:o.x,z:-o.z},halfWidth:Math.max(.3,i.x*.52),halfLength:Math.max(.3,i.z*.52),heading:0}),()=>{this.footprints.delete(e)}}mountShoreFoam(t,e){const o=({x:a,z:n})=>({x:a+e.x,z:n+e.z}),i=t.map(a=>({...a,from:o(a.from),to:o(a.to)}));return this.foamBands.add(i),this.foamRevision++,()=>{this.foamBands.delete(i)&&this.foamRevision++}}dispose(){this.mesh.removeFromParent(),this.spray.removeFromParent(),this.detailedGeometry.dispose(),this.flatGeometry.dispose(),this.detailedMaterial.dispose(),this.flatMaterial.dispose(),this.spray.geometry.dispose(),this.spray.material.dispose();for(const t of[...this.weather,this.near,this.far])t.texture.dispose()}selectWater(t){const e=t.water==="full";return this.mesh.geometry=e?this.detailedGeometry:this.flatGeometry,this.mesh.material=e?this.detailedMaterial:this.flatMaterial,e}shaderCompileSteps(t,e,o,i){if(!this.selectWater(i))return[()=>o.compile(this.mesh,e,t)];const a=this.detailedMaterial,n=i.reflections?{}:{NO_REFLECTIONS:1},r=c=>()=>{const h=a.defines;try{a.defines=c,o.compile(this.mesh,e,t)}finally{a.defines=h,a.needsUpdate=!0}};return[r(n),r({...n,STORM_SEA:1})]}update(t,e,o,i,a,n,r,c,h){const d=t.ocean;if(!d)return;const p=this.selectWater(h);this.mesh.position.set(Math.round(e.x/.85)*.85,0,Math.round(e.z/.85)*.85),this.uniforms.elapsed.value=i;const m=this.uniforms.sun.value,y=ge(a,m);m.z=-m.z,this.uniforms.daylight.value=F.smoothstep(y,-.12,.3);const v=1-F.smoothstep(y,-.13,.04);if(this.uniforms.moonlight.value=v*v,v>0){const w=we(a,this.uniforms.moon.value);w.z=-w.z}if(this.uniforms.evening.value=ye(a),this.uniforms.golden.value=F.smoothstep(y,.015,.125)*(1-F.smoothstep(y,.31,.65)),d!==this.source){this.source=d,this.weatherRevision=-1,this.contactRefresh=void 0;for(const w of[...this.weather,this.near,this.far])w.revision=-1/0;for(const[w,M]of[[this.near,this.uniforms.nearMap.value],[this.far,this.uniforms.farMap.value]])w.refresh=void 0,M.set(0,0,0,0);this.splashes.length=0,this.lastBird=void 0}if(p&&d.weatherRevision!==this.weatherRevision){this.weatherRevision=d.weatherRevision,this.weatherRefresh=void 0;for(const w of this.weather)w.revision=-1/0}const u={x:e.x,z:-e.z},f=performance.now(),l=c?1/0:f+(p?Ve:1);p&&(this.updateContacts(d,u,c?1/0:f+.35),this.updateWeather(d,u,i,c?1/0:f+1.6));const x=performance.now();if(this.updateShore(t,u,this.near,this.uniforms.nearMap.value,1.25,40,c?1/0:(x+l)/2),this.updateShore(t,u,this.far,this.uniforms.farMap.value,8,224,l),c||(this.shoreRefreshMaxMs=Math.max(this.shoreRefreshMaxMs,performance.now()-x)),!p){this.flatMaterial.uniforms.simple.value=+(h.water==="simple"),this.spray.visible=!1,this.lastBird=void 0,this.splashes.length=0;return}this.updateBird(t,o,i),this.uniforms.oceanFrontCount.value=Math.min(r?.length??0,R);for(let w=0;w<this.uniforms.oceanFrontCount.value;w++){const M=r[w];this.uniforms.oceanFrontCenter.value[w].set(M.center.x,M.center.z,M.strength,0),this.uniforms.oceanFrontAxis.value[w].set(M.heading.x,M.heading.z,1/M.halfLength,1/M.halfWidth)}const g=this.detailedMaterial;(n!==Object.hasOwn(g.defines,"STORM_SEA")||h.reflections!==!Object.hasOwn(g.defines,"NO_REFLECTIONS"))&&(g.defines={...n&&{STORM_SEA:1},...!h.reflections&&{NO_REFLECTIONS:1}},g.needsUpdate=!0)}perf(){return{shoreRefreshMaxMs:this.shoreRefreshMaxMs}}updateWeather(t,e,o,i){const a=Math.floor(e.x/(T*4))*4-S/2,n=Math.floor(e.z/(T*4))*4-S/2,r=Math.floor(o/K);if(i===1/0&&(this.weatherRefresh=void 0),!this.weatherPair.every((c,h)=>c.revision===r+h&&c.x===a&&c.z===n)){for(this.weatherRefresh??=this.rebuildWeather(t,a,n,r);performance.now()<i;)if(this.weatherRefresh.next().done){this.weatherRefresh=void 0;break}}this.uniforms.weatherBlend.value=F.clamp(o/K-this.weatherSlot,0,1)}*rebuildWeather(t,e,o,i){const a=[];for(let n=i;n<i+2;n++){const r=this.weather.find(d=>d.revision===n&&d.x===e&&d.z===o);if(r){a.push(r);continue}const c=this.weather.find(d=>!this.weatherPair.includes(d)&&!a.includes(d)),h=this.weatherPair.find(d=>d.revision===n);c.revision=-1/0;for(let d=0;d<S;d++)for(let p=0;p<S;p++){const m=(d*S*2+p)*4,y=h?e+p-h.x:-1,v=h?o+d-h.z:-1;if(h&&y>=0&&y<S&&v>=0&&v<S){const u=(v*S*2+y)*4;for(let f=0;f<4;f++)c.data[m+f]=h.data[u+f];c.data[m+S*4]=h.data[u+S*4]}else{const[u,f,l,x,g]=t.gridPoint(e+p,o+d,n);c.data[m]=u,c.data[m+1]=f,c.data[m+2]=l,c.data[m+3]=x,c.data[m+S*4]=g}yield}Object.assign(c,{x:e,z:o,revision:n}),c.texture.needsUpdate=!0,a.push(c)}this.weatherPair=a,this.weatherSlot=i,this.uniforms.weatherA.value=a[0].texture,this.uniforms.weatherB.value=a[1].texture,this.uniforms.weatherMap.value.set(e*T,o*T,1/(S*T),.5/S)}updateShore(t,e,o,i,a,n,r){r===1/0&&(o.refresh=void 0);const c=o.size;if(!o.refresh&&o.revision===t.shoreRevision&&o.foamRevision===this.foamRevision&&Math.abs(e.x-(o.x+c*a/2))<n&&Math.abs(e.z-(o.z+c*a/2))<n)return;const h=(Math.round(e.x/a)-c/2)*a,d=(Math.round(e.z/a)-c/2)*a;for(o.refresh??=this.rebuildShore(t,o,i,a,h,d);performance.now()<r;)if(o.refresh.next().done){o.refresh=void 0;break}}*rebuildShore(t,e,o,i,a,n){const r=t.ocean,c=t.shoreRevision,h=this.foamRevision,d=[...this.foamBands],p=e.size,m=(a-e.x)/i,y=(n-e.z)/i,v=t.shoreChangesSince(e.revision),u=Number.isFinite(e.revision);for(let l=0;l<p;l++)for(let x=0;x<p;x++){const g=a+x*i,w=n+l*i,M=x+m,b=l+y,z=u&&M>=0&&M<p&&b>=0&&b<p,P=b*p+M,C=z?e.coast[P]:r.coastAt(g,w),N=z&&v&&(g<v.min.x||g>v.max.x||w<v.min.z||w>v.max.z)?e.floor[P]:$((t.seaFloorAt(g,w,C,!0)+24)/32),D=l*p+x;e.nextCoast[D]=C,e.nextFloor[D]=N,yield}const f=e.nextData;for(let l=0;l<p;l++){for(let x=0;x<p;x++){const g=l*p+x,w=e.nextFloor[g];let M=$((e.nextCoast[g]+8)/32);const b=w*32/255-24;if(l>0&&l<p-1&&x>0&&x<p-1&&Math.abs(b)<=4&&M>=$(12/32)){const z=e.nextFloor[g+1]-e.nextFloor[g-1],P=e.nextFloor[g+p]-e.nextFloor[g-p],C=Math.hypot(z,P)*16/(255*i);C>.53&&(M=Math.min(M,$((8-b/C)/32)))}f[g*4]=w,f[g*4+1]=M,f[g*4+2]=0}yield}yield*this.paintShoreFoam(f,p,a,n,i,d),[e.coast,e.nextCoast]=[e.nextCoast,e.coast],[e.floor,e.nextFloor]=[e.nextFloor,e.floor],e.nextData=e.data,e.data=e.texture.image.data=f,Object.assign(e,{x:a,z:n,revision:c}),e.foamRevision=h,o.set(a,n,1/(p*i),.5/p),e.texture.needsUpdate=!0}*paintShoreFoam(t,e,o,i,a,n){for(const r of n)for(const{from:c,to:h,width:d,strength:p}of r){yield;const m=d+a*.58,y=Math.max(0,Math.ceil((Math.min(c.x,h.x)-o-m)/a)),v=Math.min(e-1,Math.floor((Math.max(c.x,h.x)-o+m)/a)),u=Math.max(0,Math.ceil((Math.min(c.z,h.z)-i-m)/a)),f=Math.min(e-1,Math.floor((Math.max(c.z,h.z)-i+m)/a));if(y>v||u>f)continue;const l=h.x-c.x,x=h.z-c.z,g=1/(l*l+x*x||1),w=p*Math.min(1,d*2.1/m);for(let M=u;M<=f;M++){for(let b=y;b<=v;b++){const z=o+b*a-c.x,P=i+M*a-c.z,C=Math.max(0,Math.min(1,(z*l+P*x)*g)),N=$(w*(1-Math.hypot(z-l*C,P-x*C)/m)),D=(M*e+b)*4+2;N>t[D]&&(t[D]=N)}yield}}}updateContacts(t,e,o){for(o===1/0&&(this.contactRefresh=void 0),this.contactRefresh??=this.sampleContacts(t,e);performance.now()<o;)if(this.contactRefresh.next().done){this.contactRefresh=void 0;break}}*sampleContacts(t,e){const o=yield*ee([this.footprints.values(),t.contacts.values()],e,650,E),i=yield*ee([t.schools.values()],e,450,H);this.uniforms.contactCount.value=o.length,o.forEach(({position:a,halfWidth:n,halfLength:r,heading:c},h)=>{this.uniforms.contacts.value[h].set(a.x,a.z,n,r),this.uniforms.headings.value[h]=c}),this.uniforms.schoolCount.value=i.length,i.forEach(({position:a,radius:n},r)=>{this.uniforms.schools.value[r].set(a.x,a.z,n,a.x*.89+a.z*.63)})}updateBird(t,e,o){const{position:i,mode:a,heading:n}=e,r=a==="swimming"||i.y<=Y+2.25?t.waterAt(i.x,i.z,o):void 0,c=i.y-(r?.level??Y),h=r?.type==="sea"&&r.depth>.22,d=this.lastBird,p=d?o-d.time:0;if(d&&(p<0||X(d.position,i)>45)&&(this.splashes.length=0),d&&r&&h&&p>0&&p<.2){const u=(d.clearance-c)/p;(d.clearance>.25&&c<=.25&&u>3.5||a==="plunging"&&d.mode!=="plunging"&&c<1.2)&&this.splashes.unshift({position:{...i,y:r.level},t:o,strength:F.clamp(.47+u*.055,.38,1)})}this.lastBird={position:i,time:o,clearance:c,mode:a};const m=h&&(a==="swimming"||c>=-.25&&c<2.25),y=d&&p>1e-6&&p<.2?X(d.position,i)/p:0,v=m?F.smoothstep(y,.1,6)*(1-.73*F.smoothstep(c,.1,2.25)):0;for((p>0||!m)&&this.uniforms.wake.value.set(i.x,i.z,Math.min(15,3+y*.55),v),this.uniforms.wakeDirection.value.set(Math.sin(n),Math.cos(n)),this.splashes.splice(B);this.splashes.length&&o-this.splashes[this.splashes.length-1].t>2.65;)this.splashes.pop();this.uniforms.splashCount.value=this.splashes.length,this.splashes.forEach(({position:u,t:f,strength:l},x)=>this.uniforms.splashes.value[x].set(u.x,u.z,f,l)),this.updateSpray(o)}updateSpray(t){const e=this.spray.geometry.getAttribute("position");let o=0;for(const{position:i,t:a,strength:n}of this.splashes){const r=t-a;if(!(r<0||r>.85))for(let c=0;c<de;c++){const h=c*2.399963,d=(1.6+c%5*.61)*n,p=r*(2+c%7*.51)*n-5*r*r;p<0||e.setXYZ(o++,i.x+Math.sin(h)*d*r,i.y+p,-i.z-Math.cos(h)*d*r)}}this.spray.visible=o>0,this.spray.geometry.setDrawRange(0,o),o&&(e.needsUpdate=!0)}}const V=s=>{let t=s|0;return t=Math.imul(t^t>>>16,2146121005),t=Math.imul(t^t>>>15,2221713035),(t^t>>>16)>>>0};function Xe(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function _(s,t,e){const o=s.waterAt(t,e);if(!(o.type!=="sea"&&o.type!=="fresh"||o.depth<2||o.depth>20))return s.seaFloorAt(t,e)}function je(s,t,e,o=92){const i=Math.floor(e.x/48),a=Math.floor(e.z/48),n=Xe(V(t^V(i)^Math.imul(V(a),2654435761))),r=[],c=Math.max(120,Math.round(o*o/48)),h=_(s,e.x,e.z);h!==void 0&&r.push({x:e.x,z:e.z,floor:h});for(let p=0;p<c;p++){const m=n()*Math.PI*2,y=Math.sqrt(n())*o,v=e.x+Math.cos(m)*y,u=e.z+Math.sin(m)*y;if(r.some(l=>Math.hypot(l.x-v,l.z-u)<10+n()*10))continue;const f=_(s,v,u);f!==void 0&&r.push({x:v,z:u,floor:f})}const d=[];for(const p of r){const m=5+Math.floor(n()*7);for(let v=0;v<m;v++){const u=n()*Math.PI*2,f=v===0?0:1+n()*3.4,l=p.x+Math.cos(u)*f,x=p.z+Math.sin(u)*f,g=_(s,l,x);if(g===void 0)continue;const w=v===0?1+n()*1.5:.2+n()*.6;d.push({x:l,z:x,floor:g,scale:w,heading:n()*Math.PI*2,kind:"rock"})}const y=2+Math.floor(n()*3);for(let v=0;v<y;v++){const u=n()*Math.PI*2,f=1.6+n()*3,l=p.x+Math.cos(u)*f,x=p.z+Math.sin(u)*f,g=_(s,l,x);g!==void 0&&d.push({x:l,z:x,floor:g,scale:1.5+n()*2.5,heading:n()*Math.PI*2,kind:"kelp"})}}for(let p=0;p<Math.max(2,Math.floor(r.length/7));p++){const m=n()*Math.PI*2,y=Math.sqrt(n())*o,v=e.x+Math.cos(m)*y,u=e.z+Math.sin(m)*y,f=_(s,v,u);f!==void 0&&d.push({x:v,z:u,floor:f,scale:1.4+n()*2.6,heading:n()*Math.PI*2,kind:"kelp"})}return d}function Ze(){const s=[],t=[];for(let a=0;a<3;a++){const n=a*Math.PI*.72,r=.055+a%2*.02,c=s.length/3;for(let h=0;h<=12;h++){const d=h/12,p=.18*Math.sin(d*2+a*.6)+.16*d*d+a%2*.045*d,m=Math.cos(n)*p,y=Math.sin(n)*p,v=Math.max(.12,1-.7*F.smoothstep(d,.58,1)),u=-Math.sin(n)*r*v,f=Math.cos(n)*r*v;if(s.push(m-u,d,y-f,m+u,d,y+f),h<12){const l=c+h*2,x=l+1,g=l+2,w=l+3;t.push(l,g,x,x,g,w)}}}const i=new ne;return i.setAttribute("position",new Re(s,3)),i.setIndex(t),i.computeVertexNormals(),i}class Ke{constructor(t){this.scene=t;const e=new q({color:16777215,roughness:1,flatShading:!0}),o=new q({color:16777215,roughness:.9,side:U});o.onBeforeCompile=r=>{r.uniforms.seabedTime=this.time,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float seabedTime;`),r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float sway = sin(seabedTime * 0.68 + instanceMatrix[3].x * 0.07 + instanceMatrix[3].z * 0.09 + transformed.y * 2.1);
        transformed.x += sway * transformed.y * transformed.y * 0.24;
        transformed.z += cos(seabedTime * 0.51 + instanceMatrix[3].x * 0.05) * transformed.y * transformed.y * 0.17;
      `)};const i=new Ae(1,1),a=i.getAttribute("position"),n=new Map;for(let r=0;r<a.count;r++){const c=a.getX(r),h=a.getY(r),d=a.getZ(r),p=`${c.toFixed(5)},${h.toFixed(5)},${d.toFixed(5)}`;let m=n.get(p);m===void 0&&(m=.96+V(Math.round((c+2)*1e4)^Math.imul(Math.round((h+2)*1e4),31)^Math.imul(Math.round((d+2)*1e4),131))/4294967295*.08,n.set(p,m)),a.setXYZ(r,c*m,h*m,d*m)}i.computeVertexNormals(),this.rocks=new Q(i,e,700),this.kelp=new Q(Ze(),o,1800),this.rocks.name="Seabed rocks",this.kelp.name="Seabed kelp",this.rocks.frustumCulled=!1,this.kelp.frustumCulled=!1,t.add(this.rocks,this.kelp)}scene;rocks;kelp;dummy=new re;time={value:0};key="";update(t,e,o,i,a){this.time.value=i;const n=Math.floor(o.x/48),r=Math.floor(o.z/48),c=`${e}:${n}:${r}`;if(c===this.key)return;this.key=c;const h=new W;a?.getWorldDirection(h);const d={x:o.x+h.x*4,z:o.z-h.z*4},p=je(t,e,d);let m=0,y=0;for(const v of p){const u=v.kind==="kelp",f=u?this.kelp:this.rocks,l=u?y++:m++;this.dummy.position.set(v.x,v.floor+(u?.04:v.scale*.2),-v.z),this.dummy.rotation.set(0,-v.heading,0);const x=v.scale*.5,g=Math.min(1,v.scale*.28);this.dummy.scale.set(u?g:x*(.9+l%4*.05),u?v.scale:x*(.5+l%3*.15),u?g:x*(.9+l%5*.04)),this.dummy.updateMatrix(),f.setMatrixAt(l,this.dummy.matrix),u?f.setColorAt(l,new G(l%3===0?3107626:6270533)):f.setColorAt(l,new G(l%3===0?4151900:7310472))}this.rocks.count=m,this.kelp.count=y,this.rocks.instanceMatrix.needsUpdate=this.kelp.instanceMatrix.needsUpdate=!0,this.rocks.instanceColor&&(this.rocks.instanceColor.needsUpdate=!0),this.kelp.instanceColor&&(this.kelp.instanceColor.needsUpdate=!0)}dispose(){this.scene.remove(this.rocks,this.kelp),this.rocks.geometry.dispose(),this.kelp.geometry.dispose();for(const t of Array.isArray(this.rocks.material)?this.rocks.material:[this.rocks.material])t.dispose();for(const t of Array.isArray(this.kelp.material)?this.kelp.material:[this.kelp.material])t.dispose()}}const Ye=(s,t)=>({x:(s.origin.x+t.origin.x)/2,z:(s.origin.z+t.origin.z)/2}),I={"sea-noon-channel":{heading:1.33,bearing:1.82,offshore:30,y:26,hour:12},"sea-golden-path":{heading:1.26,bearing:2.61,offshore:36,y:23,hour:20.03},"sea-storm-channel":{heading:1.34,bearing:2.25,offshore:27,y:20,hour:12,storm:!0},"sea-shallows-home":{heading:1.2,bearing:-2.02,offshore:25,y:28,hour:11.7}};function qe(s,t,e){let o=0,i=s.coast[s.coast.length-1];for(const a of s.coast){const n=a.x-i.x,r=a.z-i.z,c=t*r-e*n;if(Math.abs(c)>1e-6){const h=(e*i.x-t*i.z)/c,d=(i.x*r-i.z*n)/c;h>=0&&h<=1&&(o=Math.max(o,d))}i=a}return o||s.farProxy.radius}class Qe{constructor(t,e){this.manifests=t,this.queries=e,this.home=t.find(o=>o.id==="home-lookkit")??t.find(o=>o.id==="graybox-a")??t[0],this.neighbor=t.find(o=>o.id===(this.home.id==="graybox-a"?"graybox-b":"procedural-paris"))??t.find(o=>o!==this.home)??this.home}manifests;queries;key;storm;field;frontRevision;frontKey;home;neighbor;sync(t,e=t.tick*ze,o=t.weather,i,a){const n=!i&&o==="storm";if(this.key!==t.seed||this.storm!==n||this.field!==i||this.frontKey!==a||this.frontRevision!==i?.frontRevision||!this.queries.ocean){const r=this.key!==t.seed;this.key=t.seed,this.storm=n,this.field=i,this.frontRevision=i?.frontRevision,this.frontKey=a;const c=i??Me(t.seed,this.manifests);if(n){const h=Ye(this.home,this.neighbor);c.scheduleFront({id:"channel-front",startsAt:-100,durationSeconds:540,intensity:1,origin:{x:h.x-350,z:h.z-430},velocity:{x:3.5,z:4.3},halfLength:690,halfWidth:460,baseHeight:350,depth:800})}r||!this.queries.ocean?this.queries.ocean=new be(c,this.manifests):this.queries.ocean.setWeather(c)}this.queries.ocean.time=e}placement(t,e){const o=Object.hasOwn(I,t)?I[t]:I["sea-shallows-home"],{origin:i}=this.home,a=Math.sin(o.bearing),n=Math.cos(o.bearing),r=qe(this.home,a,n)+o.offshore,c=typeof e=="number"&&Number.isFinite(e)?Math.max(10,Math.min(250,e))-8:o.y;return{position:{x:i.x+a*r,y:i.y+c,z:i.z+n*r},heading:o.heading,hour:o.hour,weather:"storm"in o?"storm":"clear"}}registerShots(t,e,o){for(const i of Object.keys(I))t.screens.set(i,(a,n)=>{const r=this.placement(i,n.height);a.state.target=null,o(r.hour),a.state.weather=r.weather,a.teleport(r.position,r.heading),e()})}}function Je(s){if(Object.hasOwn(I,s.screen))return me(s.gull.position,s.gull.heading)}function me(s,t){const e=Math.sin(t),o=Math.cos(t);return{position:{x:s.x-16*e-2.5*o,y:s.y+8,z:s.z-16*o+2.5*e},target:{x:s.x+29*e,y:s.y-10.5,z:s.z+29*o},fov:57}}const oe=/boat|dory|skiff|hull|ferry|trawler|rock|boulder|quay|pier/i,et=new W(0,1,0);function se(s){const t=typeof s=="object"&&s!==null&&"scene"in s?s.scene:s;if(!(t instanceof re))return;const e=new Ee().setFromObject(t);return t.parent&&e.applyMatrix4(t.parent.matrixWorld.clone().invert()),e}function ae(s,t,{origin:e}){const{position:o,scale:i,heading:a=0}=t,n=new De().compose(new W(e.x+o.x,e.y+o.y,-e.z-o.z),new Te().setFromAxisAngle(et,-a),i?new W(i.x,i.y,i.z):new W(1,1,1));return s.clone().applyMatrix4(n)}const pt={layer:"sea",create(s,{horizon:t,gullShadow:e}){const o=s.children.find(f=>f instanceof ie&&f.geometry instanceof j&&f.geometry.parameters.width===42e3&&f.geometry.parameters.height===42e3&&f.position.y===Se&&f.rotation.x===-Math.PI/2&&f.material instanceof L&&"sky"in f.material.uniforms),i=o?.visible;o&&(o.visible=!1);const a=new Ue(t,e),n=new Ke(s);s.add(a.mesh,a.spray);let r,c,h,d,p=J.get(s),m,y=0;function v(){m?.fov===57&&(m.fov=y,m.updateProjectionMatrix()),m=void 0}return{perf:()=>a.perf(),shaderCompileSteps(f,l,x){return a.shaderCompileSteps(s,f,l,x)},connect(f){d=f.preview},syncWorld(f,l,x){l.length!==0&&(r!==f&&(r=f,c=new Qe(l,f)),h=x,c?.sync(h,void 0,void 0,p?.field,u()))},registerShots(f,l){c?.registerShots(f,l,x=>{f.actions.get("set_hour")?.({hour:x})})},mountChunk(f,l,x){const g=[];l.shoreFoam?.length&&g.push(a.mountShoreFoam(l.shoreFoam,f.origin));for(const w of l.models??[]){if(w.seaContact===!1||!oe.test(w.assetKey))continue;const M=se(x.get(w.assetKey));M&&g.push(a.mountContact(ae(M,w,f)))}for(const w of l.instances??[]){if(!oe.test(w.assetKey))continue;const M=se(x.get(w.assetKey));if(M)for(const b of w.placements)g.push(a.mountContact(ae(M,b,f)))}return()=>{for(const w of g)w()}},update({seconds:f,camera:l,hour:x,weather:g,fixedView:w,quality:M}){if(!r||!c||!h)return;const b=d&&c.placement(d.shot??"sea-shallows-home"),z=b?me(b.position,b.heading):Je(h);p=z?void 0:J.get(s),b?c.sync(h,f,b.weather):c.sync(h,p?.time,void 0,p?.field,u()),z?(l.position.set(z.position.x,z.position.y,-z.position.z),l.lookAt(z.target.x,z.target.y,-z.target.z),l instanceof $e&&(m!==l&&(v(),m=l,y=l.fov),l.fov!==z.fov&&(l.fov=z.fov,l.updateProjectionMatrix()))):v(),a.update(r,l.position,b??h.gull,r.ocean?.time??f,b?.hour??x,p?p.fronts.length>0:(b?.weather??g)==="storm",p?.fronts,!!(w||z),M),n.update(r,h.seed,{x:l.position.x,z:-l.position.z},f,l)},dispose(){v(),n.dispose(),o&&i!==void 0&&(o.visible=i),r&&(r.ocean=void 0),a.dispose()}};function u(){return p?.fronts.map(({id:f,startsAt:l})=>`${f}:${l}`).join("|")}}};export{pt as effect};
