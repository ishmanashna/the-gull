const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./look-proof-D4vX0Y-b.js","./three-renderer-DV8r6ogm.js","./three.core-DvL5gYHw.js","./session-DBfKj9O9.js","./saves-BER824Jo.js","./settings-Bhg-HPKw.js","./index-BWycBuB3.js","./index-BsSskBFr.css","./table-C3qpPaAt.js","./credits-page-bhPUCgbp.js","./modules-_4nD2oFH.js","./session-aLzKH8iE.css","./picture-model-B-zAAhdG.js","./index-FNm0o94i.js","./photo-BeKh-9G5.css","./storm-cloud-DYGquvdh.js"])))=>i.map(i=>d[i]);
import{_ as V}from"./index-BWycBuB3.js";import{l as A,e4 as F,e5 as Y,e6 as J,W as K,e7 as Z}from"./session-DBfKj9O9.js";import"./three-renderer-DV8r6ogm.js";import{dd as ee,cF as P,d1 as te,aL as se,ad as re,L as ie,I,H as E,U as ae,b as U,f as oe,v as L,l as k,M as Q,z as ne,cT as le,i as B,N as he,S as ue,bR as de,t as ce,s as ge,d3 as pe,dp as me,b_ as fe,a as ve}from"./three.core-DvL5gYHw.js";import{c as xe}from"./index-FNm0o94i.js";import{b as be}from"./storm-cloud-DYGquvdh.js";import{q as we}from"./settings-Bhg-HPKw.js";const ye={plaster:{color:15718836,repeat:.54,texture:.15},roof:{color:13132860,repeat:.55,texture:.48},stone:{color:12099982,repeat:.37,texture:.34},wood:{color:10182720,repeat:.51,texture:.28},foliage:{color:5399363,repeat:.63,texture:.26},glass:{color:4615814,repeat:.7,texture:.1}},Se=`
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
`,Pe=`
  vec3 axis = abs(inverseTransformDirection(normal, viewMatrix));
  axis *= axis;
  axis *= axis;
  axis /= dot(axis, vec3(1.0));
  vec3 p = vSurfaceWorld * surfaceRepeat;
  float brush = dot(axis, vec3(
    texture2D(surfaceTile, p.zy).r, texture2D(surfaceTile, p.xz).r, texture2D(surfaceTile, p.xy).r));
  diffuseColor.rgb *= 1.0 + (brush - 0.65) * surfaceStrength;
`;function q({flatShading:d=!1,textureScale:e=1,...t}={},a){const i=a&&ye[a],s=new ee({color:i?i.color:16777215,...t});Object.assign(s,{flatShading:d});const r=a&&i?{surfaceTile:{value:Me(a)},surfaceRepeat:{value:i.repeat*e},surfaceStrength:{value:i.texture}}:void 0;return s.customProgramCacheKey=()=>r?"gull:toon-surface":"gull:toon",s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <gradientmap_pars_fragment>",Se),r&&Object.assign(o.uniforms,r),o.vertexShader=`varying vec3 vSurfaceWorld;
${o.vertexShader}`.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Te}`),o.fragmentShader=`varying vec3 vSurfaceWorld;
      ${r?"uniform sampler2D surfaceTile; uniform float surfaceRepeat, surfaceStrength;":""}
      ${o.fragmentShader}`,r&&(o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${Pe}`))},s}function qe(d,e={}){return q({vertexColors:!0,...e},d)}const G=new Map;function Me(d){const e=G.get(d);if(e)return e;const t=d==="stone"?128:64,a=new Uint8Array(t*t),i=r=>r-Math.floor(r);for(let r=0;r<t;r++)for(let o=0;o<t;o++){const h=o/t,c=r/t,n=h*Math.PI*2,g=c*Math.PI*2,p=.58+.14*Math.sin(3*n+Math.sin(2*g))+.09*Math.cos(3*g-n),x=.1*i(Math.sin(o*127.1+r*311.7)*43758.5453),b=Math.floor(c*4),w=i(c*4),m=i(h*4+b%2*.5),D=w>.1&&m>.075?.15:-.25,u=w>.068&&m>.059?.18+.06*Math.cos(g+n*4):-.34,l={plaster:p,roof:p+D+.11*Math.sin(m*Math.PI),stone:p+u,wood:p+.17*Math.cos(n*6+Math.sin(g)*.4)-.25*+(i(h*4)<.08),foliage:p+.14*Math.cos(n*6+g*5),glass:.69+.22*Math.cos(n-g)}[d];a[r*t+o]=Math.round(P.clamp(l+x,0,1)*255)}const s=new te(a,t,t,se);return s.wrapS=s.wrapT=re,s.generateMipmaps=!0,s.minFilter=ie,s.magFilter=I,s.needsUpdate=!0,G.set(d,s),s}const f=16;function _e(d){const{saturation:e,shadow:t,light:a}=A[d].grade,i=new Uint8Array(f**3*4);let s=0;for(let o=0;o<f;o++)for(let h=0;h<f;h++)for(let c=0;c<f;c++){const n=[c,h,o].map(x=>x/(f-1)),g=n[0]*.2126+n[1]*.7152+n[2]*.0722,p=P.smoothstep(g,.05,.85);for(const[x,b]of n.entries()){const w=P.lerp(g,b,e),m=P.lerp(t[x],a[x],p);i[s++]=Math.round(255*P.clamp(w*m,0,1))}i[s++]=255}const r=new fe(i,f,f,f);return r.minFilter=r.magFilter=I,r.needsUpdate=!0,r}const De=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,ze=`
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
`,We=`
#include <tonemapping_pars_fragment>
uniform sampler2D source, bright, sceneDepth;
uniform highp sampler3D grade, nextGrade;
uniform mat4 inverseProjection, cameraWorld;
uniform float visibilityScale, bloomAmount, gradeAmount, gradeBlend, underwaterDepth, underwaterTime, waterLevel, seaWater;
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
`;class Ee{constructor(e,t,a,i=!1){this.renderer=e,this.quality=t,this.gl=e.getContext(),this.timer=i?this.gl.getExtension("EXT_disjoint_timer_query_webgl2"):null;const s=this.gl.getExtension("EXT_color_buffer_float")?E:ae;this.hdr=new U(1,1,{type:s,colorSpace:oe,depthTexture:this.sceneDepth}),this.bright=new U(1,1,{type:s,depthBuffer:!1}),this.blur=new U(1,1,{type:s,depthBuffer:!1});const r={vertexShader:De,depthTest:!1,depthWrite:!1,toneMapped:!1};this.brightPass=new L({...r,fragmentShader:ze,uniforms:{source:{value:this.hdr.texture},pixel:{value:new k}}}),this.blurPass=new L({...r,fragmentShader:Ue,uniforms:{source:{value:this.bright.texture},pixel:{value:new k}}}),this.finishPass=new L({...r,fragmentShader:We,uniforms:{source:{value:this.hdr.texture},bright:{value:this.blur.texture},sceneDepth:{value:this.sceneDepth},inverseProjection:{value:new Q},cameraWorld:{value:new Q},toneMappingExposure:{value:1},grade:{value:null},nextGrade:{value:null},gradeAmount:{value:1},gradeBlend:{value:0},visibilityScale:{value:1},bloomAmount:{value:0},underwaterDepth:{value:0},underwaterTime:{value:0},waterLevel:{value:0},seaWater:{value:0}}});const o=new ne;o.setAttribute("position",new le([-1,-1,0,3,-1,0,-1,3,0],3)),this.triangle=new B(o,this.finishPass),this.triangle.frustumCulled=!1,this.screen.add(this.triangle),e.info.autoReset=!1,e.toneMapping=he,e.outputColorSpace=ue,e.shadowMap.type=de,this.setTime(a),this.setQuality(t)}renderer;hdr;sceneDepth=new ce(1,1,ge);graded=new U(1,1,{depthBuffer:!1});bright;blur;screen=new pe;screenCamera=new me;triangle;brightPass;blurPass;finishPass;grades=new Map;gl;timer;queries=[];gpuSamples=[];fullSize={width:1,height:1,brightWidth:1,brightHeight:1};quality;tier;setTime(e){this.blendTimes(e,e,0),this.resetTiming()}blendTimes(e,t,a,i=1){const s=this.finishPass.uniforms;s.grade.value=this.getGrade(e),s.nextGrade.value=this.getGrade(t),s.gradeBlend.value=a,s.toneMappingExposure.value=P.lerp(A[e].exposure,A[t].exposure,a)*i}getGrade(e){let t=this.grades.get(e);return t||(t=_e(e),this.grades.set(e,t)),t}setGrade(e){this.finishPass.uniforms.gradeAmount.value=Number(e)}setUnderwater(e,t=0,a=0,i=!1,s,r=1){this.finishPass.uniforms.visibilityScale.value=r;const o=Math.max(0,Math.min(24,e));if(this.finishPass.uniforms.underwaterDepth.value=o,this.tier&&!this.tier.grade&&!this.tier.bloom&&!this.tier.lensPasses){const{width:h,height:c,brightWidth:n,brightHeight:g}=o>0?this.fullSize:{width:1,height:1,brightWidth:1,brightHeight:1};(this.hdr.width!==h||this.hdr.height!==c)&&(this.hdr.setSize(h,c),this.bright.setSize(n,g),this.blur.setSize(n,g),this.brightPass.uniforms.pixel.value.set(1/h,1/c),this.blurPass.uniforms.pixel.value.set(1/n,1/g))}this.finishPass.uniforms.underwaterTime.value=t,this.finishPass.uniforms.waterLevel.value=a,this.finishPass.uniforms.seaWater.value=Number(i),s&&(s.updateMatrixWorld(),this.finishPass.uniforms.inverseProjection.value.copy(s.projectionMatrixInverse),this.finishPass.uniforms.cameraWorld.value.copy(s.matrixWorld))}renderTargetSize(){return{width:this.hdr.width,height:this.hdr.height}}setQuality(e){this.quality=e,this.tier=void 0;const t=F[e];this.renderer.shadowMap.enabled=t.shadowSize>0,this.finishPass.uniforms.bloomAmount.value=this.hdr.texture.type===E?t.bloom:0,this.resetTiming()}setTier(e){if(this.tier=e,this.renderer.shadowMap.enabled=e.shadowSize>0,this.setGrade(e.grade),this.finishPass.uniforms.bloomAmount.value=this.hdr.texture.type===E?e.bloom:0,!e.grade&&!e.bloom&&!e.lensPasses)for(const t of[this.hdr,this.graded,this.bright,this.blur])t.setSize(1,1);this.resetTiming()}resize(e,t,a){const i=F[this.quality],s=this.tier?a:Math.min(a,i.pixelRatio,Math.sqrt(i.maxPixels/(e*t))),r=Math.max(1,Math.floor(e*s)),o=Math.max(1,Math.floor(t*s)),h=Math.max(1,r>>2),c=Math.max(1,o>>2);this.fullSize={width:r,height:o,brightWidth:h,brightHeight:c},this.renderer.setPixelRatio(1),this.renderer.setSize(r,o,!1),!(this.tier&&!this.tier.grade&&!this.tier.bloom&&!this.tier.lensPasses)&&(this.hdr.setSize(r,o),this.bright.setSize(h,c),this.blur.setSize(h,c),this.brightPass.uniforms.pixel.value.set(1/r,1/o),this.blurPass.uniforms.pixel.value.set(1/h,1/c),this.resetTiming())}render(e,t){this.renderSource(()=>this.renderer.render(e,t))}shaderCompileSteps(){return this.tier&&!this.tier.grade&&!this.tier.bloom&&!this.tier.lensPasses?[]:[[this.brightPass,this.bright],[this.blurPass,this.blur],[this.finishPass,this.graded],[this.finishPass,null]].map(([t,a])=>()=>{const i=this.triangle.material,s=this.renderer.getRenderTarget();this.triangle.material=t,this.renderer.setRenderTarget(a);try{this.renderer.compile(this.screen,this.screenCamera)}finally{this.triangle.material=i,this.renderer.setRenderTarget(s)}})}renderSource(e,t){const a=this.finishPass.uniforms.underwaterDepth.value>0;if(this.tier&&!this.tier.grade&&!this.tier.bloom&&!t&&!a){this.renderer.info.reset(),this.renderer.setRenderTarget(null),e();return}const i=this.gl,s=this.timer;let r=null;if(s){for(i.getParameter(s.GPU_DISJOINT_EXT)&&this.resetTiming();this.queries.length&&i.getQueryParameter(this.queries[0],i.QUERY_RESULT_AVAILABLE);){const h=this.queries.shift();this.gpuSamples.push(i.getQueryParameter(h,i.QUERY_RESULT)/1e6),i.deleteQuery(h),this.gpuSamples.length>7200&&this.gpuSamples.shift()}this.queries.length<8&&!i.getQuery(s.TIME_ELAPSED_EXT,i.CURRENT_QUERY)&&(r=i.createQuery())}let o=!1;try{this.renderer.info.reset(),this.renderer.setRenderTarget(this.hdr),e(),s&&r&&(i.beginQuery(s.TIME_ELAPSED_EXT,r),o=!0),this.finishPass.uniforms.bloomAmount.value>0&&(this.triangle.material=this.brightPass,this.renderer.setRenderTarget(this.bright),this.renderer.render(this.screen,this.screenCamera),this.triangle.material=this.blurPass,this.renderer.setRenderTarget(this.blur),this.renderer.render(this.screen,this.screenCamera)),this.triangle.material=this.finishPass,t&&this.graded.setSize(this.hdr.width,this.hdr.height),this.renderer.setRenderTarget(t?this.graded:null),this.renderer.render(this.screen,this.screenCamera)}finally{s&&r&&o?(i.endQuery(s.TIME_ELAPSED_EXT),this.queries.push(r)):r&&i.deleteQuery(r)}t&&(this.renderer.setRenderTarget(null),t({colour:this.graded.texture,depth:this.sceneDepth,width:this.hdr.width,height:this.hdr.height,linear:!0}))}resetTiming(){for(const e of this.queries)this.gl.deleteQuery(e);this.queries.length=this.gpuSamples.length=0}dispose(){this.resetTiming(),this.hdr.dispose(),this.graded.dispose(),this.bright.dispose(),this.blur.dispose(),this.triangle.geometry.dispose(),this.brightPass.dispose(),this.blurPass.dispose(),this.finishPass.dispose();for(const e of this.grades.values())e.dispose();this.grades.clear()}stats(){const e=[...this.gpuSamples].sort((t,a)=>t-a);return{resolution:`${this.hdr.width}x${this.hdr.height}`,underwaterDepth:this.finishPass.uniforms.underwaterDepth.value,waterLevel:this.finishPass.uniforms.waterLevel.value,drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,gpuTimerAvailable:!!this.timer,gpuSamples:e.length,gpuMedianMs:e[Math.ceil(e.length/2)-1]??null,gpuP95Ms:e[Math.ceil(e.length*.95)-1]??null}}}class Le{lighting;post;constructor(e,t,a="medium",i="golden",s=!1){this.lighting=new Y(e,a,i),this.post=new Ee(t,a,i,s)}setTime(e){this.lighting.setTime(e),this.post.setTime(e)}setQuality(e){this.lighting.setQuality(e),this.post.setQuality(e)}resize(e,t,a){this.post.resize(e,t,a)}dispose(){this.post.dispose(),this.lighting.sun.shadow.dispose(),this.lighting.sun.removeFromParent(),this.lighting.sun.target.removeFromParent(),this.lighting.fill.removeFromParent()}updateEnvironment(e,t,a,i,s){const r=J(this.lighting,e,t,a,i,s);r&&this.post.blendTimes(r.from,r.to,r.weight,1-(1-r.visibility)*.12)}}const Ae={create(d,{scene:e,manifests:t,fallbackLights:a,gull:i,tintHorizon:s,invalidate:r}){const o=e.fog,h=new URLSearchParams(location.search),c=h.has("lens-perf"),n=new Le(e,d,"medium","golden",c);let g=we.high;const p=xe(d,()=>r?.(),h),x=t.map(({id:u,origin:l,farProxy:y})=>({id:u,origin:l,radius:y.radius})),b=new ve;let w,m;a.visible=!1,i.traverse(u=>{u instanceof B&&(u.castShadow=!0)});const D=(u,l,y)=>{const{x:M,z:_}=l.position,v=t.find(({id:C,origin:S,bounds:T,farProxy:O})=>M>=S.x+T.min.x&&M<=S.x+T.max.x&&_>=S.z+T.min.z&&_<=S.z+T.max.z&&(C==="home-lookkit"||Math.hypot(M-S.x,_-S.z)<=O.radius));p.setPlace(v&&{island:v.id,...v.id==="home-lookkit"&&v.districtAt?.(M-v.origin.x,_-v.origin.z)&&{district:v.districtAt(M-v.origin.x,_-v.origin.z)}});const R=be.get(e);let z=R?.field;z||((!m||w!==l.seed||l.seconds<m.clock.elapsedSeconds)&&(m=new K(l.seed,x),w=l.seed),m.clock.advance(l.seconds-m.clock.elapsedSeconds),Math.abs(m.clock.clockAt().hour-l.hour)>1e-4&&m.clock.setHour(l.hour),z=m);const{x:N,y:j,z:$}=u.position;n.updateEnvironment(l.hour,l.seconds,z.weatherAt(N,-$,R?.time??l.seconds),z.clock.tuning.baseFogDensity,j);const W=l.water?.level??0,H=l.water?.type??"sea",X=u.position.y<W-.25?W-u.position.y:0;n.post.setUnderwater(X,l.seconds,W,H==="sea",u,Z().eyes==="deep_dive"?3:1),s(n.lighting.fog.color),b.copy(i.position),b.y=Math.max(0,b.y-15),n.lighting.focus(b),p.render(e,u,{render:(C,S,T)=>n.post.renderSource(y,T)})};return{controls:p,terrainMaterial:u=>q(u),resize(u,l,y){n.resize(Math.max(1,u),Math.max(1,l),y)},setQuality(u){g=u,n.lighting.setQuality(g),n.post.setTier(g),p.setStyledLenses(g.lensPasses)},shaderCompileSteps:()=>n.post.shaderCompileSteps(),renderTargetSize:()=>n.post.renderTargetSize(),perf:()=>({lookPost:n.post.stats(),lens:p.stats()}),render(u,l,y){D(l,y,()=>d.render(u,l))},renderSource:D,dispose(){p.dispose(),n.dispose(),e.fog=o,a.visible=!0}}},async preview(d,e){const{loadCorner:t,createLookProof:a}=await V(async()=>{const{loadCorner:s,createLookProof:r}=await import("./look-proof-D4vX0Y-b.js");return{loadCorner:s,createLookProof:r}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]),import.meta.url),i=await t();return{create:(s,r)=>a(s,i,d,e?.id,r.invalidate)}}},Ne=Object.freeze(Object.defineProperty({__proto__:null,lens:Ae},Symbol.toStringTag,{value:"Module"}));export{Le as L,qe as a,q as c,Ne as i};
