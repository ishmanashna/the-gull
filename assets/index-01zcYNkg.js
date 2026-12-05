const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./look-proof-B8XUEdks.js","./three-renderer-BLoKYU91.js","./three.core-DSvoxMT2.js","./session-DFj-5yQO.js","./table-DHI8VQN9.js","./saves-DVCwV3p0.js","./index-uvnA34-L.js","./index-HFhvAZNz.css","./settings-BUR2F6sa.js","./credits-page-Dl8Y2MQs.js","./modules-CEtJ1ko1.js","./session-DDjTYAOb.css","./picture-model-DIgozKUJ.js","./index-RQnb1H_7.js","./photo-BeKh-9G5.css","./storm-cloud-BthPacAZ.js"])))=>i.map(i=>d[i]);
import{_ as V}from"./index-uvnA34-L.js";import"./three-renderer-BLoKYU91.js";import{d7 as Y,cA as P,dl as J,aF as K,a1 as Z,L as ee,a3 as B,H as E,U as te,b as z,f as re,ak as L,g as k,M as F,al as se,cX as ie,an as I,N as ae,S as oe,bR as ne,n as le,m as he,cZ as ue,dk as de,b_ as ce,a as ge}from"./three.core-DSvoxMT2.js";import{l as A,dJ as Q,dK as pe,dL as me,W as fe}from"./session-DFj-5yQO.js";import{c as ve}from"./index-RQnb1H_7.js";import{c as xe}from"./storm-cloud-BthPacAZ.js";import{q as we}from"./settings-BUR2F6sa.js";const be={plaster:{color:15718836,repeat:.54,texture:.15},roof:{color:13132860,repeat:.55,texture:.48},stone:{color:12099982,repeat:.37,texture:.34},wood:{color:10182720,repeat:.51,texture:.28},foliage:{color:5399363,repeat:.63,texture:.26},glass:{color:4615814,repeat:.7,texture:.1}},ye=`
vec3 getGradientIrradiance(vec3 normal, vec3 direction) {
  float light = dot(normal, direction);
  float shoulder = clamp(fwidth(light), 0.025, 0.12);
  float low = smoothstep(0.015 - shoulder, 0.17 + shoulder, light);
  float high = smoothstep(0.52 - shoulder, 0.78 + shoulder, light);
  return vec3(low * 0.51 + high * 0.49);
}
`,Se=`
  vec4 surfaceWorld = vec4(transformed, 1.0);
  #ifdef USE_BATCHING
    surfaceWorld = batchingMatrix * surfaceWorld;
  #endif
  #ifdef USE_INSTANCING
    surfaceWorld = instanceMatrix * surfaceWorld;
  #endif
  vSurfaceWorld = (modelMatrix * surfaceWorld).xyz;
`,Te=`
  vec3 axis = abs(inverseTransformDirection(normal, viewMatrix));
  axis *= axis;
  axis *= axis;
  axis /= dot(axis, vec3(1.0));
  vec3 p = vSurfaceWorld * surfaceRepeat;
  float brush = dot(axis, vec3(
    texture2D(surfaceTile, p.zy).r, texture2D(surfaceTile, p.xz).r, texture2D(surfaceTile, p.xy).r));
  diffuseColor.rgb *= 1.0 + (brush - 0.65) * surfaceStrength;
`;function q({flatShading:d=!1,textureScale:e=1,...t}={},a){const s=a&&be[a],r=new Y({color:s?s.color:16777215,...t});Object.assign(r,{flatShading:d});const i=a&&s?{surfaceTile:{value:Pe(a)},surfaceRepeat:{value:s.repeat*e},surfaceStrength:{value:s.texture}}:void 0;return r.customProgramCacheKey=()=>i?"gull:toon-surface":"gull:toon",r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <gradientmap_pars_fragment>",ye),i&&Object.assign(o.uniforms,i),o.vertexShader=`varying vec3 vSurfaceWorld;
${o.vertexShader}`.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Se}`),o.fragmentShader=`varying vec3 vSurfaceWorld;
      ${i?"uniform sampler2D surfaceTile; uniform float surfaceRepeat, surfaceStrength;":""}
      ${o.fragmentShader}`,i&&(o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${Te}`))},r}function Ie(d,e={}){return q({vertexColors:!0,...e},d)}const G=new Map;function Pe(d){const e=G.get(d);if(e)return e;const t=d==="stone"?128:64,a=new Uint8Array(t*t),s=i=>i-Math.floor(i);for(let i=0;i<t;i++)for(let o=0;o<t;o++){const l=o/t,c=i/t,n=l*Math.PI*2,g=c*Math.PI*2,p=.58+.14*Math.sin(3*n+Math.sin(2*g))+.09*Math.cos(3*g-n),x=.1*s(Math.sin(o*127.1+i*311.7)*43758.5453),w=Math.floor(c*4),b=s(c*4),m=s(l*4+w%2*.5),D=b>.1&&m>.075?.15:-.25,u=b>.068&&m>.059?.18+.06*Math.cos(g+n*4):-.34,h={plaster:p,roof:p+D+.11*Math.sin(m*Math.PI),stone:p+u,wood:p+.17*Math.cos(n*6+Math.sin(g)*.4)-.25*+(s(l*4)<.08),foliage:p+.14*Math.cos(n*6+g*5),glass:.69+.22*Math.cos(n-g)}[d];a[i*t+o]=Math.round(P.clamp(h+x,0,1)*255)}const r=new J(a,t,t,K);return r.wrapS=r.wrapT=Z,r.generateMipmaps=!0,r.minFilter=ee,r.magFilter=B,r.needsUpdate=!0,G.set(d,r),r}const f=16;function Me(d){const{saturation:e,shadow:t,light:a}=A[d].grade,s=new Uint8Array(f**3*4);let r=0;for(let o=0;o<f;o++)for(let l=0;l<f;l++)for(let c=0;c<f;c++){const n=[c,l,o].map(x=>x/(f-1)),g=n[0]*.2126+n[1]*.7152+n[2]*.0722,p=P.smoothstep(g,.05,.85);for(const[x,w]of n.entries()){const b=P.lerp(g,w,e),m=P.lerp(t[x],a[x],p);s[r++]=Math.round(255*P.clamp(b*m,0,1))}s[r++]=255}const i=new ce(s,f,f,f);return i.minFilter=i.magFilter=B,i.needsUpdate=!0,i}const _e=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,De=`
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
`,Ue=`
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
      float fade = (1.0 - exp(-pow(distanceToEye / 22.2, 1.5))) * underSurface;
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
`;class We{constructor(e,t,a,s=!1){this.renderer=e,this.quality=t,this.gl=e.getContext(),this.timer=s?this.gl.getExtension("EXT_disjoint_timer_query_webgl2"):null;const r=this.gl.getExtension("EXT_color_buffer_float")?E:te;this.hdr=new z(1,1,{type:r,colorSpace:re,depthTexture:this.sceneDepth}),this.bright=new z(1,1,{type:r,depthBuffer:!1}),this.blur=new z(1,1,{type:r,depthBuffer:!1});const i={vertexShader:_e,depthTest:!1,depthWrite:!1,toneMapped:!1};this.brightPass=new L({...i,fragmentShader:De,uniforms:{source:{value:this.hdr.texture},pixel:{value:new k}}}),this.blurPass=new L({...i,fragmentShader:Ue,uniforms:{source:{value:this.bright.texture},pixel:{value:new k}}}),this.finishPass=new L({...i,fragmentShader:ze,uniforms:{source:{value:this.hdr.texture},bright:{value:this.blur.texture},sceneDepth:{value:this.sceneDepth},inverseProjection:{value:new F},cameraWorld:{value:new F},toneMappingExposure:{value:1},grade:{value:null},nextGrade:{value:null},gradeAmount:{value:1},gradeBlend:{value:0},bloomAmount:{value:0},underwaterDepth:{value:0},underwaterTime:{value:0},waterLevel:{value:0},seaWater:{value:0}}});const o=new se;o.setAttribute("position",new ie([-1,-1,0,3,-1,0,-1,3,0],3)),this.triangle=new I(o,this.finishPass),this.triangle.frustumCulled=!1,this.screen.add(this.triangle),e.info.autoReset=!1,e.toneMapping=ae,e.outputColorSpace=oe,e.shadowMap.type=ne,this.setTime(a),this.setQuality(t)}renderer;hdr;sceneDepth=new le(1,1,he);graded=new z(1,1,{depthBuffer:!1});bright;blur;screen=new ue;screenCamera=new de;triangle;brightPass;blurPass;finishPass;grades=new Map;gl;timer;queries=[];gpuSamples=[];fullSize={width:1,height:1,brightWidth:1,brightHeight:1};quality;tier;setTime(e){this.blendTimes(e,e,0),this.resetTiming()}blendTimes(e,t,a,s=1){const r=this.finishPass.uniforms;r.grade.value=this.getGrade(e),r.nextGrade.value=this.getGrade(t),r.gradeBlend.value=a,r.toneMappingExposure.value=P.lerp(A[e].exposure,A[t].exposure,a)*s}getGrade(e){let t=this.grades.get(e);return t||(t=Me(e),this.grades.set(e,t)),t}setGrade(e){this.finishPass.uniforms.gradeAmount.value=Number(e)}setUnderwater(e,t=0,a=0,s=!1,r){const i=Math.max(0,Math.min(24,e));if(this.finishPass.uniforms.underwaterDepth.value=i,this.tier&&!this.tier.grade&&!this.tier.bloom&&!this.tier.lensPasses){const{width:o,height:l,brightWidth:c,brightHeight:n}=i>0?this.fullSize:{width:1,height:1,brightWidth:1,brightHeight:1};(this.hdr.width!==o||this.hdr.height!==l)&&(this.hdr.setSize(o,l),this.bright.setSize(c,n),this.blur.setSize(c,n),this.brightPass.uniforms.pixel.value.set(1/o,1/l),this.blurPass.uniforms.pixel.value.set(1/c,1/n))}this.finishPass.uniforms.underwaterTime.value=t,this.finishPass.uniforms.waterLevel.value=a,this.finishPass.uniforms.seaWater.value=Number(s),r&&(r.updateMatrixWorld(),this.finishPass.uniforms.inverseProjection.value.copy(r.projectionMatrixInverse),this.finishPass.uniforms.cameraWorld.value.copy(r.matrixWorld))}renderTargetSize(){return{width:this.hdr.width,height:this.hdr.height}}setQuality(e){this.quality=e,this.tier=void 0;const t=Q[e];this.renderer.shadowMap.enabled=t.shadowSize>0,this.finishPass.uniforms.bloomAmount.value=this.hdr.texture.type===E?t.bloom:0,this.resetTiming()}setTier(e){if(this.tier=e,this.renderer.shadowMap.enabled=e.shadowSize>0,this.setGrade(e.grade),this.finishPass.uniforms.bloomAmount.value=this.hdr.texture.type===E?e.bloom:0,!e.grade&&!e.bloom&&!e.lensPasses)for(const t of[this.hdr,this.graded,this.bright,this.blur])t.setSize(1,1);this.resetTiming()}resize(e,t,a){const s=Q[this.quality],r=this.tier?a:Math.min(a,s.pixelRatio,Math.sqrt(s.maxPixels/(e*t))),i=Math.max(1,Math.floor(e*r)),o=Math.max(1,Math.floor(t*r)),l=Math.max(1,i>>2),c=Math.max(1,o>>2);this.fullSize={width:i,height:o,brightWidth:l,brightHeight:c},this.renderer.setPixelRatio(1),this.renderer.setSize(i,o,!1),!(this.tier&&!this.tier.grade&&!this.tier.bloom&&!this.tier.lensPasses)&&(this.hdr.setSize(i,o),this.bright.setSize(l,c),this.blur.setSize(l,c),this.brightPass.uniforms.pixel.value.set(1/i,1/o),this.blurPass.uniforms.pixel.value.set(1/l,1/c),this.resetTiming())}render(e,t){this.renderSource(()=>this.renderer.render(e,t))}shaderCompileSteps(){return this.tier&&!this.tier.grade&&!this.tier.bloom&&!this.tier.lensPasses?[]:[[this.brightPass,this.bright],[this.blurPass,this.blur],[this.finishPass,this.graded],[this.finishPass,null]].map(([t,a])=>()=>{const s=this.triangle.material,r=this.renderer.getRenderTarget();this.triangle.material=t,this.renderer.setRenderTarget(a);try{this.renderer.compile(this.screen,this.screenCamera)}finally{this.triangle.material=s,this.renderer.setRenderTarget(r)}})}renderSource(e,t){const a=this.finishPass.uniforms.underwaterDepth.value>0;if(this.tier&&!this.tier.grade&&!this.tier.bloom&&!t&&!a){this.renderer.info.reset(),this.renderer.setRenderTarget(null),e();return}const s=this.gl,r=this.timer;let i=null;if(r){for(s.getParameter(r.GPU_DISJOINT_EXT)&&this.resetTiming();this.queries.length&&s.getQueryParameter(this.queries[0],s.QUERY_RESULT_AVAILABLE);){const l=this.queries.shift();this.gpuSamples.push(s.getQueryParameter(l,s.QUERY_RESULT)/1e6),s.deleteQuery(l),this.gpuSamples.length>7200&&this.gpuSamples.shift()}this.queries.length<8&&!s.getQuery(r.TIME_ELAPSED_EXT,s.CURRENT_QUERY)&&(i=s.createQuery())}let o=!1;try{this.renderer.info.reset(),this.renderer.setRenderTarget(this.hdr),e(),r&&i&&(s.beginQuery(r.TIME_ELAPSED_EXT,i),o=!0),this.finishPass.uniforms.bloomAmount.value>0&&(this.triangle.material=this.brightPass,this.renderer.setRenderTarget(this.bright),this.renderer.render(this.screen,this.screenCamera),this.triangle.material=this.blurPass,this.renderer.setRenderTarget(this.blur),this.renderer.render(this.screen,this.screenCamera)),this.triangle.material=this.finishPass,t&&this.graded.setSize(this.hdr.width,this.hdr.height),this.renderer.setRenderTarget(t?this.graded:null),this.renderer.render(this.screen,this.screenCamera)}finally{r&&i&&o?(s.endQuery(r.TIME_ELAPSED_EXT),this.queries.push(i)):i&&s.deleteQuery(i)}t&&(this.renderer.setRenderTarget(null),t({colour:this.graded.texture,depth:this.sceneDepth,width:this.hdr.width,height:this.hdr.height,linear:!0}))}resetTiming(){for(const e of this.queries)this.gl.deleteQuery(e);this.queries.length=this.gpuSamples.length=0}dispose(){this.resetTiming(),this.hdr.dispose(),this.graded.dispose(),this.bright.dispose(),this.blur.dispose(),this.triangle.geometry.dispose(),this.brightPass.dispose(),this.blurPass.dispose(),this.finishPass.dispose();for(const e of this.grades.values())e.dispose();this.grades.clear()}stats(){const e=[...this.gpuSamples].sort((t,a)=>t-a);return{resolution:`${this.hdr.width}x${this.hdr.height}`,underwaterDepth:this.finishPass.uniforms.underwaterDepth.value,waterLevel:this.finishPass.uniforms.waterLevel.value,drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,gpuTimerAvailable:!!this.timer,gpuSamples:e.length,gpuMedianMs:e[Math.ceil(e.length/2)-1]??null,gpuP95Ms:e[Math.ceil(e.length*.95)-1]??null}}}class Ee{lighting;post;constructor(e,t,a="medium",s="golden",r=!1){this.lighting=new pe(e,a,s),this.post=new We(t,a,s,r)}setTime(e){this.lighting.setTime(e),this.post.setTime(e)}setQuality(e){this.lighting.setQuality(e),this.post.setQuality(e)}resize(e,t,a){this.post.resize(e,t,a)}dispose(){this.post.dispose(),this.lighting.sun.shadow.dispose(),this.lighting.sun.removeFromParent(),this.lighting.sun.target.removeFromParent(),this.lighting.fill.removeFromParent()}updateEnvironment(e,t,a,s){const r=me(this.lighting,e,t,a,s);r&&this.post.blendTimes(r.from,r.to,r.weight,1-(1-r.visibility)*.12)}}const Le={create(d,{scene:e,manifests:t,fallbackLights:a,gull:s,tintHorizon:r,invalidate:i}){const o=e.fog,l=new URLSearchParams(location.search),c=l.has("lens-perf"),n=new Ee(e,d,"medium","golden",c);let g=we.high;const p=ve(d,()=>i?.(),l),x=t.map(({id:u,origin:h,farProxy:y})=>({id:u,origin:h,radius:y.radius})),w=new ge;let b,m;a.visible=!1,s.traverse(u=>{u instanceof I&&(u.castShadow=!0)});const D=(u,h,y)=>{const{x:M,z:_}=h.position,v=t.find(({id:C,origin:S,bounds:T,farProxy:O})=>M>=S.x+T.min.x&&M<=S.x+T.max.x&&_>=S.z+T.min.z&&_<=S.z+T.max.z&&(C==="home-lookkit"||Math.hypot(M-S.x,_-S.z)<=O.radius));p.setPlace(v&&{island:v.id,...v.id==="home-lookkit"&&v.districtAt?.(M-v.origin.x,_-v.origin.z)&&{district:v.districtAt(M-v.origin.x,_-v.origin.z)}});const R=xe.get(e);let U=R?.field;U||((!m||b!==h.seed||h.seconds<m.clock.elapsedSeconds)&&(m=new fe(h.seed,x),b=h.seed),m.clock.advance(h.seconds-m.clock.elapsedSeconds),Math.abs(m.clock.clockAt().hour-h.hour)>1e-4&&m.clock.setHour(h.hour),U=m);const{x:N,y:j,z:$}=u.position;n.updateEnvironment(h.hour,U.weatherAt(N,-$,R?.time??h.seconds),U.clock.tuning.baseFogDensity,j);const W=h.water?.level??0,H=h.water?.type??"sea",X=u.position.y<W-.25?W-u.position.y:0;n.post.setUnderwater(X,h.seconds,W,H==="sea",u),r(n.lighting.fog.color),w.copy(s.position),w.y=Math.max(0,w.y-15),n.lighting.focus(w),p.render(e,u,{render:(C,S,T)=>n.post.renderSource(y,T)})};return{controls:p,terrainMaterial:u=>q(u),resize(u,h,y){n.resize(Math.max(1,u),Math.max(1,h),y)},setQuality(u){g=u,n.lighting.setQuality(g),n.post.setTier(g),p.setStyledLenses(g.lensPasses)},shaderCompileSteps:()=>n.post.shaderCompileSteps(),renderTargetSize:()=>n.post.renderTargetSize(),perf:()=>({lookPost:n.post.stats(),lens:p.stats()}),render(u,h,y){D(h,y,()=>d.render(u,h))},renderSource:D,dispose(){p.dispose(),n.dispose(),e.fog=o,a.visible=!0}}},async preview(d,e){const{loadCorner:t,createLookProof:a}=await V(async()=>{const{loadCorner:r,createLookProof:i}=await import("./look-proof-B8XUEdks.js");return{loadCorner:r,createLookProof:i}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]),import.meta.url),s=await t();return{create:(r,i)=>a(r,s,d,e?.id,i.invalidate)}}},qe=Object.freeze(Object.defineProperty({__proto__:null,lens:Le},Symbol.toStringTag,{value:"Module"}));export{Ee as L,Ie as a,q as c,qe as i};
