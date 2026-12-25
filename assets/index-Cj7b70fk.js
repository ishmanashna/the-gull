const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./look-proof-_XTTACDQ.js","./three-renderer-GK5FH2EO.js","./three.core-VjKQJyhA.js","./session-D7BvpSij.js","./saves-DuCUzf1W.js","./settings-C1jRoS-F.js","./index-CXjoPvfz.js","./index-ssp8KhYe.css","./table-DhtxEXcS.js","./credits-page-DFeM9dpC.js","./modules-CEKRk1fr.js","./session-DEwGl184.css","./picture-model-LaeVkkau.js","./index-Dj5YvfJW.js","./photo-BeKh-9G5.css","./storm-cloud-DYGquvdh.js"])))=>i.map(i=>d[i]);
import{_ as Y}from"./index-CXjoPvfz.js";import{gl as J,l as E,gm as k,gn as K,b as F,e as Z,t as ee,go as te,gp as se,ay as re,W as ie,gq as ae}from"./session-D7BvpSij.js";import"./three-renderer-GK5FH2EO.js";import{dj as oe,ce as P,cj as ne,aL as le,ad as he,L as de,I as B,H as L,U as ue,b as U,f as ce,v as A,l as Q,M as G,z as ge,cp as pe,i as q,N as me,S as fe,bR as ve,t as xe,s as we,d8 as be,dt as ye,b_ as Se,a as Te}from"./three.core-VjKQJyhA.js";import{c as Pe}from"./index-Dj5YvfJW.js";import{b as Me}from"./storm-cloud-DYGquvdh.js";import{q as _e}from"./settings-C1jRoS-F.js";const De={plaster:{color:15718836,repeat:.54,texture:.15},roof:{color:13132860,repeat:.55,texture:.48},stone:{color:12099982,repeat:.37,texture:.34},wood:{color:10182720,repeat:.51,texture:.28},foliage:{color:5399363,repeat:.63,texture:.26},glass:{color:4615814,repeat:.7,texture:.1}},ze=`
vec3 getGradientIrradiance(vec3 normal, vec3 direction) {
  float light = dot(normal, direction);
  float shoulder = clamp(fwidth(light), 0.025, 0.12);
  float low = smoothstep(0.015 - shoulder, 0.17 + shoulder, light);
  float high = smoothstep(0.52 - shoulder, 0.78 + shoulder, light);
  return vec3(low * 0.51 + high * 0.49);
}
`,Ue=`
  vec4 surfaceWorld = vec4(transformed, 1.0);
  #ifdef USE_BATCHING
    surfaceWorld = batchingMatrix * surfaceWorld;
  #endif
  #ifdef USE_INSTANCING
    surfaceWorld = instanceMatrix * surfaceWorld;
  #endif
  vSurfaceWorld = (modelMatrix * surfaceWorld).xyz;
`,We=`
  vec3 axis = abs(inverseTransformDirection(normal, viewMatrix));
  axis *= axis;
  axis *= axis;
  axis /= dot(axis, vec3(1.0));
  vec3 p = vSurfaceWorld * surfaceRepeat;
  float brush = dot(axis, vec3(
    texture2D(surfaceTile, p.zy).r, texture2D(surfaceTile, p.xz).r, texture2D(surfaceTile, p.xy).r));
  diffuseColor.rgb *= 1.0 + (brush - 0.65) * surfaceStrength;
`;function H({flatShading:c=!1,textureScale:e=1,...t}={},a){const r=a&&De[a],s=new oe({color:r?r.color:16777215,...t});Object.assign(s,{flatShading:c});const i=a&&r?{surfaceTile:{value:Le(a)},surfaceRepeat:{value:r.repeat*e},surfaceStrength:{value:r.texture}}:void 0;return s.customProgramCacheKey=()=>i?"gull:toon-surface":"gull:toon",s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <gradientmap_pars_fragment>",ze),i&&Object.assign(o.uniforms,i),o.vertexShader=`varying vec3 vSurfaceWorld;
${o.vertexShader}`.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Ue}`),o.fragmentShader=`varying vec3 vSurfaceWorld;
      ${i?"uniform sampler2D surfaceTile; uniform float surfaceRepeat, surfaceStrength;":""}
      ${o.fragmentShader}`,i&&(o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${We}`))},s}function Oe(c,e={}){return H({vertexColors:!0,...e},c)}const I=new Map;function Le(c){const e=I.get(c);if(e)return e;const t=c==="stone"?128:64,a=new Uint8Array(t*t),r=i=>i-Math.floor(i);for(let i=0;i<t;i++)for(let o=0;o<t;o++){const l=o/t,g=i/t,n=l*Math.PI*2,u=g*Math.PI*2,p=.58+.14*Math.sin(3*n+Math.sin(2*u))+.09*Math.cos(3*u-n),v=.1*r(Math.sin(o*127.1+i*311.7)*43758.5453),x=Math.floor(g*4),b=r(g*4),m=r(l*4+x%2*.5),D=b>.1&&m>.075?.15:-.25,d=b>.068&&m>.059?.18+.06*Math.cos(u+n*4):-.34,h={plaster:p,roof:p+D+.11*Math.sin(m*Math.PI),stone:p+d,wood:p+.17*Math.cos(n*6+Math.sin(u)*.4)-.25*+(r(l*4)<.08),foliage:p+.14*Math.cos(n*6+u*5),glass:.69+.22*Math.cos(n-u)}[c];a[i*t+o]=Math.round(P.clamp(h+v,0,1)*255)}const s=new ne(a,t,t,le);return s.wrapS=s.wrapT=he,s.generateMipmaps=!0,s.minFilter=de,s.magFilter=B,s.needsUpdate=!0,I.set(c,s),s}const f=16;function Ae(c){const{saturation:e,shadow:t,light:a}=E[c].grade,r=new Uint8Array(f**3*4);let s=0;for(let o=0;o<f;o++)for(let l=0;l<f;l++)for(let g=0;g<f;g++){const n=[g,l,o].map(v=>v/(f-1)),u=n[0]*.2126+n[1]*.7152+n[2]*.0722,p=P.smoothstep(u,.05,.85);for(const[v,x]of n.entries()){const b=P.lerp(u,x,e),m=P.lerp(t[v],a[v],p);r[s++]=Math.round(255*P.clamp(b*m,0,1))}r[s++]=255}const i=new Se(r,f,f,f);return i.minFilter=i.magFilter=B,i.needsUpdate=!0,i}const Ee=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Re=`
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
`,Ce=`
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
`,ke=`
#include <tonemapping_pars_fragment>
uniform sampler2D source, bright, sceneDepth;
uniform highp sampler3D grade, nextGrade;
uniform mat4 inverseProjection, cameraWorld;
uniform float night, visibilityScale, bloomAmount, gradeAmount, gradeBlend, underwaterDepth, underwaterTime, waterLevel, seaWater;
varying vec2 vUv;
void main() {
  vec3 hdr = texture2D(source, vUv).rgb;
  if (bloomAmount > 0.0) {
    // Lamps and windows spread further into the dark than sunlight does into day.
    hdr += min(texture2D(bright, vUv).rgb * bloomAmount * (1.0 + 2.6 * night), vec3(0.16 + 0.26 * night));
  }
  vec3 mapped = AgXToneMapping(max(hdr, vec3(0.0)));
  vec3 coords = mapped * ${f-1}.0 / ${f}.0 + 0.5 / ${f}.0;
  vec3 graded = texture(grade, coords).rgb;
  if (gradeBlend > 0.0) graded = mix(graded, texture(nextGrade, coords).rgb, gradeBlend);
  vec3 color = mix(mapped, graded, gradeAmount);
  if (underwaterDepth > 0.0) {
    vec3 nearWater = mix(vec3(0.435, 0.827, 0.816), vec3(0.247, 0.706, 0.769), seaWater);
    vec3 farWater = mix(vec3(0.165, 0.561, 0.604), vec3(0.055, 0.353, 0.451), seaWater);
    float z = texture2D(sceneDepth, vUv).x;
    if (z >= 0.99999) {
      color = mix(nearWater, farWater, smoothstep(0.3, 0.95, 1.0 - vUv.y));
    } else {
      vec4 view = inverseProjection * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
      view /= max(view.w, 0.00001);
      vec3 world = (cameraWorld * vec4(view.xyz, 1.0)).xyz;
      float distanceToEye = length(view.xyz);
      float underSurface = 1.0 - smoothstep(waterLevel + 0.5, waterLevel + 1.5, world.y);
      float fade = (1.0 - exp(-pow(distanceToEye / (22.2 * visibilityScale), 1.5))) * underSurface;
      float rayDistance = max(0.0, waterLevel - world.y);
      vec3 waterTint = mix(nearWater, farWater, smoothstep(0.0, 20.0, rayDistance));
      waterTint = mix(waterTint, farWater, 0.6 * smoothstep(0.55, 0.0, vUv.y));
      color = mix(color, waterTint, fade);
    }
    float shafts = 0.0;
    for (int i = 0; i < 6; i++) {
      float n = float(i);
      float center = 0.08 + n * 0.165 + 0.30 * vUv.y + sin(underwaterTime * 0.07 + n * 1.7) * 0.018;
      shafts += 1.0 - smoothstep(0.018, 0.085 + 0.012 * sin(n * 2.3), abs(vUv.x - center));
    }
    color += vec3(0.42, 0.68, 0.62) * min(shafts, 1.0) * smoothstep(0.10, 0.84, vUv.y) * 0.22;
  }
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
`;class Fe{constructor(e,t,a,r=!1){this.renderer=e,this.quality=t,this.gl=e.getContext(),this.timer=r?this.gl.getExtension("EXT_disjoint_timer_query_webgl2"):null;const s=this.gl.getExtension("EXT_color_buffer_float")?L:ue;this.hdr=new U(1,1,{type:s,colorSpace:ce,depthTexture:this.sceneDepth}),this.bright=new U(1,1,{type:s,depthBuffer:!1}),this.blur=new U(1,1,{type:s,depthBuffer:!1});const i={vertexShader:Ee,depthTest:!1,depthWrite:!1,toneMapped:!1};this.brightPass=new A({...i,fragmentShader:Re,uniforms:{source:{value:this.hdr.texture},pixel:{value:new Q}}}),this.blurPass=new A({...i,fragmentShader:Ce,uniforms:{source:{value:this.bright.texture},pixel:{value:new Q}}}),this.finishPass=new A({...i,fragmentShader:ke,uniforms:{source:{value:this.hdr.texture},bright:{value:this.blur.texture},sceneDepth:{value:this.sceneDepth},inverseProjection:{value:new G},cameraWorld:{value:new G},toneMappingExposure:{value:1},grade:{value:null},nextGrade:{value:null},gradeAmount:{value:1},gradeBlend:{value:0},night:J,visibilityScale:{value:1},bloomAmount:{value:0},underwaterDepth:{value:0},underwaterTime:{value:0},waterLevel:{value:0},seaWater:{value:0}}});const o=new ge;o.setAttribute("position",new pe([-1,-1,0,3,-1,0,-1,3,0],3)),this.triangle=new q(o,this.finishPass),this.triangle.frustumCulled=!1,this.screen.add(this.triangle),e.info.autoReset=!1,e.toneMapping=me,e.outputColorSpace=fe,e.shadowMap.type=ve,this.setTime(a),this.setQuality(t)}renderer;hdr;sceneDepth=new xe(1,1,we);graded=new U(1,1,{depthBuffer:!1});bright;blur;screen=new be;screenCamera=new ye;triangle;brightPass;blurPass;finishPass;grades=new Map;gl;timer;queries=[];gpuSamples=[];fullSize={width:1,height:1,brightWidth:1,brightHeight:1};quality;tier;setTime(e){this.blendTimes(e,e,0),this.resetTiming()}blendTimes(e,t,a,r=1){const s=this.finishPass.uniforms;s.grade.value=this.getGrade(e),s.nextGrade.value=this.getGrade(t),s.gradeBlend.value=a,s.toneMappingExposure.value=P.lerp(E[e].exposure,E[t].exposure,a)*r}getGrade(e){let t=this.grades.get(e);return t||(t=Ae(e),this.grades.set(e,t)),t}setGrade(e){this.finishPass.uniforms.gradeAmount.value=Number(e)}setUnderwater(e,t=0,a=0,r=!1,s,i=1){this.finishPass.uniforms.visibilityScale.value=i;const o=Math.max(0,Math.min(24,e));if(this.finishPass.uniforms.underwaterDepth.value=o,this.tier&&!this.tier.grade&&!this.tier.bloom&&!this.tier.lensPasses){const{width:l,height:g,brightWidth:n,brightHeight:u}=o>0?this.fullSize:{width:1,height:1,brightWidth:1,brightHeight:1};(this.hdr.width!==l||this.hdr.height!==g)&&(this.hdr.setSize(l,g),this.bright.setSize(n,u),this.blur.setSize(n,u),this.brightPass.uniforms.pixel.value.set(1/l,1/g),this.blurPass.uniforms.pixel.value.set(1/n,1/u))}this.finishPass.uniforms.underwaterTime.value=t,this.finishPass.uniforms.waterLevel.value=a,this.finishPass.uniforms.seaWater.value=Number(r),s&&(s.updateMatrixWorld(),this.finishPass.uniforms.inverseProjection.value.copy(s.projectionMatrixInverse),this.finishPass.uniforms.cameraWorld.value.copy(s.matrixWorld))}renderTargetSize(){return{width:this.hdr.width,height:this.hdr.height}}setQuality(e){this.quality=e,this.tier=void 0;const t=k[e];this.renderer.shadowMap.enabled=t.shadowSize>0,this.finishPass.uniforms.bloomAmount.value=this.hdr.texture.type===L?t.bloom:0,this.resetTiming()}setTier(e){this.tier=e,this.renderer.shadowMap.enabled=e.shadowSize>0,this.setGrade(e.grade),this.finishPass.uniforms.bloomAmount.value=this.hdr.texture.type===L?e.bloom:0;for(const t of[this.hdr,this.graded,this.bright,this.blur])t.setSize(1,1);this.resetTiming()}resize(e,t,a){const r=k[this.quality],s=this.tier?a:Math.min(a,r.pixelRatio,Math.sqrt(r.maxPixels/(e*t))),i=Math.max(1,Math.floor(e*s)),o=Math.max(1,Math.floor(t*s)),l=Math.max(1,i>>2),g=Math.max(1,o>>2);this.fullSize={width:i,height:o,brightWidth:l,brightHeight:g},this.renderer.getPixelRatio()!==1&&this.renderer.setPixelRatio(1),this.renderer.setSize(i,o,!1),!(this.tier&&!this.tier.grade&&!this.tier.bloom&&!this.tier.lensPasses)&&(this.hdr.setSize(i,o),this.bright.setSize(l,g),this.blur.setSize(l,g),this.brightPass.uniforms.pixel.value.set(1/i,1/o),this.blurPass.uniforms.pixel.value.set(1/l,1/g),this.resetTiming())}render(e,t){this.renderSource(()=>this.renderer.render(e,t))}shaderCompileSteps(){return this.tier&&!this.tier.grade&&!this.tier.bloom&&!this.tier.lensPasses?[]:[[this.brightPass,this.bright],[this.blurPass,this.blur],[this.finishPass,this.graded],[this.finishPass,null]].map(([t,a])=>()=>{const r=this.triangle.material,s=this.renderer.getRenderTarget();this.triangle.material=t,this.renderer.setRenderTarget(a);try{this.renderer.compile(this.screen,this.screenCamera)}finally{this.triangle.material=r,this.renderer.setRenderTarget(s)}})}renderSource(e,t){const a=this.finishPass.uniforms.underwaterDepth.value>0;if(this.tier&&!this.tier.grade&&!this.tier.bloom&&!t&&!a){this.renderer.info.reset(),this.renderer.setRenderTarget(null),e();return}const r=this.gl,s=this.timer;let i=null;if(s){for(r.getParameter(s.GPU_DISJOINT_EXT)&&this.resetTiming();this.queries.length&&r.getQueryParameter(this.queries[0],r.QUERY_RESULT_AVAILABLE);){const l=this.queries.shift();this.gpuSamples.push(r.getQueryParameter(l,r.QUERY_RESULT)/1e6),r.deleteQuery(l),this.gpuSamples.length>7200&&this.gpuSamples.shift()}this.queries.length<8&&!r.getQuery(s.TIME_ELAPSED_EXT,r.CURRENT_QUERY)&&(i=r.createQuery())}let o=!1;try{this.renderer.info.reset(),this.renderer.setRenderTarget(this.hdr),e(),s&&i&&(r.beginQuery(s.TIME_ELAPSED_EXT,i),o=!0),this.finishPass.uniforms.bloomAmount.value>0&&(this.triangle.material=this.brightPass,this.renderer.setRenderTarget(this.bright),this.renderer.render(this.screen,this.screenCamera),this.triangle.material=this.blurPass,this.renderer.setRenderTarget(this.blur),this.renderer.render(this.screen,this.screenCamera)),this.triangle.material=this.finishPass,t&&this.graded.setSize(this.hdr.width,this.hdr.height),this.renderer.setRenderTarget(t?this.graded:null),this.renderer.render(this.screen,this.screenCamera)}finally{s&&i&&o?(r.endQuery(s.TIME_ELAPSED_EXT),this.queries.push(i)):i&&r.deleteQuery(i)}t&&(this.renderer.setRenderTarget(null),t({colour:this.graded.texture,depth:this.sceneDepth,width:this.hdr.width,height:this.hdr.height,linear:!0}))}resetTiming(){for(const e of this.queries)this.gl.deleteQuery(e);this.queries.length=this.gpuSamples.length=0}dispose(){this.resetTiming(),this.hdr.dispose(),this.graded.dispose(),this.bright.dispose(),this.blur.dispose(),this.triangle.geometry.dispose(),this.brightPass.dispose(),this.blurPass.dispose(),this.finishPass.dispose();for(const e of this.grades.values())e.dispose();this.grades.clear()}stats(){const e=[...this.gpuSamples].sort((t,a)=>t-a);return{resolution:`${this.hdr.width}x${this.hdr.height}`,underwaterDepth:this.finishPass.uniforms.underwaterDepth.value,waterLevel:this.finishPass.uniforms.waterLevel.value,drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,gpuTimerAvailable:!!this.timer,gpuSamples:e.length,gpuMedianMs:e[Math.ceil(e.length/2)-1]??null,gpuP95Ms:e[Math.ceil(e.length*.95)-1]??null}}}class Qe{lighting;post;fog={fogDensity:0,transmission:1};constructor(e,t,a="medium",r="golden",s=!1){this.lighting=new K(e,a,r),this.post=new Fe(t,a,r,s)}setTime(e){this.lighting.setTime(e),this.post.setTime(e)}setQuality(e){this.lighting.setQuality(e),this.post.setQuality(e)}resize(e,t,a){this.post.resize(e,t,a)}dispose(){this.post.dispose(),this.lighting.sun.shadow.dispose(),this.lighting.sun.removeFromParent(),this.lighting.sun.target.removeFromParent(),this.lighting.fill.removeFromParent()}updateEnvironment(e,t,a,r,s,i){F.update(a,t,s,Z(e),ee(e),te(e));const o=i?r:Math.min(a.fogDensity,r*5);this.fog.fogDensity=o,this.fog.transmission=a.transmission;const l=se(this.lighting,e,t,this.fog,r,s);l&&this.post.blendTimes(l.from,l.to,l.weight,1-F.veil*.06)}}const Ge={create(c,{scene:e,manifests:t,fallbackLights:a,gull:r,tintHorizon:s,invalidate:i}){const o=e.fog,l=new URLSearchParams(location.search),g=l.has("lens-perf"),n=new Qe(e,c,"medium","golden",g);let u=_e.high;const p=Pe(c,()=>i?.(),l),v=t.map(({id:d,origin:h,farProxy:y})=>({id:d,origin:h,radius:y.radius})),x=new Te;let b,m;a.visible=!1,r.traverse(d=>{d instanceof q&&(d.castShadow=!0)});const D=(d,h,y)=>{const{x:M,z:_}=h.position,w=t.find(({id:C,origin:S,bounds:T,farProxy:V})=>M>=S.x+T.min.x&&M<=S.x+T.max.x&&_>=S.z+T.min.z&&_<=S.z+T.max.z&&(C==="home-lookkit"||Math.hypot(M-S.x,_-S.z)<=V.radius));p.setPlace({day:1+Math.floor(h.seconds/re.dayLengthSeconds),island:w?.id,...w?.id==="home-lookkit"&&w.districtAt?.(M-w.origin.x,_-w.origin.z)&&{district:w.districtAt(M-w.origin.x,_-w.origin.z)}});const R=Me.get(e);let z=R?.field;z||((!m||b!==h.seed||h.seconds<m.clock.elapsedSeconds)&&(m=new ie(h.seed,v),b=h.seed),m.clock.advance(h.seconds-m.clock.elapsedSeconds),Math.abs(m.clock.clockAt().hour-h.hour)>1e-4&&m.clock.setHour(h.hour),z=m);const{x:j,y:N,z:$}=d.position;n.updateEnvironment(h.hour,h.seconds,z.weatherAt(j,-$,R?.time??h.seconds),z.clock.tuning.baseFogDensity,N,u.clouds!=="cards");const W=h.water?.level??0,X=h.water?.type??"sea",O=d.position.y<W-.25?W-d.position.y:0;n.post.setUnderwater(O,h.seconds,W,X==="sea",d,ae().eyes==="deep_dive"?3:1),s(n.lighting.fog.color),x.copy(r.position),x.y=Math.max(0,x.y-15),n.lighting.focus(x),p.render(e,d,{render:(C,S,T)=>n.post.renderSource(y,T)})};return{controls:p,terrainMaterial:d=>H(d),resize(d,h,y){n.resize(Math.max(1,d),Math.max(1,h),y)},setQuality(d){u=d,n.lighting.setQuality(u),n.post.setTier(u),p.setStyledLenses(u.lensPasses)},*shaderCompileSteps(){yield*n.post.shaderCompileSteps(),p.stylesAvailable&&(yield*p.shaderCompileSteps())},renderTargetSize:()=>n.post.renderTargetSize(),perf:()=>({lookPost:n.post.stats(),lens:p.stats()}),render(d,h,y){D(h,y,()=>c.render(d,h))},renderSource:D,dispose(){p.dispose(),n.dispose(),e.fog=o,a.visible=!0}}},async preview(c,e){const{loadCorner:t,createLookProof:a}=await Y(async()=>{const{loadCorner:s,createLookProof:i}=await import("./look-proof-_XTTACDQ.js");return{loadCorner:s,createLookProof:i}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]),import.meta.url),r=await t();return{create:(s,i)=>a(s,r,c,e?.id,i.invalidate)}}},Ve=Object.freeze(Object.defineProperty({__proto__:null,lens:Ge},Symbol.toStringTag,{value:"Module"}));export{Qe as L,Oe as a,H as c,Ve as i};
