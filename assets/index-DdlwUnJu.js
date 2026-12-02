const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./look-proof-DupARcLR.js","./three-renderer-5QqEX8q-.js","./three.core-DrcBrzbo.js","./session-D1OpId-t.js","./index-DeU9gtLN.js","./index-C_JUYsUi.css","./saves-fDXl2A7p.js","./table-VA2NFXTc.js","./credits-page-CYo7HhGI.js","./music-CSwzV95x.js","./session-gxAlIxzP.css","./lights-CcGj6aaa.js","./picture-model-DA4L-1Cf.js","./wooden_crate-4ENtV3ZQ.js","./index-Bm6VH1kc.js","./photo-BeKh-9G5.css","./storm-cloud-BthPacAZ.js"])))=>i.map(i=>d[i]);
import{_ as V,q as Y}from"./index-DeU9gtLN.js";import"./three-renderer-5QqEX8q-.js";import{cT as K,cy as y,dl as J,aF as Z,a1 as ee,L as te,a3 as Q,H as A,U as se,b as z,f as re,ak as E,g as C,M as B,al as ie,c$ as ae,an as G,N as oe,S as ne,bR as le,n as he,m as de,cS as ce,dk as ue,b_ as ge,V as I}from"./three.core-DrcBrzbo.js";import{l as k,a as F,W as pe,s as me,m as fe}from"./lights-CcGj6aaa.js";import{c as ve}from"./index-Bm6VH1kc.js";import{c as xe}from"./storm-cloud-BthPacAZ.js";import{n as we}from"./saves-fDXl2A7p.js";const be={plaster:{color:15718836,repeat:.54,texture:.15},roof:{color:13132860,repeat:.55,texture:.48},stone:{color:12099982,repeat:.37,texture:.34},wood:{color:10182720,repeat:.51,texture:.28},foliage:{color:5399363,repeat:.63,texture:.26},glass:{color:4615814,repeat:.7,texture:.1}},ye=`
vec3 getGradientIrradiance(vec3 normal, vec3 direction) {
  float light = dot(normal, direction);
  float shoulder = clamp(fwidth(light), 0.025, 0.12);
  float low = smoothstep(0.015 - shoulder, 0.17 + shoulder, light);
  float high = smoothstep(0.52 - shoulder, 0.78 + shoulder, light);
  return vec3(low * 0.51 + high * 0.49);
}
`,Te=`
  vec4 surfaceWorld = vec4(transformed, 1.0);
  #ifdef USE_BATCHING
    surfaceWorld = batchingMatrix * surfaceWorld;
  #endif
  #ifdef USE_INSTANCING
    surfaceWorld = instanceMatrix * surfaceWorld;
  #endif
  vSurfaceWorld = (modelMatrix * surfaceWorld).xyz;
`,Se=`
  vec3 axis = abs(inverseTransformDirection(normal, viewMatrix));
  axis *= axis;
  axis *= axis;
  axis /= dot(axis, vec3(1.0));
  vec3 p = vSurfaceWorld * surfaceRepeat;
  float brush = dot(axis, vec3(
    texture2D(surfaceTile, p.zy).r, texture2D(surfaceTile, p.xz).r, texture2D(surfaceTile, p.xy).r));
  diffuseColor.rgb *= 1.0 + (brush - 0.65) * surfaceStrength;
`;function q({flatShading:c=!1,textureScale:e=1,...t}={},r){const i=r&&be[r],s=new K({color:i?i.color:16777215,...t});Object.assign(s,{flatShading:c});const a=r&&i?{surfaceTile:{value:Me(r)},surfaceRepeat:{value:i.repeat*e},surfaceStrength:{value:i.texture}}:void 0;return s.customProgramCacheKey=()=>a?"gull:toon-surface":"gull:toon",s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <gradientmap_pars_fragment>",ye),a&&(Object.assign(o.uniforms,a),o.vertexShader=`varying vec3 vSurfaceWorld;
${o.vertexShader}`.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Te}`),o.fragmentShader=`varying vec3 vSurfaceWorld;
      uniform sampler2D surfaceTile;
      uniform float surfaceRepeat, surfaceStrength;
      ${o.fragmentShader}`.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${Se}`))},s}function Ge(c,e={}){return q({vertexColors:!0,...e},c)}const j=new Map;function Me(c){const e=j.get(c);if(e)return e;const t=c==="stone"?128:64,r=new Uint8Array(t*t),i=a=>a-Math.floor(a);for(let a=0;a<t;a++)for(let o=0;o<t;o++){const g=o/t,u=a/t,l=g*Math.PI*2,h=u*Math.PI*2,p=.58+.14*Math.sin(3*l+Math.sin(2*h))+.09*Math.cos(3*h-l),f=.1*i(Math.sin(o*127.1+a*311.7)*43758.5453),v=Math.floor(u*4),w=i(u*4),m=i(g*4+v%2*.5),U=w>.1&&m>.075?.15:-.25,d=w>.068&&m>.059?.18+.06*Math.cos(h+l*4):-.34,n={plaster:p,roof:p+U+.11*Math.sin(m*Math.PI),stone:p+d,wood:p+.17*Math.cos(l*6+Math.sin(h)*.4)-.25*+(i(g*4)<.08),foliage:p+.14*Math.cos(l*6+h*5),glass:.69+.22*Math.cos(l-h)}[c];r[a*t+o]=Math.round(y.clamp(n+f,0,1)*255)}const s=new J(r,t,t,Z);return s.wrapS=s.wrapT=ee,s.generateMipmaps=!0,s.minFilter=te,s.magFilter=Q,s.needsUpdate=!0,j.set(c,s),s}const x=16;function Pe(c){const{saturation:e,shadow:t,light:r}=k[c].grade,i=new Uint8Array(x**3*4);let s=0;for(let o=0;o<x;o++)for(let g=0;g<x;g++)for(let u=0;u<x;u++){const l=[u,g,o].map(f=>f/(x-1)),h=l[0]*.2126+l[1]*.7152+l[2]*.0722,p=y.smoothstep(h,.05,.85);for(const[f,v]of l.entries()){const w=y.lerp(h,v,e),m=y.lerp(t[f],r[f],p);i[s++]=Math.round(255*y.clamp(w*m,0,1))}i[s++]=255}const a=new ge(i,x,x,x);return a.minFilter=a.magFilter=Q,a.needsUpdate=!0,a}const _e=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Ue=`
uniform sampler2D source;
uniform vec2 pixel;
varying vec2 vUv;
vec3 glint(vec2 uv) {
  vec3 c = texture2D(source, uv).rgb;
  float peak = max(max(c.r, c.g), c.b);
  return min(c * smoothstep(1.45, 2.6, peak), vec3(2.0));
}
void main() {
  vec2 d = pixel * 1.5;
  gl_FragColor = vec4((glint(vUv + d) + glint(vUv - d) +
    glint(vUv + vec2(d.x, -d.y)) + glint(vUv + vec2(-d.x, d.y))) * 0.25, 1.0);
}
`,De=`
uniform sampler2D source;
uniform vec2 pixel;
varying vec2 vUv;
void main() {
  vec2 d = pixel * 0.85;
  vec3 sum = texture2D(source, vUv).rgb * 4.0;
  sum += texture2D(source, vUv + d).rgb + texture2D(source, vUv - d).rgb;
  sum += texture2D(source, vUv + vec2(d.x, -d.y)).rgb;
  sum += texture2D(source, vUv + vec2(-d.x, d.y)).rgb;
  gl_FragColor = vec4(sum * 0.125, 1.0);
}
`,ze=`
#include <tonemapping_pars_fragment>
uniform sampler2D source, bright, sceneDepth;
uniform highp sampler3D grade, nextGrade;
uniform mat4 inverseProjection, cameraWorld;
uniform float bloomAmount, gradeAmount, gradeBlend, underwaterDepth, underwaterTime, waterLevel, seaWater;
varying vec2 vUv;
void main() {
  vec3 hdr = texture2D(source, vUv).rgb;
  if (bloomAmount > 0.0) {
    hdr += min(texture2D(bright, vUv).rgb * bloomAmount, vec3(0.16));
  }
  vec3 mapped = AgXToneMapping(max(hdr, vec3(0.0)));
  vec3 coords = mapped * ${x-1}.0 / ${x}.0 + 0.5 / ${x}.0;
  vec3 graded = texture(grade, coords).rgb;
  if (gradeBlend > 0.0) graded = mix(graded, texture(nextGrade, coords).rgb, gradeBlend);
  vec3 color = mix(mapped, graded, gradeAmount);
  if (underwaterDepth > 0.0) {
    // A single projected caustic field follows the visible lakebed and rocks.
    // Keep it off the bright surface band and the near-camera subject.
    float projectedBed = (1.0 - smoothstep(0.14, 0.58, vUv.y)) *
      smoothstep(0.055, 0.19, distance(vUv, vec2(0.50, 0.44)));
    float projectedA = sin(vUv.x * 172.0 + sin(vUv.y * 121.0 + underwaterTime * 0.31) * 2.0 + underwaterTime * 0.18);
    float projectedB = sin(vUv.y * 178.0 - sin(vUv.x * 132.0 - underwaterTime * 0.27) * 1.9);
    float projectedCaustic = smoothstep(0.23, 0.86, pow(max(0.0, 1.0 - abs(projectedA * projectedB)), 3.0));
    color += vec3(0.76, 0.81, 0.61) * projectedCaustic * projectedBed * 0.23;
    float z = texture2D(sceneDepth, vUv).x;
    if (z < 0.99999) {
      vec4 view = inverseProjection * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
      view /= max(view.w, 0.00001);
      vec3 world = (cameraWorld * vec4(view.xyz, 1.0)).xyz;
      float distanceToEye = length(view.xyz);
      float underSurface = step(world.y, waterLevel + 0.16);
      float fade = smoothstep(5.0, 30.0, distanceToEye) * underSurface;
      vec3 nearWater = mix(vec3(0.435, 0.827, 0.816), vec3(0.247, 0.639, 0.604), seaWater);
      vec3 farWater = mix(vec3(0.165, 0.561, 0.604), vec3(0.118, 0.420, 0.439), seaWater);
      vec3 waterTint = mix(nearWater, farWater, smoothstep(5.0, 30.0, distanceToEye));
      color = mix(color, waterTint, fade * 0.58);

      float rayDistance = max(0.0, waterLevel - world.y);
      float shaftA = 1.0 - smoothstep(0.016, 0.095, abs(vUv.x - (0.27 + 0.34 * vUv.y + sin(underwaterTime * 0.11) * 0.025)));
      float shaftB = 1.0 - smoothstep(0.012, 0.072, abs(vUv.x - (0.72 - 0.24 * vUv.y + sin(underwaterTime * 0.08 + 1.8) * 0.018)));
      float shafts = (shaftA + shaftB * 0.72) * smoothstep(0.10, 0.84, vUv.y) * smoothstep(1.0, 9.0, rayDistance);
      color += vec3(0.38, 0.62, 0.54) * shafts * fade * 0.62;

      float bedMask = smoothstep(1.5, 6.5, rayDistance) * (1.0 - smoothstep(20.0, 30.0, distanceToEye));
    }
  }
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
`;class Ae{constructor(e,t,r,i=!1){this.renderer=e,this.quality=t,this.gl=e.getContext(),this.timer=i?this.gl.getExtension("EXT_disjoint_timer_query_webgl2"):null;const s=this.gl.getExtension("EXT_color_buffer_float")?A:se;this.hdr=new z(1,1,{type:s,colorSpace:re,depthTexture:this.sceneDepth}),this.bright=new z(1,1,{type:s,depthBuffer:!1}),this.blur=new z(1,1,{type:s,depthBuffer:!1});const a={vertexShader:_e,depthTest:!1,depthWrite:!1,toneMapped:!1};this.brightPass=new E({...a,fragmentShader:Ue,uniforms:{source:{value:this.hdr.texture},pixel:{value:new C}}}),this.blurPass=new E({...a,fragmentShader:De,uniforms:{source:{value:this.bright.texture},pixel:{value:new C}}}),this.finishPass=new E({...a,fragmentShader:ze,uniforms:{source:{value:this.hdr.texture},bright:{value:this.blur.texture},sceneDepth:{value:this.sceneDepth},inverseProjection:{value:new B},cameraWorld:{value:new B},toneMappingExposure:{value:1},grade:{value:null},nextGrade:{value:null},gradeAmount:{value:1},gradeBlend:{value:0},bloomAmount:{value:0},underwaterDepth:{value:0},underwaterTime:{value:0},waterLevel:{value:0},seaWater:{value:0}}});const o=new ie;o.setAttribute("position",new ae([-1,-1,0,3,-1,0,-1,3,0],3)),this.triangle=new G(o,this.finishPass),this.triangle.frustumCulled=!1,this.screen.add(this.triangle),e.info.autoReset=!1,e.toneMapping=oe,e.outputColorSpace=ne,e.shadowMap.type=le,this.setTime(r),this.setQuality(t)}renderer;hdr;sceneDepth=new he(1,1,de);graded=new z(1,1,{depthBuffer:!1});bright;blur;screen=new ce;screenCamera=new ue;triangle;brightPass;blurPass;finishPass;grades=new Map;gl;timer;queries=[];gpuSamples=[];quality;tier;setTime(e){this.blendTimes(e,e,0),this.resetTiming()}blendTimes(e,t,r,i=1){const s=this.finishPass.uniforms;s.grade.value=this.getGrade(e),s.nextGrade.value=this.getGrade(t),s.gradeBlend.value=r,s.toneMappingExposure.value=y.lerp(k[e].exposure,k[t].exposure,r)*i}getGrade(e){let t=this.grades.get(e);return t||(t=Pe(e),this.grades.set(e,t)),t}setGrade(e){this.finishPass.uniforms.gradeAmount.value=Number(e)}setUnderwater(e,t=0,r=0,i=!1,s){this.finishPass.uniforms.underwaterDepth.value=Math.max(0,Math.min(24,e)),this.finishPass.uniforms.underwaterTime.value=t,this.finishPass.uniforms.waterLevel.value=r,this.finishPass.uniforms.seaWater.value=Number(i),s&&(s.updateMatrixWorld(),this.finishPass.uniforms.inverseProjection.value.copy(s.projectionMatrixInverse),this.finishPass.uniforms.cameraWorld.value.copy(s.matrixWorld))}renderTargetSize(){return{width:this.hdr.width,height:this.hdr.height}}setQuality(e){this.quality=e,this.tier=void 0;const t=F[e];this.renderer.shadowMap.enabled=t.shadowSize>0,this.finishPass.uniforms.bloomAmount.value=this.hdr.texture.type===A?t.bloom:0,this.resetTiming()}setTier(e){if(this.tier=e,this.renderer.shadowMap.enabled=e.shadowSize>0,this.setGrade(e.grade),this.finishPass.uniforms.bloomAmount.value=this.hdr.texture.type===A?e.bloom:0,!e.grade&&!e.bloom&&!e.lensPasses)for(const t of[this.hdr,this.graded,this.bright,this.blur])t.setSize(1,1);this.resetTiming()}resize(e,t,r){const i=F[this.quality],s=this.tier?r:Math.min(r,i.pixelRatio,Math.sqrt(i.maxPixels/(e*t))),a=Math.max(1,Math.floor(e*s)),o=Math.max(1,Math.floor(t*s)),g=Math.max(1,a>>2),u=Math.max(1,o>>2);this.renderer.setPixelRatio(1),this.renderer.setSize(a,o,!1),!(this.tier&&!this.tier.grade&&!this.tier.bloom&&!this.tier.lensPasses)&&(this.hdr.setSize(a,o),this.bright.setSize(g,u),this.blur.setSize(g,u),this.brightPass.uniforms.pixel.value.set(1/a,1/o),this.blurPass.uniforms.pixel.value.set(1/g,1/u),this.resetTiming())}render(e,t){this.renderSource(()=>this.renderer.render(e,t))}prepareShaders(){if(this.tier&&!this.tier.grade&&!this.tier.bloom&&!this.tier.lensPasses)return;const e=this.renderer.getRenderTarget();try{for(const[t,r]of[[this.brightPass,this.bright],[this.blurPass,this.blur],[this.finishPass,this.graded],[this.finishPass,null]])this.triangle.material=t,this.renderer.setRenderTarget(r),this.renderer.compile(this.screen,this.screenCamera)}finally{this.triangle.material=this.finishPass,this.renderer.setRenderTarget(e)}}renderSource(e,t){if(this.tier&&!this.tier.grade&&!this.tier.bloom&&!t){this.renderer.info.reset(),this.renderer.setRenderTarget(null),e();return}const r=this.gl,i=this.timer;let s=null;if(i){for(r.getParameter(i.GPU_DISJOINT_EXT)&&this.resetTiming();this.queries.length&&r.getQueryParameter(this.queries[0],r.QUERY_RESULT_AVAILABLE);){const o=this.queries.shift();this.gpuSamples.push(r.getQueryParameter(o,r.QUERY_RESULT)/1e6),r.deleteQuery(o),this.gpuSamples.length>7200&&this.gpuSamples.shift()}this.queries.length<8&&!r.getQuery(i.TIME_ELAPSED_EXT,r.CURRENT_QUERY)&&(s=r.createQuery())}let a=!1;try{this.renderer.info.reset(),this.renderer.setRenderTarget(this.hdr),e(),i&&s&&(r.beginQuery(i.TIME_ELAPSED_EXT,s),a=!0),this.finishPass.uniforms.bloomAmount.value>0&&(this.triangle.material=this.brightPass,this.renderer.setRenderTarget(this.bright),this.renderer.render(this.screen,this.screenCamera),this.triangle.material=this.blurPass,this.renderer.setRenderTarget(this.blur),this.renderer.render(this.screen,this.screenCamera)),this.triangle.material=this.finishPass,t&&this.graded.setSize(this.hdr.width,this.hdr.height),this.renderer.setRenderTarget(t?this.graded:null),this.renderer.render(this.screen,this.screenCamera)}finally{i&&s&&a?(r.endQuery(i.TIME_ELAPSED_EXT),this.queries.push(s)):s&&r.deleteQuery(s)}t&&(this.renderer.setRenderTarget(null),t({colour:this.graded.texture,depth:this.sceneDepth,width:this.hdr.width,height:this.hdr.height,linear:!0}))}resetTiming(){for(const e of this.queries)this.gl.deleteQuery(e);this.queries.length=this.gpuSamples.length=0}dispose(){this.resetTiming(),this.hdr.dispose(),this.graded.dispose(),this.bright.dispose(),this.blur.dispose(),this.triangle.geometry.dispose(),this.brightPass.dispose(),this.blurPass.dispose(),this.finishPass.dispose();for(const e of this.grades.values())e.dispose();this.grades.clear()}stats(){const e=[...this.gpuSamples].sort((t,r)=>t-r);return{resolution:`${this.hdr.width}x${this.hdr.height}`,drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,gpuTimerAvailable:!!this.timer,gpuSamples:e.length,gpuMedianMs:e[Math.ceil(e.length/2)-1]??null,gpuP95Ms:e[Math.ceil(e.length*.95)-1]??null}}}const W=[[0,"night"],[4.75,"night"],[8,"dawn"],[12.5,"noon"],[15.8,"noon"],[18,"golden"],[19.35,"golden"],[20.3,"dusk"],[22,"night"],[24,"night"]];class Ee{lighting;post;moon=new I;constructor(e,t,r="medium",i="golden",s=!1){this.lighting=new pe(e,r,i),this.post=new Ae(t,r,i,s)}setTime(e){this.lighting.setTime(e),this.post.setTime(e)}setQuality(e){this.lighting.setQuality(e),this.post.setQuality(e)}resize(e,t,r){this.post.resize(e,t,r)}dispose(){this.post.dispose(),this.lighting.sun.shadow.dispose(),this.lighting.sun.removeFromParent(),this.lighting.sun.target.removeFromParent(),this.lighting.fill.removeFromParent()}updateEnvironment(e,t,r,i){const s=W.findIndex(([w])=>w>e);if(s<1)return;const[a,o]=W[s-1],[g,u]=W[s],l=o===u?0:y.smoothstep(e,a,g);this.lighting.blendTimes(o,u,l);const{direction:h}=this.lighting,p=me(e,h),f=1-y.smoothstep(p,-.13,.04);h.y=Math.max(.025,h.y),f>0&&h.lerp(fe(e,this.moon),f),h.normalize();const v=Math.sqrt(r/Math.max(r,t.fogDensity));this.post.blendTimes(o,u,l,1-(1-v)*.12),this.lighting.setWeather(void 0,v,t.transmission,i)}}const We={create(c,{scene:e,manifests:t,fallbackLights:r,gull:i,tintHorizon:s,invalidate:a}){const o=e.fog,g=new URLSearchParams(location.search),u=g.has("lens-perf"),l=new Ee(e,c,"medium","golden",u);let h=Y.high;const p=ve(c,()=>a?.(),g),f=t.map(({id:d,origin:n,farProxy:T})=>({id:d,origin:n,radius:T.radius})),v=new I;let w,m;r.visible=!1,i.traverse(d=>{d instanceof G&&(d.castShadow=!0)});const U=(d,n,T)=>{const{x:P,z:_}=n.position,b=t.find(({id:L,origin:S,bounds:M,farProxy:O})=>P>=S.x+M.min.x&&P<=S.x+M.max.x&&_>=S.z+M.min.z&&_<=S.z+M.max.z&&(L==="home-lookkit"||Math.hypot(P-S.x,_-S.z)<=O.radius));p.setPlace(b&&{island:b.id,...b.id==="home-lookkit"&&b.districtAt?.(P-b.origin.x,_-b.origin.z)&&{district:b.districtAt(P-b.origin.x,_-b.origin.z)}});const R=xe.get(e);let D=R?.field;D||((!m||w!==n.seed||n.seconds<m.clock.elapsedSeconds)&&(m=new we(n.seed,f),w=n.seed),m.clock.advance(n.seconds-m.clock.elapsedSeconds),Math.abs(m.clock.clockAt().hour-n.hour)>1e-4&&m.clock.setHour(n.hour),D=m);const{x:N,y:$,z:H}=d.position;l.updateEnvironment(n.hour,D.weatherAt(N,-H,R?.time??n.seconds),D.clock.tuning.baseFogDensity,$);const X=n.mode==="swimming"||n.mode==="diving"||n.mode==="plunging"||!!(n.water&&n.position.y<=n.water.level+.2)?Math.max(.5,(n.water?.level??0)-d.position.y):0;l.post.setUnderwater(X,n.seconds,n.water?.level??0,n.water?.type==="sea",d),s(l.lighting.fog.color),v.copy(i.position),v.y=Math.max(0,v.y-15),l.lighting.focus(v),p.render(e,d,{render:(L,S,M)=>l.post.renderSource(T,M)})};return{controls:p,terrainMaterial:d=>q(d),resize(d,n,T){l.resize(Math.max(1,d),Math.max(1,n),T)},setQuality(d){h=d,l.lighting.setQuality(h),l.post.setTier(h),p.setStyledLenses(h.lensPasses)},prepareShaders:()=>l.post.prepareShaders(),renderTargetSize:()=>l.post.renderTargetSize(),perf:()=>({lookPost:l.post.stats(),lens:p.stats()}),render(d,n,T){U(n,T,()=>c.render(d,n))},renderSource:U,dispose(){p.dispose(),l.dispose(),e.fog=o,r.visible=!0}}},async preview(c,e){const{loadCorner:t,createLookProof:r}=await V(async()=>{const{loadCorner:s,createLookProof:a}=await import("./look-proof-DupARcLR.js");return{loadCorner:s,createLookProof:a}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url),i=await t();return{create:(s,a)=>r(s,i,c,e?.id,a.invalidate)}}},Ie=Object.freeze(Object.defineProperty({__proto__:null,lens:We},Symbol.toStringTag,{value:"Module"}));export{Ee as L,Ge as a,q as c,Ie as i};
