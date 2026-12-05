import"./three-renderer-BLoKYU91.js";import{W as ye,A as xe,s as we,m as be,a as ze,u as Se,b as Ce,c as Me,e as ke,d as te,S as se}from"./session-DFj-5yQO.js";import{s as D,a as Te,b as Ee,c as $,d as Ae}from"./storm-cloud-BthPacAZ.js";import{b_ as Fe,aF as De,U as Re,a3 as G,a0 as He,cX as re,C as F,a as b,b as X,n as Le,m as Ge,cZ as Ne,dk as _e,an as ne,al as le,cr as Pe,g as I,F as Ue,cL as $e,M as B,V as C,bk as Ie,cA as _,H as V,ak as ce,bP as ue,S as Be,cm as We,cn as je,bL as qe,cj as Qe,av as Ve}from"./three.core-DSvoxMT2.js";import"./table-DHI8VQN9.js";import"./saves-DVCwV3p0.js";import"./index-uvnA34-L.js";import"./settings-BUR2F6sa.js";import"./credits-page-Dl8Y2MQs.js";import"./modules-CEtJ1ko1.js";const L=[[[-.08,-.54,.08,.88,.52,.87],[-.23,-.1,-.42,.57,.59,.34],[.08,.25,.07,.62,.69,.42],[-.31,.02,.55,.48,.57,.35],[.56,-.23,.41,.34,.52,.42],[-.34,.49,.2,.25,.32,.22],[.2,.5,-.19,.26,.29,.18],[.18,.19,.65,.26,.25,.21],[-.45,.09,-.58,.22,.3,.23],[.39,.57,.13,.23,.31,.22],[-.2,.41,-.39,.22,.31,.23]],[[.04,-.54,0,.88,.52,.94],[-.21,.01,-.62,.5,.48,.31],[.17,.29,-.22,.55,.64,.37],[-.18,.03,.24,.56,.52,.35],[.13,-.22,.67,.45,.42,.28],[-.31,.26,-.64,.24,.25,.22],[-.12,.47,-.33,.24,.29,.24],[.34,.32,.3,.25,.29,.21],[.48,.53,-.09,.23,.28,.21],[-.21,.37,.42,.21,.33,.25]],[[.02,-.33,.02,.82,.53,.73],[.16,.22,.02,.63,.65,.53],[-.45,-.22,.34,.45,.62,.4],[.37,-.24,-.42,.54,.59,.46],[.04,-.19,.59,.56,.56,.31],[-.49,-.16,-.35,.33,.52,.48]],[[.02,-.44,.03,.96,.6,.88],[-.61,-.19,.01,.36,.54,.69],[-.29,.03,.13,.39,.64,.76],[.2,.25,-.12,.55,.67,.7],[.67,-.14,.05,.32,.52,.7]],[[0,-.57,0,.94,.32,.96],[0,-.08,-.69,.68,.43,.31],[-.08,.04,-.39,.65,.52,.39],[.04,.12,-.08,.72,.54,.43],[-.06,.08,.25,.68,.52,.42],[.02,.01,.56,.62,.48,.36],[-.02,-.04,.78,.42,.38,.24],[.18,.4,-.56,.37,.23,.28],[.1,.46,-.16,.42,.24,.3],[.15,.42,.24,.39,.25,.31],[.18,.34,.61,.34,.23,.27]]],g=56,he=L.length;function Oe(){const d=new Uint8Array(g**3*L.length);for(const[s,o]of L.entries()){const t=s===D,a=t?-.884:s===2?-.79:-.83,l=t?.022:s===2?.055:.036;for(let r=1;r<g-1;r++)for(let i=1;i<g-1;i++)for(let n=1;n<g-1;n++){const u=n/(g-1)*2-1,h=i/(g-1)*2-1,c=r/(g-1)*2-1;let m=-1;for(const[j,A,H,q,Q,ve]of o){const Z=(1-Math.sqrt(((u-j)/q)**2+((h-A)/Q)**2+((c-H)/ve)**2))*.56,ee=Math.max(0,.1-Math.abs(Z-m));m=Math.max(m,Z)+ee*ee/.4}if(m<-.22)continue;const p=O(u*3.2+18*s,h*2.7,c*3.2),f=O(u*8.1,h*6.9+25*s,c*8.1),w=T((h+.54)/.65),x=t?(O(u*18,h*31,c*18)-.5)*.078:0,v=m+(p-.48)*(t?.21:.145)+(f-.5)*(.024+.098*w)+x,y=T((h-a+(p-.5)*.022)/(t?.041:.072)),z=T(t?(v+.025)/.1:(v+.017)/.071),S=l*T((v+.074)/.09),N=k(S,.78+.22*p,z)*y;d[n+g*(i+g*(r+g*s))]=Math.round(N*255)}}const e=new Fe(d,g,g,g*L.length);return e.format=De,e.type=Re,e.minFilter=e.magFilter=G,e.wrapS=e.wrapT=e.wrapR=He,e.needsUpdate=!0,e}function Ye(d,e,s,o,t){if(Math.max(Math.abs(s),Math.abs(o),Math.abs(t))>=1)return 0;const a=Math.round((s*.5+.5)*(g-1)),l=Math.round((o*.5+.5)*(g-1)),r=Math.round((t*.5+.5)*(g-1));return d.image.data[a+g*(l+g*(r+g*e))]/255}function M(d,e,s){let o=Math.imul(d,374761393)+Math.imul(e,668265263)+Math.imul(s,1274126177);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967295}function T(d){const e=Math.max(0,Math.min(1,d));return e*e*(3-2*e)}function k(d,e,s){return d+(e-d)*s}function O(d,e,s){const o=Math.floor(d),t=Math.floor(e),a=Math.floor(s),l=T(d-o),r=T(e-t),i=T(s-a),n=k(k(M(o,t,a),M(o+1,t,a),l),k(M(o,t+1,a),M(o+1,t+1,a),l),r),u=k(k(M(o,t,a+1),M(o+1,t,a+1),l),k(M(o,t+1,a+1),M(o+1,t+1,a+1),l),r);return k(n,u,i)}const de=`
  uniform highp sampler3D uDensity;
  float densityAt(vec3 p, float shape) {
    if (any(greaterThan(abs(p), vec3(1.0)))) return 0.0;
    vec3 uv = p * 0.5 + 0.5;
    uv = (uv * ${g-1}.0 + 0.5) / ${g}.0;
    uv.z = (uv.z + shape) / ${L.length}.0;
    return texture(uDensity, uv).r;
  }
`,Xe=[[345,150,-191,173,80,154],[568,192,300,212,122,226],[-521,175,465,164,105,161],[-696,212,-411,241,142,236],[2260,970,-1330,420,17,1120],[-2620,1080,1490,1080,21,510]];class oe{constructor(e,s){this.seed=e;const o=s.find(({id:r})=>r==="home-lookkit")??s.find(({id:r})=>r==="graybox-a")??s[0];this.anchor=o?.origin??{x:0,y:0,z:0};const t=o?.anchors.roosts[0]?.position??{x:0,y:24,z:0},a=[{id:`${o?.id??"world"}/thermal0001`,x:this.anchor.x+t.x-28,y:this.anchor.y+t.y,z:this.anchor.z+t.z+6,warmth:1,radius:43,height:104}];o?.id==="home-lookkit"&&s.some(r=>r.id==="flipped-kits")&&a.push(ze.crossingThermal);const l=new ye(e,s.map(({id:r,origin:i,farProxy:n})=>({id:r,origin:i,radius:n.radius})));this.air=new xe(l,{thermals:a});for(let r=0;r<3;r++)for(let i=0;i<10;i++){const n=r*10+i,u=P(Math.sin(n*324.5+e*.017)*43652.7),h=(i+.5+r*.36+(u-.5)*.67)*Math.PI/5,c=Math.cos(h)>.96?h+Math.sign(Math.sin(h))*(.26+r*.06):h,m=1660+r*1900+u*760,p={x:this.anchor.x+Math.cos(c)*m,y:130+r*215+u*(435+r*205),z:this.anchor.z+Math.sin(c)*m},f=.49+.59*P(u*13.27),w=.59+1.12*P(u*31.61),x=.7+.53*P(u*8.13),v={x:(235*f+r*85)*x,y:(88*f+r*31)*w,z:(216*f+r*71)/x};this.backgrounds.push({id:`cloud${String(n+7).padStart(4,"0")}`,center:p,bounds:v,baseHeight:p.y-v.y,shape:n%3===2?3:n%3,opacity:.71+u*.23,storm:0})}}seed;air;anchor;backgrounds=[];cloudsAt(e,s){const o=this.sampleClouds(e,s);for(;;){const t=o.next();if(t.done)return t.value}}*sampleClouds(e,s){const{weather:o}=this.air,t=o.weatherAt(this.anchor.x,this.anchor.z,0).cloudWind,a=[],l=8*Math.sin(e/120);for(const[c,[m,p,f,w,x,v]]of Xe.entries()){const y={x:this.anchor.x+m+l*t.x,y:this.anchor.y+p,z:this.anchor.z+f+l*t.z},z=o.weatherAt(y.x,y.z,e);a.push({id:`cloud000${c+1}`,center:y,baseHeight:y.y-x,bounds:{x:w,y:x,z:v},shape:c>=4?2:c,opacity:c>=4?.25+z.cover*.15:.84+z.cover*.17,storm:z.stormIntensity*.52}),yield}const r=this.air.thermalCapsAt(e).map(c=>({...c,shape:2,storm:0})),i=s?.fronts??o.frontsAt(e),n=[...a,...r,...this.backgrounds];if(i.length===0)return n;const u=i.some(c=>c.strength>.25&&Math.hypot(c.center.x-this.anchor.x,c.center.z-this.anchor.z)<12e3),h=[];for(const c of n){if(u){yield;continue}let m=0;for(const f of i){const w=c.center.x-f.center.x,x=c.center.z-f.center.z,v=Math.hypot(w,x),y=Math.max(f.halfLength,f.halfWidth*5.5)+Math.max(c.bounds.x,c.bounds.z);m=Math.max(m,f.strength*(1-we(y*.68,y*1.14,v)))}const p=be(c.opacity,0,m);p>.05&&h.push({...c,opacity:p}),yield}for(const c of i){const m=s?.observer??{...this.anchor,y:this.anchor.y+60};Math.hypot(c.precipitationCenter.x-m.x,c.precipitationCenter.z-m.z)>1e3?h.push(...Te(c,m)):h.push(Ee(c)),yield}return h}}function P(d){return d-Math.floor(d)}const me=`
uniform vec3 uMoon;
uniform float uStarPixelAngle;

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

// A cubed sphere keeps the same scale near the zenith and the horizon.
vec3 starField(vec3 ray, float grid, float seconds) {
  vec3 axis = abs(ray);
  vec3 face;
  if (axis.x >= max(axis.y, axis.z)) face = vec3(ray.zy / axis.x, sign(ray.x));
  else if (axis.y >= axis.z) face = vec3(ray.xz / axis.y, 3.0 + sign(ray.y));
  else face = vec3(ray.xy / axis.z, 6.0 + sign(ray.z));
  vec2 field = (face.xy * 0.5 + 0.5) * grid;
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

#ifdef DETAILED_NIGHT_SKY
float galacticDust(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = smoothstep(vec2(0.0), vec2(1.0), fract(p));
  float a = starHash(vec3(cell, 7.0)).x;
  float b = starHash(vec3(cell + vec2(1.0, 0.0), 7.0)).x;
  float c = starHash(vec3(cell + vec2(0.0, 1.0), 7.0)).x;
  float d = starHash(vec3(cell + 1.0, 7.0)).x;
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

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

float moonDisc(float lunarDistance) {
  return 1.0 - smoothstep(0.023, 0.026, lunarDistance);
}

vec3 nightStars(vec3 ray, float grid, float seconds) {
  if (ray.y <= 0.012) return vec3(0.0);
  vec3 starlight = starField(ray, grid, seconds);
#ifdef DETAILED_NIGHT_SKY
  starlight += milkyWay(ray);
#endif
  return starlight * (1.0 - moonDisc(length(ray - uMoon)));
}

vec3 moonGlow(vec3 ray) {
  vec3 side = normalize(cross(uMoon, vec3(0.0, 1.0, 0.0)));
  float lunarDistance = length(ray - uMoon);
  float disc = moonDisc(lunarDistance);
  float phase = smoothstep(0.020, 0.023, length(ray - normalize(uMoon + side * 0.016)));
  float halo = 0.076 * exp(-lunarDistance * 36.0) + 0.018 * exp(-lunarDistance * 11.0);
  vec3 crescent = mix(vec3(0.95, 0.87, 0.69), vec3(2.4, 2.2, 1.8), phase);
  return disc * crescent + halo * vec3(0.73, 0.83, 1.0);
}
`,pe=he*3,E=80,R=5,Ke=`
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,K=`
uniform mat4 uWorldFromClip;
uniform vec3 uEye;
uniform sampler2D uDepth;
uniform vec2 uCameraPlanes;
vec3 worldAt(vec2 uv, float depth) {
  vec4 p = uWorldFromClip * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
  return p.xyz / p.w;
}
float encoded(float metres) { return clamp(log2(1.0 + metres) / 15.0, 0.0, 1.0); }
float sceneLimit(float depth) { return depth < 1.0 ? length(worldAt(vUv, depth) - uEye) : 24000.0; }
float sceneGuide(float depth) {
  float near = uCameraPlanes.x, far = uCameraPlanes.y;
  return encoded(near / (1.0 - depth * (1.0 - near / far)));
}
`,J=`
uniform vec3 uSun;
uniform float uTwilight, uNight, uEvening;
uniform vec4 uStormMist;
vec3 cloudLight(float illumination, float storm, float glare) {
  vec3 shade = mix(vec3(0.22, 0.32, 0.52), vec3(0.27, 0.31, 0.49), uTwilight);
  vec3 light = mix(vec3(1.22, 1.19, 1.14), vec3(1.24, 0.98, 0.73), uTwilight);
  shade = mix(shade, vec3(0.024, 0.031, 0.042), storm);
  light = mix(light, mix(vec3(0.095, 0.11, 0.13), vec3(0.15, 0.13, 0.13), uTwilight), storm);
  // Moonlit clouds stay cool blue; warm or neutral greys read as a sunset at night.
  shade = mix(shade, vec3(0.002, 0.004, 0.010), uNight);
  light = mix(light, vec3(0.008, 0.016, 0.032), uNight);
  return mix(shade, light, smoothstep(0.09, 0.84, illumination))
    + glare * (1.0 - storm) * mix(vec3(0.23, 0.16, 0.10), vec3(0.34, 0.46, 0.66), uNight)
      * mix(1.0, 0.16, uNight);
}
`,fe=`
void basis(float bearing, float elevation, out vec3 look, out vec3 side, out vec3 up) {
  side = vec3(cos(bearing), 0.0, -sin(bearing));
  look = vec3(sin(bearing) * cos(elevation), sin(elevation), cos(bearing) * cos(elevation));
  up = cross(look, side);
}
`,Je=`
in vec2 vUv;
out vec4 atlasColor;
${de}
${fe}
void main() {
  vec2 cell = vUv * vec2(8.0, ${pe}.0);
  float row = floor(cell.y);
  float shape = floor(row / 3.0);
  vec3 look, side, up;
  basis(floor(cell.x) * 0.78539816, (mod(row, 3.0) - 1.0) * 0.68, look, side, up);
  vec2 offset = (fract(cell) * 2.0 - 1.0) * 1.65;
  vec3 origin = side * offset.x + up * offset.y;
  float transmittance = 1.0;
  float luminance = 0.0;
  for (int i = 0; i < 30; i++) {
    vec3 p = origin + look * (1.6 - (float(i) + 0.5) * (3.2 / 30.0));
    float d = densityAt(p, shape);
    if (d < 0.005) continue;
    float a = 1.0 - exp2(-d * 0.90);
    float shadow = densityAt(p + vec3(-0.11, 0.28, -0.09), shape);
    float lit = clamp(0.19 + p.y * 0.22 + 0.65 * (1.0 - shadow), 0.0, 1.0);
    if (shape == ${D}.0) {
      float upper = smoothstep(-0.84, 0.79, p.y);
      lit = (0.13 + 0.82 * (1.0 - shadow)) * mix(0.38, 1.0, upper);
    }
    luminance += transmittance * a * lit;
    transmittance *= 1.0 - a;
  }
  atlasColor = vec4(luminance, 0.0, 0.0, 1.0 - transmittance);
}
`,Ze=`
in vec2 vUv;
layout(location = 0) out vec4 cloud;
layout(location = 1) out vec4 guide;
${de}
${K}
${J}
${fe}
uniform sampler2D uAtlas, uHistory, uHistoryGuide;
uniform mat4 uPreviousClipFromWorld;
uniform vec3 uPreviousEye, uMoon;
uniform bool uReuse;
uniform float uJitter, uNearClear;
uniform int uCount, uSteps, uShadowSteps;
uniform vec4 uCenterShape[${E}], uExtentOpacity[${E}];
uniform vec4 uStormLod[${E}];
uniform vec4 uStormFlash;
uniform int uCasterCount;
uniform vec4 uCasterCenter[${R}], uCasterExtent[${R}];

float surfaceShadow(vec3 receiver) {
  float daylight = smoothstep(0.07, 0.25, uSun.y);
  if (daylight <= 0.0 || uNight > 0.8) return 0.0;
  vec2 sunSlope = uSun.xz / uSun.y;
  float shade = 0.0;
  for (int i = 0; i < ${R}; i++) {
    if (i >= uCasterCount) break;
    vec4 center = uCasterCenter[i], extent = uCasterExtent[i];
    if (receiver.y >= center.y + extent.y) continue;
    vec2 shear = sunSlope * extent.y / extent.xz;
    vec2 p = (receiver.xz - center.xz + (center.y - receiver.y) * sunSlope) / extent.xz;
    if (any(greaterThan(abs(p), vec2(1.0) + abs(shear)))) continue;
    vec2 low = p - shear * 0.40, high = p + shear * 0.31;
    float d = densityAt(vec3(low.x, -0.40, low.y), center.w) * 0.67;
    d += densityAt(vec3(high.x, 0.31, high.y), center.w) * 0.46;
    shade = max(shade, (1.0 - exp2(-d * 2.6)) * extent.w);
  }
  return 0.59 * shade * daylight;
}

vec4 sampleAtlas(vec3 eye, vec3 ray, float shape, float storm, float glare) {
  vec3 normal = normalize(eye);
  vec3 p = eye - ray * dot(eye, normal) / min(-0.0001, dot(ray, normal));
  float azimuth = mod(atan(normal.x, normal.z) * 1.27323954 + 8.0, 8.0);
  float elev = clamp(asin(normal.y) / 0.68 + 1.0, 0.0, 2.0);
  vec2 average = vec2(0.0);
  for (int i = 0; i < 2; i++) {
    float index = mod(floor(azimuth) + float(i), 8.0);
    for (int j = 0; j < 2; j++) {
      float band = min(2.0, floor(elev) + float(j));
      vec3 look, side, up;
      basis(index * 0.78539816, (band - 1.0) * 0.68, look, side, up);
      vec2 local = vec2(dot(p, side), dot(p, up)) / 3.3 + 0.5;
      vec2 uv = (vec2(index, shape * 3.0 + band) + clamp(local, 0.012, 0.988)) / vec2(8.0, ${pe}.0);
      float weight = (i == 0 ? 1.0 - fract(azimuth) : fract(azimuth)) * (j == 0 ? 1.0 - fract(elev) : fract(elev));
      average += texture(uAtlas, uv).ra * weight;
    }
  }
  if (shape == ${D}.0) average.y = 1.0 - exp2(-average.y * 64.0);
  else if (storm > 0.01) {
    float opacity = average.y;
    // At far LOD the storm bank is atlas-rendered, so lift its optical depth here too.
    float stormExtinction = storm > 0.65 ? 44.0 : 22.0;
    average.y = 1.0 - exp2(-opacity * (1.0 + stormExtinction * storm));
    average.x *= average.y / max(0.001, opacity);
  }
  return vec4(cloudLight(average.x / max(0.01, average.y), storm, glare) * average.y, average.y);
}

vec3 toCloudFrame(vec3 point, vec2 heading) {
  return vec3(dot(point.xz, heading), point.y, dot(point.xz, vec2(-heading.y, heading.x)));
}

vec3 stormGlow(vec3 point) {
  vec3 delta = point - uStormFlash.xyz;
  float glow = uStormFlash.w * exp2(-dot(delta, delta) / (220.0 * 220.0));
  return glow * vec3(0.73, 0.70, 1.0);
}

vec4 integrate(vec3 eye, vec3 ray, vec3 worldRay, vec3 stepSun, vec3 size, vec2 span,
  float shape, float strength, float storm, float glare, float noise, out float moment) {
  bool tower = shape == ${D}.0;
  int steps = tower && uSteps == 17 ? (span.x > 1850.0 ? 20 : 23) : uSteps;
  float stride = (span.y - span.x) / float(steps);
  float t = span.x + stride * (tower ? 0.50 + (noise - 0.50) * 6.0 : noise);
  // Storm towers need enough optical depth to hide the blue sky behind the front.
  // Fair-weather clouds keep the softer, translucent integration.
  // Storm-bank cumulus carries stronger storm values than ordinary clouds;
  // densify those puffs while leaving the close storm tower unchanged.
  float extinction = 0.070 * mix(1.0, tower ? 48.0 : (storm > 0.65 ? 44.0 : 5.5), storm)
    * strength * max(1.0, 24.0 / size.y);
  float lowCap = 1.0 - smoothstep(15.0, 17.0, size.y);
  float interior = 0.0;
  if (span.x < 0.25) interior = smoothstep(0.035, 0.33, densityAt(eye, shape)) * (1.0 - uNight) * (1.0 - storm);
  vec4 acc = vec4(0.0);
  moment = 0.0;
  for (int i = 0; i < 36; i++) {
    if (i >= steps || acc.a > 0.994) break;
    vec3 p = eye + ray * t;
    float d = densityAt(p, shape);
    if (d > 0.005) {
      float shadow = densityAt(p + stepSun * (tower ? 0.105 : 0.16), shape) * 0.86;
      if (uShadowSteps > 1) shadow += densityAt(p + stepSun * 0.39, shape) * 0.52;
      if (uShadowSteps > 2) shadow += densityAt(p + stepSun * 0.72, shape) * 0.31;
      float direct = exp2(-shadow * 2.65);
      float rise = smoothstep(-0.73, 0.72, p.y);
      float bounce = 0.08;
      if (lowCap > 0.0) {
        float folds = sin(p.x * 5.4 + p.z * 2.5) * sin(p.z * 4.4 - p.x * 1.8);
        float side = smoothstep(-0.7, 0.74, dot(p.xz, vec2(0.64, -0.77)));
        bounce = mix(bounce, 0.05 + (0.16 * side + 0.21 * smoothstep(-0.66, 0.76, folds)) * (1.0 - rise), lowCap);
      }
      float lit = clamp(bounce + 0.35 * rise + (0.55 + 0.21 * rise) * direct, 0.0, 1.0);
      if (tower) {
        float underside = smoothstep(-0.88, -0.24, p.y);
        float crown = smoothstep(0.50, 0.82, p.y);
        lit = (0.15 + 0.65 * direct + 0.21 * crown) * mix(0.42, 0.80 + 0.20 * crown, underside);
      }
      float edgeLight = glare * direct * (1.0 - d) * (1.0 + 1.20 * uTwilight);
      vec3 color = cloudLight(lit, storm, edgeLight);
      if (tower && uStormFlash.w > 0.0) {
        color += stormGlow(uEye + worldRay * t) * (0.65 + 0.35 * d);
      }
      color += vec3(0.16, 0.062, 0.024) * uTwilight * rise * direct * (1.0 - storm);
      if (interior > 0.01) {
        // Follow the sun to the upper part of the volume. Openings illuminate long paths in the mist.
        vec2 aperture = p.xz + stepSun.xz * (0.56 - p.y) / max(0.20, stepSun.y);
        float first = 1.0 - smoothstep(0.012, 0.135, abs(aperture.y - 0.31 * aperture.x + 0.76));
        float second = 1.0 - smoothstep(0.016, 0.098, abs(aperture.y + 0.16 * aperture.x + 0.52));
        float shafts = (first * 0.82 + second * 0.58) * (0.38 + 0.62 * direct);
        float curl = sin(3.7 * p.z - 1.7 * p.x);
        float bank = 1.0 - smoothstep(0.023, 0.19, abs(p.y + 0.25 + 0.19 * curl + 0.42 * p.x));
        float veil = 1.0 - smoothstep(0.018, 0.15, abs(p.y - 0.22 - 0.33 * p.x + 0.12 * curl));
        float scatter = clamp(direct + bank * 0.61 + veil * 0.57, 0.0, 1.0);
        vec3 multipleScatter = mix(vec3(0.47, 0.56, 0.71), vec3(0.98, 0.98, 0.97), scatter);
        color = mix(color, multipleScatter, interior * 0.79);
        color += shafts * interior * vec3(0.58, 0.49, 0.37);
      }
      float clear = smoothstep(uNearClear, uNearClear + 12.0, t);
      float a = 1.0 - exp2(-stride * d * extinction * clear);
      float weight = (1.0 - acc.a) * a;
      acc += weight * vec4(color, 1.0);
      moment += weight * t;
    }
    t += stride;
  }
  if (acc.a > 0.007 && interior < 0.01) {
    float luma = dot(acc.rgb, vec3(0.2126, 0.7152, 0.0722)) / acc.a;
    float contour = smoothstep(0.052, 0.86, acc.a);
    float scale = mix(1.0, contour / acc.a, 0.76 * smoothstep(0.47, 0.87, luma));
    acc *= scale;
    moment *= scale;
  }
  if (tower && acc.a > 0.001) {
    float dense = 1.0 - exp2(-acc.a * 64.0);
    acc.rgb *= dense / acc.a;
    acc.a = dense;
  }
  return acc;
}

void main() {
  vec3 ray = normalize(worldAt(vUv, 1.0) - uEye);
  float depth = texture(uDepth, vUv).r;
  float limit = sceneLimit(depth);
  vec3 pixel = fract(gl_FragCoord.xyx * vec3(0.1031, 0.11369, 0.13787));
  pixel += dot(pixel, pixel.yzx + 19.19);
  float noise = mix(0.465, 0.535, fract((pixel.x + pixel.y) * pixel.z + uJitter));
  float glare = pow(max(0.0, dot(ray, normalize(mix(uSun, uMoon, uNight)))), 6.0);
  cloud = vec4(0.0);
  float totalMoment = 0.0;
  for (int i = 0; i < ${E}; i++) {
    if (i >= uCount || cloud.a > 0.993) break;
    vec3 size = uExtentOpacity[i].xyz;
    float shape = uCenterShape[i].w, storm = uStormLod[i].x;
    bool tower = shape == ${D}.0;
    vec2 heading = uStormLod[i].zw;
    vec3 offset = uEye - uCenterShape[i].xyz;
    vec3 eye = (tower ? toCloudFrame(offset, heading) : offset) / size;
    vec3 localRay = (tower ? toCloudFrame(ray, heading) : ray) / size;
    vec3 inv = 1.0 / mix(vec3(1e-7), localRay, greaterThan(abs(localRay), vec3(1e-7)));
    vec3 a = (-1.0 - eye) * inv, b = (1.0 - eye) * inv;
    vec3 entry = min(a, b), exit = max(a, b);
    float first = max(0.0, max(entry.x, max(entry.y, entry.z)));
    float last = min(limit, min(exit.x, min(exit.y, exit.z)));
    if (last <= first) continue;
    float strength = uExtentOpacity[i].w, lod = uStormLod[i].y;
    float moment = 0.0;
    vec4 contribution = vec4(0.0);
    if (lod < 0.999) {
      vec3 sun = normalize(mix(uSun, uMoon, uNight));
      vec3 stepSun = normalize((tower ? toCloudFrame(sun, heading) : sun) / size);
      contribution = integrate(eye, localRay, ray, stepSun, size, vec2(first, last), shape, strength, storm, glare, noise, moment);
    }
    if (lod > 0.001) {
      vec4 card = sampleAtlas(eye, localRay, shape, storm, glare);
      float plane = clamp(-dot(eye, localRay) / dot(localRay, localRay), first, last);
      if (tower && uStormFlash.w > 0.0) card.rgb += card.a * stormGlow(uEye + ray * plane);
      float air = smoothstep(1300.0, 8200.0, plane) * (1.0 - uNight) * (1.0 - storm);
      vec3 airColor = mix(vec3(0.55, 0.70, 0.86), vec3(0.82, 0.53, 0.46), uTwilight);
      card.rgb = mix(card.rgb, card.a * airColor, air * 0.62);
      card *= strength * smoothstep(first, first + 0.35 * length(size), last);
      moment = mix(moment, card.a * plane, lod);
      contribution = mix(contribution, card, lod);
    }
    totalMoment += (1.0 - cloud.a) * moment;
    cloud += (1.0 - cloud.a) * contribution;
  }
  float cloudDistance = totalMoment / max(0.0001, cloud.a);
  if (uStormMist.w > 0.0) {
    float mist = uStormMist.w * (1.0 - exp2(-cloudDistance * 0.008));
    cloud.rgb = mix(cloud.rgb, cloud.a * uStormMist.rgb, mist);
  }
  float groundShade = 0.0;
  if (depth < 1.0 && limit < 2900.0 && uCasterCount > 0) {
    groundShade = surfaceShadow(uEye + ray * limit) * (1.0 - smoothstep(2200.0, 2900.0, limit));
  }
  guide = vec4(encoded(cloudDistance), sceneGuide(depth), groundShade, 1.0);
  if (!uReuse || cloud.a < 0.008) return;
  vec3 point = uEye + ray * cloudDistance;
  vec4 oldClip = uPreviousClipFromWorld * vec4(point, 1.0);
  if (oldClip.w <= 0.0) return;
  vec2 oldUv = oldClip.xy / oldClip.w * 0.5 + 0.5;
  if (any(lessThan(oldUv, vec2(0.001))) || any(greaterThan(oldUv, vec2(0.999)))) return;
  vec2 oldGuide = texture(uHistoryGuide, oldUv).rg;
  vec4 history = texture(uHistory, oldUv);
  float delta = abs(oldGuide.x - encoded(distance(point, uPreviousEye)));
  float trust = 1.0 - smoothstep(0.009, 0.036, delta);
  trust *= 1.0 - smoothstep(0.011, 0.045, abs(oldGuide.y - guide.y));
  trust *= 1.0 - smoothstep(0.075, 0.31, abs(history.a - cloud.a));
  cloud = mix(cloud, history, trust * mix(0.62, 0.79, smoothstep(0.33, 0.96, cloud.a)));
}
`,ge=`
#define DETAILED_NIGHT_SKY
${me}
uniform vec3 uSkyAnchor;
uniform float uTime;

float wisp(vec2 p, float bend) {
  float envelope = 1.0 - smoothstep(0.12, 1.0, abs(p.x));
  float curve = bend * (0.45 * sin(p.x * 3.1) + 0.09 * sin(p.x * 9.0));
  float ribbon = 1.0 - smoothstep(0.10, 0.95, abs(p.y - curve) / max(0.06, envelope));
  float fibers = 0.76 + 0.24 * sin(p.x * 17.0 + p.y * 6.0);
  return ribbon * fibers * envelope;
}
float domeMist(vec3 ray) {
  return uStormMist.w * (1.0 - 0.5 * smoothstep(0.0, 0.65, ray.y));
}

vec3 dome(vec3 ray) {
  float height = max(0.0, ray.y);
  float sunDot = max(0.0, dot(ray, uSun));
  vec3 horizon = mix(vec3(0.53, 0.76, 0.93), vec3(0.47, 0.64, 0.85), uTwilight);
  horizon = mix(horizon, vec3(1.00, 0.67, 0.39), uTwilight * sunDot * sunDot);
  vec3 zenith = mix(vec3(0.039, 0.22, 0.63), vec3(0.075, 0.23, 0.54), uTwilight);
  horizon = mix(horizon, mix(vec3(0.75, 0.49, 0.31), vec3(1.0, 0.57, 0.22), sunDot), uEvening);
  zenith = mix(zenith, vec3(0.15, 0.36, 0.64), uEvening);
  vec3 color = mix(horizon, zenith, pow(smoothstep(0.0, mix(0.62, 0.47, uTwilight), height), 0.63));
  if (uNight > 0.0) {
    color = mix(color, nightGradient(height), uNight);
    color += moonGlow(ray) * uNight * uNight;
  }
  float sun = 1.0 - smoothstep(0.012, 0.016, length(ray - uSun));
  color += (1.0 - uNight) * (sun * vec3(1.0, 0.89, 0.65)
    + pow(sunDot, 19.0) * mix(vec3(0.11, 0.09, 0.04), vec3(0.39, 0.20, 0.06), uTwilight)
    + pow(sunDot, 370.0) * vec3(0.28, 0.16, 0.06));
  if (uTwilight > 0.02 && height > 0.035) {
    vec3 p = uEye - uSkyAnchor + ray * ((uSkyAnchor.y + 1280.0 - uEye.y) / height);
    p.z += uTime * 0.65;
    float first = wisp(vec2((p.z + 1590.0) / 610.0, (p.x - 3230.0 - p.z * 0.35) / 227.0), 0.84);
    float tail = wisp(vec2((p.z + 510.0) / 395.0, (p.x - 3140.0 - p.z * 0.35) / 130.0), 0.68);
    float second = wisp(vec2((p.z - 990.0) / 1050.0, (p.x - 5210.0 + p.z * 0.26) / 98.0), -0.89);
    float thread = wisp(vec2((p.z - 145.0) / 500.0, (p.x - 3690.0 + p.z * 0.09) / 119.0), 0.82);
    float wisps = max(max(first, tail * 0.81), max(second, thread * 0.69));
    color = mix(color, mix(vec3(0.77, 0.48, 0.49), vec3(1.0, 0.72, 0.47), sunDot), wisps * uTwilight * 0.61);
  }
  return mix(color, uStormMist.rgb, domeMist(ray));
}
`,et=`
in vec2 vUv;
out vec4 outputColor;
#define gl_FragColor outputColor
${K}
${J}
${ge}
void main() {
  // Start alpha at zero so scene blending records the coverage in front of the dome.
  gl_FragColor = vec4(dome(normalize(worldAt(vUv, 1.0) - uEye)), 0.0);
  #include <colorspace_fragment>
}
`,tt=`
in vec2 vUv;
out vec4 outputColor;
#define gl_FragColor outputColor
${K}
${J}
${ge}
uniform sampler2D uScene, uCloud, uGuide;
uniform bool uSceneHasDome;
uniform vec4 uAdditiveBackground;
vec4 depthUpsample(float sceneDistance, inout float groundShade) {
  ivec2 dimensions = textureSize(uCloud, 0);
  vec2 p = vUv * vec2(dimensions) - 0.5;
  ivec2 start = ivec2(floor(p));
  vec2 f = fract(p);
  vec4 color = vec4(0.0);
  float total = 0.0;
  float shade = 0.0;
  for (int y = 0; y < 2; y++) {
    for (int x = 0; x < 2; x++) {
      ivec2 coord = clamp(start + ivec2(x, y), ivec2(0), dimensions - 1);
      vec2 guide = texelFetch(uGuide, coord, 0).gb;
      float bilinear = (x == 0 ? 1.0 - f.x : f.x) * (y == 0 ? 1.0 - f.y : f.y);
      float weight = bilinear * (1.0 - smoothstep(0.008, 0.042, abs(sceneDistance - guide.x)));
      color += texelFetch(uCloud, coord, 0) * weight;
      shade += guide.y * weight;
      total += weight;
    }
  }
  groundShade = shade / max(total, 0.065);
  return color / max(total, 0.065);
}

void main() {
  float depth = texture(uDepth, vUv).r;
  gl_FragDepth = depth;
  vec4 cloud = texture(uCloud, vUv);
  vec2 guide = texture(uGuide, vUv).gb;
  float shade = depth < 1.0 ? guide.y : 0.0;
  if (cloud.a > 0.0 || shade > 0.0) {
    float limit = sceneGuide(depth);
    // Most pixels have smooth scene depth. Gather individually at silhouettes and disocclusions.
    if (limit < 0.89 && abs(guide.x - limit) > 0.004) cloud = depthUpsample(limit, shade);
  }
  vec3 background;
  vec3 skyRay = vec3(0.0, 1.0, 0.0);
  if (depth < 1.0) {
    background = texture(uScene, vUv).rgb;
  } else {
    skyRay = normalize(worldAt(vUv, 1.0) - uEye);
    vec4 sky = uSceneHasDome ? texture(uScene, vUv) : vec4(dome(skyRay), 0.0);
    background = sky.rgb;
    // Rain blends into the scene's alpha. Thin volumetric cloud scatters point sources.
    float visibility = clamp(1.0 - sky.a, 0.0, 1.0) * (1.0 - smoothstep(0.025, 0.20, cloud.a));
    if (uNight > 0.0 && visibility > 0.0) {
      background += nightStars(skyRay, 132.0, uTime) * (uNight * uNight * visibility * (1.0 - domeMist(skyRay)));
    }
    // Carry additive light from the flat scene background into the procedural sky.
    if (uAdditiveBackground.w > 0.0) {
      background += max(vec3(0.0), texture(uScene, vUv).rgb - uAdditiveBackground.rgb);
    }
  }
  if (depth >= 1.0 && uStormMist.w > 0.0) {
    background = mix(background, uStormMist.rgb, min(0.58, uStormMist.w * 0.68));
  }
  background *= 1.0 - shade * vec3(1.0, 0.85, 0.70);
  gl_FragColor = vec4(background * (1.0 - cloud.a) + cloud.rgb, 1.0);
  // Keep the moon disc readable when a thin cloud passes in front of it.
  if (depth >= 1.0 && uNight > 0.0) gl_FragColor.rgb += moonGlow(skyRay) * uNight * uNight * cloud.a;
  #include <colorspace_fragment>
}
`;function U(d,e){return new ce({glslVersion:ue,vertexShader:Ke,fragmentShader:d,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function ie(){return new X(1,1,{count:2,depthBuffer:!1,minFilter:G,magFilter:G})}class st{constructor(e,s){this.renderer=e,this.manifests=s,this.passScene.name="Sky",this.field=new oe(1,s),this.gl=e.getContext(),this.timer=this.gl.getExtension("EXT_disjoint_timer_query_webgl2"),this.triangle.geometry.setAttribute("position",new re([-1,-1,0,3,-1,0,-1,3,0],3)),this.triangle.frustumCulled=!1,this.passScene.add(this.triangle),this.autoReset=e.info.autoReset,e.info.autoReset=!1,e.domElement.addEventListener("webglcontextrestored",this.restoreContext)}renderer;manifests;field;cloudSamples=[];cloudRefresh;horizon=new F;daylight={sun:new b,moon:new b,twilight:0,night:0};sceneColor=new X(1,1,{depthTexture:new Le(1,1,Ge),samples:2});history=[ie(),ie()];atlas=new X(512,144*he,{depthBuffer:!1,minFilter:G,magFilter:G});density;atlasMaterial=U(Je,{uDensity:{value:null}});passScene=new Ne;passCamera=new _e;triangle=new ne(new le,new Pe);autoReset;outputSize=new I;cloudSize=new I;frustum=new Ue;bounds=new $e;center=new b;extent=new b;worldFromClip=new B;clipFromWorld=new B;lastClipFromWorld=new B;lastEye=new b;lastForward=new b;forward=new b;anchor=new b;centers=Array.from({length:E},()=>new C);extents=Array.from({length:E},()=>new C);stormLod=Array.from({length:E},()=>new C);stormFlash=new C;stormMist=new C;flashed=!1;casterCenters=Array.from({length:R},()=>new C);casterExtents=Array.from({length:R},()=>new C);common={uWorldFromClip:{value:this.worldFromClip},uEye:{value:new b},uDepth:{value:this.sceneColor.depthTexture},uSun:{value:this.daylight.sun},uMoon:{value:this.daylight.moon},uCameraPlanes:{value:new I},uTwilight:{value:0},uNight:{value:0},uEvening:{value:0},uStormMist:{value:this.stormMist}};clouds=U(Ze,{...this.common,uDensity:{value:this.density},uAtlas:{value:this.atlas.texture},uCenterShape:{value:this.centers},uExtentOpacity:{value:this.extents},uStormLod:{value:this.stormLod},uStormFlash:{value:this.stormFlash},uCasterCenter:{value:this.casterCenters},uCasterExtent:{value:this.casterExtents},uCasterCount:{value:0},uHistory:{value:null},uHistoryGuide:{value:null},uPreviousClipFromWorld:{value:this.lastClipFromWorld},uPreviousEye:{value:this.lastEye},uReuse:{value:!1},uJitter:{value:0},uNearClear:{value:0},uCount:{value:0},uSteps:{value:0},uShadowSteps:{value:0}});domeLight={uTime:{value:0},uSkyAnchor:{value:this.anchor},uStarPixelAngle:{value:0}};dome=U(et,{...this.common,...this.domeLight});composite=Object.assign(U(tt,{...this.common,...this.domeLight,uScene:{value:this.sceneColor.texture},uCloud:{value:null},uGuide:{value:null},uSceneHasDome:{value:!1},uAdditiveBackground:{value:new C(0,0,0,0)}}),{depthTest:!0,depthWrite:!0,depthFunc:Ie});gl;timer;timings={clouds:[],composite:[]};totals=[];queries=[];cloudTiming;quality;frame=0;lastHour=NaN;lastTime=-1/0;lastRequestedHour=NaN;atlasReady=!1;warmup=8;restoreContext=()=>{this.atlasReady=!1,this.timer=this.gl.getExtension("EXT_disjoint_timer_query_webgl2"),this.resetHistory()};shaderCompileSteps(){return this.prepareDensity(),[[this.dome,this.sceneColor],[this.atlasMaterial,this.atlas],[this.clouds,this.history[0]],[this.composite,"current"],[this.composite,null]].map(([s,o])=>()=>{const t=this.triangle.material,a=this.renderer.getRenderTarget();try{this.triangle.material=s,this.renderer.setRenderTarget(o==="current"?a:o),this.renderer.compile(this.passScene,this.passCamera)}finally{this.triangle.material=t,this.renderer.setRenderTarget(a)}})}dispose(){this.renderer.domElement.removeEventListener("webglcontextrestored",this.restoreContext),this.renderer.info.autoReset=this.autoReset,this.resetHistory(),this.sceneColor.dispose();for(const e of this.history)e.dispose();this.atlas.dispose(),this.density?.dispose(),this.atlasMaterial.dispose(),this.triangle.geometry.dispose(),this.clouds.dispose(),this.dome.dispose(),this.composite.dispose()}setSeed(e){this.field=new oe(e,this.manifests),this.cloudRefresh=void 0,this.lastRequestedHour=NaN,this.resetHistory()}resetHistory(){this.lastTime=-1/0,this.warmup=8;for(const{query:e}of this.queries)this.gl.deleteQuery(e);this.queries.length=this.timings.clouds.length=this.timings.composite.length=this.totals.length=0,this.cloudTiming=void 0}updateLight(e,s){const o=this.field.air.weather.clock;if(o.advance(Math.max(0,e-o.elapsedSeconds)),s!==this.lastRequestedHour){const{hour:r}=o.clockAt();o.setHour(s),this.lastRequestedHour=s,Math.abs(r-s)>.2&&this.resetHistory()}const{hour:t}=o.clockAt();Se(t);const a=Ce(t,this.daylight.sun);Me(t,this.daylight.moon),this.daylight.night=this.common.uNight.value=1-_.smoothstep(a,-.13,.04),this.daylight.twilight=this.common.uTwilight.value=(1-_.smoothstep(a,.09,.63))*(1-this.daylight.night);const l=this.common.uEvening.value=ke(t)*(1-this.daylight.night);this.horizon.setRGB(.53,.76,.93).lerp(this.sunsetColor,this.daylight.twilight).lerp(this.eveningFog,l).lerp(this.nightColor,this.daylight.night),this.currentHour=t}currentHour=10;get night(){return this.daylight.night}suspend(){this.sceneColor.setSize(1,1);for(const e of this.history)e.setSize(1,1);this.resetHistory()}sunsetColor=new F().setRGB(.47,.64,.85);eveningFog=new F().setRGB(.67,.45,.34);nightColor=new F().setRGB(.021,.034,.069);sampleClouds(e,s,o){const t=o?1/0:performance.now()+1.25;for(o&&(this.cloudRefresh=void 0),this.cloudRefresh??=this.field.sampleClouds(e,s);performance.now()<t;){const a=this.cloudRefresh.next();if(a.done){this.cloudSamples=a.value,this.cloudRefresh=void 0;break}}}render(e,s,o,t,a,l){const r=this.renderer;this.quality!==a&&(this.quality=a,this.resetHistory());const i=r.getRenderTarget();if(i?this.outputSize.set(i.width,i.height):r.getDrawingBufferSize(this.outputSize),this.domeLight.uStarPixelAngle.value=2/(s.projectionMatrix.elements[5]*Math.max(1,this.outputSize.y)),i?.texture.type===V&&this.sceneColor.texture.type!==V){this.sceneColor.dispose(),this.sceneColor.texture.type=V;const A=this.gl.getInternalformatParameter(this.gl.RENDERBUFFER,this.gl.RGBA16F,this.gl.SAMPLES);this.sceneColor.samples=A.some(H=>H>=2)?2:0}const n=Math.min(1,a.height/Math.max(1,this.outputSize.y),a.height*2/Math.max(1,this.outputSize.x));if(this.cloudSize.set(Math.max(1,Math.floor(this.outputSize.x*n)),Math.max(1,Math.floor(this.outputSize.y*n))),this.sceneColor.setSize(this.outputSize.x,this.outputSize.y),this.history[0].width!==this.cloudSize.x||this.history[0].height!==this.cloudSize.y){for(const A of this.history)A.setSize(this.cloudSize.x,this.cloudSize.y);this.resetHistory()}r.info.reset(),this.atlasReady||(this.prepareDensity(),this.pass(this.atlasMaterial,this.atlas),this.atlasReady=!0),s.updateMatrixWorld(),this.worldFromClip.multiplyMatrices(s.matrixWorld,s.projectionMatrixInverse),this.clipFromWorld.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.clipFromWorld),this.common.uCameraPlanes.value.set(s.near,s.far);const u=this.common.uEye.value.copy(s.position);s.getWorldDirection(this.forward);const h=this.clouds.uniforms,c=$.get(e);this.stormMist.fromArray(c?.mist??Ae);const m=c?.flash;if(m){const{position:{x:A,y:H,z:q},power:Q}=m;this.stormFlash.set(A,H,-q,Q)}else this.stormFlash.w=0;h.uCount.value=this.selectClouds(u,a.near,a.far),h.uNearClear.value=_.clamp(u.distanceTo(t)-2,0,10),h.uSteps.value=a.steps,h.uShadowSteps.value=a.shadows,h.uJitter.value=this.frame%8*.61803399,h.uReuse.value=!m&&!this.flashed&&o>=this.lastTime&&o-this.lastTime<.22&&u.distanceToSquared(this.lastEye)<30**2&&this.forward.dot(this.lastForward)>.94&&Math.abs(this.currentHour-this.lastHour)<.1;const p=this.history[this.frame%2],f=this.history[(this.frame+1)%2];h.uHistory.value=f.textures[0],h.uHistoryGuide.value=f.textures[1],this.composite.uniforms.uCloud.value=p.textures[0],this.composite.uniforms.uGuide.value=p.textures[1],this.domeLight.uTime.value=o;const{x:w,y:x,z:v}=this.field.anchor;this.anchor.set(w,x,-v);const y=c?.precipitation??!1;this.composite.uniforms.uSceneHasDome.value=y,te.delete(e),r.setRenderTarget(this.sceneColor),y?this.renderThroughDome(e,s):r.render(e,s);const z=te.delete(e),S=e.background,N=this.composite.uniforms.uAdditiveBackground.value;z&&!y&&S instanceof F?N.set(S.r,S.g,S.b,1):N.w=0,this.collectTimings();const j=this.timer&&this.gl.getQuery(this.timer.TIME_ELAPSED_EXT,this.gl.CURRENT_QUERY);this.warmup>0||j||this.queries.length>14?(this.warmup=Math.max(0,this.warmup-1),this.pass(this.clouds,p),this.pass(this.composite,i,l)):(this.measure("clouds",this.clouds,p),this.measure("composite",this.composite,i,l)),this.lastClipFromWorld.copy(this.clipFromWorld),this.lastEye.copy(u),this.lastForward.copy(this.forward),this.lastHour=this.currentHour,this.lastTime=o,this.flashed=!!m,this.frame++}prepareDensity(){return this.density??=Oe(),this.atlasMaterial.uniforms.uDensity.value=this.density,this.density}renderThroughDome(e,s){const{renderer:o}=this,{autoClear:t}=o,{background:a}=e;o.autoClear=!1,e.background=null;try{o.clear(),this.pass(this.dome,this.sceneColor),o.render(e,s)}finally{e.background=a,o.autoClear=t}}perf(){this.collectTimings();const e=[...this.totals].sort((t,a)=>t-a),s=(t,a)=>t[Math.ceil(t.length*a)-1]??null,o=t=>s([...t].sort((a,l)=>a-l),.95);return{preset:this.quality?.name,width:this.cloudSize.x,height:this.cloudSize.y,volumesInView:this.clouds.uniforms.uCount.value,gpuTimer:this.timer!==null,gpuSamples:this.timings.clouds.length,cloudsGpuMsP95:o(this.timings.clouds),compositeGpuMsP95:o(this.timings.composite),skyGpuMsMedian:s(e,.5),skyGpuMsP95:s(e,.95)}}at(e,s,o){let t=null;for(const{id:a,center:l,bounds:r,opacity:i,shape:n,heading:u}of this.field.cloudsAt(s,o)){const h=e.x-l.x,c=l.z-e.z,m=u?h*u.x-c*u.z:h,p=u?h*u.z+c*u.x:c,f=i*Ye(this.prepareDensity(),n,m/r.x,(e.y-l.y)/r.y,p/r.z);f>(t?.density??.015)&&(t={id:a,density:f})}return t}selectClouds(e,s,o){const t=this.cloudSamples,a=this.daylight.sun.y>.07?t.filter(({center:i,heading:n})=>!n&&i.y<510&&Math.hypot(i.x-e.x,i.z+e.z)<1900).sort((i,n)=>Math.hypot(i.center.x-e.x,i.center.z+e.z)-Math.hypot(n.center.x-e.x,n.center.z+e.z)).slice(0,R):[];for(const[i,{center:n,bounds:u,opacity:h,shape:c}]of a.entries())this.casterCenters[i].set(n.x,n.y,-n.z,c),this.casterExtents[i].set(u.x,u.y,u.z,h);this.clouds.uniforms.uCasterCount.value=a.length;const l=t.flatMap(i=>{if(this.center.set(i.center.x,i.baseHeight+i.bounds.y,-i.center.z),this.extent.set(i.bounds.x,i.bounds.y,i.bounds.z),i.heading){const n=Math.abs(i.heading.x),u=Math.abs(i.heading.z);this.extent.set(n*i.bounds.x+u*i.bounds.z,i.bounds.y,u*i.bounds.x+n*i.bounds.z)}return this.bounds.min.copy(this.center).sub(this.extent),this.bounds.max.copy(this.center).add(this.extent),this.frustum.intersectsBox(this.bounds)?[{cloud:i,distance:this.bounds.distanceToPoint(e)}]:[]});l.sort((i,n)=>Number(n.cloud.id.includes("/storm-bank-"))-Number(i.cloud.id.includes("/storm-bank-"))||i.distance-n.distance);const r=Math.min(E,l.length);for(let i=0;i<r;i++){const{cloud:n,distance:u}=l[i];this.centers[i].set(n.center.x,n.baseHeight+n.bounds.y,-n.center.z,n.shape),this.extents[i].set(n.bounds.x,n.bounds.y,n.bounds.z,n.opacity);const h=n.shape===D,c=h?Math.hypot(n.center.x-e.x,n.center.z+e.z):u;this.stormLod[i].set(n.storm,_.smoothstep(c,h?4800:s,h?5700:o),n.heading?.x??1,-(n.heading?.z??0))}return r}pass(e,s,o){this.triangle.material!==e&&(this.triangle.material=e),this.renderer.setRenderTarget(s),o?o(this.passScene,this.passCamera):this.renderer.render(this.passScene,this.passCamera)}measure(e,s,o,t){const a=this.timer,l=a?this.gl.createQuery():null;if(!l||!a){this.pass(s,o,t);return}this.gl.beginQuery(a.TIME_ELAPSED_EXT,l),this.pass(s,o,t),this.gl.endQuery(a.TIME_ELAPSED_EXT),this.queries.push({name:e,query:l,frame:this.frame})}collectTimings(){if(this.timer&&!(!this.queries.length||!this.gl.getQueryParameter(this.queries[0].query,this.gl.QUERY_RESULT_AVAILABLE))){if(this.gl.getParameter(this.timer.GPU_DISJOINT_EXT)){for(const{query:e}of this.queries)this.gl.deleteQuery(e);this.queries.length=0,this.cloudTiming=void 0;return}for(;this.queries.length;){const{name:e,query:s,frame:o}=this.queries[0];if(!this.gl.getQueryParameter(s,this.gl.QUERY_RESULT_AVAILABLE))break;const t=this.timings[e],a=this.gl.getQueryParameter(s,this.gl.QUERY_RESULT)/1e6;t.push(a),t.length>120&&t.shift(),e==="clouds"?this.cloudTiming={frame:o,ms:a}:this.cloudTiming?.frame===o&&(this.totals.push(this.cloudTiming.ms+a),this.totals.length>120&&this.totals.shift()),this.gl.deleteQuery(s),this.queries.shift()}}}}const ot="./assets/sky/sky_cloud_cumulus_01.png",it=`
out vec2 vClip;
void main() {
  vClip = position.xy;
  gl_Position = vec4(vClip, 1.0, 1.0);
}
`,at=`
in vec2 vClip;
out vec4 outputColor;
#define gl_FragColor outputColor
uniform mat4 uClipToView;
uniform vec3 uHorizon;
uniform float uNight, uStarGrid;
${me}
void main() {
  vec3 ray = normalize(transpose(mat3(viewMatrix)) * (uClipToView * vec4(vClip, 0.0, 1.0)).xyz);
  vec3 color = mix(uHorizon, nightGradient(ray.y), uNight);
  color += (nightStars(ray, uStarGrid, 0.0) + moonGlow(ray)) * uNight * uNight;
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
`;function rt(){const d=new le;d.setAttribute("position",new re([-1,-1,0,3,-1,0,-1,3,0],3));const e=new ce({glslVersion:ue,vertexShader:it,fragmentShader:at,depthWrite:!1,toneMapped:!1,uniforms:{uClipToView:{value:new B},uHorizon:{value:new F},uMoon:{value:new b},uNight:{value:0},uStarGrid:{value:76},uStarPixelAngle:{value:0}}}),s=new ne(d,e);return s.name="Night sky behind painted cards",s.frustumCulled=!1,s.renderOrder=1e3,s}class ae{constructor(e,s){this.scene=e,this.renderer=s,this.texture.colorSpace=Be;const o=new We;for(let t=0;t<this.cards.count;t++){const a=t*Math.PI*2/this.cards.count,l=5650+720*Math.sin(t*8.7);o.position.set(Math.sin(a)*l,420+470*(.5+.5*Math.sin(t*4.9)),Math.cos(a)*l),o.lookAt(0,0,0);const r=1200+1200*(.5+.5*Math.cos(t*3.2));o.scale.set(r,r*.36,1),o.updateMatrix(),this.cards.setMatrixAt(t,o.matrix)}this.cards.name="Painted sky cards",this.cards.visible=!1,this.cards.frustumCulled=!1,e.add(this.cards)}scene;renderer;size=new I;backdrop;texture=new je().load(ot);material=new qe({map:this.texture,color:16777215,transparent:!0,opacity:.82,depthWrite:!1,fog:!1,toneMapped:!1});nightCloud=new F().setRGB(.065,.088,.14);cards=new Qe(new Ve(1,1),this.material,14);get visible(){return this.cards.visible}shaderCompileSteps(e,s,o){return[()=>s.compile(this.cards,e,o)]}draw(e,s,o,t,a){if(this.cards.visible=!0,this.cards.position.copy(e.position),this.material.color.setRGB(1,1,1).lerp(s,.18),this.material.opacity=.84+.16*t,t<=0){this.backdrop?.removeFromParent();return}this.material.color.lerp(this.nightCloud,t);const l=this.backdrop??=rt();l.parent||this.scene.add(l);const r=l.material.uniforms;this.renderer.getDrawingBufferSize(this.size),r.uClipToView.value.copy(e.projectionMatrixInverse),r.uHorizon.value.copy(s),r.uMoon.value.copy(o),r.uNight.value=t,r.uStarGrid.value=a?45:76,r.uStarPixelAngle.value=2/(e.projectionMatrix.elements[5]*Math.max(1,this.size.y))}hide(){this.cards.visible=!1,this.backdrop?.removeFromParent()}dispose(){this.backdrop?.removeFromParent(),this.backdrop?.geometry.dispose(),this.backdrop?.material.dispose(),this.cards.removeFromParent(),this.cards.geometry.dispose(),this.material.dispose(),this.texture.dispose(),this.cards.dispose()}}const W={"sky-noon-harbour":{hour:12.5,heading:1.59,rise:10,distance:34,offset:{x:-23,y:43,z:1}},"sky-sunset-nest":{hour:20.65,heading:1.53,rise:10,distance:33,offset:{x:-21,y:57,z:-17}},"sky-inside-cloud":{hour:12.5,heading:4.6,rise:-2,distance:14,offset:{x:-29,y:-19,z:97}},"sky-under-cap":{hour:12.5,heading:1.25,rise:32,distance:40,offset:{x:-115,y:-60,z:-36}}};function nt(d,e,s){const{offset:o}=W[d];let t=e.anchor;if(d==="sky-inside-cloud"||d==="sky-under-cap"){const a=e.cloudsAt(s),r=(d==="sky-under-cap"?a.find(i=>i.id.endsWith("/thermal0001")):a[0])??a[0];t=d==="sky-under-cap"?{...r.center,y:r.baseHeight}:r.center}return{x:t.x+o.x,y:t.y+o.y,z:t.z+o.z}}function lt(d,e,s){const{rise:o,distance:t}=W[d],a=Math.sin(s),l=Math.cos(s);return{position:{x:e.x-a*t,y:e.y+7,z:e.z-l*t},target:{x:e.x+a*55,y:e.y+o,z:e.z+l*55},fov:60}}const Y=({x:d,y:e,z:s})=>new b(d,e,-s),wt={layer:"sky",create(d,{renderer:e,islands:s,horizon:o}){const t=new st(e,s);let a,l;return{shaderCompileSteps(r,i,n){return n.clouds==="cards"?(a??=new ae(d,i),a.shaderCompileSteps(r,i,d)):t.shaderCompileSteps()},connect({sim:r,registrations:i,preview:n,takeOff:u,refresh:h,setHour:c}){const m=n?n.shot??"sky-noon-harbour":void 0;for(const p of Object.keys(W))i.screens.set(p,()=>{const{hour:f,heading:w}=W[p],x=r.state.tick*se;c(f),t.updateLight(x,f),u(),r.state.target=null;const v=nt(p,t.field,x),{position:y,target:z,fov:S}=lt(p,v,w);l={id:p,gull:Y(v),eye:Y(y),target:Y(z),fov:S},r.teleport(v,w),t.resetHistory(),h()});{const p=()=>r.state.tick*se;i.state.set("clouds",()=>t.field.cloudsAt(p(),$.get(d))),i.state.set("cloudAtGull",()=>t.at(r.state.gull.position,p(),$.get(d)))}return m},reset(r){l=void 0,t.setSeed(r)},update({seconds:r,camera:i,gullPosition:n,hour:u,screen:h,quality:c,fixedView:m}){l&&(h!==l.id||n.distanceToSquared(l.gull)>64)&&(l=void 0),l&&(i.position.copy(l.eye),i.lookAt(l.target),i.fov!==l.fov&&(i.fov=l.fov,i.updateProjectionMatrix())),t.updateLight(r,u),c.clouds!=="cards"&&t.sampleClouds(r,$.get(d),!!(m||l)),d.fog?.color.copy(t.horizon),o.copy(t.horizon)},render(r,{camera:i,seconds:n,gullPosition:u,quality:h},c){h.clouds==="cards"?(a??=new ae(r,e),a.visible||t.suspend(),a.draw(i,t.horizon,t.daylight.moon,t.night,h.name==="potato"),e.info.reset(),c(r,i)):(a?.hide(),t.render(r,i,n,u,h.clouds,c))},perf:()=>({sky:a?.visible?{preset:"cards",width:0,height:0}:t.perf()}),dispose(){a?.dispose(),t.dispose()}}}};export{wt as effect};
