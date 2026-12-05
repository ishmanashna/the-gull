import{q as gt,p as Z,a as yt,m as Q,S as L,W as wt,r as zt,t as bt,v as tt,w as Mt}from"./session-Cr-9mNf0.js";import{W as At}from"./wind-batch-BO0Cj2BV.js";import{am as N,d5 as kt,al as K,bL as lt,bt as Ft,an as V,a as S,g as T,V as ct,ak as Y,cv as St,cz as dt,D as J,av as ft,cA as $,C as Rt,cX as et,P as Wt}from"./three.core-DSvoxMT2.js";import{c as G,d as st}from"./storm-cloud-BthPacAZ.js";import{a as Ct,S as U}from"./storm-shade-qfqqFiqj.js";import"./three-renderer-BLoKYU91.js";import"./table-DHI8VQN9.js";import"./saves-DVCwV3p0.js";import"./index-DtnF2qD9.js";import"./settings-Bc4OUwkj.js";import"./credits-page-DA7HsJku.js";import"./modules-CEtJ1ko1.js";const q=9,D=7,Lt={x:0,y:0,z:0};function it(c,t,s,e){const i=s+e*5.3;return{x:c.x+Math.cos(i)*t+e*2.5,y:c.y+(e-.42)*c.verticalRange*1.55,z:c.z+Math.sin(i)*t}}class $t{batch=new At(q*D*2,[.34,.94,.85]);route;drafts=[];constructor(t){t.add(this.batch.mesh)}update(t,s,e){if(t!==this.route&&(this.route=t,this.drafts=t?gt(t):[]),!s){this.batch.flush();return}for(const i of this.drafts){const r=s.weather.weatherAt(i.x,i.z,e);if(r.stormFrontId===i.frontId)for(let o=0;o<q;o++){const h=(e*.25+o/q)%1,f=i.radius*(.26+o%3*.08),n=o*2.4,a=Math.sin(h*Math.PI)*r.stormIntensity;let u=it(i,f,n,h-.23);for(let l=0;l<D;l++){const x=l/D,p=(l+1)/D,v=it(i,f,n,h-.23*(1-p));this.batch.stroke(u,v,Lt,.2+.06*x,Math.sin(x*Math.PI)*a,Math.sin(p*Math.PI)*a,.2+.06*p),u=v}}}this.batch.flush()}dispose(){this.batch.dispose()}}const ot="weather.thunder",Ot=343,pt=13,ut=9;function b(c){let t=2166136261;for(let s=0;s<c.length;s++)t=Math.imul(t^c.charCodeAt(s),16777619);return t^=t>>>16,t=Math.imul(t,2146121005),((t^t>>>15)>>>0)/4294967296}function Pt(c,t){return c.startsAt+pt+t*ut+3*b(`${c.id}:${t}:time`)}function at(c,t){return Math.floor((t-c.startsAt-pt)/ut)}function It(c){const t=c>=0?Math.max(0,1-c/.16):0,s=Math.max(0,1-Math.abs(c-4.05)/.11);return Math.max(t,.84*s)}function Tt(c,t,s,e,i){const r=c.frontsAt(e).find(p=>p.id===t);if(!r||r.strength<.48)return;const o=`${t}:${s}`,h=(b(`${o}:side`)-.5)*r.precipitationHalfWidth*.8,f=(b(`${o}:along`)-.5)*r.precipitationHalfLength,{heading:n,precipitationCenter:a}=r,u=a.x+n.x*f-n.z*h,l=a.z+n.z*f+n.x*h,x=i(u,l);if(!(x>=r.baseHeight-20))return{id:o,frontId:t,at:e,origin:{x:u-n.x*32,y:r.baseHeight+r.depth*.12,z:l-n.z*32},impact:{x:u,y:x,z:l}}}function _t(c){return c<0||c>=.38?0:Math.max(Math.exp(-c*21),.65*Math.max(0,1-Math.abs(c-.13)*23))}class Ht{position=new N(new Float32Array(648*3),3).setUsage(kt);geometry=new K;material=new lt({color:15854079,transparent:!0,depthWrite:!1,blending:Ft,toneMapped:!1});mesh=new V(this.geometry,this.material);id;constructor(){this.geometry.setAttribute("position",this.position),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.visible=!1}update(t,s){if(this.mesh.visible=!!t&&s>.04,!t||!this.mesh.visible)return;this.material.opacity=Math.min(1,s*1.65);const e=`${t.id}:${t.origin.x},${t.origin.z},${t.impact.y}`;e!==this.id&&(this.id=e,this.writeMesh(t))}writeMesh({id:t,origin:s,impact:e}){const i=new S(s.x,s.y,-s.z),r=new S(e.x,e.y,-e.z),o=[i];for(let a=1;a<15;a++){const u=i.clone().lerp(r,a/15),l=Math.min(54,(i.y-r.y)*.22)*Math.sin(a/15*Math.PI);u.x+=(.5*Math.sin(a*.63)+b(`${t}:x:${a}`)-.5)*l,u.z+=(.46*Math.sin(a*.73+1.2)+b(`${t}:z:${a}`)-.5)*l,o.push(u)}o.push(r);let h=0;const f=(a,u,l,x)=>{const p=u.clone().sub(a).normalize(),v=p.clone().cross(new S(1,0,0)).normalize(),m=v.clone().cross(p),g=[v,v.clone().multiplyScalar(-.5).addScaledVector(m,.866),v.clone().multiplyScalar(-.5).addScaledVector(m,-.866)],d=(y,w,z)=>{this.position.setXYZ(h++,y.x+w.x*z,y.y+w.y*z,y.z+w.z*z)};for(let y=0;y<3;y++){const w=g[y],z=g[(y+1)%3];d(a,w,l),d(u,w,x),d(a,z,l),d(a,z,l),d(u,w,x),d(u,z,x)}};for(let a=0;a<15;a++)f(o[a],o[a+1],1.79-a*.077,1.713-a*.077);const n=b(`${t}:bearing`)*Math.PI*2;for(const[a,u]of[[3,0],[5,2.1],[9,4.2]]){let l=o[a];const x=n+u;for(let p=0;p<5;p++){const v=9+b(`${t}:branch:${a}:${p}`)*12,m=x+(b(`${t}:fork:${a}:${p}`)-.5)*1.2,g=Math.min(5+b(`${t}:drop:${a}:${p}`)*16,l.y-r.y-2);if(g<=0)break;const d=l.clone().add(new S(Math.cos(m)*v,-g,Math.sin(m)*v));f(l,d,1.02-p*.18,.84-p*.18),l=d}}this.geometry.setDrawRange(0,h),this.position.needsUpdate=!0}}const Et=[0,1].map(c=>{const t=new ft(2,1,42,12);return t.setAttribute("shaftLayer",new N(new Float32Array(t.attributes.position.count).fill(c),1)),t});class mt{group=new dt;center=new S;axes=new ct;wind=new T;material=new Y({side:J,forceSinglePass:!0,transparent:!0,depthWrite:!1,uniforms:{core:{value:this.center},axes:{value:this.axes},wind:{value:this.wind},rates:{value:new T}},vertexShader:`
      uniform vec3 core;
      uniform vec4 axes;
      uniform vec2 wind;
      uniform vec2 rates;
      attribute float shaftLayer;
      varying vec4 rainColor;
      float shaft(float x, float center, float width) {
        float d = abs(x - center) / width;
        return 1.0 - smoothstep(0.06, 1.0, d);
      }
      void main() {
        vec2 sheet = vec2(position.x, uv.y);
        vec3 world = (modelMatrix * vec4(position, 1.0)).xyz;
        vec2 fall = wind * pow(1.0 - sheet.y, 1.20) * (0.79 + 0.20 * rates.y);
        world.xz += fall;
        world.y += sheet.y * core.z * sin(world.x * 0.012 + world.z * 0.020) * 0.025;
        vec2 d = world.xz - core.xy - fall * 0.43;
        vec2 ellipse = vec2(dot(d, axes.xy) * axes.z, dot(d, vec2(-axes.y, axes.x)) * axes.w);
        float footprint = 1.0 - smoothstep(0.13, 1.0, dot(ellipse, ellipse));
        float spread = 1.0 + 0.33 * (1.0 - sheet.y);
        float x = (sheet.x + 0.055 * sin(sheet.y * 6.5 + shaftLayer * 2.0)) / spread;
        float rolls = shaft(x, -0.53 + shaftLayer * 0.31, 0.32) * (0.46 + shaftLayer * 0.25)
          + shaft(x, -0.03 + shaftLayer * 0.25, 0.34 - shaftLayer * 0.13) * (0.94 - shaftLayer * 0.45)
          + shaft(x, 0.43 + shaftLayer * 0.18, 0.36) * (0.62 - shaftLayer * 0.23);
        float fibers = 0.86 + 0.14 * sin(48.0 * x + 1.8 * sin(11.0 * x + shaftLayer * 3.9));
        float top = 1.0 - smoothstep(0.86 + 0.11 * rolls, 1.0, sheet.y);
        vec3 eye = cameraPosition - world;
        float distanceToEye = length(eye);
        float distant = smoothstep(190.0, 560.0, distanceToEye);
        float floorFade = smoothstep(0.0, mix(0.24, 0.075, distant), sheet.y);
        float edge = 1.0 - smoothstep(0.72, 1.0, abs(sheet.x));
        float density = mix(0.11, 0.99, min(1.0, rolls)) * fibers * floorFade * top;
        vec3 sheetNormal = normalize(mat3(modelMatrix) * vec3(0.0, 0.0, 1.0));
        float distanceFade = smoothstep(40.0, 385.0, distanceToEye);
        float grazingFade = smoothstep(0.055, 0.21, abs(dot(sheetNormal, normalize(eye))));
        float opacity = min(0.92, rates.x * 1.45) * footprint * edge * distanceFade * grazingFade;
        float spray = smoothstep(0.015, 0.075, sheet.y) * (1.0 - smoothstep(0.075, 0.21, sheet.y));
        vec2 precipitation = opacity * vec2(density * 0.73, spray * distant * (0.10 + 0.47 * rolls));
        vec3 rain = mix(vec3(0.115, 0.143, 0.171), vec3(0.43, 0.49, 0.58), rates.y);
        vec3 mist = vec3(0.20, 0.24, 0.29);
        float alpha = precipitation.x + precipitation.y;
        vec3 color = (rain * precipitation.x + mist * precipitation.y) / max(alpha, 0.001);
        rainColor = vec4(color, alpha);
        gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
      }
    `,fragmentShader:`
      varying vec4 rainColor;
      void main() {
        if (rainColor.a < 0.008) discard;
        gl_FragColor = rainColor;
        #include <colorspace_fragment>
      }
    `});sheets=Et.map(t=>new V(t,this.material));constructor(){this.group.add(...this.sheets),this.sheets.forEach(t=>{t.frustumCulled=!1,t.renderOrder=-3})}update(t,s,e,i){const{center:r,heading:o,halfWidth:h,halfLength:f,base:n}=t;if(this.group.visible=s>.01,!this.group.visible)return;this.center.set(r.x,-r.z,n),this.axes.set(o.x,-o.z,1/f,1/h);const a=i(r.x,n*.48,r.z);this.wind.set(a.x,-a.z).multiplyScalar(Math.min(42,n/9)),this.material.uniforms.rates.value.set(s,e);for(const[u,l]of this.sheets.entries()){const x=u===0?-1:1,p=x*f*.24,v=-x*h*.25;l.position.set(r.x+o.x*p-o.z*v,n*.56-5,-r.z-o.z*p-o.x*v),l.rotation.y=Math.atan2(o.x,-o.z)+x*.25,l.scale.set(h*(u===0?.82:.61),n*1.12+10,1)}}}const j=360,F=5,A=12;class Dt{listener=new S;floorOrigin=new T;floors=new Float32Array(F**2);core=new S;axes=new ct;geometry=new K;material=new Y({transparent:!0,depthWrite:!1,uniforms:{listener:{value:this.listener},time:{value:0},floorOrigin:{value:this.floorOrigin},floors:{value:this.floors},core:{value:this.core},axes:{value:this.axes},wind:{value:new T},rates:{value:new T}},vertexShader:`
      uniform vec3 listener;
      uniform float time;
      uniform vec2 floorOrigin;
      uniform float floors[${F**2}];
      uniform vec3 core;
      uniform vec4 axes;
      uniform vec2 wind;
      uniform vec2 rates;
      attribute vec2 drop;
      varying float opacity;
      varying float snow;
      float surfaceAt(vec2 point) {
        vec2 cell = clamp((point - floorOrigin) / ${A}.0, vec2(0.0), vec2(3.999));
        ivec2 index = ivec2(cell);
        int start = index.y * ${F} + index.x;
        vec2 uv = fract(cell);
        return mix(mix(floors[start], floors[start + 1], uv.x),
          mix(floors[start + ${F}], floors[start + ${F+1}], uv.x), uv.y);
      }
      void main() {
        snow = 1.0 - step(rates.y, drop.x);
        float speed = mix(8.5 + 4.5 * drop.y, 2.0 + 2.0 * drop.y, snow);
        float t = time - drop.x * 43.13;
        float tail = position.y;
        vec3 path = vec3(position.x * 44.0, drop.y * 34.0, position.z * 44.0);
        path.y -= t * speed;
        path.xz += t * wind * mix(1.0, 0.52, snow);
        path.x += sin(t * 2.5 + drop.x * 19.0) * snow * 0.65;
        vec3 tile = vec3(44.0, 34.0, 44.0);
        vec3 offset = mod(path - listener + tile * 0.5, tile) - tile * 0.5;
        vec3 point = listener + offset;
        vec2 delta = point.xz - core.xy;
        vec2 ellipse = vec2(dot(delta, axes.xy) * axes.z, dot(delta, vec2(-axes.y, axes.x)) * axes.w);
        float footprint = 1.0 - smoothstep(0.10, 1.0, dot(ellipse, ellipse));
        float bottom = surfaceAt(point.xz);
        float cutoff = step(bottom, point.y) * (1.0 - step(core.z, point.y));
        opacity = cutoff * rates.x * mix(1.0, footprint, step(0.00001, axes.z));
        opacity *= (1.0 - smoothstep(13.0, 20.0, length(offset.xz)))
          * (1.0 - smoothstep(12.0, 16.0, abs(offset.y)));
        opacity *= smoothstep(2.0, 7.0, length(point - cameraPosition)) * mix(1.0, 0.19, tail);
        float streakLength = tail * mix(0.72 + drop.y * 1.30, 0.24 + drop.y * 0.19, snow);
        point.xz -= wind / speed * streakLength * mix(1.0, 0.52, snow);
        point.y += streakLength;
        gl_Position = projectionMatrix * viewMatrix * vec4(point, 1.0);
      }
    `,fragmentShader:`
      varying float opacity;
      varying float snow;
      void main() {
        gl_FragColor = vec4(mix(vec3(0.48, 0.55, 0.68), vec3(0.92, 0.94, 1.0), snow), opacity);
        #include <colorspace_fragment>
      }
    `});mesh=new St(this.geometry,this.material);sampledAt=-1/0;floorRefresh;nextFloors=new Float32Array(F**2);constructor(){const t=new Float32Array(j*6),s=new Float32Array(j*4);for(let e=0;e<j;e++){const i=b(`drop-x:${e}`),r=b(`drop-z:${e}`),o=b(`drop-phase:${e}`),h=b(`drop-size:${e}`);t.set([i,0,r,i,1,r],e*6),s.set([o,h,o,h],e*4)}this.geometry.setAttribute("position",new N(t,3)),this.geometry.setAttribute("drop",new N(s,2)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7}update(t,s,e,i,r,o,h=1/0){if(this.mesh.visible=s.rainRate+s.snowRate>2&&t.y<(e?.base??1300),!this.mesh.visible){this.floorRefresh=void 0;return}const{x:f,y:n,z:a}=t;this.listener.set(f,n,-a),e?(this.core.set(e.center.x,-e.center.z,e.base),this.axes.set(e.heading.x,-e.heading.z,1/e.halfLength,1/e.halfWidth)):(this.core.z=1300,this.axes.set(0,0,0,0));const u=Math.floor(f/A)*A-2*A,l=Math.floor(-a/A)*A-2*A;if(this.floorRefresh&&i<this.floorRefresh.time&&(this.floorRefresh=void 0),i<this.sampledAt||i-this.sampledAt>.25||u!==this.floorOrigin.x||l!==this.floorOrigin.y){const m=this.floorRefresh??={x:u,z:l,time:i,next:0};for(;m.next<this.nextFloors.length&&performance.now()<h;){const g=m.next%F,d=Math.floor(m.next/F);this.nextFloors[m.next++]=o(m.x+g*A,-m.z-d*A)}m.next===this.nextFloors.length&&(this.sampledAt=m.time,this.floorOrigin.set(m.x,m.z),this.floors.set(this.nextFloors),this.floorRefresh=void 0)}const x=r(f,n,a);this.material.uniforms.time.value=i,this.material.uniforms.wind.value.set(x.x,-x.z);const p=s.rainRate,v=s.snowRate;this.material.uniforms.rates.value.set(Math.min(.56,.38*p/175+.49*v/55),v/(p+v))}}const Ut=yt.islands.find(c=>c.id==="voxel-iceberg"),Nt=()=>Array.from({length:U},()=>new mt);class Vt extends V{constructor(t){super(new ft(2,1),new Y({transparent:!0,depthWrite:!1,side:J,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uOpacity:{value:0},uSeed:{value:t}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        uniform float uTime, uOpacity, uSeed;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p) {
          vec2 cell = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(cell), hash(cell + vec2(1.0, 0.0)), f.x),
            mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0)), f.x), f.y);
        }
        void main() {
          vec2 drift = vUv + vec2(uSeed * 0.19, -uTime * 0.035);
          float broad = noise(drift * vec2(5.0, 1.8));
          float fine = noise(drift * vec2(13.0, 5.2) + 7.3);
          float folds = smoothstep(0.27, 0.82, broad * 0.72 + fine * 0.28);
          float edges = smoothstep(0.0, 0.13, vUv.x) * (1.0 - smoothstep(0.87, 1.0, vUv.x));
          float top = smoothstep(0.0, 0.055, 1.0 - vUv.y);
          float bottom = 0.82 + 0.18 * smoothstep(0.0, 0.06, vUv.y);
          float alpha = uOpacity * (0.36 + 0.48 * folds) * edges * top * bottom;
          vec3 color = mix(vec3(0.20, 0.24, 0.30), vec3(0.085, 0.11, 0.15), folds);
          gl_FragColor = vec4(color, alpha);
          #include <colorspace_fragment>
        }
      `})),this.frustumCulled=!1,this.renderOrder=5}prepare(t,s,e,i,r,o){this.position.copy(e),this.rotation.y=i,this.scale.set(r,o,1),this.material.uniforms.uTime.value=t,this.material.uniforms.uOpacity.value=s,this.visible=s>.01}}function Bt(){const t=[0,.34,.72,1],s=[],e=[],i=[],r=["#3a4250","#424c5b","#606b79","#7d8794"].map(h=>new Rt(h));for(let h=0;h<t.length;h++)for(let f=0;f<=80;f++){const n=f/80*2-1,a=Math.max(0,Math.min(1,(Math.abs(n)-.72)/.28)),u=1-a*a*(3-2*a),l=.92+.07*Math.sin(n*6.2+.4)+.025*Math.sin(n*14.1-.7);s.push(n,(h===t.length-1?l:t[h])*u,0);const x=r[h];if(e.push(x.r,x.g,x.b),h<t.length-1&&f<80){const p=h*81+f,v=p+80+1;i.push(p,v,p+1,p+1,v,v+1)}}const o=new K;return o.setAttribute("position",new et(s,3)),o.setAttribute("color",new et(e,3)),o.setIndex(i),o.computeVertexNormals(),o}function nt(c){return{center:c.precipitationCenter,heading:c.heading,halfWidth:c.precipitationHalfWidth,halfLength:c.precipitationHalfLength,base:c.baseHeight}}class Gt{group=new dt;shade=new Ct;layers=Nt();bankMaterial=new lt({vertexColors:!0,side:J,depthWrite:!0,toneMapped:!1,fog:!1});banks=Array.from({length:U},()=>new V(Bt(),this.bankMaterial));distantCurtains=Array.from({length:U},()=>Array.from({length:5},(t,s)=>new Vt(s)));drops=new Dt;peaks=new mt;bolt=new Ht;frame;enabled=!0;metrics={fronts:0,nearPrecipitation:!1,rainRate:0,snowRate:0,lightning:!1,shade:1};constructor(){for(const t of this.layers)this.group.add(t.group);this.group.add(...this.banks,...this.distantCurtains.flat(),this.peaks.group,this.drops.mesh,this.bolt.mesh)}mount(t){const s=({child:e})=>this.shade.install(e);return this.shade.install(t),t.add(this.group),t.addEventListener("childadded",s),{update:({fixedView:e})=>{const i=this.frame;i&&this.update(t,i.run,i.listener,i.time,i.frontId,e||i.frontId?1/0:performance.now()+2)},dispose:()=>{t.removeEventListener("childadded",s),G.delete(t),this.group.removeFromParent()}}}prepare(t,s,e,i){this.frame={run:t,listener:s,time:e,frontId:i}}update(t,s,e,i,r,o){if(this.group.visible=this.enabled,!this.enabled){G.set(t,{field:s.field,time:i,observer:e,fronts:[],precipitation:!1,mist:st}),this.shade.update([],void 0,0);return}const h=s.field.frontsAt(i).filter(m=>r?m.id===r:C(m,e)<6500);h.sort((m,g)=>C(m,e)-C(g,e));const f=h.slice(0,U),n=s.flash,a=n?_t(i-n.at):0,u=f[0],l=u&&s.windAt(u.precipitationCenter.x,u.baseHeight*.48,u.precipitationCenter.z);this.bolt.update(n,a);for(const[m,g]of this.layers.entries()){const d=f[m];if(!d){g.group.visible=!1,this.banks[m].visible=!1;for(const M of this.distantCurtains[m])M.visible=!1;continue}const y=C(d,e)>1e3;this.banks[m].visible=!y,y||(this.banks[m].position.set(d.precipitationCenter.x,d.baseHeight,-d.precipitationCenter.z),this.banks[m].rotation.y=Math.atan2(-d.heading.x,d.heading.z),this.banks[m].scale.set(d.halfWidth*1.1,Math.max(1080,Math.min(1320,d.depth*3.1)),1));const w=Math.max(Z+2,Math.min(d.baseHeight*.52,e.y+75)),z=d.halfWidth*1.18,W=Math.atan2(-d.heading.x,d.heading.z);for(const[M,B]of this.distantCurtains[m].entries()){const E=(M-2)*z*.4,xt=Math.abs(M-2)/2,vt=new S(d.precipitationCenter.x-d.heading.z*E,w*.5,-(d.precipitationCenter.z+d.heading.x*E));B.prepare(i,y?d.strength*(.78+.18*(1-xt)):0,vt,W,z*.46,(w-Z)*1.35)}const O=nt(d),{x:R,z:_}=O.center,k=s.field.weatherAt(R,_,i),H=k.snowRate/Math.max(1,k.snowRate+k.rainRate);g.update(O,d.strength,H,s.windAt),y&&(g.group.visible=!1)}const x=s.field.weatherAt(e.x,e.z,i),p=h.find(({id:m})=>m===x.stormFrontId);let v=st;if(p&&x.stormIntensity>.12&&e.y<p.baseHeight){const m=$.smoothstep(x.stormIntensity,.12,.92)*.72*(1-$.smoothstep(e.y,p.baseHeight*.85,p.baseHeight)),{sunlight:g}=s.field.clock.clockAt(i),d=.22+.78*$.smoothstep(g,0,.73);v=[.098*d,.15*d,.215*d,m]}else{const m=f.find(g=>e.y<g.baseHeight&&C(g,e)<6200);if(m){const g=Math.max(0,C(m,e)),d=1-$.smoothstep(g,700,5200),{sunlight:y}=s.field.clock.clockAt(i),w=.22+.78*$.smoothstep(y,0,.73);v=[.19*w,.24*w,.3*w,d*m.strength*.46]}}this.shade.update(f,n,a,l,v,i),this.drops.update(e,x,p&&nt(p),i,s.windAt,s.floor,o),this.updatePeaks(s,e,i),G.set(t,{field:s.field,time:i,observer:e,fronts:f,precipitation:!!u||this.drops.mesh.visible||this.peaks.group.visible,mist:v,flash:s.cloudFlash}),this.metrics={fronts:f.length,nearPrecipitation:this.drops.mesh.visible,rainRate:x.rainRate,snowRate:x.snowRate,lightning:a>.04,shade:x.transmission}}updatePeaks(t,s,e){const{origin:i,radius:r}=Ut;if(this.peaks.group.visible=!1,Math.hypot(s.x-i.x,s.z-i.z)>2600)return;const o=t.field.weatherAt(i.x,i.z,e);if(o.snowRate<2||o.stormIntensity>.3)return;const h=Math.hypot(o.cloudWind.x,o.cloudWind.z),f=h>.001?{x:o.cloudWind.x/h,z:o.cloudWind.z/h}:{x:1,z:0};this.peaks.update({center:i,heading:f,halfWidth:r,halfLength:r*.8,base:560},Math.min(.62,o.snowRate/75),1,t.windAt)}}function C(c,t){return Math.hypot(c.center.x-t.x,c.center.z-t.z)-Math.max(c.halfLength,c.halfWidth)}class rt{constructor(t,s,e,i=t.weather){this.air=t,this.queries=s,this.field=i,this.lastTime=e}air;queries;field;flash;cloudFlash;heard=new Set;strikes=new Map;recentFronts=new Map;lastTime;floor=(t,s)=>Math.max(this.queries.waterAt(t,s).level,this.queries.groundAt(t,s)?.height??Z);windAt=(t,s,e)=>{const i=this.field.weatherAt(t,e,this.lastTime),{river:r}=this.air.airAt(t,s,e,this.lastTime),o=$.clamp((s-this.floor(t,e))/320,0,1);return{x:Q(i.surfaceWind.x,i.cloudWind.x,o)+r.x,z:Q(i.surfaceWind.z,i.cloudWind.z,o)+r.z}};update(t,s,e){const i=this.lastTime;this.lastTime=t,this.flash=void 0,this.cloudFlash=void 0;for(const r of this.field.frontsAt(t))this.recentFronts.set(r.id,r);for(const[r,o]of this.recentFronts){if(t-o.startsAt-o.durationSeconds>13){this.recentFronts.delete(r);continue}const h=Math.max(0,at(o,t-13)-1),f=at(o,t);for(let n=h;n<=f;n++){const a=Pt(o,n);if(a>t||t-a>13)continue;const u=`${o.id}:${n}:${a}`;this.strikes.has(u)||this.strikes.set(u,Tt(this.field,o.id,n,a,this.floor));const l=this.strikes.get(u);if(!l)continue;const x=t-a;x<.38&&(!this.flash||this.flash.at<a)&&(this.flash=l);const p=It(x);if(p>(this.cloudFlash?.power??0)){const{x:w,y:z,z:W}=l.origin;this.cloudFlash={position:{x:w,y:z+(x>1?160:25),z:W},power:p}}if(!e)continue;i<a&&e("weather.lightning",l);const{x:v,y:m,z:g}=l.impact,d=Math.hypot(s.x-v,s.y-m,s.z-g),y=a+d/Ot;d<=4200&&i<=y&&y<=t&&!this.heard.has(u)&&(this.heard.add(u),e(ot,{cue:ot,strikeId:l.id,position:l.impact,distance:d,at:y}))}}this.strikes.size>32&&this.strikes.delete(this.strikes.keys().next().value),this.heard.size>32&&this.heard.delete(this.heard.values().next().value)}}const X="storm-coming-harbour",P="storm-over-harbour",I="storm-under-bank",ht="storm-harbour-shot";class qt{constructor(t,s,e,i){this.visuals=t,this.sim=s,this.environment=e,this.solo=i}visuals;sim;environment;solo;run;weather;shot;tick(){const{tick:t,gull:s,screen:e}=this.sim.state,i=this.shot;if(i&&(this.solo||i.id===e)){this.sim.teleport(i.listener,i.heading,.22);return}this.currentWeather().update(t*L,s.position,(r,o)=>this.sim.fact(r,o))}draw(t,s){const{tick:e,screen:i,gull:r}=this.sim.state;if(this.solo&&!this.shot){const h=this.solo.shot===I?I:this.solo.shot===P?P:X;this.enter(h)}const o=this.shot;if(o&&(this.solo||i===o.id)&&t instanceof Wt){const{position:h,target:f,fov:n}=o.camera;t.position.set(h.x,h.y,-h.z),t.lookAt(f.x,f.y,-f.z),t.fov!==n&&(t.fov=n,t.updateProjectionMatrix());const a=this.solo&&!this.solo.shot?o.time+s:o.time,{weather:u}=o;u.update(a,o.listener),this.visuals.prepare(u,o.listener,a,ht);return}this.shot=void 0,this.visuals.prepare(this.currentWeather(),r.position,e*L)}enter(t){const s=t===I,e=t===P,{manifests:i}=this.environment,o=i.find(M=>M.id==="home-lookkit")??i.find(M=>M.id==="graybox-a");if(!o)return;const{origin:h,anchors:f}=o,n={x:h.x+f.entry.position.x,y:h.y,z:h.z+f.entry.position.z},a=s?.85:0,u=this.environment.airFor(this.sim.state),l=new wt(this.sim.state.seed,i.map(({id:M,origin:B,farProxy:E})=>({id:M,origin:B,radius:E.radius})),new zt);l.clock.setHour(13.2);const x=new rt(u,this.environment.queries,a,l),p=e?{x:n.x+20,y:n.y+82,z:n.z+116}:{x:n.x+20,y:n.y+60,z:n.z+116},v=e?{x:n.x-30,y:n.y+10,z:n.z-500}:{x:n.x-100,y:n.y+70,z:n.z-2800},m=Math.hypot(v.x-p.x,v.z-p.z),g={x:(v.x-p.x)/m,z:(v.z-p.z)/m},d=s?{x:n.x+225,z:n.z-1870}:e?{x:n.x,z:n.z-180}:{x:p.x+g.x*2800,z:p.z+g.z*2800},y=s?{x:-12,z:-15}:{x:-g.x*l.tuning.front.speed,z:-g.z*l.tuning.front.speed},w=s?100:10,z={id:ht,startsAt:a-w,durationSeconds:l.tuning.front.durationSeconds,velocity:y,origin:{x:d.x-w*y.x,z:d.z-w*y.z},halfLength:l.tuning.front.halfLength,halfWidth:l.tuning.front.halfWidth,baseHeight:l.tuning.front.baseHeight,depth:l.tuning.front.depth,intensity:1};x.field.scheduleFront(z);const W=this.currentWeather();W.field.scheduleFront(z),this.saveWeather(W);const O=s?{position:{x:d.x+55,y:77,z:d.z+55},target:{x:d.x-205,y:82,z:d.z-420},fov:60}:{position:p,target:v,fov:e?68:62},{position:R,target:_}=O,k=Math.atan2(_.x-R.x,_.z-R.z);this.sim.state.target=null;const H={x:R.x+12*Math.sin(k),y:R.y-1.7,z:R.z+12*Math.cos(k)};this.sim.teleport(H,k,.22),this.shot={id:t,camera:O,listener:H,heading:k,time:a,weather:x}}registerShots(t,s){t.screens.set(X,()=>{s(),this.enter(X)}),t.screens.set(P,()=>{s(),this.enter(P)}),t.screens.set(I,()=>{s(),this.enter(I)}),t.state.set("storm",()=>this.visuals.metrics),t.actions.set("set_storm_render",({enabled:e})=>(this.visuals.enabled=e!==!1,!0)),t.actions.set("schedule_storm",()=>{const e=this.sim.state.gull.heading,i=this.currentWeather(),r=i.field.scheduleLandfall({id:"storm-test-landfall",startsAt:this.sim.state.tick*L,target:this.sim.state.gull.position,heading:{x:-Math.sin(e),z:-Math.cos(e)}});return this.saveWeather(i),r})}saveWeather(t){const s=this.sim.state,e=bt(s),i=t.field.save();i.scheduledFronts=i.scheduledFronts.filter(r=>r.id!==e?.id),s.parts.stormWeather=i}currentWeather(){const t=this.sim.state,s=this.environment.airFor(t);return(this.run!==t||this.weather?.air!==s)&&(this.run=t,this.weather=new rt(s,this.environment.queries,t.tick*L),this.weather.update(t.tick*L,t.gull.position)),this.weather}}const ae={layer:"weather",companions:["clouds","sea"],create(c){const t=new Gt,s=t.mount(c);let e,i,r;return{connect({sim:o,registrations:h,preview:f,refresh:n,takeOff:a,setHour:u}){const l=tt(o.airAt);if(!l)return;i=o,e=new qt(t,o,l,f);const x=f?f.shot??"storm-coming-harbour":void 0;return x&&e.registerShots(h,()=>{u(13.2),a(),n()}),x},syncWorld(){e?.tick()},prepareObject:o=>t.shade.install(o),update(o){if(i){const{state:h}=i,f=Mt(h);f&&(r??=new $t(c));const n=f&&tt(i.airAt)?.airFor(h);r?.update(f,n,h.tick*L)}e?.draw(o.camera,o.seconds),s.update(o)},dispose(){r?.dispose(),s.dispose()}}}};export{ae as effect};
