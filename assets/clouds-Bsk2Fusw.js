import"./three-renderer-GK5FH2EO.js";import{W as Ie,A as We,s as X,m as Oe,a as $e,C as Se,n as ze,w as Xe,g as je,c as qe,b as O,u as Ze,d as Ve,e as Qe,t as Ye,f as Je,h as Ke,i as ae,N as et,S as re}from"./session-DzEKQJAk.js";import{densityGLSL as Me,densityShapeCount as Ce,cloudDensityTexture as tt,cloudDensityAt as ot}from"./clouds-density-BMCH84xD.js";import{s as st,a as L,b as j,c as it}from"./storm-cloud-DYGquvdh.js";import{cY as Ae,M as _,a as w,ck as at,cl as rt,cC as K,d1 as ne,v as B,cn as Fe,aB as te,D as nt,i as Z,ce as G,cp as Te,C as T,b as q,t as lt,s as ut,ah as le,ax as ct,aP as ht,I as V,d8 as dt,dt as mt,z as De,cG as pt,l as H,F as ft,V as A,bq as gt,H as ee,bP as Ee,S as vt,co as yt,ci as xt,j as bt}from"./three.core-VjKQJyhA.js";import"./saves-DuCUzf1W.js";import"./settings-mxqxUuzx.js";import"./index-DIgs5FLA.js";import"./table-DhtxEXcS.js";import"./credits-page-CVX-awU3.js";import"./modules-CEKRk1fr.js";const wt=[{id:"overhead",count:8,near:200,far:700,width:[65,92],depth:[48,73],height:[30,45],base:[300,400],lobes:[11,15]},{id:"near",count:7,near:260,far:520,width:[48,72],depth:[40,64],height:[30,50],base:[120,200],lobes:[13,17]},{id:"mid",count:9,near:1150,far:1650,width:[170,250],depth:[120,180],height:[48,72],base:[150,240],lobes:[7,10]},{id:"horizon",count:20,near:3200,far:6e3,width:[440,660],depth:[260,400],height:[120,180],base:[170,300],lobes:[7,10]}];function Ne(h){let e=h>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function R([h,e],t){return h+(e-h)*t}function oe(h,e,t){const o=e.y,s=Math.min(e.x,o*2),i=Math.min(e.z,o*1.65),l=h()*Math.PI*2,c=Math.cos(l),a=Math.sin(l),r=h()*.56-.28,d=.68+.18*h(),u=[],n=2+Math.max(5,Math.round(t*.65));for(let m=0;m<n;m++){const p=(m/(n-1)-.5)*1.36,g=m<2?.06:(m%2?-1:1)*(.12+h()*.18),y=m<2?.34:.33+h()*.15,x=Math.max(0,1-Math.abs(p-r)*1.32),k=Math.abs(p)/.68,f=y*(1-.3*k*k),b=.35+x*d*(m<2?.46:.39+h()*.29),M=(m<2?m===0?.35:.13:h()*.24)+k*(m%2?.28:.09);u.push([(p*c-g*a)*s,(b+M-1)*o,(p*a+g*c)*i,f*s,b*o,f*i])}return u}function kt(h,e,t){const o=Ne(h*7919+101),s=[];t.forEach(([i,l,c,a,r,d],u)=>{const n={x:a,y:r,z:d},m={x:e.x+i,y:e.y+l,z:e.z+c};s.push({id:`cumulus-formation-${String(u+1).padStart(2,"0")}`,center:m,baseHeight:m.y-r,bounds:n,lobes:oe(o,n,7+Math.floor(o()*4)),opacity:1})});for(const i of wt)for(let l=0;l<i.count;l++){const c=(l+.2+o()*.6)/i.count*Math.PI*2,a=i.near+(i.far-i.near)*o(),r={x:R(i.width,o()),y:R(i.height,o()),z:R(i.depth,o())},d=e.y+R(i.base,o());s.push({id:`cumulus-${i.id}-${String(l+1).padStart(2,"0")}`,center:{x:e.x+Math.cos(c)*a,y:d+r.y,z:e.z+Math.sin(c)*a},baseHeight:d,bounds:r,lobes:oe(o,r,Math.round(R(i.lobes,o()))),opacity:1})}return s}const Re=`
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
`,Ue=.38,St=`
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
  vLift = clamp((world.y - aBase) / max(aBand / ${Ue}, 1.0), 0.0, 2.0);
  vBandTop = aBase + aBand;
  vOpacity = aOpacity;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,zt=`
uniform vec3 uEye, uSun, uMoon, uHorizon;
uniform float uNight, uTwilight;
uniform vec4 uAir;
uniform vec3 uAirHaze;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vLift;
varying float vBandTop;
varying float vOpacity;
${Re}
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
`,Mt=4,ue=h=>Math.min(1,.25+.75*Math.sqrt(h)),ce=1.25;class he{mesh;material;opacity;bases;bands;bounds=new Ae;capLobes;matrix=new _;position=new w;scale=new w;rotation=new at;constructor(e,t,o){this.capLobes=oe(Ne(7919),{x:1,y:1,z:1},13);const s=new rt(1,4),i=s.attributes.position;for(let r=0;r<i.count;r++){const d=i.getX(r),u=i.getY(r),n=i.getZ(r),m=1+.085*Math.sin(4*d+3*n)*Math.cos(3*u-2*n)+.032*Math.sin(6*n+5*u)*Math.cos(6*d-u);i.setXYZ(r,d*m+.13*u,u*m,n*m)}const l=e.reduce((r,d)=>r+d.lobes.length,0)+Mt*this.capLobes.length,c=new Float32Array(l),a=new Float32Array(l);this.bases=new K(c,1),this.bands=new K(a,1),this.opacity=new K(new Float32Array(l),1),this.opacity.setUsage(ne),s.setAttribute("aBase",this.bases),s.setAttribute("aBand",this.bands),s.setAttribute("aOpacity",this.opacity),this.material=o??new B({name:"Cumulus",uniforms:t,vertexShader:St,fragmentShader:zt,transparent:!0,depthWrite:!0}),this.mesh=new Fe(s,this.material,l),this.mesh.renderOrder=-48,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(ne),this.mesh.count=0,this.bases.needsUpdate=!0,this.bands.needsUpdate=!0}dispose(e=!1){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.dispose(),e||this.material.dispose()}update(e,t,o){this.mesh.count=0;for(const s of e)if(!(s.opacity<=.001))for(const[i,l,c,a,r,d]of s.lobes){const u=ue(s.opacity);this.position.set(s.center.x+i*u,s.center.y+l*u,-(s.center.z+c*u)),this.scale.set(a*u,r*u,d*u),this.submit(s,o)}for(const s of t){if(s.opacity<=.001)continue;const i=ue(s.opacity),l=s.bounds.x*i,c=s.bounds.y*i,a=s.bounds.z*i;for(const[r,d,u,n,m,p]of this.capLobes)this.position.set(s.center.x+r*l,s.baseHeight+c+d*c,-(s.center.z+u*a)),this.scale.set(n*l,m*c,p*a),this.submit(s,o)}this.mesh.visible=this.mesh.count>0;for(const s of[this.mesh.instanceMatrix,this.opacity,this.bases,this.bands])s.clearUpdateRanges(),this.mesh.visible&&(s.addUpdateRange(0,this.mesh.count*s.itemSize),s.needsUpdate=!0)}submit(e,t){if(this.bounds.min.copy(this.position).addScaledVector(this.scale,-ce),this.bounds.max.copy(this.position).addScaledVector(this.scale,ce),this.bounds.min.y=Math.max(this.bounds.min.y,e.baseHeight),this.bounds.max.y=Math.max(this.bounds.max.y,e.baseHeight),!t.intersectsBox(this.bounds)||this.mesh.count>=this.opacity.count)return;const o=this.mesh.count++;this.mesh.setMatrixAt(o,this.matrix.compose(this.position,this.rotation,this.scale)),this.bases.array[o]=e.baseHeight,this.bands.array[o]=e.bounds.y*Ue,this.opacity.array[o]=Math.min(1,e.opacity*5)}}const de=[[345,196,-191,135,68,130],[568,224,300,174,98,182],[-521,175,465,164,105,161],[-696,212,-411,241,142,236],[2260,970,-1330,420,17,1120],[-2620,1080,1490,1080,21,510]];class me{constructor(e,t){this.seed=e;const o=t.find(({id:c})=>c==="home-lookkit")??t.find(({id:c})=>c==="graybox-a")??t[0];this.anchor=o?.origin??{x:0,y:0,z:0};const s=o?.anchors.roosts[0]?.position??{x:0,y:24,z:0},i=[{id:`${o?.id??"world"}/thermal0001`,x:this.anchor.x+s.x-28,y:this.anchor.y+s.y,z:this.anchor.z+s.z+6,warmth:1,radius:43,height:104}];o?.id==="home-lookkit"&&t.some(c=>c.id==="flipped-kits")&&i.push($e.crossingThermal);const l=new Ie(e,t.map(({id:c,origin:a,farProxy:r})=>({id:c,origin:a,radius:r.radius})));this.air=new We(l,{thermals:i}),this.cumulus=kt(e,this.anchor,de)}seed;air;anchor;cumulus;cumulusAt(e,t){const o=t?.fronts??this.air.weather.frontsAt(e),s=1-this.stormNear(o);return this.cumulus.map(i=>({...i,opacity:s*(1-pe(i,o))}))}capsAt(e,t){const o=t?.fronts??this.air.weather.frontsAt(e),s=1-this.stormNear(o);return this.air.thermalCapsAt(e).map(i=>({...i,opacity:s*Math.min(1,i.opacity*1.25)}))}deckOpacityAt(e,t,o){const s=o?.fronts??this.air.weather.frontsAt(e);return(1-this.stormNear(s))*X(.25,.8,t)}stormNear(e){return e.reduce((t,o)=>Math.max(t,X(0,.85,o.strength)*(1-X(4500,7500,Math.hypot(o.center.x-this.anchor.x,o.center.z-this.anchor.z)))),0)}cloudsAt(e,t){const o=this.sampleClouds(e,t);for(;;){const s=o.next();if(s.done)return s.value}}*sampleClouds(e,t){const{weather:o}=this.air,s=o.weatherAt(this.anchor.x,this.anchor.z,0).cloudWind,i=[],l=8*Math.sin(e/120);for(const[n,[m,p,g,y,x,k]]of de.entries()){const f={x:this.anchor.x+m+l*s.x,y:this.anchor.y+p,z:this.anchor.z+g+l*s.z},b=o.weatherAt(f.x,f.z,e);i.push({id:`cloud000${n+1}`,center:f,baseHeight:f.y-x,bounds:{x:y,y:x,z:k},shape:n>=4?2:n,opacity:n>=4?.25+b.cover*.15:.84+b.cover*.17,storm:b.stormIntensity*.52}),yield}const c=this.air.thermalCapsAt(e).map(n=>({...n,shape:2,storm:0})),a=t?.fronts??o.frontsAt(e),r=[...i,...c];if(a.length===0)return r;const d=1-this.stormNear(a),u=[];for(const n of r){if(d===0){yield;continue}const m=Oe(d*n.opacity,0,pe(n,a));m>.05&&u.push({...n,opacity:m}),yield}for(const n of a)u.push(st(n)),yield;return u}}function pe(h,e){let t=0;for(const o of e){const s=Math.hypot(h.center.x-o.center.x,h.center.z-o.center.z),i=Math.max(o.halfLength,o.halfWidth*5.5)+Math.max(h.bounds.x,h.bounds.z);t=Math.max(t,o.strength*(1-X(i*.68,i*1.14,s)))}return t}const E=3600,v=200,S=2*E/v,F=360,fe=Se,P=415;function z(h,e){const t=Math.sin(h*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function ge(h,e){const t=Math.floor(h),o=Math.floor(e),s=h-t,i=e-o,l=s*s*(3-2*s),c=i*i*(3-2*i),a=z(t,o)+(z(t+1,o)-z(t,o))*l,r=z(t,o+1)+(z(t+1,o+1)-z(t,o+1))*l;return a+(r-a)*c}const ve=new Map;function Ct(h,e){const t=h*65537+e;let o=ve.get(t);if(!o){const s=z(h+3.1,e-7.7);o=[(h+.2+.6*z(h+11.3,e+2.9))*P,(e+.2+.6*z(h-5.7,e+13.1))*P,P*(.49+.66*z(h-2,e+11)),s*s],ve.set(t,o)}return o}function ye(h,e){const t=Math.floor(h/P),o=Math.floor(e/P);let s=0;for(let i=-1;i<=1;i++)for(let l=-1;l<=1;l++){const[c,a,r,d]=Ct(t+i,o+l),u=((h-c)**2+(e-a)**2)/(r*r);u<1&&(s+=(1-u)**2*d)}return 1-Math.exp(-2.2*s)}const xe=`
varying vec3 vWorld;
varying vec3 vNormal;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,be=`
uniform vec3 uEye, uSun, uMoon, uHorizon;
uniform float uNight, uTwilight, uDeckOpacity, uDeckInside, uDeckFloor;
varying vec3 vWorld;
varying vec3 vNormal;
${Re}
void main() {
  vec3 cream, lilac, blue;
  dayTones(cream, lilac, blue);
  vec3 n = normalize(vNormal);
  if (!gl_FrontFacing) n = -n;
  float lit = dot(n, normalize(mix(uSun, uMoon, uNight)));
  float height = vWorld.y - uDeckFloor;
  float rise = smoothstep(65., 205., height);
  // Lift the highlights above the valleys. Even facing straight into
  // noon light the smaller folds retain a cool half-tone.
  cream = mix(cream, vec3(2.4, 1.83, .84), (1. - uNight) * (1. - uTwilight));
  float creamAmount = smoothstep(.49, 1.05, lit * .43 + n.y * .27 + rise * .38);
  float blueAmount = 1.0 - smoothstep(-0.7, -0.2, n.y);
  vec3 tone = mix(mix(lilac, cream, creamAmount), blue, blueAmount);
  tone = mix(tone, cream, uDeckInside * 0.6);
  float distanceToEye = distance(vWorld, uEye);
  float nearLayer = 1.0 - smoothstep(40.0, 160.0, abs(vWorld.y - uEye.y));
  float visible = uDeckOpacity * mix(1.0, smoothstep(60.0, 240.0, distanceToEye), nearLayer);
  // The thinnest saddles open onto the terrain below. Leave the underside
  // continuous when the camera is beneath the overcast.
  if (height > 0.) visible *= smoothstep(42., 100., height);
  float horizontal = distance(vWorld.xz, uEye.xz);
  visible *= 1. - smoothstep(2580., 3400., horizontal);
  if (visible <= 0.001) discard;
  gl_FragColor = vec4(mix(tone, uHorizon, smoothstep(2200.0, 5200.0, horizontal) * 0.6), visible);
  #include <colorspace_fragment>
}
`;class At{constructor(e){this.uniforms=e,this.topGeometry=new te(2*E,2*E,v,v).rotateX(-Math.PI/2),this.underGeometry=new te(2*E,2*E,1,1).rotateX(Math.PI/2),this.material=new B({uniforms:e,transparent:!0,vertexShader:xe,fragmentShader:be,side:nt,forceSinglePass:!0});const t=new B({uniforms:e,transparent:!0,vertexShader:xe,fragmentShader:be});this.top=new Z(this.topGeometry,this.material),this.under=new Z(this.underGeometry,t),this.top.renderOrder=this.under.renderOrder=-49,this.top.frustumCulled=this.under.frustumCulled=!1,this.top.visible=this.under.visible=!1}uniforms;top;under;topGeometry;material;underGeometry;heights=new Float32Array((v+1)*(v+1));spare=new Float32Array((v+1)*(v+1));floor=NaN;originX=NaN;originZ=NaN;cellX=NaN;cellZ=NaN;preparedRows=0;terrainAt(e,t){const o=ge((e+t*.47)/1040,(t-e*.47)/680),s=ge(e/260+17,t/260-9),i=ye(e+170*o,t+108*s),l=ye(1.86*e+t+125*s,1.86*t-e+135*o);return 40+48*o**2+119*i+(s*26+l*67)*(.57+.43*i)}topAt(e,t){return this.floor+this.terrainAt(e,t)}update(e,t,o){const s=o>.01;if(this.top.visible=this.under.visible=s,this.uniforms.uDeckOpacity.value=o,!s){if(!Number.isFinite(this.cellX)){this.preparedRows||(this.originX=Math.round(e.x/F)*F,this.originZ=Math.round(e.z/F)*F);const d=Math.min(this.preparedRows+4,v+1);for(;this.preparedRows<d;this.preparedRows++){const u=this.originZ+this.preparedRows*S-E;for(let n=0;n<=v;n++)this.heights[this.preparedRows*(v+1)+n]=this.terrainAt(this.originX+n*S-E,u)}d>v&&(this.cellX=this.originX/S,this.cellZ=this.originZ/S)}return}this.top.visible=this.under.visible=e.y>t+fe-30;const i=!Number.isFinite(this.floor),l=t+fe;this.floor=l,this.uniforms.uDeckFloor.value=l;const c=Math.round(e.x/F)*F,a=Math.round(e.z/F)*F;(i||c!==this.originX||a!==this.originZ)&&(this.originX=c,this.originZ=a,this.rebuild()),this.top.position.set(c,l,a),this.under.position.set(c,l,a);const r=this.topAt(e.x,e.z);this.uniforms.uDeckInside.value=G.smoothstep(e.y,l-20,l+10)*(1-G.smoothstep(e.y,r-10,r+20))}rebuild(){const e=v+1,t=Math.round(this.originX/S),o=Math.round(this.originZ/S),s=t-this.cellX,i=o-this.cellZ,l=Number.isFinite(this.cellX),c=this.heights,a=this.spare;for(let u=0;u<e;u++){const n=u+i;for(let m=0;m<e;m++){const p=m+s;a[u*e+m]=l&&n>=0&&n<e&&p>=0&&p<e?c[n*e+p]:this.terrainAt((t-v/2+m)*S,(o-v/2+u)*S)}}this.spare=c,this.heights=a,this.cellX=t,this.cellZ=o;const r=this.topGeometry.getAttribute("position"),d=this.topGeometry.getAttribute("normal");for(let u=0;u<r.count;u++){const n=Math.round(r.getX(u)/S+v/2),m=Math.round(r.getZ(u)/S+v/2),p=Math.max(n-1,0),g=Math.min(n+1,v),y=Math.max(m-1,0),x=Math.min(m+1,v),k=(a[m*e+g]-a[m*e+p])/((g-p)*S),f=(a[x*e+n]-a[y*e+n])/((x-y)*S),b=Math.hypot(k,1,f);r.setY(u,a[m*e+n]),d.setXYZ(u,-k/b,1/b,-f/b)}r.needsUpdate=!0,d.needsUpdate=!0}dispose(){this.top.removeFromParent(),this.under.removeFromParent(),this.topGeometry.dispose(),this.underGeometry.dispose(),this.material.dispose(),this.under.material.dispose()}}const He=Ce*3,D=80,N=5,Ft=`
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,se=`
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
`,ie=`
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
`,Le=`
void basis(float bearing, float elevation, out vec3 look, out vec3 side, out vec3 up) {
  side = vec3(cos(bearing), 0.0, -sin(bearing));
  look = vec3(sin(bearing) * cos(elevation), sin(elevation), cos(bearing) * cos(elevation));
  up = cross(look, side);
}
`,Tt=`
in vec2 vUv;
out vec4 atlasColor;
${Me}
${Le}
void main() {
  vec2 cell = vUv * vec2(8.0, ${He}.0);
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
    if (shape == ${L}.0) {
      float upper = smoothstep(-0.84, 0.79, p.y);
      lit = (0.13 + 0.82 * (1.0 - shadow)) * mix(0.38, 1.0, upper);
    }
    luminance += transmittance * a * lit;
    transmittance *= 1.0 - a;
  }
  atlasColor = vec4(luminance, 0.0, 0.0, 1.0 - transmittance);
}
`,Dt=`
in vec2 vUv;
layout(location = 0) out highp uvec4 texel;
vec4 cloud, guide;
${Me}
${se}
${ie}
${Le}
uniform sampler2D uAtlas, uHistory, uHistoryGuide;
uniform mat4 uPreviousClipFromWorld;
uniform vec3 uPreviousEye, uMoon;
uniform bool uReuse;
uniform float uJitter, uNearClear;
uniform int uCount, uSteps, uShadowSteps;
uniform vec4 uCenterShape[${D}], uExtentOpacity[${D}];
uniform vec4 uStormLod[${D}];
uniform vec4 uStormFlash;
uniform int uCasterCount;
uniform vec4 uCasterCenter[${N}], uCasterExtent[${N}];
uniform float uDeckOpacity, uDeckFloor;
uniform vec4 uAir;

float surfaceShadow(vec3 receiver) {
  float daylight = smoothstep(0.07, 0.25, uSun.y) * (1.0 - uAir.x);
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
      vec2 uv = (vec2(index, shape * 3.0 + band) + clamp(local, 0.012, 0.988)) / vec2(8.0, ${He}.0);
      float weight = (i == 0 ? 1.0 - fract(azimuth) : fract(azimuth)) * (j == 0 ? 1.0 - fract(elev) : fract(elev));
      average += texture(uAtlas, uv).ra * weight;
    }
  }
  if (shape == ${L}.0) average.y = 1.0 - exp2(-average.y * 64.0);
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
  bool tower = shape == ${L}.0;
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
  for (int i = 0; i < ${D}; i++) {
    if (i >= uCount || cloud.a > 0.993) break;
    vec3 size = uExtentOpacity[i].xyz;
    float shape = uCenterShape[i].w, storm = uStormLod[i].x;
    bool tower = shape == ${L}.0;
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

uvec4 bytes(vec4 colour) { return uvec4(clamp(colour, 0.0, 1.0) * 255.0 + 0.5); }
void main() {
  march();
  uvec4 a = bytes(cloud), b = bytes(guide);
  texel = uvec4(a.rb | (a.ga << 8), b.rb | (b.ga << 8));
}
`,Et=`
uniform highp usampler2D uPacked;
uniform bool uSecond;
layout(location = 0) out vec4 colour;
void main() {
  uvec4 texel = texelFetch(uPacked, ivec2(gl_FragCoord.xy), 0);
  uvec2 pair = uSecond ? texel.ba : texel.rg;
  colour = vec4(uvec4(pair & 255u, pair >> 8).xzyw) / 255.0;
}
`,_e=`
#define DETAILED_NIGHT_SKY
${ze}
${Xe}
uniform vec3 uSkyAnchor;
uniform vec2 uStormBearing;
uniform float uDeckInside, uDeckOpacity;
uniform vec3 uWet;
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
`,Nt=`
in vec2 vUv;
out vec4 outputColor;
#define gl_FragColor outputColor
${se}
${ie}
${_e}
void main() {
  // Start alpha at zero so scene blending records the coverage in front of the dome.
  gl_FragColor = vec4(dome(normalize(worldAt(vUv, 1.0) - uEye)), 0.0);
  #include <colorspace_fragment>
}
`,Rt=`
in vec2 vUv;
out vec4 outputColor;
#define gl_FragColor outputColor
${se}
${ie}
${_e}
uniform sampler2D uScene, uCloud, uGuide;
uniform float uDeckFloor;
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
  // The low overcast drains warm colours from sand and shallow water.
  // Fade both sides of the horizon into the same wet air.
  vec4 rainAir = vec4(0.);
  if (uStormMist.w > .001) {
    vec3 span = worldAt(vUv, depth) - uEye;
    float distanceToEye = length(span);
    vec3 bearing = span / max(distanceToEye, .01);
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
      float horizon = 1. - smoothstep(.055, .20 + .16 * rain, abs(bearing.y));
      float haze = horizon * smoothstep(150., 1080. - 560. * rain, distanceToEye);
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
    vec2 bank = (uEye.xz + ray.xz * min(range, 420.0)) * 0.0085 + uTime * vec2(0.021, -0.013);
    float veiled = 1.0 - exp(-max(0.0, airDepth(uEye.y, ray.y, range)) * (0.72 + 0.56 * galacticDust(bank)));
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
    gl_FragColor.rgb = mix(gl_FragColor.rgb, haze, veiled * (1.0 - 0.45 * lamp));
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
`;function U(h,e){return new B({glslVersion:Ee,vertexShader:Ft,fragmentShader:h,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function we(){const h=()=>new q(1,1,{depthBuffer:!1,minFilter:V,magFilter:V});return{cloud:h(),guide:h()}}class Ut{constructor(e,t,o,s){this.renderer=e,this.manifests=t,this.invalidate=s,this.passScene.name="Sky",this.field=new me(1,t),this.cumulus=new he(this.field.cumulus,this.cumulusUniforms),this.deck=new At({...this.cumulusUniforms,uDeckInside:this.domeLight.uDeckInside});for(const i of[this.dome,this.composite])Object.assign(i.uniforms,o.uniforms);this.gl=e.getContext(),this.timer=this.gl.getExtension("EXT_disjoint_timer_query_webgl2"),this.halfFloatSamples=Ht(this.gl.getInternalformatParameter(this.gl.RENDERBUFFER,this.gl.RGBA16F,this.gl.SAMPLES)),this.triangle.geometry.setAttribute("position",new Te([-1,-1,0,3,-1,0,-1,3,0],3)),this.triangle.frustumCulled=!1,this.passScene.add(this.triangle),this.autoReset=e.info.autoReset,e.info.autoReset=!1,je("cloudDensity",{},this.densityController.signal).then(i=>{this.densityController.signal.aborted||(this.density=tt(i),this.atlasMaterial.uniforms.uDensity.value=this.density,this.clouds.uniforms.uDensity.value=this.density,this.invalidate?.())}).catch(i=>{this.densityController.signal.aborted||console.error("Cloud density generation failed",i)}),e.domElement.addEventListener("webglcontextrestored",this.restoreContext)}renderer;manifests;invalidate;field;cloudSamples=[];cloudRefresh;horizon=new T;daylight={sun:new w,moon:qe(),twilight:0,night:0};sceneColor=new q(1,1,{depthTexture:new lt(1,1,ut),samples:2});history=[we(),we()];packed=new q(1,1,{depthBuffer:!1,format:ht,type:ct,internalFormat:"RGBA16UI",minFilter:le,magFilter:le});unpack=U(Et,{uPacked:{value:this.packed.texture},uSecond:{value:!1}});atlas=new q(512,144*Ce,{depthBuffer:!1,minFilter:V,magFilter:V});density;densityController=new AbortController;atlasMaterial=U(Tt,{uDensity:{value:null}});passScene=new dt;passCamera=new mt;triangle=new Z(new De,new pt);autoReset;outputSize=new H;cloudSize=new H;frustum=new ft;bounds=new Ae;center=new w;extent=new w;worldFromClip=new _;clipFromWorld=new _;lastClipFromWorld=new _;lastEye=new w;lastForward=new w;forward=new w;anchor=new w;centers=Array.from({length:D},()=>new A);extents=Array.from({length:D},()=>new A);stormLod=Array.from({length:D},()=>new A);stormFlash=new A;stormMist=new A;stormBearing=new H;flashed=!1;casterCenters=Array.from({length:N},()=>new A);casterExtents=Array.from({length:N},()=>new A);common={uWorldFromClip:{value:this.worldFromClip},uEye:{value:new w},uDepth:{value:this.sceneColor.depthTexture},uSun:{value:this.daylight.sun},uMoon:{value:this.daylight.moon.direction},uMoonSun:{value:this.daylight.moon.lit},uMoonIllum:{value:0},uCameraPlanes:{value:new H},uTwilight:{value:0},uNight:{value:0},uEvening:{value:0},uMorning:{value:0},uStormMist:{value:this.stormMist},uDeckOpacity:{value:0},uDeckFloor:{value:Se},uAir:O.air,uAirHaze:O.haze,uWet:O.wet};cumulusUniforms={...this.common,uHorizon:{value:this.horizon}};clouds=U(Dt,{...this.common,uDensity:{value:this.density},uAtlas:{value:this.atlas.texture},uCenterShape:{value:this.centers},uExtentOpacity:{value:this.extents},uStormLod:{value:this.stormLod},uStormFlash:{value:this.stormFlash},uCasterCenter:{value:this.casterCenters},uCasterExtent:{value:this.casterExtents},uCasterCount:{value:0},uHistory:{value:null},uHistoryGuide:{value:null},uPreviousClipFromWorld:{value:this.lastClipFromWorld},uPreviousEye:{value:this.lastEye},uReuse:{value:!1},uJitter:{value:0},uNearClear:{value:0},uCount:{value:0},uSteps:{value:0},uShadowSteps:{value:0}});domeLight={uStormBearing:{value:this.stormBearing},uDeckInside:{value:0},uTime:{value:0},uSkyAnchor:{value:this.anchor},uStarPixelAngle:{value:0}};dome=U(Nt,{...this.common,...this.domeLight});composite=Object.assign(U(Rt,{...this.common,...this.domeLight,uScene:{value:this.sceneColor.texture},uCloud:{value:null},uGuide:{value:null},uSceneHasDome:{value:!1},uAdditiveBackground:{value:new A(0,0,0,0)}}),{depthTest:!0,depthWrite:!0,depthFunc:gt});cumulus;deck;forcedDeck=!1;gl;timer;timings={clouds:[],composite:[]};totals=[];queries=[];cloudTiming;halfFloatSamples;quality;frame=0;lastHour=NaN;lastTime=-1/0;lastRequestedHour=NaN;atlasReady=!1;warmup=8;restoreContext=()=>{this.atlasReady=!1,this.density&&(this.density.needsUpdate=!0),this.timer=this.gl.getExtension("EXT_disjoint_timer_query_webgl2"),this.resetHistory()};*flightShaderSteps(e,t){for(const o of[this.cumulus.mesh,this.deck.top,this.deck.under])yield()=>{this.renderer.compile(o,t,e)}}shaderCompileSteps(){return[[this.dome,this.sceneColor],[this.atlasMaterial,this.atlas],[this.clouds,this.packed],[this.unpack,this.history[0].cloud],[this.composite,"current"],[this.composite,null]].map(([t,o])=>()=>{const s=this.triangle.material,i=this.renderer.getRenderTarget();try{this.triangle.material=t,this.renderer.setRenderTarget(o==="current"?i:o),this.renderer.compile(this.passScene,this.passCamera)}finally{this.triangle.material=s,this.renderer.setRenderTarget(i)}})}dispose(){this.densityController.abort(),this.renderer.domElement.removeEventListener("webglcontextrestored",this.restoreContext),this.renderer.info.autoReset=this.autoReset,this.resetHistory(),this.sceneColor.dispose();for(const{cloud:e,guide:t}of this.history)e.dispose(),t.dispose();this.packed.dispose(),this.unpack.dispose(),this.atlas.dispose(),this.density?.dispose(),this.atlasMaterial.dispose(),this.triangle.geometry.dispose(),this.clouds.dispose(),this.dome.dispose(),this.composite.dispose(),this.cumulus.dispose(),this.deck.dispose()}forceDeck(e){this.forcedDeck=e}setSeed(e){this.field=new me(e,this.manifests);const t=this.cumulus.material;this.cumulus.dispose(!0),this.cumulus=new he(this.field.cumulus,this.cumulusUniforms,t),this.cloudRefresh=void 0,this.lastRequestedHour=NaN,this.resetHistory()}resetHistory(){this.lastTime=-1/0,this.warmup=8;for(const{query:e}of this.queries)this.gl.deleteQuery(e);this.queries.length=this.timings.clouds.length=this.timings.composite.length=this.totals.length=0,this.cloudTiming=void 0}updateLight(e,t){const o=this.field.air.weather.clock;if(o.advance(Math.max(0,e-o.elapsedSeconds)),t!==this.lastRequestedHour){const{hour:c}=o.clockAt();o.setHour(t),this.lastRequestedHour=t,Math.abs(c-t)>.2&&this.resetHistory()}const{hour:s}=o.clockAt();Ze(s,e,this.daylight.moon),Ve(s,this.daylight.sun),this.common.uMoonIllum.value=this.daylight.moon.illuminated,this.daylight.night=this.common.uNight.value=Qe(s),this.daylight.twilight=this.common.uTwilight.value=Ye(s);const i=this.common.uEvening.value=Je(s)*(1-this.daylight.night),l=this.common.uMorning.value=Ke(s)*(1-this.daylight.night);this.horizon.setRGB(.53,.76,.93).lerp(this.sunsetColor,this.daylight.twilight).lerp(this.eveningFog,i).lerp(this.morningFog,.7*l).lerp(this.nightColor,this.daylight.night),this.currentHour=s}currentHour=10;get night(){return this.daylight.night}suspend(){this.cumulus.mesh.removeFromParent(),this.deck.top.removeFromParent(),this.deck.under.removeFromParent(),this.sceneColor.setSize(1,1),this.resizeClouds(1,1),this.resetHistory()}sunsetColor=new T().setRGB(.47,.64,.85);morningFog=new T().setRGB(.86,.78,.76);eveningFog=new T().setRGB(.67,.45,.34);nightColor=new T().setRGB(.021,.034,.069);sampleClouds(e,t,o){const s=o?1/0:performance.now()+1.25;for(o&&(this.cloudRefresh=void 0),this.cloudRefresh??=this.field.sampleClouds(e,t);performance.now()<s;){const i=this.cloudRefresh.next();if(i.done){this.cloudSamples=i.value,this.cloudRefresh=void 0;break}}}render(e,t,o,s,i,l){const c=this.renderer;if(this.quality!==i&&(this.quality=i,this.resetHistory()),!this.density){l(e,t);return}const a=c.getRenderTarget();a?this.outputSize.set(a.width,a.height):c.getDrawingBufferSize(this.outputSize),this.domeLight.uStarPixelAngle.value=2/(t.projectionMatrix.elements[5]*Math.max(1,this.outputSize.y)),a?.texture.type===ee&&this.sceneColor.texture.type!==ee&&(this.sceneColor.dispose(),this.sceneColor.texture.type=ee,this.sceneColor.samples=this.halfFloatSamples);const r=Math.min(1,i.height/Math.max(1,this.outputSize.y),i.height*2/Math.max(1,this.outputSize.x));this.cloudSize.set(Math.max(1,Math.floor(this.outputSize.x*r)),Math.max(1,Math.floor(this.outputSize.y*r))),this.sceneColor.setSize(this.outputSize.x,this.outputSize.y),(this.packed.width!==this.cloudSize.x||this.packed.height!==this.cloudSize.y)&&(this.resizeClouds(this.cloudSize.x,this.cloudSize.y),this.resetHistory()),c.info.reset(),this.atlasReady||(this.pass(this.atlasMaterial,this.atlas),this.atlasReady=!0),t.updateMatrixWorld(),this.worldFromClip.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),this.clipFromWorld.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.clipFromWorld),this.common.uCameraPlanes.value.set(t.near,t.far);const d=this.common.uEye.value.copy(t.position);t.getWorldDirection(this.forward);const u=this.clouds.uniforms,n=j.get(e),m=n?.fronts[0];m?this.stormBearing.set(m.center.x-d.x,-m.center.z-d.z).multiplyScalar(1/Math.max(1e3,this.stormBearing.length())):this.stormBearing.set(0,0),this.stormMist.fromArray(n?.mist??it);const p=n?.flash;if(p){const{position:{x:J,y:Ge,z:Pe},power:Be}=p;this.stormFlash.set(J,Ge,-Pe,Be)}else this.stormFlash.w=0;u.uCount.value=this.selectClouds(d,i.near,i.far),u.uNearClear.value=G.clamp(d.distanceTo(s)-2,0,10),u.uSteps.value=i.steps,u.uShadowSteps.value=i.shadows,u.uJitter.value=this.frame%8*.61803399,u.uReuse.value=!p&&!this.flashed&&o>=this.lastTime&&o-this.lastTime<.22&&d.distanceToSquared(this.lastEye)<30**2&&this.forward.dot(this.lastForward)>.94&&Math.abs(this.currentHour-this.lastHour)<.1;const g=this.history[this.frame%2],y=this.history[(this.frame+1)%2];u.uHistory.value=y.cloud.texture,u.uHistoryGuide.value=y.guide.texture,this.composite.uniforms.uCloud.value=g.cloud.texture,this.composite.uniforms.uGuide.value=g.guide.texture,this.domeLight.uTime.value=o;const{x,y:k,z:f}=this.field.anchor;this.anchor.set(x,k,-f);const b=this.forcedDeck?1:this.field.deckOpacityAt(o,O.closed,n),M=!!n?.precipitation||b>.01;this.composite.uniforms.uSceneHasDome.value=M,this.cumulus.update(this.field.cumulusAt(o,n),this.field.capsAt(o,n),this.frustum),this.cumulus.mesh.parent!==e&&e.add(this.cumulus.mesh),this.deck.update(d,this.anchor.y,b),this.deck.top.parent!==e&&e.add(this.deck.top,this.deck.under),ae.delete(e),c.setRenderTarget(this.sceneColor),M?this.renderThroughDome(e,t):c.render(e,t);const I=ae.delete(e),C=e.background,W=this.composite.uniforms.uAdditiveBackground.value;I&&!M&&C instanceof T?W.set(C.r,C.g,C.b,1):W.w=0,this.collectTimings();const Y=this.timer&&this.gl.getQuery(this.timer.TIME_ELAPSED_EXT,this.gl.CURRENT_QUERY);this.warmup>0||Y||this.queries.length>14?(this.warmup=Math.max(0,this.warmup-1),this.pass(this.clouds,this.packed),this.unpackTo(g),this.pass(this.composite,a,l)):(this.measure("clouds",this.clouds,this.packed),this.unpackTo(g),this.measure("composite",this.composite,a,l)),this.lastClipFromWorld.copy(this.clipFromWorld),this.lastEye.copy(d),this.lastForward.copy(this.forward),this.lastHour=this.currentHour,this.lastTime=o,this.flashed=!!p,this.frame++}resizeClouds(e,t){this.packed.setSize(e,t);for(const{cloud:o,guide:s}of this.history)o.setSize(e,t),s.setSize(e,t)}unpackTo({cloud:e,guide:t}){this.unpack.uniforms.uSecond.value=!1,this.pass(this.unpack,e),this.unpack.uniforms.uSecond.value=!0,this.pass(this.unpack,t)}renderThroughDome(e,t){const{renderer:o}=this,{autoClear:s}=o,{background:i}=e;o.autoClear=!1,e.background=null;try{o.clear(),this.pass(this.dome,this.sceneColor),o.render(e,t)}finally{e.background=i,o.autoClear=s}}perf(){this.collectTimings();const e=[...this.totals].sort((s,i)=>s-i),t=(s,i)=>s[Math.ceil(s.length*i)-1]??null,o=s=>t([...s].sort((i,l)=>i-l),.95);return{preset:this.quality?.name,width:this.cloudSize.x,height:this.cloudSize.y,volumesInView:this.clouds.uniforms.uCount.value,gpuTimer:this.timer!==null,gpuSamples:this.timings.clouds.length,cloudsGpuMsP95:o(this.timings.clouds),compositeGpuMsP95:o(this.timings.composite),skyGpuMsMedian:t(e,.5),skyGpuMsP95:t(e,.95)}}at(e,t,o){if(!this.density)return null;let s=null;for(const{id:i,center:l,bounds:c,opacity:a,shape:r,heading:d}of this.field.cloudsAt(t,o)){const u=e.x-l.x,n=l.z-e.z,m=d?u*d.x-n*d.z:u,p=d?u*d.z+n*d.x:n,g=a*ot(this.density,r,m/c.x,(e.y-l.y)/c.y,p/c.z);g>(s?.density??.015)&&(s={id:i,density:g})}return s}selectClouds(e,t,o){const s=this.cloudSamples,i=this.daylight.sun.y>.07?s.filter(({center:a,heading:r})=>!r&&a.y<510&&Math.hypot(a.x-e.x,a.z+e.z)<1900).sort((a,r)=>Math.hypot(a.center.x-e.x,a.center.z+e.z)-Math.hypot(r.center.x-e.x,r.center.z+e.z)).slice(0,N):[];for(const[a,{center:r,bounds:d,opacity:u,shape:n}]of i.entries())this.casterCenters[a].set(r.x,r.y,-r.z,n),this.casterExtents[a].set(d.x,d.y,d.z,u);this.clouds.uniforms.uCasterCount.value=i.length;const l=s.flatMap(a=>{if(this.center.set(a.center.x,a.baseHeight+a.bounds.y,-a.center.z),this.extent.set(a.bounds.x,a.bounds.y,a.bounds.z),a.heading){const d=Math.abs(a.heading.x),u=Math.abs(a.heading.z);this.extent.set(d*a.bounds.x+u*a.bounds.z,a.bounds.y,u*a.bounds.x+d*a.bounds.z)}if(this.bounds.min.copy(this.center).sub(this.extent),this.bounds.max.copy(this.center).add(this.extent),!this.frustum.intersectsBox(this.bounds))return[];const r=this.bounds.distanceToPoint(e);return r>=170?[]:[{cloud:a,distance:r}]});l.sort((a,r)=>a.distance-r.distance);const c=Math.min(D,l.length);for(let a=0;a<c;a++){const{cloud:r,distance:d}=l[a];this.centers[a].set(r.center.x,r.baseHeight+r.bounds.y,-r.center.z,r.shape),this.extents[a].set(r.bounds.x,r.bounds.y,r.bounds.z,r.opacity*(1-G.smoothstep(d,40,170)));const u=r.shape===L,n=u?Math.hypot(r.center.x-e.x,r.center.z+e.z):d;this.stormLod[a].set(r.storm,G.smoothstep(n,u?4800:t,u?5700:o),r.heading?.x??1,-(r.heading?.z??0))}return c}pass(e,t,o){this.triangle.material!==e&&(this.triangle.material=e),this.renderer.setRenderTarget(t),o?o(this.passScene,this.passCamera):this.renderer.render(this.passScene,this.passCamera)}measure(e,t,o,s){const i=this.timer,l=i?this.gl.createQuery():null;if(!l||!i){this.pass(t,o,s);return}this.gl.beginQuery(i.TIME_ELAPSED_EXT,l),this.pass(t,o,s),this.gl.endQuery(i.TIME_ELAPSED_EXT),this.queries.push({name:e,query:l,frame:this.frame})}collectTimings(){if(this.timer&&!(!this.queries.length||!this.gl.getQueryParameter(this.queries[0].query,this.gl.QUERY_RESULT_AVAILABLE))){if(this.gl.getParameter(this.timer.GPU_DISJOINT_EXT)){for(const{query:e}of this.queries)this.gl.deleteQuery(e);this.queries.length=0,this.cloudTiming=void 0;return}for(;this.queries.length;){const{name:e,query:t,frame:o}=this.queries[0];if(!this.gl.getQueryParameter(t,this.gl.QUERY_RESULT_AVAILABLE))break;const s=this.timings[e],i=this.gl.getQueryParameter(t,this.gl.QUERY_RESULT)/1e6;s.push(i),s.length>120&&s.shift(),e==="clouds"?this.cloudTiming={frame:o,ms:i}:this.cloudTiming?.frame===o&&(this.totals.push(this.cloudTiming.ms+i),this.totals.length>120&&this.totals.shift()),this.gl.deleteQuery(t),this.queries.shift()}}}}function Ht(h){return h?.some(e=>e>=2)?2:0}const Lt="./assets/sky/sky_cloud_cumulus_01.png",_t=`
out vec2 vClip;
void main() {
  vClip = position.xy;
  gl_Position = vec4(vClip, 1.0, 1.0);
}
`,Gt=`
in vec2 vClip;
out vec4 outputColor;
#define gl_FragColor outputColor
uniform mat4 uClipToView;
uniform vec3 uHorizon, uSun;
uniform float uTwilight;
uniform float uNight, uStarGrid;
${ze}
void main() {
  vec3 ray = normalize(transpose(mat3(viewMatrix)) * (uClipToView * vec4(vClip, 0.0, 1.0)).xyz);
  vec3 color = uHorizon;
  if (uNight < 1.0 && uTwilight > 0.0) {
    // Match the broad sunset bands of the full dome without its noise or cloud passes.
    float height = max(0.0, ray.y);
    float facing = max(0.0, dot(ray, uSun));
    vec3 dusk = mix(vec3(1.0, 0.45, 0.075), vec3(1.0, 0.17, 0.29), smoothstep(0.01, 0.105, height));
    dusk = mix(dusk, vec3(0.29, 0.115, 0.59), smoothstep(0.085, 0.26, height));
    dusk = mix(dusk, vec3(0.045, 0.085, 0.48), smoothstep(0.21, 0.49, height));
    color = mix(color, dusk, uTwilight * (0.50 + 0.50 * facing));
    float disc = 1.0 - smoothstep(0.012, 0.016, length(ray - uSun) / (1.0 + 1.15 * uTwilight));
    color += uTwilight * (disc * vec3(1.0, 0.93, 0.68) + pow(facing, 19.0) * vec3(0.39, 0.20, 0.06));
  }
  if (uNight > 0.0) {
    color = mix(color, nightGradient(ray.y), uNight);
    color += (nightStars(ray, uStarGrid, 0.0) + moonGlow(ray)) * uNight * uNight;
  }
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
`;function Pt(h){const e=new De;e.setAttribute("position",new Te([-1,-1,0,3,-1,0,-1,3,0],3));const t=new B({glslVersion:Ee,vertexShader:_t,fragmentShader:Gt,depthWrite:!1,toneMapped:!1,uniforms:{uClipToView:{value:new _},uHorizon:{value:new T},uMoon:{value:new w},uMoonSun:{value:new w},uMoonIllum:{value:0},uNight:{value:0},uSun:{value:new w},uTwilight:{value:0},uStarGrid:{value:76},uStarPixelAngle:{value:0},...h.uniforms}}),o=new Z(e,t);return o.name="Sky behind painted cards",o.frustumCulled=!1,o.renderOrder=1e3,o}const Bt=`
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
`;class ke{constructor(e,t,o){this.scene=e,this.renderer=t,this.night=o,this.texture.colorSpace=vt,this.material.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",Bt)};const s=new yt;for(let i=0;i<this.cards.count;i++){const l=i*Math.PI*2/this.cards.count,c=5650+720*Math.sin(i*8.7);s.position.set(Math.sin(l)*c,420+470*(.5+.5*Math.sin(i*4.9)),Math.cos(l)*c),s.lookAt(0,0,0);const a=1200+1200*(.5+.5*Math.cos(i*3.2));s.scale.set(a,a*.36,1),s.updateMatrix(),this.cards.setMatrixAt(i,s.matrix)}this.cards.name="Painted sky cards",this.cards.visible=!1,this.cards.frustumCulled=!1,e.add(this.cards)}scene;renderer;night;size=new H;backdrop;texture=new xt().load(Lt);material=new bt({map:this.texture,color:16777215,transparent:!0,opacity:.82,depthWrite:!1,fog:!1,toneMapped:!1});nightCloud=new T().setRGB(.065,.088,.14);cards=new Fe(new te(1,1),this.material,14);get visible(){return this.cards.visible}shaderCompileSteps(e,t,o){return[()=>t.compile(this.cards,e,o)]}draw(e,t,o,s){const{moon:i,night:l}=o,c=s?0:o.twilight;if(this.cards.visible=!0,this.cards.position.copy(e.position),this.material.color.setRGB(1,1,1).lerp(t,.18),c>0&&this.material.color.setRGB(1,1-.41*c,1-.36*c),this.material.opacity=.84+.16*l,l<=0&&c<=0){this.backdrop?.removeFromParent();return}this.material.color.lerp(this.nightCloud,l);const a=this.backdrop??=Pt(this.night);a.parent||this.scene.add(a);const r=a.material.uniforms;this.renderer.getDrawingBufferSize(this.size),r.uClipToView.value.copy(e.projectionMatrixInverse),r.uHorizon.value.copy(t),r.uSun.value.copy(o.sun),r.uTwilight.value=c,r.uMoon.value.copy(i.direction),r.uMoonSun.value.copy(i.lit),r.uMoonIllum.value=i.illuminated,r.uNight.value=l,r.uStarGrid.value=s?45:76,r.uStarPixelAngle.value=2/(e.projectionMatrix.elements[5]*Math.max(1,this.size.y))}hide(){this.cards.visible=!1,this.backdrop?.removeFromParent()}dispose(){this.backdrop?.removeFromParent(),this.backdrop?.geometry.dispose(),this.backdrop?.material.dispose(),this.cards.removeFromParent(),this.cards.geometry.dispose(),this.material.dispose(),this.texture.dispose(),this.cards.dispose()}}const Q={"sky-noon-harbour":{hour:12.5,heading:1.59,rise:10,distance:34,offset:{x:-23,y:43,z:1}},"sky-sunset-nest":{hour:20.25,heading:2.08,rise:10,distance:33,offset:{x:-21,y:57,z:-17}},"sky-inside-cloud":{hour:12.5,heading:4.6,rise:-2,distance:14,offset:{x:-29,y:-19,z:97}},"sky-under-cap":{hour:12.5,heading:1.25,rise:32,distance:40,offset:{x:-115,y:-60,z:-36}},"sky-above-deck":{hour:12.5,heading:1.25,rise:6,distance:30,offset:{x:-20,y:820,z:-30}},"sky-look-up":{hour:12.5,heading:1.59,rise:82,distance:20,offset:{x:-23,y:43,z:1}},"sky-night-moon":{hour:23,heading:1.59,rise:10,distance:34,offset:{x:-23,y:43,z:1}}},It=new Set(["sky-above-deck"]);function Wt(h,e,t){const{offset:o}=Q[h];let s=e.anchor;if(h==="sky-inside-cloud"||h==="sky-under-cap"){const i=e.cloudsAt(t),c=(h==="sky-under-cap"?i.find(a=>a.id.endsWith("/thermal0001")):i[0])??i[0];s=h==="sky-under-cap"?{...c.center,y:c.baseHeight}:c.center}return{x:s.x+o.x,y:s.y+o.y,z:s.z+o.z}}function Ot(h,e,t){const{rise:o,distance:s}=Q[h],i=Math.sin(t),l=Math.cos(t);return{position:{x:e.x-i*s,y:e.y+7,z:e.z-l*s},target:{x:e.x+i*55,y:e.y+o,z:e.z+l*55},fov:60}}const $=({x:h,y:e,z:t})=>new w(h,e,-t),to={layer:"sky",create(h,{renderer:e,islands:t,horizon:o,invalidate:s}){const i=t.find(n=>n.id==="voxel-iceberg");let l=()=>{};const c=new et(i&&$(i.origin),n=>l(n)),a=new Ut(e,t,c,s),r=new w;let d,u;return{shaderCompileSteps(n,m,p,g){return p.clouds==="cards"?(d??=new ke(h,m,c),d.shaderCompileSteps(n,m,h)):g?a.flightShaderSteps(h,n):[...a.shaderCompileSteps(),...a.flightShaderSteps(h,n)]},connect({sim:n,registrations:m,preview:p,takeOff:g,refresh:y,setHour:x}){l=f=>n.fact("constellation_named",{name:f});const k=p?p.shot??"sky-noon-harbour":void 0;for(const f of Object.keys(Q))m.screens.set(f,()=>{const{hour:b,heading:M}=Q[f],I=n.state.tick*re;x(b),a.updateLight(I,b),g(),n.state.target=null;const C=Wt(f,a.field,I),{position:W,target:Y,fov:J}=Ot(f,C,M);u={id:f,gull:$(C),eye:$(W),target:$(Y),fov:J},a.forceDeck(It.has(f)),n.teleport(C,M),a.resetHistory(),y()});{const f=()=>n.state.tick*re;m.state.set("clouds",()=>a.field.cloudsAt(f(),j.get(h))),m.state.set("cloudAtGull",()=>a.at(n.state.gull.position,f(),j.get(h)))}return k},releaseTargets:()=>a.suspend(),reset(n){u=void 0,a.forceDeck(!1),a.setSeed(n)},update({seconds:n,camera:m,gullPosition:p,hour:g,weather:y,screen:x,quality:k,fixedView:f}){u&&(x!==u.id||p.distanceToSquared(u.gull)>64)&&(u=void 0,a.forceDeck(!1)),u&&(m.position.copy(u.eye),m.lookAt(u.target),m.fov!==u.fov&&(m.fov=u.fov,m.updateProjectionMatrix())),a.updateLight(n,g),m.getWorldDirection(r),c.update({seconds:n,night:a.night,weather:y,view:r,gull:p}),k.clouds!=="cards"&&a.sampleClouds(n,j.get(h),!!(f||u)),h.fog?.color.copy(a.horizon),o.copy(a.horizon)},render(n,{camera:m,seconds:p,gullPosition:g,quality:y},x){y.clouds==="cards"?(d??=new ke(n,e,c),d.visible||a.suspend(),d.draw(m,a.horizon,a.daylight,y.name==="potato"),e.info.reset(),x(n,m)):(d?.hide(),a.render(n,m,p,g,y.clouds,x))},perf:()=>({sky:d?.visible?{preset:"cards",width:0,height:0}:a.perf()}),dispose(){d?.dispose(),c.dispose(),a.dispose()}}}};export{to as effect};
