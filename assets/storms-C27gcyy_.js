import{v as kt,t as ft,a as Rt,m as st,S as O,W as Wt,w as Ct,x as $t,y as ot,z as Lt}from"./session-DBfKj9O9.js";import{W as Pt}from"./wind-batch-NYaNeYji.js";import{G as B,db as Ot,z as J,j as pt,bz as It,i as V,a as P,l as D,V as ut,v as Q,cB as Tt,cd as mt,D as xt,aB as vt,cF as W,C as I,c9 as _t,cT as it,P as Et}from"./three.core-DvL5gYHw.js";import{b as Z,c as nt,d as Dt}from"./storm-cloud-DYGquvdh.js";import{a as Ht,S as G}from"./storm-shade-O0mS5A6E.js";import"./three-renderer-DV8r6ogm.js";import"./saves-BER824Jo.js";import"./settings-Bhg-HPKw.js";import"./index-BWycBuB3.js";import"./table-C3qpPaAt.js";import"./credits-page-bhPUCgbp.js";import"./modules-_4nD2oFH.js";const X=9,N=7,Ut={x:0,y:0,z:0};function at(l,t,e,o){const s=e+o*5.3;return{x:l.x+Math.cos(s)*t+o*2.5,y:l.y+(o-.42)*l.verticalRange*1.55,z:l.z+Math.sin(s)*t}}class Nt{batch=new Pt(X*N*2,[.34,.94,.85]);route;drafts=[];constructor(t){t.add(this.batch.mesh)}update(t,e,o){if(t!==this.route&&(this.route=t,this.drafts=t?kt(t):[]),!e){this.batch.flush();return}for(const s of this.drafts){const r=e.weather.weatherAt(s.x,s.z,o);if(r.stormFrontId===s.frontId)for(let i=0;i<X;i++){const d=(o*.25+i/X)%1,p=s.radius*(.26+i%3*.08),h=i*2.4,a=Math.sin(d*Math.PI)*r.stormIntensity;let c=at(s,p,h,d-.23);for(let n=0;n<N;n++){const m=n/N,x=(n+1)/N,y=at(s,p,h,d-.23*(1-x));this.batch.stroke(c,y,Ut,.2+.06*m,Math.sin(m*Math.PI)*a,Math.sin(x*Math.PI)*a,.2+.06*x),c=y}}}this.batch.flush()}dispose(){this.batch.dispose()}}const rt="weather.thunder",Gt=343,gt=13,yt=9;function F(l){let t=2166136261;for(let e=0;e<l.length;e++)t=Math.imul(t^l.charCodeAt(e),16777619);return t^=t>>>16,t=Math.imul(t,2146121005),((t^t>>>15)>>>0)/4294967296}function Bt(l,t){return l.startsAt+gt+t*yt+3*F(`${l.id}:${t}:time`)}function ht(l,t){return Math.floor((t-l.startsAt-gt)/yt)}function Vt(l){const t=l>=0?Math.max(0,1-l/.16):0,e=Math.max(0,1-Math.abs(l-4.05)/.11);return Math.max(t,.84*e)}function jt(l,t,e,o,s){const r=l.frontsAt(o).find(x=>x.id===t);if(!r||r.strength<.48)return;const i=`${t}:${e}`,d=(F(`${i}:side`)-.5)*r.precipitationHalfWidth*.8,p=(F(`${i}:along`)-.5)*r.precipitationHalfLength,{heading:h,precipitationCenter:a}=r,c=a.x+h.x*p-h.z*d,n=a.z+h.z*p+h.x*d,m=s(c,n);if(!(m>=r.baseHeight-20))return{id:i,frontId:t,at:o,origin:{x:c-h.x*32,y:r.baseHeight+r.depth*.12,z:n-h.z*32},impact:{x:c,y:m,z:n}}}function qt(l){return l<0||l>=.38?0:Math.max(Math.exp(-l*21),.65*Math.max(0,1-Math.abs(l-.13)*23))}class Zt{position=new B(new Float32Array(648*3),3).setUsage(Ot);geometry=new J;material=new pt({color:15854079,transparent:!0,depthWrite:!1,blending:It,toneMapped:!1});mesh=new V(this.geometry,this.material);id;constructor(){this.geometry.setAttribute("position",this.position),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.visible=!1}update(t,e){if(this.mesh.visible=!!t&&e>.04,!t||!this.mesh.visible)return;this.material.opacity=Math.min(1,e*1.65);const o=`${t.id}:${t.origin.x},${t.origin.z},${t.impact.y}`;o!==this.id&&(this.id=o,this.writeMesh(t))}writeMesh({id:t,origin:e,impact:o}){const s=new P(e.x,e.y,-e.z),r=new P(o.x,o.y,-o.z),i=[s];for(let a=1;a<15;a++){const c=s.clone().lerp(r,a/15),n=Math.min(54,(s.y-r.y)*.22)*Math.sin(a/15*Math.PI);c.x+=(.5*Math.sin(a*.63)+F(`${t}:x:${a}`)-.5)*n,c.z+=(.46*Math.sin(a*.73+1.2)+F(`${t}:z:${a}`)-.5)*n,i.push(c)}i.push(r);let d=0;const p=(a,c,n,m)=>{const x=c.clone().sub(a).normalize(),y=x.clone().cross(new P(1,0,0)).normalize(),g=y.clone().cross(x),v=[y,y.clone().multiplyScalar(-.5).addScaledVector(g,.866),y.clone().multiplyScalar(-.5).addScaledVector(g,-.866)],u=(f,w,z)=>{this.position.setXYZ(d++,f.x+w.x*z,f.y+w.y*z,f.z+w.z*z)};for(let f=0;f<3;f++){const w=v[f],z=v[(f+1)%3];u(a,w,n),u(c,w,m),u(a,z,n),u(a,z,n),u(c,w,m),u(c,z,m)}};for(let a=0;a<15;a++)p(i[a],i[a+1],1.79-a*.077,1.713-a*.077);const h=F(`${t}:bearing`)*Math.PI*2;for(const[a,c]of[[3,0],[5,2.1],[9,4.2]]){let n=i[a];const m=h+c;for(let x=0;x<5;x++){const y=9+F(`${t}:branch:${a}:${x}`)*12,g=m+(F(`${t}:fork:${a}:${x}`)-.5)*1.2,v=Math.min(5+F(`${t}:drop:${a}:${x}`)*16,n.y-r.y-2);if(v<=0)break;const u=n.clone().add(new P(Math.cos(g)*y,-v,Math.sin(g)*y));p(n,u,1.02-x*.18,.84-x*.18),n=u}}this.geometry.setDrawRange(0,d),this.position.needsUpdate=!0}}const Xt=[0,1].map(l=>{const t=new vt(2,1,42,12);return t.setAttribute("shaftLayer",new B(new Float32Array(t.attributes.position.count).fill(l),1)),t});class wt{group=new mt;center=new P;axes=new ut;wind=new D;material=new Q({side:xt,forceSinglePass:!0,transparent:!0,depthWrite:!1,uniforms:{core:{value:this.center},axes:{value:this.axes},wind:{value:this.wind},rates:{value:new D}},vertexShader:`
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
    `});sheets=Xt.map(t=>new V(t,this.material));constructor(){this.group.add(...this.sheets),this.sheets.forEach(t=>{t.frustumCulled=!1,t.renderOrder=-3})}update(t,e,o,s){const{center:r,heading:i,halfWidth:d,halfLength:p,base:h}=t;if(this.group.visible=e>.01,!this.group.visible)return;this.center.set(r.x,-r.z,h),this.axes.set(i.x,-i.z,1/p,1/d);const a=s(r.x,h*.48,r.z);this.wind.set(a.x,-a.z).multiplyScalar(Math.min(42,h/9)),this.material.uniforms.rates.value.set(e,o);for(const[c,n]of this.sheets.entries()){const m=c===0?-1:1,x=m*p*.24,y=-m*d*.25;n.position.set(r.x+i.x*x-i.z*y,h*.56-5,-r.z-i.z*x-i.x*y),n.rotation.y=Math.atan2(i.x,-i.z)+m*.25,n.scale.set(d*(c===0?.82:.61),h*1.12+10,1)}}}const K=360,L=5,C=12;class Kt{listener=new P;floorOrigin=new D;floors=new Float32Array(L**2);core=new P;axes=new ut;geometry=new J;material=new Q({transparent:!0,depthWrite:!1,uniforms:{listener:{value:this.listener},time:{value:0},floorOrigin:{value:this.floorOrigin},floors:{value:this.floors},core:{value:this.core},axes:{value:this.axes},wind:{value:new D},rates:{value:new D}},vertexShader:`
      uniform vec3 listener;
      uniform float time;
      uniform vec2 floorOrigin;
      uniform float floors[${L**2}];
      uniform vec3 core;
      uniform vec4 axes;
      uniform vec2 wind;
      uniform vec2 rates;
      attribute vec2 drop;
      varying float opacity;
      varying float snow;
      float surfaceAt(vec2 point) {
        vec2 cell = clamp((point - floorOrigin) / ${C}.0, vec2(0.0), vec2(3.999));
        ivec2 index = ivec2(cell);
        int start = index.y * ${L} + index.x;
        vec2 uv = fract(cell);
        return mix(mix(floors[start], floors[start + 1], uv.x),
          mix(floors[start + ${L}], floors[start + ${L+1}], uv.x), uv.y);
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
    `});mesh=new Tt(this.geometry,this.material);sampledAt=-1/0;floorRefresh;nextFloors=new Float32Array(L**2);constructor(){const t=new Float32Array(K*6),e=new Float32Array(K*4);for(let o=0;o<K;o++){const s=F(`drop-x:${o}`),r=F(`drop-z:${o}`),i=F(`drop-phase:${o}`),d=F(`drop-size:${o}`);t.set([s,0,r,s,1,r],o*6),e.set([i,d,i,d],o*4)}this.geometry.setAttribute("position",new B(t,3)),this.geometry.setAttribute("drop",new B(e,2)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7}update(t,e,o,s,r,i,d=1/0){if(this.mesh.visible=e.rainRate+e.snowRate>2&&t.y<(o?.base??1300),!this.mesh.visible){this.floorRefresh=void 0;return}const{x:p,y:h,z:a}=t;this.listener.set(p,h,-a),o?(this.core.set(o.center.x,-o.center.z,o.base),this.axes.set(o.heading.x,-o.heading.z,1/o.halfLength,1/o.halfWidth)):(this.core.z=1300,this.axes.set(0,0,0,0));const c=Math.floor(p/C)*C-2*C,n=Math.floor(-a/C)*C-2*C;if(this.floorRefresh&&s<this.floorRefresh.time&&(this.floorRefresh=void 0),s<this.sampledAt||s-this.sampledAt>.25||c!==this.floorOrigin.x||n!==this.floorOrigin.y){const g=this.floorRefresh??={x:c,z:n,time:s,next:0};for(;g.next<this.nextFloors.length&&performance.now()<d;){const v=g.next%L,u=Math.floor(g.next/L);this.nextFloors[g.next++]=i(g.x+v*C,-g.z-u*C)}g.next===this.nextFloors.length&&(this.sampledAt=g.time,this.floorOrigin.set(g.x,g.z),this.floors.set(this.nextFloors),this.floorRefresh=void 0)}const m=r(p,h,a);this.material.uniforms.time.value=s,this.material.uniforms.wind.value.set(m.x,-m.z);const x=e.rainRate,y=e.snowRate;this.material.uniforms.rates.value.set(Math.min(.56,.38*x/175+.49*y/55),y/(x+y))}}const Yt=Rt.islands.find(l=>l.id==="voxel-iceberg"),Jt=()=>Array.from({length:G},()=>new wt);class Qt extends V{constructor(t){super(new vt(2,1),new Q({transparent:!0,depthWrite:!1,side:xt,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uOpacity:{value:0},uSeed:{value:t}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 sheet = position;
          sheet.x += 0.10 * (0.5 - uv.y);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(sheet, 1.0);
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
          vec2 drift = vUv + vec2(uSeed * 0.19, uTime * 0.08);
          float broad = noise(drift * vec2(12.0, 0.55));
          float fine = noise(drift * vec2(68.0, 1.5) + 7.3);
          float folds = smoothstep(0.27, 0.82, broad * 0.72 + fine * 0.28);
          float edges = smoothstep(0.0, 0.13, vUv.x) * (1.0 - smoothstep(0.87, 1.0, vUv.x));
          float top = smoothstep(0.0, 0.055, 1.0 - vUv.y);
          float bottom = 0.82 + 0.18 * smoothstep(0.0, 0.06, vUv.y);
          float alpha = uOpacity * (0.82 + 0.18 * folds) * edges * top * bottom;
          vec3 color = mix(vec3(0.12, 0.15, 0.21), vec3(0.018, 0.027, 0.06), folds);
          color *= 1.18 - vUv.y;
          gl_FragColor = vec4(color, alpha);
          #include <colorspace_fragment>
        }
      `})),this.frustumCulled=!1,this.renderOrder=5}prepare(t,e,o,s,r,i){this.position.copy(o),this.rotation.y=s,this.scale.set(r,i,1),this.material.uniforms.uTime.value=t,this.material.uniforms.uOpacity.value=e,this.visible=e>.01}}function te(){const l=[[0,0,0,"#090e1b"],[0,.89,0,"#11172a"],[.018,.98,0,"#141a2e"],[.052,1,0,"#1a223a"],[.12,.94,0,"#252d46"],[.22,.8,0,"#323c5a"],[.36,.67,.02,"#404c6a"],[.5,.56,.06,"#525f80"],[.63,.53,.12,"#626c8c"],[.72,.59,.17,"#717e9f"],[.8,.79,.22,"#808cac"],[.86,1.11,.25,"#a1abc1"],[.89,1.17,.26,"#bbc5d8"],[.915,1.14,.26,"#efe1d6"],[.95,.84,.25,"#e7e2e1"],[1,.32,.21,"#f7ebdc"],[1.01,0,.21,"#fff4dc"]],t=[],e=[],o=[],s=96;l.forEach(([n,m,x,y],g)=>{const v=new I(y);for(let u=0;u<s;u++){const f=u*Math.PI*2/s,w=(Math.sin(5*f+n*8)+.55*Math.cos(11*f-n*9))*(1-.88*W.smoothstep(n,.68,.87)),z=m*(1+.054*w+.055*Math.cos(3*f)),S=n+Math.min(n,.13)*m*.15*w;t.push(z*Math.cos(f)-.2*n*n,S,x+z*Math.sin(f));const b=1+m*(.22*w-.29*Math.cos(f));if(e.push(v.r*b,v.g*b,v.b*b),g){const M=(g-1)*s+u,k=(g-1)*s+(u+1)%s;o.push(M,M+s,k,k,M+s,k+s)}}});const r=new _t(1,24,14),i=r.getAttribute("position"),d=new I("#303a55"),p=new I("#909db9"),h=new I("#ffdfa8"),a=new I;for(const[n,m,x,y]of[[.48,.38,.32,5],[.61,.34,.29,4]])for(let g=0;g<y;g++){const v=2*Math.PI*g/y+n*17,u=x*(1+.21*Math.sin(71*v)),f=m*Math.cos(v)-.2*n*n,w=n+.045*Math.sin(v*3+n),z=m*Math.sin(v)+.42*n*n,S=t.length/3;for(let b=0;b<i.count;b++){const M=i.getX(b),k=i.getY(b),A=i.getZ(b),$=w+k*u*.85;t.push(f+u*M,Math.max(.035,$),z+u*A);const R=.58*k-.32*M;a.copy(d).lerp(p,W.smoothstep($+R*.48,.1,1.15)).lerp(h,W.smoothstep(R+$,1.16,1.58)),e.push(a.r,a.g,a.b)}for(const b of r.index.array)o.push(S+b)}r.dispose();const c=new J;return c.setAttribute("position",new it(t,3)),c.setAttribute("color",new it(e,3)),c.setIndex(o),c}function lt(l){return{center:l.precipitationCenter,heading:l.heading,halfWidth:l.precipitationHalfWidth,halfLength:l.precipitationHalfLength,base:l.baseHeight}}class ee{group=new mt;shade=new Ht;layers=Jt();bankGeometry=te();banks=Array.from({length:G},()=>new V(this.bankGeometry,new pt({vertexColors:!0,transparent:!0,fog:!1})));distantCurtains=Array.from({length:G},()=>Array.from({length:5},(t,e)=>new Qt(e)));drops=new Kt;peaks=new wt;bolt=new Zt;frame;enabled=!0;metrics={fronts:0,nearPrecipitation:!1,rainRate:0,snowRate:0,lightning:!1,shade:1};constructor(){for(const t of this.layers)this.group.add(t.group);this.group.add(...this.banks,...this.distantCurtains.flat(),this.peaks.group,this.drops.mesh,this.bolt.mesh)}mount(t){const e=({child:o})=>this.shade.install(o);return this.shade.install(t),t.add(this.group),t.addEventListener("childadded",e),{update:({fixedView:o})=>{const s=this.frame;s&&this.update(t,s.run,s.listener,s.time,s.frontId,o||s.frontId?1/0:performance.now()+2)},dispose:()=>{t.removeEventListener("childadded",e),Z.delete(t),this.group.removeFromParent()}}}prepare(t,e,o,s){this.frame={run:t,listener:e,time:o,frontId:s}}update(t,e,o,s,r,i){if(this.group.visible=this.enabled,!this.enabled){Z.set(t,{field:e.field,time:s,observer:o,fronts:[],precipitation:!1,mist:nt}),this.shade.update([],void 0,0);return}const d=e.field.frontsAt(s).filter(v=>r?v.id===r:T(v,o)<6500);d.sort((v,u)=>T(v,o)-T(u,o));const p=d.slice(0,G),h=e.flash,a=h?qt(s-h.at):0,c=p[0],n=c&&e.windAt(c.precipitationCenter.x,c.baseHeight*.48,c.precipitationCenter.z);this.bolt.update(h,a);for(const[v,u]of this.layers.entries()){const f=p[v];if(!f){u.group.visible=!1,this.banks[v].visible=!1;for(const U of this.distantCurtains[v])U.visible=!1;continue}const w=T(f,o),z=W.smoothstep(w,-950,250),{floor:S,width:b,length:M,height:k}=Dt(f),A=this.banks[v];A.visible=!0,A.renderOrder=-50,A.position.set(f.precipitationCenter.x,S,-f.precipitationCenter.z),A.rotation.y=Math.atan2(-f.heading.x,f.heading.z),A.scale.set(b,k,M),A.material.opacity=f.strength;const $=W.smoothstep(e.field.clock.clockAt(s).sunlight,0,.73);A.material.color.setScalar(.18+.82*$+(e.cloudFlash?.power??0)*.75);const R=S,H=b*.8,j=Math.atan2(-f.heading.x,f.heading.z);for(const[U,At]of this.distantCurtains[v].entries()){const et=(U-2)*H*.4,Ft=Math.abs(U-2)/2,St=new P(f.precipitationCenter.x-f.heading.z*et,R*.5,-(f.precipitationCenter.z+f.heading.x*et));At.prepare(s,z*f.strength*(.89+.11*(1-Ft)),St,j,H*.3,(R-ft)*1.55)}const tt=lt(f),{x:zt,z:bt}=tt.center,q=e.field.weatherAt(zt,bt,s),Mt=q.snowRate/Math.max(1,q.snowRate+q.rainRate);u.update(tt,f.strength*(1-z),Mt,e.windAt),z===1&&(u.group.visible=!1)}const m=e.field.weatherAt(o.x,o.z,s),x=d.find(({id:v})=>v===m.stormFrontId);let y=nt;const g=x??p[0];if(g){const v=1-W.smoothstep(T(g,o),1600,6500),u=.22+.78*W.smoothstep(e.field.clock.clockAt(s).sunlight,0,.73),f=W.smoothstep(m.stormIntensity,.12,.92),w=1-W.smoothstep(o.y,g.baseHeight*.85,g.baseHeight);y=[.043*u,.066*u,.105*u,v*g.strength*w*(.8+.16*f)]}this.shade.update(p,h,a,n,y,s),this.drops.update(o,m,x&&lt(x),s,e.windAt,e.floor,i),this.updatePeaks(e,o,s),Z.set(t,{field:e.field,time:s,observer:o,fronts:p,precipitation:!!c||this.drops.mesh.visible||this.peaks.group.visible,mist:y,flash:e.cloudFlash}),this.metrics={fronts:p.length,nearPrecipitation:this.drops.mesh.visible,rainRate:m.rainRate,snowRate:m.snowRate,lightning:a>.04,shade:m.transmission}}updatePeaks(t,e,o){const{origin:s,radius:r}=Yt;if(this.peaks.group.visible=!1,Math.hypot(e.x-s.x,e.z-s.z)>2600)return;const i=t.field.weatherAt(s.x,s.z,o);if(i.snowRate<2||i.stormIntensity>.3)return;const d=Math.hypot(i.cloudWind.x,i.cloudWind.z),p=d>.001?{x:i.cloudWind.x/d,z:i.cloudWind.z/d}:{x:1,z:0};this.peaks.update({center:s,heading:p,halfWidth:r,halfLength:r*.8,base:560},Math.min(.62,i.snowRate/75),1,t.windAt)}}function T(l,t){return Math.hypot(l.center.x-t.x,l.center.z-t.z)-Math.max(l.halfLength,l.halfWidth)}class ct{constructor(t,e,o,s=t.weather){this.air=t,this.queries=e,this.field=s,this.lastTime=o}air;queries;field;flash;cloudFlash;heard=new Set;strikes=new Map;recentFronts=new Map;lastTime;floor=(t,e)=>Math.max(this.queries.waterAt(t,e).level,this.queries.groundAt(t,e)?.height??ft);windAt=(t,e,o)=>{const s=this.field.weatherAt(t,o,this.lastTime),{river:r}=this.air.airAt(t,e,o,this.lastTime),i=W.clamp((e-this.floor(t,o))/320,0,1);return{x:st(s.surfaceWind.x,s.cloudWind.x,i)+r.x,z:st(s.surfaceWind.z,s.cloudWind.z,i)+r.z}};update(t,e,o){const s=this.lastTime;this.lastTime=t,this.flash=void 0,this.cloudFlash=void 0;for(const r of this.field.frontsAt(t))this.recentFronts.set(r.id,r);for(const[r,i]of this.recentFronts){if(t-i.startsAt-i.durationSeconds>13){this.recentFronts.delete(r);continue}const d=Math.max(0,ht(i,t-13)-1),p=ht(i,t);for(let h=d;h<=p;h++){const a=Bt(i,h);if(a>t||t-a>13)continue;const c=`${i.id}:${h}:${a}`;this.strikes.has(c)||this.strikes.set(c,jt(this.field,i.id,h,a,this.floor));const n=this.strikes.get(c);if(!n)continue;const m=t-a;m<.38&&(!this.flash||this.flash.at<a)&&(this.flash=n);const x=Vt(m);if(x>(this.cloudFlash?.power??0)){const{x:w,y:z,z:S}=n.origin;this.cloudFlash={position:{x:w,y:z+(m>1?160:25),z:S},power:x}}if(!o)continue;s<a&&o("weather.lightning",n);const{x:y,y:g,z:v}=n.impact,u=Math.hypot(e.x-y,e.y-g,e.z-v),f=a+u/Gt;u<=4200&&s<=f&&f<=t&&!this.heard.has(c)&&(this.heard.add(c),o(rt,{cue:rt,strikeId:n.id,position:n.impact,distance:u,at:f}))}}this.strikes.size>32&&this.strikes.delete(this.strikes.keys().next().value),this.heard.size>32&&this.heard.delete(this.heard.values().next().value)}}const Y="storm-coming-harbour",_="storm-over-harbour",E="storm-under-bank",dt="storm-harbour-shot";class se{constructor(t,e,o,s){this.visuals=t,this.sim=e,this.environment=o,this.solo=s}visuals;sim;environment;solo;run;weather;shot;tick(){const{tick:t,gull:e,screen:o}=this.sim.state,s=this.shot;if(s&&(this.solo||s.id===o)){this.sim.teleport(s.listener,s.heading,.22);return}this.currentWeather().update(t*O,e.position,(r,i)=>this.sim.fact(r,i))}draw(t,e){const{tick:o,screen:s,gull:r}=this.sim.state;if(this.solo&&!this.shot){const d=this.solo.shot===E?E:this.solo.shot===_?_:Y;this.enter(d)}const i=this.shot;if(i&&(this.solo||s===i.id)&&t instanceof Et){const{position:d,target:p,fov:h}=i.camera;t.position.set(d.x,d.y,-d.z),t.lookAt(p.x,p.y,-p.z),t.fov!==h&&(t.fov=h,t.updateProjectionMatrix());const a=this.solo&&!this.solo.shot?i.time+e:i.time,{weather:c}=i;c.update(a,i.listener),this.visuals.prepare(c,i.listener,a,dt);return}this.shot=void 0,this.visuals.prepare(this.currentWeather(),r.position,o*O)}enter(t){const e=t===E,o=t===_,{manifests:s}=this.environment,i=s.find(R=>R.id==="home-lookkit")??s.find(R=>R.id==="graybox-a");if(!i)return;const{origin:d,anchors:p}=i,h={x:d.x+p.entry.position.x,y:d.y,z:d.z+p.entry.position.z},a=e?.85:0,c=this.environment.airFor(this.sim.state),n=new Wt(this.sim.state.seed,s.map(({id:R,origin:H,farProxy:j})=>({id:R,origin:H,radius:j.radius})),new Ct);n.clock.setHour(13.2);const m=new ct(c,this.environment.queries,a,n),x=o?{x:h.x+20,y:h.y+82,z:h.z+116}:{x:h.x+20,y:h.y+60,z:h.z+116},y=o?{x:h.x-30,y:h.y+10,z:h.z-500}:{x:h.x-100,y:h.y+490,z:h.z-2800},g=Math.hypot(y.x-x.x,y.z-x.z),v={x:(y.x-x.x)/g,z:(y.z-x.z)/g},u=e?{x:h.x+225,z:h.z-1870}:o?{x:h.x,z:h.z-884}:{x:x.x+v.x*5e3,z:x.z+v.z*5e3},f=e?{x:-12,z:-15}:{x:-v.x*n.tuning.front.speed,z:-v.z*n.tuning.front.speed},w=e?100:45,z={id:dt,startsAt:a-w,durationSeconds:n.tuning.front.durationSeconds,velocity:f,origin:{x:u.x-w*f.x,z:u.z-w*f.z},halfLength:n.tuning.front.halfLength,halfWidth:n.tuning.front.halfWidth,baseHeight:n.tuning.front.baseHeight,depth:n.tuning.front.depth,intensity:1};m.field.scheduleFront(z);const S=this.currentWeather();S.field.scheduleFront(z),this.saveWeather(S);const b=e?{position:{x:u.x+55,y:77,z:u.z+55},target:{x:u.x-205,y:82,z:u.z-420},fov:60}:{position:x,target:y,fov:o?68:62},{position:M,target:k}=b,A=Math.atan2(k.x-M.x,k.z-M.z);this.sim.state.target=null;const $={x:M.x+12*Math.sin(A),y:M.y-1.7,z:M.z+12*Math.cos(A)};this.sim.teleport($,A,.22),this.shot={id:t,camera:b,listener:$,heading:A,time:a,weather:m}}registerShots(t,e){t.screens.set(Y,()=>{e(),this.enter(Y)}),t.screens.set(_,()=>{e(),this.enter(_)}),t.screens.set(E,()=>{e(),this.enter(E)}),t.state.set("storm",()=>this.visuals.metrics),t.actions.set("set_storm_render",({enabled:o})=>(this.visuals.enabled=o!==!1,!0)),t.actions.set("schedule_storm",()=>{const o=this.sim.state.gull.heading,s=this.currentWeather(),r=s.field.scheduleLandfall({id:"storm-test-landfall",startsAt:this.sim.state.tick*O,target:this.sim.state.gull.position,heading:{x:-Math.sin(o),z:-Math.cos(o)}});return this.saveWeather(s),r})}saveWeather(t){const e=this.sim.state,o=$t(e),s=t.field.save();s.scheduledFronts=s.scheduledFronts.filter(r=>r.id!==o?.id),e.parts.stormWeather=s}currentWeather(){const t=this.sim.state,e=this.environment.airFor(t);return(this.run!==t||this.weather?.air!==e)&&(this.run=t,this.weather=new ct(e,this.environment.queries,t.tick*O),this.weather.update(t.tick*O,t.gull.position)),this.weather}}const me={layer:"weather",companions:["clouds","sea"],create(l){const t=new ee,e=t.mount(l);let o,s,r;return{connect({sim:i,registrations:d,preview:p,refresh:h,takeOff:a,setHour:c}){const n=ot(i.airAt);if(!n)return;s=i,o=new se(t,i,n,p);const m=p?p.shot??"storm-coming-harbour":void 0;return o.registerShots(d,()=>{c(13.2),a(),h()}),m},syncWorld(){o?.tick()},prepareObject:i=>t.shade.install(i),update(i){if(s){const{state:d}=s,p=Lt(d);p&&(r??=new Nt(l));const h=p&&ot(s.airAt)?.airFor(d);r?.update(p,h,d.tick*O)}o?.draw(i.camera,i.seconds),e.update(i)},dispose(){r?.dispose(),e.dispose()}}}};export{me as effect};
