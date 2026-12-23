import"./three-renderer-DV8r6ogm.js";import{W as Ut,A as Lt,s as j,m as Gt,a as Pt,n as wt,g as Bt,c as _t,u as Ht,b as It,e as Wt,d as Ot,f as rt,N as $t,S as nt}from"./session-DBfKj9O9.js";import{densityGLSL as bt,densityShapeCount as St,cloudDensityTexture as jt,cloudDensityAt as Xt}from"./clouds-density-DAtlW9Up.js";import{s as qt,a as G,b as X,c as Qt}from"./storm-cloud-DYGquvdh.js";import{M as P,a as w,cq as Vt,d0 as Zt,cr as J,db as lt,v as _,cp as zt,aB as tt,D as Yt,i as q,cF as D,cT as Mt,C as A,b as et,t as Jt,s as Kt,I as Q,d3 as te,dp as ee,z as Ct,cx as se,l as U,F as oe,cQ as ie,V as C,bq as ae,H as K,bP as kt,S as re,cs as ne,ct as le,j as ce}from"./three.core-DvL5gYHw.js";import"./saves-BER824Jo.js";import"./settings-Bhg-HPKw.js";import"./index-BWycBuB3.js";import"./table-C3qpPaAt.js";import"./credits-page-bhPUCgbp.js";import"./modules-_4nD2oFH.js";const he=[{id:"overhead",count:8,near:200,far:700,width:[65,92],depth:[48,73],height:[30,45],base:[300,400],lobes:[11,15]},{id:"near",count:7,near:260,far:520,width:[48,72],depth:[40,64],height:[30,50],base:[120,200],lobes:[13,17]},{id:"mid",count:9,near:1150,far:1650,width:[170,250],depth:[120,180],height:[48,72],base:[150,240],lobes:[7,10]},{id:"horizon",count:20,near:3200,far:6e3,width:[440,660],depth:[260,400],height:[120,180],base:[170,300],lobes:[7,10]}];function At(u){let t=u>>>0;return()=>{t=t+1831565813>>>0;let s=t;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function R([u,t],s){return u+(t-u)*s}function st(u,t,s){const e=t.y,i=Math.min(t.x,e*2),o=Math.min(t.z,e*1.65),r=u()*Math.PI*2,c=Math.cos(r)*.21,a=Math.sin(r)*.21,n=.68+.18*u(),d=[[0,-.74*e,0,.76*i,.34*e,.76*o],[c*i,(n-.74)*e,a*o,.46*i,n*e,.5*o]],h=Math.max(5,Math.round(s*.65));for(let l=0;l<h;l++){const m=r+(l+.32*u())*Math.PI*2/h,p=.48+.16*u(),f=.32+.13*u(),g=.31+.14*u()+.1*Math.cos(m-r);d.push([Math.cos(m)*p*i,(g*.95-1)*e,Math.sin(m)*p*o,f*i,g*e,f*o])}return d}function ue(u,t,s){const e=At(u*7919+101),i=[];s.forEach(([o,r,c,a,n,d],h)=>{const l={x:a,y:n,z:d},m={x:t.x+o,y:t.y+r,z:t.z+c};i.push({id:`cumulus-formation-${String(h+1).padStart(2,"0")}`,center:m,baseHeight:m.y-n,bounds:l,lobes:st(e,l,7+Math.floor(e()*4)),opacity:1})});for(const o of he)for(let r=0;r<o.count;r++){const c=(r+.2+e()*.6)/o.count*Math.PI*2,a=o.near+(o.far-o.near)*e(),n={x:R(o.width,e()),y:R(o.height,e()),z:R(o.depth,e())},d=t.y+R(o.base,e());i.push({id:`cumulus-${o.id}-${String(r+1).padStart(2,"0")}`,center:{x:t.x+Math.cos(c)*a,y:d+n.y,z:t.z+Math.sin(c)*a},baseHeight:d,bounds:n,lobes:st(e,n,Math.round(R(o.lobes,e()))),opacity:1})}return i}const Tt=`
void dayTones(out vec3 cream, out vec3 lilac, out vec3 blue) {
  // HDR values chosen so AgX and the grade LUT land near the paint-over's cream, lilac and base blue.
  cream = mix(vec3(5.6, 4.8, 1.1), vec3(5.2, 2.1, 0.45), uTwilight);
  lilac = mix(vec3(0.42, 0.5, 1.75), vec3(0.83, 0.32, 0.66), uTwilight);
  // Blue sits well below lilac in luminance: at lilac-adjacent values AgX crushed the strip into
  // the lilac above it, so the paint-over's distinct dark base row never read.
  blue = mix(vec3(0.15, 0.21, 0.92), vec3(2.6, 0.48, 0.16), uTwilight);
  cream = mix(cream, vec3(0.22, 0.27, 0.42), uNight);
  lilac = mix(lilac, vec3(0.14, 0.17, 0.30), uNight);
  blue = mix(blue, vec3(0.06, 0.08, 0.16), uNight);
}
`,ot=.38,de=`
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
  if (world.y < aBase) {
    world.y = aBase;
    n = vec3(0.0, -1.0, 0.0);
  }
  vWorld = world.xyz;
  vNormal = n;
  vec4 centre = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  vLift = clamp((centre.y - aBase) / max(aBand / ${ot}, 1.0), 0.0, 2.0);
  vBandTop = aBase + aBand;
  vOpacity = aOpacity;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,me=`
uniform vec3 uEye, uSun, uMoon, uHorizon;
uniform float uNight, uTwilight;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vLift;
varying float vBandTop;
varying float vOpacity;
${Tt}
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
`,ct=4;class ht{mesh;material;opacity;bases;bands;owners=[];staticCount;capLobes;capSlotOf=new Map;matrix=new P;position=new w;scale=new w;rotation=new Vt;constructor(t,s,e){this.capLobes=st(At(7919),{x:1,y:1,z:1},13);const i=new Zt(1,4);this.staticCount=t.reduce((n,d)=>n+d.lobes.length,0);const o=this.staticCount+ct*this.capLobes.length,r=new Float32Array(o),c=new Float32Array(o);this.bases=new J(r,1),this.bands=new J(c,1),this.opacity=new J(new Float32Array(o),1),this.opacity.setUsage(lt),i.setAttribute("aBase",this.bases),i.setAttribute("aBand",this.bands),i.setAttribute("aOpacity",this.opacity),this.material=e??new _({name:"Cumulus",uniforms:s,vertexShader:de,fragmentShader:me,transparent:!0,depthWrite:!0}),this.mesh=new zt(i,this.material,o),this.mesh.renderOrder=-48,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(lt);let a=0;for(const n of t)for(const[d,h,l,m,p,f]of n.lobes)this.position.set(n.center.x+d,n.center.y+h,-(n.center.z+l)),this.scale.set(m,p,f),this.mesh.setMatrixAt(a,this.matrix.compose(this.position,this.rotation,this.scale)),r[a]=n.baseHeight,c[a]=n.bounds.y*ot,this.owners.push(n.id),a++;for(this.scale.set(0,0,0);a<o;a++)this.mesh.setMatrixAt(a,this.matrix.compose(this.position,this.rotation,this.scale));this.mesh.instanceMatrix.needsUpdate=!0,this.bases.needsUpdate=!0,this.bands.needsUpdate=!0}dispose(t=!1){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.dispose(),t||this.material.dispose()}update(t,s){const e=new Map(t.map(o=>[o.id,o.opacity]));for(let o=0;o<this.owners.length;o++)this.opacity.array[o]=e.get(this.owners[o])??0;const i=this.staticCount;this.opacity.array.fill(0,i);for(const o of s){const r=this.slotFor(o.id);r!==void 0&&this.placeCap(o,i+r*this.capLobes.length)}this.opacity.needsUpdate=!0,this.bases.needsUpdate=!0,this.bands.needsUpdate=!0,this.mesh.instanceMatrix.needsUpdate=!0}slotFor(t){const s=this.capSlotOf.get(t);if(s!==void 0)return s;if(this.capSlotOf.size>=ct)return;const e=this.capSlotOf.size;return this.capSlotOf.set(t,e),e}placeCap(t,s){const{x:e,y:i,z:o}=t.bounds,r=t.baseHeight+i;this.capLobes.forEach(([c,a,n,d,h,l],m)=>{const p=s+m;this.position.set(t.center.x+c*e,r+a*i,-(t.center.z+n*o)),this.scale.set(d*e,h*i,l*o),this.mesh.setMatrixAt(p,this.matrix.compose(this.position,this.rotation,this.scale)),this.bases.array[p]=t.baseHeight,this.bands.array[p]=i*ot,this.opacity.array[p]=t.opacity})}}const ut=[[345,196,-191,135,68,130],[568,224,300,174,98,182],[-521,175,465,164,105,161],[-696,212,-411,241,142,236],[2260,970,-1330,420,17,1120],[-2620,1080,1490,1080,21,510]];class dt{constructor(t,s){this.seed=t;const e=s.find(({id:c})=>c==="home-lookkit")??s.find(({id:c})=>c==="graybox-a")??s[0];this.anchor=e?.origin??{x:0,y:0,z:0};const i=e?.anchors.roosts[0]?.position??{x:0,y:24,z:0},o=[{id:`${e?.id??"world"}/thermal0001`,x:this.anchor.x+i.x-28,y:this.anchor.y+i.y,z:this.anchor.z+i.z+6,warmth:1,radius:43,height:104}];e?.id==="home-lookkit"&&s.some(c=>c.id==="flipped-kits")&&o.push(Pt.crossingThermal);const r=new Ut(t,s.map(({id:c,origin:a,farProxy:n})=>({id:c,origin:a,radius:n.radius})));this.air=new Lt(r,{thermals:o}),this.cumulus=ue(t,this.anchor,ut)}seed;air;anchor;cumulus;cumulusAt(t,s){const e=s?.fronts??this.air.weather.frontsAt(t),i=1-this.stormNear(e);return this.cumulus.map(o=>({...o,opacity:i*(1-mt(o,e))}))}capsAt(t,s){const e=s?.fronts??this.air.weather.frontsAt(t),i=1-this.stormNear(e);return this.air.thermalCapsAt(t).map(o=>({...o,opacity:i*Math.min(1,o.opacity*1.25)}))}deckOpacityAt(t,s){const e=s?.fronts??this.air.weather.frontsAt(t);return(1-this.stormNear(e))*j(.66,.84,this.air.weather.weatherAt(this.anchor.x,this.anchor.z,t).cover)}stormNear(t){return t.reduce((s,e)=>Math.max(s,j(0,.85,e.strength)*(1-j(4500,7500,Math.hypot(e.center.x-this.anchor.x,e.center.z-this.anchor.z)))),0)}cloudsAt(t,s){const e=this.sampleClouds(t,s);for(;;){const i=e.next();if(i.done)return i.value}}*sampleClouds(t,s){const{weather:e}=this.air,i=e.weatherAt(this.anchor.x,this.anchor.z,0).cloudWind,o=[],r=8*Math.sin(t/120);for(const[l,[m,p,f,g,y,S]]of ut.entries()){const v={x:this.anchor.x+m+r*i.x,y:this.anchor.y+p,z:this.anchor.z+f+r*i.z},b=e.weatherAt(v.x,v.z,t);o.push({id:`cloud000${l+1}`,center:v,baseHeight:v.y-y,bounds:{x:g,y,z:S},shape:l>=4?2:l,opacity:l>=4?.25+b.cover*.15:.84+b.cover*.17,storm:b.stormIntensity*.52}),yield}const c=this.air.thermalCapsAt(t).map(l=>({...l,shape:2,storm:0})),a=s?.fronts??e.frontsAt(t),n=[...o,...c];if(a.length===0)return n;const d=1-this.stormNear(a),h=[];for(const l of n){if(d===0){yield;continue}const m=Gt(d*l.opacity,0,mt(l,a));m>.05&&h.push({...l,opacity:m}),yield}for(const l of a)h.push(qt(l)),yield;return h}}function mt(u,t){let s=0;for(const e of t){const i=Math.hypot(u.center.x-e.center.x,u.center.z-e.center.z),o=Math.max(e.halfLength,e.halfWidth*5.5)+Math.max(u.bounds.x,u.bounds.z);s=Math.max(s,e.strength*(1-j(o*.68,o*1.14,i)))}return s}const L=3600,x=200,k=2*L/x,W=360,pe=430,B=260;function z(u,t){const s=Math.sin(u*127.1+t*311.7)*43758.5453;return s-Math.floor(s)}function pt(u,t){const s=Math.floor(u),e=Math.floor(t),i=u-s,o=t-e,r=i*i*(3-2*i),c=o*o*(3-2*o),a=z(s,e)+(z(s+1,e)-z(s,e))*r,n=z(s,e+1)+(z(s+1,e+1)-z(s,e+1))*r;return a+(n-a)*c}const ft=new Map;function fe(u,t){const s=u*65537+t;let e=ft.get(s);if(!e){const i=z(u+3.1,t-7.7);e=[(u+.2+.6*z(u+11.3,t+2.9))*B,(t+.2+.6*z(u-5.7,t+13.1))*B,B*(.3+.3*i),.6+.4*i],ft.set(s,e)}return e}function ve(u,t){const s=Math.floor(u/B),e=Math.floor(t/B);let i=0;for(let o=-1;o<=1;o++)for(let r=-1;r<=1;r++){const[c,a,n,d]=fe(s+o,e+r),h=Math.hypot(u-c,t-a)/n;h<1&&(i=Math.max(i,(1-h**3)**2*d))}return i}const vt=`
varying vec3 vWorld;
varying vec3 vNormal;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,gt=`
uniform vec3 uEye, uSun, uMoon, uHorizon;
uniform float uNight, uTwilight, uDeckOpacity, uDeckInside;
varying vec3 vWorld;
varying vec3 vNormal;
${Tt}
void main() {
  vec3 cream, lilac, blue;
  dayTones(cream, lilac, blue);
  vec3 n = normalize(vNormal);
  if (!gl_FrontFacing) n = -n;
  float lit = dot(n, normalize(mix(uSun, uMoon, uNight)));
  // Wider tone edges than the puffs (0.10 of the lit range): narrow steps on the 36 m grid read as
  // faceted stars in the deck top, wider ones melt into the rolling relief.
  float creamAmount = smoothstep(0.55, 0.95, lit * 0.5 + n.y * 0.5);
  float blueAmount = 1.0 - smoothstep(-0.7, -0.2, n.y);
  vec3 tone = mix(mix(lilac, cream, creamAmount), blue, blueAmount);
  tone = mix(tone, cream, uDeckInside * 0.6);
  float distanceToEye = distance(vWorld, uEye);
  float nearLayer = 1.0 - smoothstep(40.0, 160.0, abs(vWorld.y - uEye.y));
  float visible = uDeckOpacity * mix(1.0, smoothstep(60.0, 240.0, distanceToEye), nearLayer);
  if (visible <= 0.001) discard;
  float horizontal = distance(vWorld.xz, uEye.xz);
  gl_FragColor = vec4(mix(tone, uHorizon, smoothstep(2200.0, 5200.0, horizontal) * 0.6), visible);
  #include <colorspace_fragment>
}
`;class ge{constructor(t){this.uniforms=t,this.topGeometry=new tt(2*L,2*L,x,x).rotateX(-Math.PI/2),this.underGeometry=new tt(2*L,2*L,1,1).rotateX(Math.PI/2),this.material=new _({uniforms:t,transparent:!0,vertexShader:vt,fragmentShader:gt,side:Yt,forceSinglePass:!0});const s=new _({uniforms:t,transparent:!0,vertexShader:vt,fragmentShader:gt});this.top=new q(this.topGeometry,this.material),this.under=new q(this.underGeometry,s),this.top.renderOrder=this.under.renderOrder=-49,this.top.frustumCulled=this.under.frustumCulled=!1,this.top.visible=this.under.visible=!1}uniforms;top;under;topGeometry;material;underGeometry;heights=new Float32Array((x+1)*(x+1));spare=new Float32Array((x+1)*(x+1));floor=NaN;originX=NaN;originZ=NaN;cellX=NaN;cellZ=NaN;terrainAt(t,s){const e=pt(t/1500,s/1500),i=pt(t/420+17,s/420-9),o=.75*e+.25*i,r=Math.min(1,Math.max(0,o-.4)/.4);return 40+150*Math.pow(r,1.5)+110*ve(t,s)}topAt(t,s){return this.floor+this.terrainAt(t,s)}update(t,s,e){const i=e>.01;if(this.top.visible=this.under.visible=i,this.uniforms.uDeckOpacity.value=e,!i)return;const o=s+pe;this.floor=o,this.uniforms.uDeckFloor.value=o;const r=Math.round(t.x/W)*W,c=Math.round(t.z/W)*W;(r!==this.originX||c!==this.originZ)&&(this.originX=r,this.originZ=c,this.rebuild()),this.top.position.set(r,o,c),this.under.position.set(r,o,c);const a=this.topAt(t.x,t.z);this.uniforms.uDeckInside.value=D.smoothstep(t.y,o-20,o+10)*(1-D.smoothstep(t.y,a-10,a+20))}rebuild(){const t=x+1,s=Math.round(this.originX/k),e=Math.round(this.originZ/k),i=s-this.cellX,o=e-this.cellZ,r=Number.isFinite(this.cellX),c=this.heights,a=this.spare;for(let h=0;h<t;h++){const l=h+o;for(let m=0;m<t;m++){const p=m+i;a[h*t+m]=r&&l>=0&&l<t&&p>=0&&p<t?c[l*t+p]:this.terrainAt((s-x/2+m)*k,(e-x/2+h)*k)}}this.spare=c,this.heights=a,this.cellX=s,this.cellZ=e;const n=this.topGeometry.getAttribute("position"),d=this.topGeometry.getAttribute("normal");for(let h=0;h<n.count;h++){const l=Math.round(n.getX(h)/k+x/2),m=Math.round(n.getZ(h)/k+x/2),p=Math.max(l-1,0),f=Math.min(l+1,x),g=Math.max(m-1,0),y=Math.min(m+1,x),S=(a[m*t+f]-a[m*t+p])/((f-p)*k),v=(a[y*t+l]-a[g*t+l])/((y-g)*k),b=Math.hypot(S,1,v);n.setY(h,a[m*t+l]),d.setXYZ(h,-S/b,1/b,-v/b)}n.needsUpdate=!0,d.needsUpdate=!0}dispose(){this.top.removeFromParent(),this.under.removeFromParent(),this.topGeometry.dispose(),this.underGeometry.dispose(),this.material.dispose(),this.under.material.dispose()}}const Ft=St*3,T=80,N=5,ye=`
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,it=`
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
`,at=`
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
`,Dt=`
void basis(float bearing, float elevation, out vec3 look, out vec3 side, out vec3 up) {
  side = vec3(cos(bearing), 0.0, -sin(bearing));
  look = vec3(sin(bearing) * cos(elevation), sin(elevation), cos(bearing) * cos(elevation));
  up = cross(look, side);
}
`,xe=`
in vec2 vUv;
out vec4 atlasColor;
${bt}
${Dt}
void main() {
  vec2 cell = vUv * vec2(8.0, ${Ft}.0);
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
    if (shape == ${G}.0) {
      float upper = smoothstep(-0.84, 0.79, p.y);
      lit = (0.13 + 0.82 * (1.0 - shadow)) * mix(0.38, 1.0, upper);
    }
    luminance += transmittance * a * lit;
    transmittance *= 1.0 - a;
  }
  atlasColor = vec4(luminance, 0.0, 0.0, 1.0 - transmittance);
}
`,we=`
in vec2 vUv;
layout(location = 0) out vec4 cloud;
layout(location = 1) out vec4 guide;
${bt}
${it}
${at}
${Dt}
uniform sampler2D uAtlas, uHistory, uHistoryGuide;
uniform mat4 uPreviousClipFromWorld;
uniform vec3 uPreviousEye, uMoon;
uniform bool uReuse;
uniform float uJitter, uNearClear;
uniform int uCount, uSteps, uShadowSteps;
uniform vec4 uCenterShape[${T}], uExtentOpacity[${T}];
uniform vec4 uStormLod[${T}];
uniform vec4 uStormFlash;
uniform int uCasterCount;
uniform vec4 uCasterCenter[${N}], uCasterExtent[${N}];
uniform float uDeckOpacity, uDeckFloor;

float surfaceShadow(vec3 receiver) {
  float daylight = smoothstep(0.07, 0.25, uSun.y);
  if (daylight <= 0.0 || uNight > 0.8) return 0.0;
  if (uDeckOpacity > 0.5 && receiver.y > uDeckFloor) return 0.0;
  vec2 sunSlope = uSun.xz / uSun.y;
  float shade = 0.0;
  for (int i = 0; i < ${N}; i++) {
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
      vec2 uv = (vec2(index, shape * 3.0 + band) + clamp(local, 0.012, 0.988)) / vec2(8.0, ${Ft}.0);
      float weight = (i == 0 ? 1.0 - fract(azimuth) : fract(azimuth)) * (j == 0 ? 1.0 - fract(elev) : fract(elev));
      average += texture(uAtlas, uv).ra * weight;
    }
  }
  if (shape == ${G}.0) average.y = 1.0 - exp2(-average.y * 64.0);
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
  bool tower = shape == ${G}.0;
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
  for (int i = 0; i < ${T}; i++) {
    if (i >= uCount || cloud.a > 0.993) break;
    vec3 size = uExtentOpacity[i].xyz;
    float shape = uCenterShape[i].w, storm = uStormLod[i].x;
    bool tower = shape == ${G}.0;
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
`,Et=`
#define DETAILED_NIGHT_SKY
${wt}
uniform vec3 uSkyAnchor;
uniform vec2 uStormBearing;
uniform float uDawnFog, uDeckInside, uDeckOpacity;
uniform float uTime;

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
  return mix(color, uStormMist.rgb, domeMist(ray));
}
`,be=`
in vec2 vUv;
out vec4 outputColor;
#define gl_FragColor outputColor
${it}
${at}
${Et}
void main() {
  // Start alpha at zero so scene blending records the coverage in front of the dome.
  gl_FragColor = vec4(dome(normalize(worldAt(vUv, 1.0) - uEye)), 0.0);
  #include <colorspace_fragment>
}
`,Se=`
in vec2 vUv;
out vec4 outputColor;
#define gl_FragColor outputColor
${it}
${at}
${Et}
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
  // The leading overcast dims even unlit town cards and custom sea shaders.
  if (depth < 1.0) background *= 1.0 - uStormMist.w * vec3(0.74, 0.68, 0.55);
  gl_FragColor = vec4(background * (1.0 - cloud.a) + cloud.rgb, 1.0);
  if (uDawnFog > 0.0) {
    // Clip the view segment to the marine layer. Looking down from a hill
    // sees a blanket, while ridges above it remain unobscured.
    vec3 end = worldAt(vUv, depth);
    float lo = min(end.y, uEye.y), hi = max(end.y, uEye.y);
    float fraction = clamp((50.0 - lo) / max(0.01, hi - lo), 0.0, 1.0);
    float path = distance(end, uEye) * fraction;
    vec3 fog = mix(vec3(0.64, 0.74, 0.88), vec3(1.1, 0.66, 0.51), uTwilight);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fog * (1.0 - 0.86 * uNight), uDawnFog * (1.0 - exp(-0.006 * path)));
  }
  vec3 veil = mix(vec3(0.89, 0.88, 1.0), vec3(0.08, 0.10, 0.18), uNight);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, veil, uDeckInside * uDeckOpacity * 0.94);
  // Keep the moon disc readable when a thin cloud passes in front of it.
  if (depth >= 1.0 && uNight > 0.0) gl_FragColor.rgb += moonGlow(skyRay) * uNight * uNight * cloud.a;
  #include <colorspace_fragment>
}
`;function O(u,t){return new _({glslVersion:kt,vertexShader:ye,fragmentShader:u,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function yt(){return new et(1,1,{count:2,depthBuffer:!1,minFilter:Q,magFilter:Q})}class ze{constructor(t,s,e,i){this.renderer=t,this.manifests=s,this.invalidate=i,this.passScene.name="Sky",this.field=new dt(1,s),this.cumulus=new ht(this.field.cumulus,this.cumulusUniforms),this.deck=new ge({...this.cumulusUniforms,uDeckInside:this.domeLight.uDeckInside});for(const o of[this.dome,this.composite])Object.assign(o.uniforms,e.uniforms);this.gl=t.getContext(),this.timer=this.gl.getExtension("EXT_disjoint_timer_query_webgl2"),this.triangle.geometry.setAttribute("position",new Mt([-1,-1,0,3,-1,0,-1,3,0],3)),this.triangle.frustumCulled=!1,this.passScene.add(this.triangle),this.autoReset=t.info.autoReset,t.info.autoReset=!1,Bt("cloudDensity",{},this.densityController.signal).then(o=>{this.densityController.signal.aborted||(this.density=jt(o),this.atlasMaterial.uniforms.uDensity.value=this.density,this.clouds.uniforms.uDensity.value=this.density,this.invalidate?.())}).catch(o=>{this.densityController.signal.aborted||console.error("Cloud density generation failed",o)}),t.domElement.addEventListener("webglcontextrestored",this.restoreContext)}renderer;manifests;invalidate;field;cloudSamples=[];cloudRefresh;horizon=new A;daylight={sun:new w,moon:_t(),twilight:0,night:0};sceneColor=new et(1,1,{depthTexture:new Jt(1,1,Kt),samples:2});history=[yt(),yt()];atlas=new et(512,144*St,{depthBuffer:!1,minFilter:Q,magFilter:Q});density;densityController=new AbortController;atlasMaterial=O(xe,{uDensity:{value:null}});passScene=new te;passCamera=new ee;triangle=new q(new Ct,new se);autoReset;outputSize=new U;cloudSize=new U;frustum=new oe;bounds=new ie;center=new w;extent=new w;worldFromClip=new P;clipFromWorld=new P;lastClipFromWorld=new P;lastEye=new w;lastForward=new w;forward=new w;anchor=new w;centers=Array.from({length:T},()=>new C);extents=Array.from({length:T},()=>new C);stormLod=Array.from({length:T},()=>new C);stormFlash=new C;stormMist=new C;stormBearing=new U;flashed=!1;casterCenters=Array.from({length:N},()=>new C);casterExtents=Array.from({length:N},()=>new C);common={uWorldFromClip:{value:this.worldFromClip},uEye:{value:new w},uDepth:{value:this.sceneColor.depthTexture},uSun:{value:this.daylight.sun},uMoon:{value:this.daylight.moon.direction},uMoonSun:{value:this.daylight.moon.lit},uMoonIllum:{value:0},uCameraPlanes:{value:new U},uTwilight:{value:0},uNight:{value:0},uEvening:{value:0},uMorning:{value:0},uStormMist:{value:this.stormMist},uDeckOpacity:{value:0},uDeckFloor:{value:0}};cumulusUniforms={...this.common,uHorizon:{value:this.horizon}};clouds=O(we,{...this.common,uDensity:{value:this.density},uAtlas:{value:this.atlas.texture},uCenterShape:{value:this.centers},uExtentOpacity:{value:this.extents},uStormLod:{value:this.stormLod},uStormFlash:{value:this.stormFlash},uCasterCenter:{value:this.casterCenters},uCasterExtent:{value:this.casterExtents},uCasterCount:{value:0},uHistory:{value:null},uHistoryGuide:{value:null},uPreviousClipFromWorld:{value:this.lastClipFromWorld},uPreviousEye:{value:this.lastEye},uReuse:{value:!1},uJitter:{value:0},uNearClear:{value:0},uCount:{value:0},uSteps:{value:0},uShadowSteps:{value:0}});domeLight={uStormBearing:{value:this.stormBearing},uDawnFog:{value:0},uDeckInside:{value:0},uTime:{value:0},uSkyAnchor:{value:this.anchor},uStarPixelAngle:{value:0}};dome=O(be,{...this.common,...this.domeLight});composite=Object.assign(O(Se,{...this.common,...this.domeLight,uScene:{value:this.sceneColor.texture},uCloud:{value:null},uGuide:{value:null},uSceneHasDome:{value:!1},uAdditiveBackground:{value:new C(0,0,0,0)}}),{depthTest:!0,depthWrite:!0,depthFunc:ae});cumulus;deck;forcedDeck=!1;gl;timer;timings={clouds:[],composite:[]};totals=[];queries=[];cloudTiming;quality;frame=0;lastHour=NaN;lastTime=-1/0;lastRequestedHour=NaN;atlasReady=!1;warmup=8;restoreContext=()=>{this.atlasReady=!1,this.density&&(this.density.needsUpdate=!0),this.timer=this.gl.getExtension("EXT_disjoint_timer_query_webgl2"),this.resetHistory()};*flightShaderSteps(t,s){for(const e of[this.cumulus.mesh,this.deck.top,this.deck.under])yield()=>{this.renderer.compile(e,s,t)}}shaderCompileSteps(){return[[this.dome,this.sceneColor],[this.atlasMaterial,this.atlas],[this.clouds,this.history[0]],[this.composite,"current"],[this.composite,null]].map(([s,e])=>()=>{const i=this.triangle.material,o=this.renderer.getRenderTarget();try{this.triangle.material=s,this.renderer.setRenderTarget(e==="current"?o:e),this.renderer.compile(this.passScene,this.passCamera)}finally{this.triangle.material=i,this.renderer.setRenderTarget(o)}})}dispose(){this.densityController.abort(),this.renderer.domElement.removeEventListener("webglcontextrestored",this.restoreContext),this.renderer.info.autoReset=this.autoReset,this.resetHistory(),this.sceneColor.dispose();for(const t of this.history)t.dispose();this.atlas.dispose(),this.density?.dispose(),this.atlasMaterial.dispose(),this.triangle.geometry.dispose(),this.clouds.dispose(),this.dome.dispose(),this.composite.dispose(),this.cumulus.dispose(),this.deck.dispose()}forceDeck(t){this.forcedDeck=t}setSeed(t){this.field=new dt(t,this.manifests);const s=this.cumulus.material;this.cumulus.dispose(!0),this.cumulus=new ht(this.field.cumulus,this.cumulusUniforms,s),this.cloudRefresh=void 0,this.lastRequestedHour=NaN,this.resetHistory()}resetHistory(){this.lastTime=-1/0,this.warmup=8;for(const{query:t}of this.queries)this.gl.deleteQuery(t);this.queries.length=this.timings.clouds.length=this.timings.composite.length=this.totals.length=0,this.cloudTiming=void 0}updateLight(t,s){const e=this.field.air.weather.clock;if(e.advance(Math.max(0,t-e.elapsedSeconds)),s!==this.lastRequestedHour){const{hour:a}=e.clockAt();e.setHour(s),this.lastRequestedHour=s,Math.abs(a-s)>.2&&this.resetHistory()}const{hour:i}=e.clockAt();Ht(i,t,this.daylight.moon);const o=It(i,this.daylight.sun);this.common.uMoonIllum.value=this.daylight.moon.illuminated,this.daylight.night=this.common.uNight.value=1-D.smoothstep(o,-.13,.04),this.daylight.twilight=this.common.uTwilight.value=(1-D.smoothstep(Math.min(Math.abs(i-5),Math.abs(i-21)),.45,1.55))*(1-this.daylight.night);const r=this.common.uEvening.value=Wt(i)*(1-this.daylight.night),c=this.common.uMorning.value=Ot(i)*(1-this.daylight.night);this.horizon.setRGB(.53,.76,.93).lerp(this.sunsetColor,this.daylight.twilight).lerp(this.eveningFog,r).lerp(this.morningFog,.7*c).lerp(this.nightColor,this.daylight.night),this.currentHour=i}currentHour=10;get night(){return this.daylight.night}suspend(){this.sceneColor.setSize(1,1);for(const t of this.history)t.setSize(1,1);this.resetHistory()}sunsetColor=new A().setRGB(.47,.64,.85);morningFog=new A().setRGB(.86,.78,.76);eveningFog=new A().setRGB(.67,.45,.34);nightColor=new A().setRGB(.021,.034,.069);sampleClouds(t,s,e){const i=e?1/0:performance.now()+1.25;for(e&&(this.cloudRefresh=void 0),this.cloudRefresh??=this.field.sampleClouds(t,s);performance.now()<i;){const o=this.cloudRefresh.next();if(o.done){this.cloudSamples=o.value,this.cloudRefresh=void 0;break}}}render(t,s,e,i,o,r){const c=this.renderer;if(this.quality!==o&&(this.quality=o,this.resetHistory()),!this.density){r(t,s);return}const a=c.getRenderTarget();if(a?this.outputSize.set(a.width,a.height):c.getDrawingBufferSize(this.outputSize),this.domeLight.uStarPixelAngle.value=2/(s.projectionMatrix.elements[5]*Math.max(1,this.outputSize.y)),a?.texture.type===K&&this.sceneColor.texture.type!==K){this.sceneColor.dispose(),this.sceneColor.texture.type=K;const F=this.gl.getInternalformatParameter(this.gl.RENDERBUFFER,this.gl.RGBA16F,this.gl.SAMPLES);this.sceneColor.samples=F.some(Y=>Y>=2)?2:0}const n=Math.min(1,o.height/Math.max(1,this.outputSize.y),o.height*2/Math.max(1,this.outputSize.x));if(this.cloudSize.set(Math.max(1,Math.floor(this.outputSize.x*n)),Math.max(1,Math.floor(this.outputSize.y*n))),this.sceneColor.setSize(this.outputSize.x,this.outputSize.y),this.history[0].width!==this.cloudSize.x||this.history[0].height!==this.cloudSize.y){for(const F of this.history)F.setSize(this.cloudSize.x,this.cloudSize.y);this.resetHistory()}c.info.reset(),this.atlasReady||(this.pass(this.atlasMaterial,this.atlas),this.atlasReady=!0),s.updateMatrixWorld(),this.worldFromClip.multiplyMatrices(s.matrixWorld,s.projectionMatrixInverse),this.clipFromWorld.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.clipFromWorld),this.common.uCameraPlanes.value.set(s.near,s.far);const d=this.common.uEye.value.copy(s.position);s.getWorldDirection(this.forward);const h=this.clouds.uniforms,l=X.get(t),m=l?.fronts[0];m?this.stormBearing.set(m.center.x-d.x,-m.center.z-d.z).multiplyScalar(1/Math.max(1e3,this.stormBearing.length())):this.stormBearing.set(0,0),this.stormMist.fromArray(l?.mist??Qt);const p=l?.flash;if(p){const{position:{x:F,y:Y,z:Nt},power:Rt}=p;this.stormFlash.set(F,Y,-Nt,Rt)}else this.stormFlash.w=0;h.uCount.value=this.selectClouds(d,o.near,o.far),h.uNearClear.value=D.clamp(d.distanceTo(i)-2,0,10),h.uSteps.value=o.steps,h.uShadowSteps.value=o.shadows,h.uJitter.value=this.frame%8*.61803399,h.uReuse.value=!p&&!this.flashed&&e>=this.lastTime&&e-this.lastTime<.22&&d.distanceToSquared(this.lastEye)<30**2&&this.forward.dot(this.lastForward)>.94&&Math.abs(this.currentHour-this.lastHour)<.1;const f=this.history[this.frame%2],g=this.history[(this.frame+1)%2];h.uHistory.value=g.textures[0],h.uHistoryGuide.value=g.textures[1],this.composite.uniforms.uCloud.value=f.textures[0],this.composite.uniforms.uGuide.value=f.textures[1],this.domeLight.uTime.value=e,this.domeLight.uDawnFog.value=this.field.air.weather.dawnFogAt(e);const{x:y,y:S,z:v}=this.field.anchor;this.anchor.set(y,S,-v);const b=this.forcedDeck?1:this.field.deckOpacityAt(e,l),E=!!l?.precipitation||b>.01;this.composite.uniforms.uSceneHasDome.value=E,this.cumulus.update(this.field.cumulusAt(e,l),this.field.capsAt(e,l)),this.cumulus.mesh.parent!==t&&t.add(this.cumulus.mesh),this.deck.update(d,this.anchor.y,b),this.deck.top.parent!==t&&t.add(this.deck.top,this.deck.under),rt.delete(t),c.setRenderTarget(this.sceneColor),E?this.renderThroughDome(t,s):c.render(t,s);const H=rt.delete(t),M=t.background,I=this.composite.uniforms.uAdditiveBackground.value;H&&!E&&M instanceof A?I.set(M.r,M.g,M.b,1):I.w=0,this.collectTimings();const Z=this.timer&&this.gl.getQuery(this.timer.TIME_ELAPSED_EXT,this.gl.CURRENT_QUERY);this.warmup>0||Z||this.queries.length>14?(this.warmup=Math.max(0,this.warmup-1),this.pass(this.clouds,f),this.pass(this.composite,a,r)):(this.measure("clouds",this.clouds,f),this.measure("composite",this.composite,a,r)),this.lastClipFromWorld.copy(this.clipFromWorld),this.lastEye.copy(d),this.lastForward.copy(this.forward),this.lastHour=this.currentHour,this.lastTime=e,this.flashed=!!p,this.frame++}renderThroughDome(t,s){const{renderer:e}=this,{autoClear:i}=e,{background:o}=t;e.autoClear=!1,t.background=null;try{e.clear(),this.pass(this.dome,this.sceneColor),e.render(t,s)}finally{t.background=o,e.autoClear=i}}perf(){this.collectTimings();const t=[...this.totals].sort((i,o)=>i-o),s=(i,o)=>i[Math.ceil(i.length*o)-1]??null,e=i=>s([...i].sort((o,r)=>o-r),.95);return{preset:this.quality?.name,width:this.cloudSize.x,height:this.cloudSize.y,volumesInView:this.clouds.uniforms.uCount.value,gpuTimer:this.timer!==null,gpuSamples:this.timings.clouds.length,cloudsGpuMsP95:e(this.timings.clouds),compositeGpuMsP95:e(this.timings.composite),skyGpuMsMedian:s(t,.5),skyGpuMsP95:s(t,.95)}}at(t,s,e){if(!this.density)return null;let i=null;for(const{id:o,center:r,bounds:c,opacity:a,shape:n,heading:d}of this.field.cloudsAt(s,e)){const h=t.x-r.x,l=r.z-t.z,m=d?h*d.x-l*d.z:h,p=d?h*d.z+l*d.x:l,f=a*Xt(this.density,n,m/c.x,(t.y-r.y)/c.y,p/c.z);f>(i?.density??.015)&&(i={id:o,density:f})}return i}selectClouds(t,s,e){const i=this.cloudSamples,o=this.daylight.sun.y>.07?i.filter(({center:a,heading:n})=>!n&&a.y<510&&Math.hypot(a.x-t.x,a.z+t.z)<1900).sort((a,n)=>Math.hypot(a.center.x-t.x,a.center.z+t.z)-Math.hypot(n.center.x-t.x,n.center.z+t.z)).slice(0,N):[];for(const[a,{center:n,bounds:d,opacity:h,shape:l}]of o.entries())this.casterCenters[a].set(n.x,n.y,-n.z,l),this.casterExtents[a].set(d.x,d.y,d.z,h);this.clouds.uniforms.uCasterCount.value=o.length;const r=i.flatMap(a=>{if(this.center.set(a.center.x,a.baseHeight+a.bounds.y,-a.center.z),this.extent.set(a.bounds.x,a.bounds.y,a.bounds.z),a.heading){const d=Math.abs(a.heading.x),h=Math.abs(a.heading.z);this.extent.set(d*a.bounds.x+h*a.bounds.z,a.bounds.y,h*a.bounds.x+d*a.bounds.z)}if(this.bounds.min.copy(this.center).sub(this.extent),this.bounds.max.copy(this.center).add(this.extent),!this.frustum.intersectsBox(this.bounds))return[];const n=this.bounds.distanceToPoint(t);return n>=170?[]:[{cloud:a,distance:n}]});r.sort((a,n)=>a.distance-n.distance);const c=Math.min(T,r.length);for(let a=0;a<c;a++){const{cloud:n,distance:d}=r[a];this.centers[a].set(n.center.x,n.baseHeight+n.bounds.y,-n.center.z,n.shape),this.extents[a].set(n.bounds.x,n.bounds.y,n.bounds.z,n.opacity*(1-D.smoothstep(d,40,170)));const h=n.shape===G,l=h?Math.hypot(n.center.x-t.x,n.center.z+t.z):d;this.stormLod[a].set(n.storm,D.smoothstep(l,h?4800:s,h?5700:e),n.heading?.x??1,-(n.heading?.z??0))}return c}pass(t,s,e){this.triangle.material!==t&&(this.triangle.material=t),this.renderer.setRenderTarget(s),e?e(this.passScene,this.passCamera):this.renderer.render(this.passScene,this.passCamera)}measure(t,s,e,i){const o=this.timer,r=o?this.gl.createQuery():null;if(!r||!o){this.pass(s,e,i);return}this.gl.beginQuery(o.TIME_ELAPSED_EXT,r),this.pass(s,e,i),this.gl.endQuery(o.TIME_ELAPSED_EXT),this.queries.push({name:t,query:r,frame:this.frame})}collectTimings(){if(this.timer&&!(!this.queries.length||!this.gl.getQueryParameter(this.queries[0].query,this.gl.QUERY_RESULT_AVAILABLE))){if(this.gl.getParameter(this.timer.GPU_DISJOINT_EXT)){for(const{query:t}of this.queries)this.gl.deleteQuery(t);this.queries.length=0,this.cloudTiming=void 0;return}for(;this.queries.length;){const{name:t,query:s,frame:e}=this.queries[0];if(!this.gl.getQueryParameter(s,this.gl.QUERY_RESULT_AVAILABLE))break;const i=this.timings[t],o=this.gl.getQueryParameter(s,this.gl.QUERY_RESULT)/1e6;i.push(o),i.length>120&&i.shift(),t==="clouds"?this.cloudTiming={frame:e,ms:o}:this.cloudTiming?.frame===e&&(this.totals.push(this.cloudTiming.ms+o),this.totals.length>120&&this.totals.shift()),this.gl.deleteQuery(s),this.queries.shift()}}}}const Me="./assets/sky/sky_cloud_cumulus_01.png",Ce=`
out vec2 vClip;
void main() {
  vClip = position.xy;
  gl_Position = vec4(vClip, 1.0, 1.0);
}
`,ke=`
in vec2 vClip;
out vec4 outputColor;
#define gl_FragColor outputColor
uniform mat4 uClipToView;
uniform vec3 uHorizon;
uniform float uNight, uStarGrid;
${wt}
void main() {
  vec3 ray = normalize(transpose(mat3(viewMatrix)) * (uClipToView * vec4(vClip, 0.0, 1.0)).xyz);
  vec3 color = mix(uHorizon, nightGradient(ray.y), uNight);
  color += (nightStars(ray, uStarGrid, 0.0) + moonGlow(ray)) * uNight * uNight;
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
`;function Ae(u){const t=new Ct;t.setAttribute("position",new Mt([-1,-1,0,3,-1,0,-1,3,0],3));const s=new _({glslVersion:kt,vertexShader:Ce,fragmentShader:ke,depthWrite:!1,toneMapped:!1,uniforms:{uClipToView:{value:new P},uHorizon:{value:new A},uMoon:{value:new w},uMoonSun:{value:new w},uMoonIllum:{value:0},uNight:{value:0},uStarGrid:{value:76},uStarPixelAngle:{value:0},...u.uniforms}}),e=new q(t,s);return e.name="Night sky behind painted cards",e.frustumCulled=!1,e.renderOrder=1e3,e}const Te=`
#ifdef USE_MAP
  vec2 texel = 1.0 / vec2(textureSize(map, 0));
  vec2 reach = texel * 5.0;
  float coverage = 0.25 * texture2D(map, vMapUv).a
    + 0.125 * (texture2D(map, vMapUv + vec2(reach.x, 0.0)).a + texture2D(map, vMapUv - vec2(reach.x, 0.0)).a
      + texture2D(map, vMapUv + vec2(0.0, reach.y)).a + texture2D(map, vMapUv - vec2(0.0, reach.y)).a)
    + 0.0625 * (texture2D(map, vMapUv + reach).a + texture2D(map, vMapUv - reach).a
      + texture2D(map, vMapUv + vec2(reach.x, -reach.y)).a + texture2D(map, vMapUv + vec2(-reach.x, reach.y)).a);
  diffuseColor *= vec4(texture2D(map, vMapUv).rgb, coverage);
#endif
`;class xt{constructor(t,s,e){this.scene=t,this.renderer=s,this.night=e,this.texture.colorSpace=re,this.material.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",Te)};const i=new ne;for(let o=0;o<this.cards.count;o++){const r=o*Math.PI*2/this.cards.count,c=5650+720*Math.sin(o*8.7);i.position.set(Math.sin(r)*c,420+470*(.5+.5*Math.sin(o*4.9)),Math.cos(r)*c),i.lookAt(0,0,0);const a=1200+1200*(.5+.5*Math.cos(o*3.2));i.scale.set(a,a*.36,1),i.updateMatrix(),this.cards.setMatrixAt(o,i.matrix)}this.cards.name="Painted sky cards",this.cards.visible=!1,this.cards.frustumCulled=!1,t.add(this.cards)}scene;renderer;night;size=new U;backdrop;texture=new le().load(Me);material=new ce({map:this.texture,color:16777215,transparent:!0,opacity:.82,depthWrite:!1,fog:!1,toneMapped:!1});nightCloud=new A().setRGB(.065,.088,.14);cards=new zt(new tt(1,1),this.material,14);get visible(){return this.cards.visible}shaderCompileSteps(t,s,e){return[()=>s.compile(this.cards,t,e)]}draw(t,s,e,i,o){if(this.cards.visible=!0,this.cards.position.copy(t.position),this.material.color.setRGB(1,1,1).lerp(s,.18),this.material.opacity=.84+.16*i,i<=0){this.backdrop?.removeFromParent();return}this.material.color.lerp(this.nightCloud,i);const r=this.backdrop??=Ae(this.night);r.parent||this.scene.add(r);const c=r.material.uniforms;this.renderer.getDrawingBufferSize(this.size),c.uClipToView.value.copy(t.projectionMatrixInverse),c.uHorizon.value.copy(s),c.uMoon.value.copy(e.direction),c.uMoonSun.value.copy(e.lit),c.uMoonIllum.value=e.illuminated,c.uNight.value=i,c.uStarGrid.value=o?45:76,c.uStarPixelAngle.value=2/(t.projectionMatrix.elements[5]*Math.max(1,this.size.y))}hide(){this.cards.visible=!1,this.backdrop?.removeFromParent()}dispose(){this.backdrop?.removeFromParent(),this.backdrop?.geometry.dispose(),this.backdrop?.material.dispose(),this.cards.removeFromParent(),this.cards.geometry.dispose(),this.material.dispose(),this.texture.dispose(),this.cards.dispose()}}const V={"sky-noon-harbour":{hour:12.5,heading:1.59,rise:10,distance:34,offset:{x:-23,y:43,z:1}},"sky-sunset-nest":{hour:20.25,heading:2.08,rise:10,distance:33,offset:{x:-21,y:57,z:-17}},"sky-inside-cloud":{hour:12.5,heading:4.6,rise:-2,distance:14,offset:{x:-29,y:-19,z:97}},"sky-under-cap":{hour:12.5,heading:1.25,rise:32,distance:40,offset:{x:-115,y:-60,z:-36}},"sky-above-deck":{hour:12.5,heading:1.25,rise:6,distance:30,offset:{x:-20,y:820,z:-30}},"sky-look-up":{hour:12.5,heading:1.59,rise:82,distance:20,offset:{x:-23,y:43,z:1}},"sky-night-moon":{hour:23,heading:1.59,rise:10,distance:34,offset:{x:-23,y:43,z:1}}},Fe=new Set(["sky-above-deck"]);function De(u,t,s){const{offset:e}=V[u];let i=t.anchor;if(u==="sky-inside-cloud"||u==="sky-under-cap"){const o=t.cloudsAt(s),c=(u==="sky-under-cap"?o.find(a=>a.id.endsWith("/thermal0001")):o[0])??o[0];i=u==="sky-under-cap"?{...c.center,y:c.baseHeight}:c.center}return{x:i.x+e.x,y:i.y+e.y,z:i.z+e.z}}function Ee(u,t,s){const{rise:e,distance:i}=V[u],o=Math.sin(s),r=Math.cos(s);return{position:{x:t.x-o*i,y:t.y+7,z:t.z-r*i},target:{x:t.x+o*55,y:t.y+e,z:t.z+r*55},fov:60}}const $=({x:u,y:t,z:s})=>new w(u,t,-s),Oe={layer:"sky",create(u,{renderer:t,islands:s,horizon:e,invalidate:i}){const o=s.find(l=>l.id==="voxel-iceberg");let r=()=>{};const c=new $t(o&&$(o.origin),l=>r(l)),a=new ze(t,s,c,i),n=new w;let d,h;return{shaderCompileSteps(l,m,p,f){return p.clouds==="cards"?(d??=new xt(u,m,c),d.shaderCompileSteps(l,m,u)):f?a.flightShaderSteps(u,l):a.shaderCompileSteps()},connect({sim:l,registrations:m,preview:p,takeOff:f,refresh:g,setHour:y}){r=v=>l.fact("constellation_named",{name:v});const S=p?p.shot??"sky-noon-harbour":void 0;for(const v of Object.keys(V))m.screens.set(v,()=>{const{hour:b,heading:E}=V[v],H=l.state.tick*nt;y(b),a.updateLight(H,b),f(),l.state.target=null;const M=De(v,a.field,H),{position:I,target:Z,fov:F}=Ee(v,M,E);h={id:v,gull:$(M),eye:$(I),target:$(Z),fov:F},a.forceDeck(Fe.has(v)),l.teleport(M,E),a.resetHistory(),g()});{const v=()=>l.state.tick*nt;m.state.set("clouds",()=>a.field.cloudsAt(v(),X.get(u))),m.state.set("cloudAtGull",()=>a.at(l.state.gull.position,v(),X.get(u)))}return S},reset(l){h=void 0,a.forceDeck(!1),a.setSeed(l)},update({seconds:l,camera:m,gullPosition:p,hour:f,weather:g,screen:y,quality:S,fixedView:v}){h&&(y!==h.id||p.distanceToSquared(h.gull)>64)&&(h=void 0,a.forceDeck(!1)),h&&(m.position.copy(h.eye),m.lookAt(h.target),m.fov!==h.fov&&(m.fov=h.fov,m.updateProjectionMatrix())),a.updateLight(l,f),m.getWorldDirection(n),c.update({seconds:l,night:a.night,weather:g,view:n,gull:p}),S.clouds!=="cards"&&a.sampleClouds(l,X.get(u),!!(v||h)),u.fog?.color.copy(a.horizon),e.copy(a.horizon)},render(l,{camera:m,seconds:p,gullPosition:f,quality:g},y){g.clouds==="cards"?(d??=new xt(l,t,c),d.visible||a.suspend(),d.draw(m,a.horizon,a.daylight.moon,a.night,g.name==="potato"),t.info.reset(),y(l,m)):(d?.hide(),a.render(l,m,p,f,g.clouds,y))},perf:()=>({sky:d?.visible?{preset:"cards",width:0,height:0}:a.perf()}),dispose(){d?.dispose(),c.dispose(),a.dispose()}}}};export{Oe as effect};
