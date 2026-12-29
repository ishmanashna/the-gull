import{cY as G,M as O,a as F,cj as P,ck as I,cC as z,c$ as D,v as W,cn as j}from"./three.core-CYXtygng.js";import{densityGLSL as N,densityShapeCount as Y}from"./clouds-density-urLUYaGM.js";import{b as y}from"./storm-cloud-BYgmGuqW.js";import{n as K}from"./night-sky-BBvNXfcW.js";import{bS as V,bT as X,bU as q}from"./session-5_0ovRM9.js";const J=[{id:"overhead",count:8,near:200,far:700,width:[65,92],depth:[48,73],height:[30,45],base:[300,400],lobes:[11,15]},{id:"near",count:7,near:260,far:520,width:[48,72],depth:[40,64],height:[30,50],base:[120,200],lobes:[13,17]},{id:"mid",count:9,near:1150,far:1650,width:[170,250],depth:[120,180],height:[48,72],base:[150,240],lobes:[7,10]},{id:"horizon",count:20,near:3200,far:6e3,width:[440,660],depth:[260,400],height:[120,180],base:[170,300],lobes:[7,10]}];function L(u){let t=u>>>0;return()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function f([u,t],i){return u+(t-u)*i}function S(u,t,i){const r=t.y,n=Math.min(t.x,r*2),a=Math.min(t.z,r*1.65),e=u()*Math.PI*2,d=Math.cos(e),l=Math.sin(e),o=u()*.56-.28,h=.68+.18*u(),c=[],m=2+Math.max(5,Math.round(i*.65));for(let s=0;s<m;s++){const p=(s/(m-1)-.5)*1.36,v=s<2?.06:(s%2?-1:1)*(.12+u()*.18),x=s<2?.34:.33+u()*.15,b=Math.max(0,1-Math.abs(p-o)*1.32),w=Math.abs(p)/.68,A=x*(1-.3*w*w),E=.35+b*h*(s<2?.46:.39+u()*.29),B=(s<2?s===0?.35:.13:u()*.24)+w*(s%2?.28:.09);c.push([(p*d-v*l)*n,(E+B-1)*r,(p*l+v*d)*a,A*n,E*r,A*a])}return c}function ne(u,t,i){const r=L(u*7919+101),n=[];i.forEach(([a,e,d,l,o,h],c)=>{const m={x:l,y:o,z:h},s={x:t.x+a,y:t.y+e,z:t.z+d};n.push({id:`cumulus-formation-${String(c+1).padStart(2,"0")}`,center:s,baseHeight:s.y-o,bounds:m,lobes:S(r,m,7+Math.floor(r()*4)),opacity:1})});for(const a of J)for(let e=0;e<a.count;e++){const d=(e+.2+r()*.6)/a.count*Math.PI*2,l=a.near+(a.far-a.near)*r(),o={x:f(a.width,r()),y:f(a.height,r()),z:f(a.depth,r())},h=t.y+f(a.base,r());n.push({id:`cumulus-${a.id}-${String(e+1).padStart(2,"0")}`,center:{x:t.x+Math.cos(d)*l,y:h+o.y,z:t.z+Math.sin(d)*l},baseHeight:h,bounds:o,lobes:S(r,o,Math.round(f(a.lobes,r()))),opacity:1})}return n}const Z=`
void dayTones(out vec3 cream, out vec3 lilac, out vec3 blue) {
  // HDR values chosen so AgX and the grade LUT land near the paint-over's cream, lilac and base blue.
  cream = mix(vec3(5.6, 4.8, 1.1), vec3(5.2, 2.1, 0.45), uTwilight);
  lilac = mix(vec3(0.42, 0.5, 1.75), vec3(0.83, 0.32, 0.66), uTwilight);
  // Blue sits well below lilac in luminance: at lilac-adjacent values AgX crushed the strip into
  // the lilac above it, so the paint-over's distinct dark base row never read.
  blue = mix(vec3(0.15, 0.21, 0.92), vec3(2.6, 0.48, 0.16), uTwilight);
  // Moonlight only: a cloud stands a little out of the night sky and never glows by itself.
  float dark = 1.0 - pow(1.0 - uNight, 4.0);
  cream = mix(cream, vec3(0.082, 0.108, 0.175), dark);
  lilac = mix(lilac, vec3(0.034, 0.046, 0.083), dark);
  blue = mix(blue, vec3(0.012, 0.018, 0.036), dark);
}
`,$=.38,Q=`
attribute float aBase;
attribute float aBand;
attribute float aOpacity;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vLift;
varying float vBandTop;
varying float vOpacity;
void main() {
  vec4 local = instanceMatrix * vec4(position, 1.0);
  vec3 axisScale = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  vec3 n = normalize(normal / axisScale);
  vec4 world = modelMatrix * local;
  vWorld = world.xyz;
  vNormal = n;
  vLift = clamp((world.y - aBase) / max(aBand / ${$}, 1.0), 0.0, 2.0);
  vBandTop = aBase + aBand;
  vOpacity = aOpacity;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,ee=`
uniform vec3 uEye, uSun, uMoon, uHorizon;
uniform float uNight, uTwilight;
uniform vec4 uAir;
uniform vec3 uAirHaze;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vLift;
varying float vBandTop;
varying float vOpacity;
${Z}
void main() {
  vec3 cream, lilac, blue;
  dayTones(cream, lilac, blue);
  vec3 n = normalize(vNormal);
  // Keep warmth in the highlights even without the HDR finish.
  // Night, sunset and the overcast deck retain their own colours.
  float day = (1.0 - uTwilight) * (1.0 - uNight);
  cream = mix(cream, vec3(2.4, 1.83, 0.84), day);
  lilac = mix(lilac, vec3(0.55, 0.59, 0.92), day);
  blue = mix(blue, vec3(0.37, 0.405, 0.68), day);
  // Under a closed sky the low clouds lose the sun and hang as grey rags.
  cream = mix(cream, uAirHaze * 1.12, uAir.x);
  lilac = mix(lilac, uAirHaze * 0.80, uAir.x);
  blue = mix(blue, uAirHaze * 0.56, uAir.x);
  vec3 lightDir = normalize(mix(uSun, uMoon, uNight));
  float lit = dot(n, lightDir);
  // Upper lobes catch the sun first. Suppress little bright crescents
  // between the lower lobes when looking straight up into a bank.
  float cap = smoothstep(0.02, 0.49, lit + 0.32 * (vLift - 0.55));
  float base = 1.0 - smoothstep(-0.65, 0.24, n.y);
  float lower = 1.0 - smoothstep(-0.16, 0.30, vLift - 0.38);
  float shade = base * (0.33 + 0.40 * lower + 0.27 * (1.0 - smoothstep(-8.0, 8.0, vWorld.y - vBandTop)));
  vec3 tone = mix(mix(lilac, cream, cap), blue, shade);
  float distanceToEye = distance(vWorld, uEye);
  float visible = vOpacity * smoothstep(40.0, 120.0, distanceToEye);
  if (visible <= 0.001) discard;
  gl_FragColor = vec4(mix(tone, uHorizon, smoothstep(2400.0, 6500.0, distanceToEye) * 0.35), visible);
  #include <colorspace_fragment>
}
`,te=4,T=u=>Math.min(1,.25+.75*Math.sqrt(u)),U=1.25;class le{mesh;material;opacity;bases;bands;bounds=new G;capLobes;matrix=new O;position=new F;scale=new F;rotation=new P;constructor(t,i,r){this.capLobes=S(L(7919),{x:1,y:1,z:1},13);const n=new I(1,4),a=n.attributes.position;for(let o=0;o<a.count;o++){const h=a.getX(o),c=a.getY(o),m=a.getZ(o),s=1+.085*Math.sin(4*h+3*m)*Math.cos(3*c-2*m)+.032*Math.sin(6*m+5*c)*Math.cos(6*h-c);a.setXYZ(o,h*s+.13*c,c*s,m*s)}const e=t.reduce((o,h)=>o+h.lobes.length,0)+te*this.capLobes.length,d=new Float32Array(e),l=new Float32Array(e);this.bases=new z(d,1),this.bands=new z(l,1),this.opacity=new z(new Float32Array(e),1),this.opacity.setUsage(D),n.setAttribute("aBase",this.bases),n.setAttribute("aBand",this.bands),n.setAttribute("aOpacity",this.opacity),this.material=r??new W({name:"Cumulus",uniforms:i,vertexShader:Q,fragmentShader:ee,transparent:!0,depthWrite:!0}),this.mesh=new j(n,this.material,e),this.mesh.renderOrder=-48,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(D),this.mesh.count=0,this.bases.needsUpdate=!0,this.bands.needsUpdate=!0}dispose(t=!1){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.dispose(),t||this.material.dispose()}update(t,i,r,n=0,a){this.mesh.count=0;for(const e of t){if(e.opacity<=.001)continue;const d=e.id.startsWith("cumulus-formation-")?0:n,l=T(e.opacity);for(const o of e.lobes){const h=o[0],c=o[1],m=o[2],s=o[3],p=o[4],v=o[5];this.position.set(e.center.x+d+h*l,e.center.y+c*l,-(e.center.z+d*.42+m*l)),this.scale.set(s*l,p*l,v*l),this.submit(e,r,a)}}for(const e of i){if(e.opacity<=.001)continue;const d=T(e.opacity),l=e.bounds.x*d,o=e.bounds.y*d,h=e.bounds.z*d;for(const c of this.capLobes){const m=c[0],s=c[1],p=c[2],v=c[3],x=c[4],b=c[5];this.position.set(e.center.x+m*l,e.baseHeight+o+s*o,-(e.center.z+p*h)),this.scale.set(v*l,x*o,b*h),this.submit(e,r,a)}}this.mesh.visible=this.mesh.count>0;for(const e of[this.mesh.instanceMatrix,this.opacity,this.bases,this.bands])e.clearUpdateRanges(),this.mesh.visible&&(e.addUpdateRange(0,this.mesh.count*e.itemSize),e.needsUpdate=!0)}submit(t,i,r){if(this.bounds.min.copy(this.position).addScaledVector(this.scale,-U),this.bounds.max.copy(this.position).addScaledVector(this.scale,U),this.bounds.min.y=Math.max(this.bounds.min.y,t.baseHeight),this.bounds.max.y=Math.max(this.bounds.max.y,t.baseHeight),!i.intersectsBox(this.bounds)&&!r?.intersectsBox(this.bounds)||this.mesh.count>=this.opacity.count)return;const n=this.mesh.count++;this.mesh.setMatrixAt(n,this.matrix.compose(this.position,this.rotation,this.scale)),this.bases.array[n]=t.baseHeight,this.bands.array[n]=t.bounds.y*$,this.opacity.array[n]=Math.min(1,t.opacity*5)}}const R=Y*3,g=80,k=5,ce=`
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,C=`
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
`,M=`
uniform vec3 uSun;
uniform float uTwilight, uNight, uEvening, uMorning;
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
`,_=`
void basis(float bearing, float elevation, out vec3 look, out vec3 side, out vec3 up) {
  side = vec3(cos(bearing), 0.0, -sin(bearing));
  look = vec3(sin(bearing) * cos(elevation), sin(elevation), cos(bearing) * cos(elevation));
  up = cross(look, side);
}
`,ue=`
in vec2 vUv;
out vec4 atlasColor;
${N}
${_}
void main() {
  vec2 cell = vUv * vec2(8.0, ${R}.0);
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
    if (shape == ${y}.0) {
      float upper = smoothstep(-0.84, 0.79, p.y);
      lit = (0.13 + 0.82 * (1.0 - shadow)) * mix(0.38, 1.0, upper);
    }
    luminance += transmittance * a * lit;
    transmittance *= 1.0 - a;
  }
  atlasColor = vec4(luminance, 0.0, 0.0, 1.0 - transmittance);
}
`,he=`
in vec2 vUv;
layout(location = 0) out highp uvec4 texel;
vec4 cloud, guide;
${N}
${C}
${M}
${_}
uniform sampler2D uAtlas, uHistory, uHistoryGuide;
uniform mat4 uPreviousClipFromWorld;
uniform vec3 uPreviousEye, uMoon;
uniform bool uReuse;
uniform float uJitter, uNearClear;
uniform int uCount, uSteps, uShadowSteps;
uniform vec4 uCenterShape[${g}], uExtentOpacity[${g}];
uniform vec4 uStormLod[${g}];
uniform vec4 uStormFlash;
uniform int uCasterCount;
uniform bool uUltra;
uniform vec4 uCasterCenter[${k}], uCasterExtent[${k}];
uniform float uDeckOpacity, uDeckFloor;
uniform vec4 uAir;

float surfaceShadow(vec3 receiver) {
  float daylight = smoothstep(0.07, 0.25, uSun.y) * (1.0 - uAir.x);
  if (daylight <= 0.0 || uNight > 0.8) return 0.0;
  if (uDeckOpacity > 0.5 && receiver.y > uDeckFloor) return 0.0;
  vec2 sunSlope = uSun.xz / uSun.y;
  float shade = 0.0;
  for (int i = 0; i < ${k}; i++) {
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
      vec2 uv = (vec2(index, shape * 3.0 + band) + clamp(local, 0.012, 0.988)) / vec2(8.0, ${R}.0);
      float weight = (i == 0 ? 1.0 - fract(azimuth) : fract(azimuth)) * (j == 0 ? 1.0 - fract(elev) : fract(elev));
      average += texture(uAtlas, uv).ra * weight;
    }
  }
  if (shape == ${y}.0) average.y = 1.0 - exp2(-average.y * 64.0);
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
  bool tower = shape == ${y}.0;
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

void march() {
  vec3 ray = normalize(worldAt(vUv, 1.0) - uEye);
  float depth = texture(uDepth, vUv).r;
  float limit = sceneLimit(depth);
  vec3 pixel = fract(gl_FragCoord.xyx * vec3(0.1031, 0.11369, 0.13787));
  pixel += dot(pixel, pixel.yzx + 19.19);
  float noise = mix(0.465, 0.535, fract((pixel.x + pixel.y) * pixel.z + uJitter));
  float glare = pow(max(0.0, dot(ray, normalize(mix(uSun, uMoon, uNight)))), 6.0);
  cloud = vec4(0.0);
  float totalMoment = 0.0;
  for (int i = 0; i < ${g}; i++) {
    if (i >= uCount || cloud.a > 0.993) break;
    vec3 size = uExtentOpacity[i].xyz;
    float shape = uCenterShape[i].w, storm = uStormLod[i].x;
    bool tower = shape == ${y}.0;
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
    // Seen from under the front, the painted shelf provides the base.
    // Feather the volume into it before the ray runs out of samples.
    if (tower && uEye.y < uCenterShape[i].y-size.y+60.) {
      float roll = sin(ray.x*21.+ray.z*9.)*sin(ray.z*36.+ray.x*14.);
      float join = smoothstep(.16,.66,ray.y+.09*roll);
      contribution *= join;
      moment *= join;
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
  // Sample the cloud shadows in the air as well as on land. The spare
  // guide channel carries sunlit intervals at the cloud pass resolution.
  float shaft = 0.;
  if (uCasterCount > 0 && limit > 65. && uSun.y > .07 && uEye.y < 500.) {
    float reach = min(680., limit);
    float a = surfaceShadow(uEye + ray * (.32 * reach));
    float b = surfaceShadow(uEye + ray * (.75 * reach));
    if (uUltra) {
      float path = 0.;
      for (int i = 0; i < 8; i++) path += surfaceShadow(uEye + ray * (reach * (float(i)+.5)/8.));
      a = b = path * .125;
    }
    shaft = (1. - smoothstep(.015,.55,a + b)) * smoothstep(65.,520.,reach)
      * (1. - smoothstep(.08,.58,abs(ray.y))) * smoothstep(.07,.22,uSun.y);
  }
  guide = vec4(encoded(cloudDistance), sceneGuide(depth), groundShade, shaft);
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

uvec4 bytes(vec4 colour) { return uvec4(clamp(colour, 0.0, 1.0) * 255.0 + 0.5); }
void main() {
  march();
  uvec4 a = bytes(cloud), b = bytes(guide);
  texel = uvec4(a.rb | (a.ga << 8), b.rb | (b.ga << 8));
}
`,de=`
uniform highp usampler2D uPacked;
uniform bool uSecond;
layout(location = 0) out vec4 colour;
void main() {
  uvec4 texel = texelFetch(uPacked, ivec2(gl_FragCoord.xy), 0);
  uvec2 pair = uSecond ? texel.ba : texel.rg;
  colour = vec4(uvec4(pair & 255u, pair >> 8).xzyw) / 255.0;
}
`,H=`
#define DETAILED_NIGHT_SKY
${K}
${V}
uniform vec3 uSkyAnchor;
uniform vec2 uStormBearing;
uniform float uDeckInside, uDeckOpacity;
uniform vec3 uWet;
uniform float uSeaFog;
uniform float uTime;

// Integral of a layer with a soft upper edge. Its derivative is the
// density at a given height, including when flying level in the mist.
float mistColumn(float below) {
  float ramp = clamp(below + 4., 0., 8.);
  return max(0., below - 4.) + ramp*ramp / 16.;
}
float seaMist(vec3 eye, vec3 ray, float reach) {
  float endY = eye.y + ray.y * reach;
  if (min(eye.y,endY) > 27.) return 0.;
  // Sample the windward folds where the sightline meets the bank.
  float crossAt = (eye.y - 10.) / max(.015,-ray.y);
  float travel = min(reach,clamp(crossAt,95.,3000.));
  vec2 p = (eye.xz + ray.xz*travel + uTime*vec2(.86,2.4))*vec2(.009,.021);
  float swell = galacticDust(p);
  float curl = galacticDust(p*3.1 + swell*1.7 + uTime*vec2(.034,-.012));
  float top = 2. + uSeaFog * (3. + 10.*swell + 7.*curl);
  float dh = endY - eye.y;
  float path = abs(dh)<.02 ? reach*clamp((top-eye.y+4.)*.125,0.,1.)
    : (mistColumn(top-eye.y)-mistColumn(top-endY))/ray.y;
  return max(0.,path) * (.009 + .027*swell + .022*curl);
}

float wisp(vec2 p, float bend) {
  float envelope = 1.0 - smoothstep(0.12, 1.0, abs(p.x));
  float curve = bend * (0.45 * sin(p.x * 3.1) + 0.09 * sin(p.x * 9.0));
  float ribbon = 1.0 - smoothstep(0.10, 0.95, abs(p.y - curve) / max(0.06, envelope));
  float fibers = 0.76 + 0.24 * sin(p.x * 17.0 + p.y * 6.0);
  return ribbon * fibers * envelope;
}
float domeMist(vec3 ray) {
  float facing = smoothstep(-0.15, 0.90, dot(ray.xz, uStormBearing));
  return min(0.99, uStormMist.w * (0.72 + 1.55 * facing));
}

// The closed sky seen from below: broad sheets with darker bellies, brighter where the sun or moon stands behind them.
vec3 closedSky(vec3 ray) {
  float height = max(0.0, ray.y);
  vec2 sheet = ray.xz / (height + 0.17);
  float broad = galacticDust(sheet * 0.85 + uTime * vec2(0.005, 0.003));
  float folds = galacticDust(sheet.yx * 2.3 + 1.4 * broad - uTime * vec2(0.004, 0.009));
  float rags = galacticDust(sheet * 6.1 + 2.0 * folds);
  float relief = 0.55 * broad + 0.31 * folds + 0.14 * rags;
  vec3 cloud = uAirHaze * mix(vec3(0.56, 0.60, 0.69), vec3(1.16, 1.13, 1.07), smoothstep(0.18, 0.82, relief));
  float behind = max(0.0, dot(ray, normalize(mix(uSun, uMoon, uNight))));
  cloud += uAirHaze * pow(behind, 9.0) * (0.35 + 0.4 * relief) * mix(1.0, uMoonIllum, uNight);
  return mix(uAirHaze, cloud, smoothstep(0.0, 0.16, height)) * (1.0 - 0.16 * smoothstep(0.2, 0.9, height));
}

// Opposite the sun, red outside. It stands in front of the hills as well as the sky.
vec3 rainbow(vec3 ray, float range) {
  float angle = degrees(acos(clamp(-dot(ray, uSun), -1.0, 1.0)));
  float bow = (angle - 40.3) / 2.3, second = (53.6 - angle) / 3.4;
  vec3 at = (vec3(0.86, 0.52, 0.16) - bow) / vec3(0.23, 0.21, 0.23);
  vec3 echo = (vec3(0.86, 0.52, 0.16) - second) / vec3(0.25, 0.23, 0.25);
  float inside = 0.035 * (1.0 - smoothstep(38.5, 41.0, angle));
  return (exp(-at * at) * vec3(0.34, 0.25, 0.36) + 0.22 * exp(-echo * echo) * vec3(0.34, 0.25, 0.36) + inside)
    * smoothstep(120.0, 900.0, range) * (0.45 + 0.55 * smoothstep(-0.02, 0.12, ray.y)) * uAir.w;
}

vec3 dome(vec3 ray) {
  float height = max(0.0, ray.y);
  float sunDot = max(0.0, dot(ray, uSun));
  vec3 horizon = mix(vec3(0.53, 0.76, 0.93), vec3(0.47, 0.64, 0.85), uTwilight);
  horizon = mix(horizon, vec3(1.00, 0.67, 0.39), uTwilight * sunDot * sunDot);
  vec3 zenith = mix(vec3(0.039, 0.22, 0.63), vec3(0.075, 0.23, 0.54), uTwilight);
  horizon = mix(horizon, mix(vec3(0.75, 0.49, 0.31), vec3(1.0, 0.57, 0.22), sunDot), uEvening);
  zenith = mix(zenith, vec3(0.15, 0.36, 0.64), uEvening);
  // Peach light pools round the morning sun; the rest of the horizon stays a clean pale blue.
  float glow = pow(sunDot, 6.0);
  horizon = mix(horizon, mix(vec3(0.80, 0.86, 0.95), vec3(1.45, 1.0, 0.58), glow), uMorning * (0.55 + 0.45 * glow));
  vec3 color = mix(horizon, zenith, pow(smoothstep(0.0, mix(0.62, 0.47, uTwilight), height), 0.63));
  // Three broad bands with a narrow apricot seam along the sea.
  vec3 dusk = mix(vec3(2.4, 0.45, 0.075), vec3(1.05, 0.17, 0.29), smoothstep(0.01, 0.105, height));
  dusk = mix(dusk, vec3(0.29, 0.115, 0.59), smoothstep(0.085, 0.26, height));
  dusk = mix(dusk, vec3(0.045, 0.085, 0.48), smoothstep(0.21, 0.49, height));
  color = mix(color, dusk, uTwilight * (0.50 + 0.50 * sunDot));
  if (uNight > 0.0) {
    color = mix(color, nightGradient(height), uNight);
    color += moonGlow(ray) * uNight * uNight;
  }
  float sun = 1.0 - smoothstep(0.012, 0.016, length(ray - uSun) / (1.0 + 1.15 * uTwilight));
  color += (1.0 - uNight) * (sun * vec3(5.2, 3.7, 1.65)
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
  if (uAir.x > 0.0) color = mix(color, closedSky(ray), uAir.x);
  return mix(color, uStormMist.rgb, domeMist(ray));
}
`,me=`
in vec2 vUv;
out vec4 outputColor;
#define gl_FragColor outputColor
${C}
${M}
${H}
void main() {
  // Start alpha at zero so scene blending records the coverage in front of the dome.
  gl_FragColor = vec4(dome(normalize(worldAt(vUv, 1.0) - uEye)), 0.0);
  #include <colorspace_fragment>
}
`,pe=`
in vec2 vUv;
out vec4 outputColor;
#define gl_FragColor outputColor
${C}
${M}
${H}
uniform sampler2D uScene, uCloud, uGuide;
uniform float uDeckFloor;
uniform bool uSceneHasDome;
uniform vec2 uInversion;
uniform vec3 uSpout;
uniform vec4 uStormFlash;
uniform vec4 uAdditiveBackground;
uniform vec3 uMistHorizon;
${X}
${q}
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
  vec3 airGuide = texture(uGuide, vUv).gba;
  vec2 guide = airGuide.xy;
  float shade = depth < 1.0 ? guide.y : 0.0;
  if (cloud.a > 0.0 || shade > 0.0) {
    float limit = sceneGuide(depth);
    // Most pixels have smooth scene depth. Gather individually at silhouettes and disocclusions.
    if (limit < 0.89 && abs(guide.x - limit) > 0.004) cloud = depthUpsample(limit, shade);
  }
  vec3 background;
  float coverage = 0.;
  vec3 skyRay = vec3(0.0, 1.0, 0.0);
  if (depth < 1.0) {
    background = texture(uScene, vUv).rgb;
    // Narrow the contrast of subpixel rooflines as they recede. Bilinear
    // taps straddle the edge without a frame history trailing the gull.
    float zEye = uCameraPlanes.x / (1. - depth * (1. - uCameraPlanes.x / uCameraPlanes.y));
    if (zEye > 45.) {
      vec2 texel = .64 / vec2(textureSize(uScene, 0));
      vec3 soft = texture(uScene, vUv + texel).rgb + texture(uScene, vUv - texel).rgb
        + texture(uScene, vUv + vec2(texel.x,-texel.y)).rgb + texture(uScene, vUv - vec2(texel.x,-texel.y)).rgb;
      background = mix(background, .25 * soft, .36 * smoothstep(45.,180.,zEye));
    }
    if (uLandWeight > 0.) background = revealLand(background, worldAt(vUv, depth), zEye);
    // The top of the dawn fog wraps the last few metres of rock. Use
    // scene depth, leaving the foreground bird and high summits clear.
    if (uInversion.x > .001) {
      vec3 point = worldAt(vUv, depth);
      vec2 local = point.xz - vec2(980.,-1200.);
      vec2 p = local + uInversion.y*vec2(2.,.7);
      float height = 332.+21.*sin(p.x*.012+sin(p.y*.014))+15.*cos(p.y*.021)+6.*cos(dot(p,vec2(.036,.024)));
      float fringe = 1.-smoothstep(.53,.94,length(local/vec2(1700.,1400.)));
      float vapour = 1.-smoothstep(0.,67.,abs(point.y-height));
      float tuft = sin(p.x*.07+sin(p.y*.13))*cos(p.y*.08);
      background = mix(background,vec3(.69,.56,.58)+.13*tuft,
        uInversion.x*fringe*vapour*smoothstep(8.,65.,distance(point,uEye))*(.73+.16*tuft));
    }
  } else {
    skyRay = normalize(worldAt(vUv, 1.0) - uEye);
    vec4 sky = uSceneHasDome ? texture(uScene, vUv) : vec4(dome(skyRay), 0.0);
    background = sky.rgb;
    coverage = sky.a;
    if (uSceneHasDome && uDeckOpacity > 0.5 && uEye.y <= uDeckFloor && skyRay.y > 0.0) {
      // The smoothed edge of a peak keeps some rock in a sky pixel. Inside the cloud that would draw its outline.
      vec2 px = 1.0 / vec2(textureSize(uDepth, 0));
      vec4 near = vec4(texture(uDepth, vUv + vec2(px.x, 0.0)).r, texture(uDepth, vUv - vec2(px.x, 0.0)).r,
        texture(uDepth, vUv + vec2(0.0, px.y)).r, texture(uDepth, vUv - vec2(0.0, px.y)).r);
      float edge = min(min(near.x, near.y), min(near.z, near.w));
      if (edge < 1.0) {
        float height = worldAt(vUv, edge).y;
        background = mix(background, dome(skyRay), smoothstep(uDeckFloor - 70.0, uDeckFloor + 110.0, height));
      }
    }
    // Rain blends into the scene's alpha. Thin volumetric cloud scatters point sources.
    float visibility = clamp(1.0 - sky.a, 0.0, 1.0) * (1.0 - smoothstep(0.025, 0.20, cloud.a));
    if (uNight > 0.0 && visibility > 0.0) {
      background += nightStars(skyRay, 132.0, uTime) * (uNight * uNight * visibility * (1.0 - domeMist(skyRay)) * (1.0 - uAir.x));
    }
    // Replace only the transmitted part of the flat clear colour. Ash
    // attenuates it, additive light alone leaves transmission at one.
    if (uAdditiveBackground.w > 0.0) {
      vec4 layer = texture(uScene, vUv);
      background = background * layer.a + max(vec3(0.0), layer.rgb - uAdditiveBackground.rgb * layer.a);
    }
  }
  if (depth >= 1.0 && uStormMist.w > 0.0) {
    background = mix(background, uStormMist.rgb, min(0.58, uStormMist.w * 0.68));
  }
  background *= 1.0 - shade * vec3(1.0, 0.85, 0.70);
  if (uEye.y > -.25 && uEye.y < 1200.) {
    float day = (1. - uNight) * (1. - uAir.x) * (1. - uStormMist.w);
    float low = uMorning + uEvening;
    vec3 span = worldAt(vUv, depth) - uEye;
    float range = length(span);
    vec3 ray = span / max(.001,range);
    float facing = max(0., dot(ray, uSun));
    // Radial samples converge on the projected sun. Across a break in the
    // cloud cover the lit and occluded strips fan apart toward the ground.
    if (uUltra && facing > .4 && day > .05 && uSun.y > 0. && range > 40.) {
      vec4 source = uReflectionClip * vec4(uSun,0.);
      if (source.w > .08) {
        vec2 toward = source.xy / source.w * .5 + .5 - vUv;
        float light = 0., covered = 0.;
        for (int i = 1; i <= 12; i++) {
          vec2 uv = vUv + toward * (float(i) / 13.);
          if (any(greaterThan(abs(uv - .5),vec2(.5)))) break;
          float block = smoothstep(.05,.7,texture(uCloud,uv).a);
          covered += block;
          light += (1. - block) / (1. + covered);
        }
        float glow = smoothstep(.4,.96,facing) * smoothstep(40.,430.,range) * day;
        background += vec3(1.,.56,.18) * glow * light * .011 * smoothstep(.1,1.3,covered);
      }
    }
    if (depth < 1.) {
      float z = uCameraPlanes.x / (1. - depth * (1. - uCameraPlanes.x / uCameraPlanes.y));
      background = groundLighting(background, uEye + span, z, day * (1. - shade));
      // Broaden the sea shader's broken highlights into a silver path.
      // Keep the wave detail and let the existing cloud shadow cut across it.
      if (uNight > .01 && ray.y < -.015 && abs(uEye.y + span.y) < .8) {
        float crest = max(0., dot(ray, vec3(uMoon.x, -uMoon.y, uMoon.z)));
        float silver = smoothstep(.86, 1., crest) * uNight * uMoonIllum * (1. - shade);
        background += silver * (background * vec3(.85,.74,.52) + vec3(.009,.018,.035));
      }
      if (uUltra && abs(uEye.y + span.y) < .8 && ray.y < -.015 && range < 320.)
        background = waterMirror(background, uEye + span, ray);
      // Tint the near terraces without lifting black or bleaching the paint.
      float bank = 1. - smoothstep(18., 320., uEye.y + span.y * .8);
      float pool = smoothstep(36.,340.,range) * bank * day;
      background *= 1. + pool * (uMorning * vec3(.14,.012,-.06) + uEvening * vec3(.32,.026,-.10));
      float mist = smoothstep(600.,2450.,range) * day * (.06 + .24 * bank);
      background = mix(background, uMistHorizon, mist);
    }
    background += vec3(1.,.61,.19) * airGuide.z * day * (uUltra ? 1.75 : 1.) * (.024 * smoothstep(600.,1200.,range) + .048 * low)
      * (.26 + facing * facing) * (1. - smoothstep(300.,500.,uEye.y));
  }
  // The low overcast drains warm colours from sand and shallow water.
  // Fade both sides of the horizon into the same wet air.
  vec4 rainAir = vec4(0.);
  float sprayRange = 60000.;
  if (uStormMist.w > .001) {
    vec3 span = worldAt(vUv, depth) - uEye;
    float distanceToEye = length(span);
    vec3 bearing = span / max(distanceToEye, .01);
    // Spray is translucent and sits in front of the water depth. End
    // the air column at the funnel where its foot crosses the horizon.
    if (uSpout.y > .01) {
      vec2 toCore = uSpout.xz - uEye.xz;
      float reach = dot(toCore,bearing.xz)/max(.001,dot(bearing.xz,bearing.xz));
      if (reach > 0. && reach < distanceToEye) {
        float h = uEye.y + bearing.y*reach;
        float offset = length(toCore + vec2(24.*sin(h*.018),0.) - reach*bearing.xz);
        float centre = (1.-smoothstep(8.,32.,offset))*smoothstep(-2.,8.,h)*(1.-smoothstep(180.,260.,h));
        sprayRange = reach + 6400.*pow(1.-centre*uSpout.y,3.);
        distanceToEye = min(distanceToEye,sprayRange);
      }
    }
    if (depth < 1.) {
      float below = 1. - smoothstep(65., 155., span.y + uEye.y);
      vec3 slate = dot(background, vec3(.25,.62,.13)) * vec3(.66,.80,.98);
      // Allow the harbour's warm lamps to show through the storm grade.
      float lamp = smoothstep(.34, 1.15, background.r - background.b);
      float ground = smoothstep(.5, 3.5, span.y + uEye.y);
      background = mix(background, slate, below * uStormMist.w * mix(.92,.56,ground) * (1.-lamp));
      background *= 1. - uStormMist.w * mix(vec3(.24,.22,.16), vec3(.75,.68,.60), below) * (1.-.86*lamp);
    }
    // At grazing angles even the gaps between sheets fill with spray.
    // Carry the same oblique shafts across the sea/sky depth boundary.
    if (abs(bearing.y) < .36 && distanceToEye > 150.) {
      vec2 slant = bearing.xz + vec2(-.37,.19) * bearing.y;
      vec2 p = slant * 37. + uEye.xz * .026 + vec2(.11,-.04) * uTime;
      float fronts = sin(p.x + .64 * p.y) * cos(.79 * p.y - .46 * p.x);
      float folds = sin(p.x * 2.43 + fronts * 2. + p.y) * sin(p.y * 1.74 - p.x * .83);
      float silk = sin(dot(p,vec2(8.7,5.3)) + folds * 1.9);
      float rain = .50 + .28 * fronts + .16 * folds + .06 * silk;
      float horizon = 1. - smoothstep(.008, .15 + .19 * rain, abs(bearing.y));
      float haze = horizon * smoothstep(150., 1080. - 560. * rain, distanceToEye);
      haze *= 1.-.52*coverage*smoothstep(-.01,.088,bearing.y);
      rainAir = vec4(uStormMist.rgb * (.58 + .84 * rain), haze * smoothstep(.08,.78,uStormMist.w));
    }
  }
  gl_FragColor = vec4(background * (1.0 - cloud.a) + cloud.rgb, 1.0);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, rainAir.rgb, rainAir.a);
  float hidden = 0.0;
  if (uDeckOpacity > 0.001 && depth < 1.0 && uEye.y <= uDeckFloor) {
    // Peaks go up into the closed cloud and are gone.
    vec3 end = worldAt(vUv, depth);
    float into = smoothstep(uDeckFloor - 70.0, uDeckFloor + 110.0,
      end.y + 60.0 * (galacticDust(end.xz * 0.011 + uTime * 0.02) - 0.5));
    hidden = into * uDeckOpacity;
    if (hidden > 0.0) {
      // Lava is many times brighter than cloud. Hold it down first, or it burns through as a line.
      vec3 dim = min(gl_FragColor.rgb, uAirHaze);
      gl_FragColor.rgb = mix(mix(gl_FragColor.rgb, dim, smoothstep(0.0, 0.2, hidden)), closedSky(normalize(end - uEye)), hidden);
    }
  }
  if (uAir.y > 0.000005) {
    // One layer of air over land, sea and sky. The sky is the same ray without an end, so nothing shows where they meet.
    vec3 span = worldAt(vUv, depth) - uEye;
    // A peak inside the cloud takes the air of the sky behind it, or its outline would show.
    float range = depth < 1.0 ? mix(length(span), 60000.0, hidden * hidden) : 60000.0;
    vec3 ray = normalize(span);
    // A translucent shelf has no depth of its own. Limit the air column
    // above the horizon to the underside of the squall.
    if (depth >= 1. && uStormMist.w > .01 && ray.y > .001) {
      float under = max(85.,225.-uEye.y)/ray.y;
      range = mix(range,min(range,under),smoothstep(.0,.54,uStormMist.w));
    }
    vec2 bank = (uEye.xz + ray.xz * min(range, 420.0)) * 0.0085 + uTime * vec2(0.021, -0.013);
    if (uStormMist.w > .01 && depth >= 1.) range = mix(range,min(510.,range),smoothstep(.0,.56,coverage)*smoothstep(-.015,.09,ray.y));
    range = min(range,sprayRange);
    float thickness = max(0.0, airDepth(uEye.y, ray.y, range)) * (0.72 + 0.56 * galacticDust(bank));
    if (uSeaFog > .001) {
      // Keep just a trace of high haze as the mist settles around the hulls.
      thickness = mix(thickness, .09*thickness + seaMist(uEye,ray,range), uSeaFog);
    }
    float veiled = 1.0 - exp(-thickness);
    if (uWet.y > 0.02 && uEye.y < uDeckFloor) {
      // Beyond the drops round the gull the rain is seen as slanting threads in the air.
      float slant = ray.y + 0.10 * ray.x;
      vec2 fall = vec2(atan(ray.x, ray.z) * 57.0 + slant * 9.0, slant * 3.2 + uTime * 1.7);
      float threads = galacticDust(fall * vec2(1.0, 0.8)) * galacticDust(fall * vec2(3.7, 1.3) + 5.0);
      veiled += uWet.y * smoothstep(25.0, 260.0, range) * (threads - 0.22) * 0.15 * (1.0 - veiled) * (1.0 - smoothstep(0.35, 0.8, abs(ray.y)));
    }
    // Lit windows and lamps carry further than the walls round them.
    float lamp = smoothstep(0.12, 0.7, gl_FragColor.r - gl_FragColor.b) * uNight;
    float behind = pow(max(0.0, dot(ray, normalize(mix(uSun, uMoon, uNight)))), 10.0);
    vec3 haze = uAirHaze * (1.0 + behind * mix(0.5, 0.8 * uMoonIllum, uNight) * (1.0 - uAir.x));
    haze = mix(haze,uStormMist.rgb*1.14,smoothstep(.03,.81,uStormMist.w));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, haze, veiled * (1.0 - 0.45 * lamp));
  }
  if (uStormFlash.w > 0. && uStormMist.w > .01) {
    vec3 span = worldAt(vUv,depth)-uEye;
    vec3 ray = normalize(span);
    vec3 delta = uStormFlash.xyz-uEye;
    float along = clamp(dot(ray,delta),0.,length(span));
    vec3 offset = (delta-along*ray)*vec3(.0019,.0026,.0019);
    float threads = galacticDust(ray.xy*vec2(34.,14.)+ray.z*3.);
    float light = 1.24*uStormFlash.w*exp2(-dot(offset,offset))*smoothstep(80.,680.,along);
    gl_FragColor.rgb += vec3(.34,.45,.69)*light*(.27+.54*threads);
  }
  if (uAir.w > 0.004) {
    vec3 span = worldAt(vUv, depth) - uEye;
    gl_FragColor.rgb += rainbow(normalize(span), depth < 1.0 ? length(span) : 60000.0);
  }
  vec3 veil = mix(vec3(0.89, 0.88, 1.0), vec3(0.08, 0.10, 0.18), uNight);
  if (uDeckOpacity > .001 && depth < 1. && uEye.y > uDeckFloor) {
    // Mist wraps protruding rock and fades up the sides above the tops.
    float altitude = worldAt(vUv, depth).y - uDeckFloor;
    float mist = smoothstep(-65., 65., altitude) * (1. - smoothstep(75., 290., altitude));
    float rock = 1. - smoothstep(.14, .75, gl_FragColor.g + uNight * .47);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, veil, .70 * rock * mist * uDeckOpacity);
  }
  gl_FragColor.rgb = mix(gl_FragColor.rgb, veil, uDeckInside * uDeckOpacity * 0.94);
  // Keep the moon disc readable when a thin cloud passes in front of it.
  if (depth >= 1.0 && uNight > 0.0) gl_FragColor.rgb += moonGlow(skyRay) * uNight * uNight * cloud.a * (1.0 - uAir.x);
  #include <colorspace_fragment>
}
`;export{le as C,k as a,he as b,ne as c,me as d,pe as e,ce as f,ue as g,g as m,Z as t,de as u};
