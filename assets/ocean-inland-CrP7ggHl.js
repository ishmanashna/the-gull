import{aX as x,C as i,q as a,aY as u,aZ as c}from"./session-DBfKj9O9.js";import{S as r}from"./storm-shade-O0mS5A6E.js";import{v as w,V as p,l as y,D as b}from"./three.core-DvL5gYHw.js";const n=18,f=12,d=4,h=e=>`
  a = (${e.calm} + ${e.storm} * state.b * state.b)
      * (0.65 + 0.35 * dot(vec2(${e.x.toFixed(2)}, ${e.z.toFixed(2)}), state.rg * 2.0 - 1.0));
  d = vec2(${e.x.toFixed(2)}, ${e.z.toFixed(2)});
  phase = ${e.k} * dot(d, p) - ${e.speed} * elapsed + ${e.phase.toFixed(2)};
`,k=a.map(e=>`
  ${h(e)}
  displacement += vec3(d.x * ${c} * cos(phase), sin(phase), d.y * ${c} * cos(phase)) * a;
`).join(""),v=`
  vec3 gerstner(vec2 p, vec4 state) {
    vec3 displacement = vec3(0.0);
    float a, phase;
    vec2 d;
    ${k}
    return displacement;
  }
`,z=a.map(e=>`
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

  ${v}

  void main() {
    vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
    vec2 p = vec2(vWorld.x, -vWorld.z);
#ifdef INLAND
    // Read the mesh flow before the weather lookup takes the name uv.
    waterFlow = mix(current, uv, useFlowUV);
#endif
    vec2 uv = (p - weatherMap.xy) * weatherMap.z + weatherMap.w;
    uv.x = clamp(uv.x, weatherMap.w, 1.0 - weatherMap.w) * 0.5;
    vWeather = mix(texture2D(weatherA, uv), texture2D(weatherB, uv), weatherBlend);
    uv.x += 0.5;
    vWindFoam = mix(texture2D(weatherA, uv).r, texture2D(weatherB, uv).r, weatherBlend);
    vec2 q = p;
    for (int i = 0; i < ${u}; ++i) q = p - gerstner(q, vWeather).xz;
    vWavePosition = q;
    // The expanding outer mesh cannot resolve crests. Retain their light only.
    float height = gerstner(q, vWeather).y * (1.0 - smoothstep(55.0, 195.0, length(vWorld.xz - cameraPosition.xz)));
#ifdef INLAND
    waterTint = color;
    inland = smoothstep(0.0, 0.53, vWorld.y);
    vWorld.y = mix(height, vWorld.y, inland);
#else
    vWorld.y += height;
#endif
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
  }
`,W=`
  uniform vec3 nightSea;
  uniform float moonlight, moonIllum;

  vec3 moonlitWater(vec3 color) {
    float brightness = dot(color, vec3(0.2126, 0.7152, 0.0722));
    return nightSea * (0.66 + 1.35 * sqrt(max(0.0, brightness))) + color * vec3(0.08, 0.21, 0.31);
  }
`,F=`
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
`,D=`
  ${x}
#ifdef INLAND
  varying vec3 waterTint;
  varying float inland;
  varying vec2 waterFlow;
  uniform float roughness;
  uniform vec4 clearPool;
#endif
  uniform float elapsed, daylight, golden, evening;
  uniform vec3 sky, sun, moon;
  uniform vec3 constellations[${i}];
  uniform float drownedCalm;
  uniform float traced[${i}];
  ${W}
  uniform sampler2D nearShore, farShore;
  uniform vec4 nearMap, farMap;
  uniform int contactCount, schoolCount, splashCount;
  uniform vec4 contacts[${n}], schools[${f}], splashes[${d}];
  uniform float headings[${n}];
  uniform vec4 wake;
  uniform vec4 whaleWash;
  uniform vec2 wakeDirection;
  varying vec3 vWorld;
  varying vec4 vWeather;
  varying float vWindFoam;
#ifdef INLAND
  const bool stormSea = false, seaReflections = true;
#else
  uniform bool stormSea, seaReflections;
#endif
  varying vec2 vWavePosition;
  ${v}

  ${F}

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

  uniform int oceanFrontCount;
  uniform vec4 oceanFrontCenter[${r}], oceanFrontAxis[${r}];
  float stormFootprint(vec2 point) {
    if (oceanFrontCount == 0) return 1.0;
    float strength = 0.0;
    for (int i = 0; i < ${r}; i++) {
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
    ${z}
    return vec4(slope, height / max(peak, 0.001), convexity / max(maxConvexity, 0.001));
  }

  // Independently oriented scales break up the clumps along each physical crest.
  const mat2 foamTurn = mat2(0.80, 0.60, -0.60, 0.80);
  const mat2 laceTurn = mat2(0.91, -0.42, 0.42, 0.91);

  float stormCaps(vec2 p, vec4 surface, vec2 wind, float force, float pixel) {
    vec2 drift = p - wind * elapsed * 0.91;
    vec2 warp = vec2(noise(foamTurn * drift * 0.29), noise(laceTurn * drift * 0.23 + 13.0));
    vec2 windNormal = vec2(-wind.y, wind.x);
    vec2 windSpace = vec2(dot(drift, wind), dot(drift, windNormal));
    float groups = noise(foamTurn * (windSpace * vec2(0.36, 0.23)) + warp * 1.38);
    float clumps = smoothstep(mix(0.55, 0.40, force), 0.71, groups);
    float strands = noise(laceTurn * drift * 1.81 + warp * 3.7);
    float lace = 1.0 - smoothstep(0.032, 0.16, abs(strands - 0.52));
    float fine = 1.0 - smoothstep(0.10, 0.52, pixel);
    // Let steepness bias the chance of breaking, without tracing every
    // intersection of the four periodic wave trains in white.
    float crest = smoothstep(.08, .74, surface.z * .65 + surface.w * .18 + warp.x * .38);
    float coverage = smoothstep(.34, .84, crest * clumps + .18 * (strands - .5) - (1.0 - lace) * fine * .14);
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
    primary += farView * (packet - 0.5) * 5.0;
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
    float cloudShade = smoothstep(0.14, 0.86, shade);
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
    float caps = crestFoam(p, primaryDir, primary + (packet - .5) * 2.7, 0.08 + 0.88 * windy);
    caps *= mix(0.38, 1.0, smoothstep(-0.04, 0.39, vWorld.y)) * distanceFade;
    float sprayGroups = smoothstep(mix(0.71, 0.50, windy), 0.83, noise(p * 0.13 - wind * elapsed * 0.27));
    caps += waveEdges * sprayGroups * windy * 0.51 * distanceFade;
    if (stormSea) {
      float roughCaps = stormDetail > 0.0 ? stormCaps(p, surface, wind, windy, pixel) : 0.0;
      caps = mix(caps, roughCaps, stormDetail);
    }
    float contactWash = 0.0;
    if (shoreData.z > 0.025) {
      float lip = smoothstep(0.16, 0.66, shoreData.z);
      float breaks = smoothstep(0.30, 0.68, grain * 0.38 + facets.z * 0.42 + warp * 0.20);
      float spray = smoothstep(0.53, 0.83, facets.z) * smoothstep(0.09, 0.53, shoreData.z);
      contactWash = lip * (0.31 + 0.75 * breaks) * (0.68 + 0.32 * bands) + 0.19 * spray;
    }
    float foam = max(max(beach, caps), contactWash);
    if (whaleWash.w > 0.0) {
      float r = length(p - whaleWash.xy) + (grain - .5) * 2.4;
      float lip = 1.0 - smoothstep(.16, 1.4, abs(r - whaleWash.z));
      float froth = (1.0 - smoothstep(.55, 1.0, r / whaleWash.z)) * smoothstep(.32, .76, grain);
      foam = max(foam, whaleWash.w * (lip * (.42 + .58 * warp) + froth));
    }

    for (int i = 0; i < ${n}; ++i) {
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
    for (int i = 0; i < ${f}; ++i) {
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
      float flicker = smoothstep(0.30, 0.74, grain * 0.68 + packet * 0.32 + waveEdges * 0.43);
      color += vec3(1.0, 0.47, 0.066) * path * (0.035 + 0.53 * flicker * mix(0.19, 1.0, detail)) * evening * cloudShade * daylight;
    }
    if (seaReflections) {
      vec3 halfAngle = normalize(sun + view);
      float spec = max(0.0, dot(halfAngle, normal));
      float lane = smoothstep(0.948, 0.9996, sunAxis);
      float glaze = pow(spec, 48.0) * (0.030 + 0.08 * golden);
      float flashes = smoothstep(0.25, 0.72, bands * 0.30 + grain * 0.24 + waveEdges * 0.32 + facets.z * 0.28);
      float glitter = pow(spec, mix(225.0, 230.0, golden)) * flashes * (0.82 + 4.25 * golden) * mix(0.06, 1.0, detail);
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
      color += glint * cloudShade * moonlight * (1.0 - haze * 0.2) * vec3(0.54, 0.78, 1.0);
      // The drowned constellations: each figure's stars reflect as soft broken glints, only on calm clear nights.
      if (drownedCalm * moonlight > 0.0) {
        float drowned = 0.0;
        for (int c = 0; c < ${i}; c++) {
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
    float opacity = 1.0;
#ifdef INLAND
    // Still, clear water over something worth seeing: center and inverse radii.
    if (clearPool.z > 0.0 && cameraPosition.y > vWorld.y)
      opacity -= 0.52 * (1.0 - smoothstep(0.65, 1.1, length((p - clearPool.xy) * clearPool.zw))) * (1.0 - foam);
#endif
    gl_FragColor = vec4(color * (1.0 - gullShadowAt(p)), opacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,$=new WeakMap;function E(e,m=!1,o){const s=new w({defines:{INLAND:1},vertexColors:!0,side:b,transparent:!!o,vertexShader:S,fragmentShader:D,uniforms:{current:{value:new y(e.flow.x,e.flow.z)},clearPool:{value:o?new p(o.x,o.z,1/o.rx,1/o.rz):new p},useFlowUV:{value:Number(m)},roughness:{value:e.look?.roughness??1}}});let l;return s.onBeforeRender=(A,g)=>{const t=$.get(g);t&&t!==l&&(Object.assign(s.uniforms,t),l=t)},s}export{n as M,S as a,d as b,f as c,E as i,W as n,D as o,$ as s,F as w};
