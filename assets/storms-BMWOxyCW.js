import{B as Lt,b as Wt,C as lt,z as wt,a as $t,m as ct,S as D,W as Ot,D as _t,E as Pt,F as ft,G as It}from"./session-DzZlXJ0s.js";import{W as Tt}from"./wind-batch-D-m-cXkr.js";import{G as X,d1 as Ut,z as it,j as zt,bz as Et,i as Y,a as P,l as j,V as nt,v as at,cK as Dt,cd as bt,D as Mt,aB as At,ce as k,C as J,cp as dt,P as Ht}from"./three.core-VjKQJyhA.js";import{b as Q,c as pt,d as Gt}from"./storm-cloud-DYGquvdh.js";import{a as Nt,S as Z}from"./storm-shade-eQN-R3UQ.js";import"./three-renderer-GK5FH2EO.js";import"./saves-DuCUzf1W.js";import"./settings-B8MqEI2r.js";import"./index-D5jt022v.js";import"./table-DhtxEXcS.js";import"./credits-page-Cs3xisXV.js";import"./modules-CEKRk1fr.js";const tt=9,K=7,Bt={x:0,y:0,z:0};function ut(c,t,e,s){const o=e+s*5.3;return{x:c.x+Math.cos(o)*t+s*2.5,y:c.y+(s-.42)*c.verticalRange*1.55,z:c.z+Math.sin(o)*t}}class Vt{batch=new Tt(tt*K*2,[.34,.94,.85]);route;drafts=[];constructor(t){t.add(this.batch.mesh)}update(t,e,s){if(t!==this.route&&(this.route=t,this.drafts=t?Lt(t):[]),!e){this.batch.flush();return}for(const o of this.drafts){const r=e.weather.weatherAt(o.x,o.z,s);if(r.stormFrontId===o.frontId)for(let i=0;i<tt;i++){const f=(s*.25+i/tt)%1,u=o.radius*(.26+i%3*.08),h=i*2.4,n=Math.sin(f*Math.PI)*r.stormIntensity;let l=ut(o,u,h,f-.23);for(let a=0;a<K;a++){const m=a/K,x=(a+1)/K,y=ut(o,u,h,f-.23*(1-x));this.batch.stroke(l,y,Bt,.2+.06*m,Math.sin(m*Math.PI)*n,Math.sin(x*Math.PI)*n,.2+.06*x),l=y}}}this.batch.flush()}dispose(){this.batch.dispose()}}const mt="weather.thunder",jt=343,kt=13,Ft=9;function F(c){let t=2166136261;for(let e=0;e<c.length;e++)t=Math.imul(t^c.charCodeAt(e),16777619);return t^=t>>>16,t=Math.imul(t,2146121005),((t^t>>>15)>>>0)/4294967296}function qt(c,t){return c.startsAt+kt+t*Ft+3*F(`${c.id}:${t}:time`)}function xt(c,t){return Math.floor((t-c.startsAt-kt)/Ft)}const ot=.24;function Kt(c){const t=c>=0?Math.max(0,1-c/.3):.75*Math.max(0,1+c/ot),e=Math.max(0,1-Math.abs(c-4.05)/.11);return Math.max(t,.84*e)}function Zt(c,t,e,s,o){const r=c.frontsAt(s).find(x=>x.id===t);if(!r||r.strength<.48)return;const i=`${t}:${e}`,f=(F(`${i}:side`)-.5)*r.precipitationHalfWidth*.8,u=(F(`${i}:along`)-.5)*r.precipitationHalfLength,{heading:h,precipitationCenter:n}=r,l=n.x+h.x*u-h.z*f,a=n.z+h.z*u+h.x*f,m=o(l,a);if(!(m>=r.baseHeight-20))return{id:i,frontId:t,at:s,origin:{x:l-h.x*32,y:r.baseHeight+r.depth*.12,z:a-h.z*32},impact:{x:l,y:m,z:a}}}function Xt(c){return c<0||c>=.38?0:Math.max(Math.exp(-c*21),.65*Math.max(0,1-Math.abs(c-.13)*23))}class Yt{position=new X(new Float32Array(648*3),3).setUsage(Ut);geometry=new it;material=new zt({color:15854079,transparent:!0,depthWrite:!1,blending:Et,toneMapped:!1});mesh=new Y(this.geometry,this.material);id;constructor(){this.geometry.setAttribute("position",this.position),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.visible=!1}update(t,e){if(this.mesh.visible=!!t&&e>.04,!t||!this.mesh.visible)return;this.material.opacity=Math.min(1,e*1.65);const s=`${t.id}:${t.origin.x},${t.origin.z},${t.impact.y}`;s!==this.id&&(this.id=s,this.writeMesh(t))}writeMesh({id:t,origin:e,impact:s}){const o=new P(e.x,e.y,-e.z),r=new P(s.x,s.y,-s.z),i=[o];for(let n=1;n<15;n++){const l=o.clone().lerp(r,n/15),a=Math.min(54,(o.y-r.y)*.22)*Math.sin(n/15*Math.PI);l.x+=(.5*Math.sin(n*.63)+F(`${t}:x:${n}`)-.5)*a,l.z+=(.46*Math.sin(n*.73+1.2)+F(`${t}:z:${n}`)-.5)*a,i.push(l)}i.push(r);let f=0;const u=(n,l,a,m)=>{const x=l.clone().sub(n).normalize(),y=x.clone().cross(new P(1,0,0)).normalize(),w=y.clone().cross(x),p=[y,y.clone().multiplyScalar(-.5).addScaledVector(w,.866),y.clone().multiplyScalar(-.5).addScaledVector(w,-.866)],v=(d,g,z)=>{this.position.setXYZ(f++,d.x+g.x*z,d.y+g.y*z,d.z+g.z*z)};for(let d=0;d<3;d++){const g=p[d],z=p[(d+1)%3];v(n,g,a),v(l,g,m),v(n,z,a),v(n,z,a),v(l,g,m),v(l,z,m)}};for(let n=0;n<15;n++)u(i[n],i[n+1],1.79-n*.077,1.713-n*.077);const h=F(`${t}:bearing`)*Math.PI*2;for(const[n,l]of[[3,0],[5,2.1],[9,4.2]]){let a=i[n];const m=h+l;for(let x=0;x<5;x++){const y=9+F(`${t}:branch:${n}:${x}`)*12,w=m+(F(`${t}:fork:${n}:${x}`)-.5)*1.2,p=Math.min(5+F(`${t}:drop:${n}:${x}`)*16,a.y-r.y-2);if(p<=0)break;const v=a.clone().add(new P(Math.cos(w)*y,-p,Math.sin(w)*y));u(a,v,1.02-x*.18,.84-x*.18),a=v}}this.geometry.setDrawRange(0,f),this.position.needsUpdate=!0}}const Jt=[0,1].map(c=>{const t=new At(2,1,42,12);return t.setAttribute("shaftLayer",new X(new Float32Array(t.attributes.position.count).fill(c),1)),t});class St{group=new bt;center=new P;axes=new nt;wind=new j;material=new at({side:Mt,forceSinglePass:!0,transparent:!0,depthWrite:!1,uniforms:{core:{value:this.center},axes:{value:this.axes},wind:{value:this.wind},rates:{value:new j}},vertexShader:`
      uniform vec3 core;
      uniform vec4 axes;
      uniform vec2 wind;
      uniform vec2 rates;
      attribute float shaftLayer;
      varying vec4 rainColor;
      varying vec2 rainUv;
      float shaft(float x, float center, float width) {
        float d = abs(x - center) / width;
        return 1.0 - smoothstep(0.06, 1.0, d);
      }
      void main() {
        vec2 sheet = vec2(position.x, uv.y);
        rainUv = vec2(uv.x + .21 * shaftLayer + .14 * uv.y, uv.y);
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
        float top = 1.0 - smoothstep(0.39 + 0.28 * rolls, 1.0, sheet.y);
        vec3 eye = cameraPosition - world;
        float distanceToEye = length(eye);
        float distant = smoothstep(190.0, 560.0, distanceToEye);
        float floorFade = smoothstep(0.0, mix(0.31, 0.17, distant) + .09 * fibers, sheet.y);
        float edge = 1.0 - smoothstep(0.72, 1.0, abs(sheet.x));
        float density = mix(0.11, 0.99, min(1.0, rolls)) * fibers * floorFade * top;
        vec3 sheetNormal = normalize(mat3(modelMatrix) * vec3(0.0, 0.0, 1.0));
        float distanceFade = smoothstep(40.0, 385.0, distanceToEye);
        float grazingFade = smoothstep(0.055, 0.21, abs(dot(sheetNormal, normalize(eye))));
        float opacity = min(0.92, rates.x * 1.45) * footprint * edge * distanceFade * grazingFade;
        float spray = smoothstep(0., .14, sheet.y) * (1. - smoothstep(.14, .44, sheet.y));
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
      varying vec2 rainUv;
      void main() {
        if (rainColor.a < 0.008) discard;
        float x = rainUv.x * 167. + rainUv.y * 2.;
        float shafts = .72 + .18 * sin(x + 1.6 * sin(.27*x)) + .10 * sin(x * 3.41);
        gl_FragColor = vec4(rainColor.rgb, rainColor.a * shafts);
        #include <colorspace_fragment>
      }
    `});sheets=Jt.map(t=>new Y(t,this.material));constructor(){this.group.add(...this.sheets),this.sheets.forEach(t=>{t.frustumCulled=!1,t.renderOrder=-3})}update(t,e,s,o){const{center:r,heading:i,halfWidth:f,halfLength:u,base:h}=t;if(this.group.visible=e>.01,!this.group.visible)return;this.center.set(r.x,-r.z,h),this.axes.set(i.x,-i.z,1/u,1/f);const n=o(r.x,h*.48,r.z);this.wind.set(n.x,-n.z).multiplyScalar(Math.min(42,h/9)),this.material.uniforms.rates.value.set(e,s);for(const[l,a]of this.sheets.entries()){const m=l===0?-1:1,x=m*u*.24,y=-m*f*.25;a.position.set(r.x+i.x*x-i.z*y,h*.56-5,-r.z-i.z*x-i.x*y),a.rotation.y=Math.atan2(i.x,-i.z)+m*.25,a.scale.set(f*(l===0?.82:.61),h*1.12+10,1)}}}const et=360,W=7,$=6.5;class Qt{listener=new P;floorOrigin=new j;floors=new Float32Array(W**2);core=new P;axes=new nt;geometry=new it;material=new at({transparent:!0,depthWrite:!1,uniforms:{listener:{value:this.listener},time:{value:0},floorOrigin:{value:this.floorOrigin},floors:{value:this.floors},core:{value:this.core},axes:{value:this.axes},sheltered:{value:0},wind:{value:new j},rates:{value:new j},haze:Wt.haze},vertexShader:`
      uniform vec3 listener;
      uniform float time, sheltered;
      uniform vec2 floorOrigin;
      uniform float floors[${W**2}];
      uniform vec3 core;
      uniform vec4 axes;
      uniform vec2 wind;
      uniform vec2 rates;
      attribute vec2 drop;
      varying float opacity;
      varying float snow;
      float surfaceAt(vec2 point) {
        vec2 cell = clamp((point - floorOrigin) / ${$.toFixed(2)}, vec2(0.0), vec2(${W-1}.0 - 0.001));
        ivec2 index = ivec2(cell);
        int start = index.y * ${W} + index.x;
        vec2 uv = fract(cell);
        return mix(mix(floors[start], floors[start + 1], uv.x),
          mix(floors[start + ${W}], floors[start + ${W+1}], uv.x), uv.y);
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
        // Under a roof the rain stays outside it.
        opacity *= mix(1.0, smoothstep(3.5, 7.0, length(offset.xz)), sheltered);
        float streakLength = tail * mix(0.72 + drop.y * 1.30, 0.24 + drop.y * 0.19, snow);
        point.xz -= wind / speed * streakLength * mix(1.0, 0.52, snow);
        point.y += streakLength;
        gl_Position = projectionMatrix * viewMatrix * vec4(point, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 haze;
      varying float opacity;
      varying float snow;
      void main() {
        // Drops and flakes carry the light of the sky around them, by day and by night.
        gl_FragColor = vec4(haze * mix(1.25, 1.7, snow) + mix(vec3(0.012, 0.015, 0.021), vec3(0.03, 0.034, 0.042), snow), opacity);
        #include <colorspace_fragment>
      }
    `});mesh=new Dt(this.geometry,this.material);sampledAt=-1/0;floorRefresh;nextFloors=new Float32Array(W**2);constructor(){const t=new Float32Array(et*6),e=new Float32Array(et*4);for(let s=0;s<et;s++){const o=F(`drop-x:${s}`),r=F(`drop-z:${s}`),i=F(`drop-phase:${s}`),f=F(`drop-size:${s}`);t.set([o,0,r,o,1,r],s*6),e.set([i,f,i,f],s*4)}this.geometry.setAttribute("position",new X(t,3)),this.geometry.setAttribute("drop",new X(e,2)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7}update(t,e,s,o,r,i,f=1/0){if(this.mesh.visible=e.rainRate+e.snowRate>2&&t.y<(s?.base??(e.rainRate>e.snowRate?lt:1300)),!this.mesh.visible){this.floorRefresh=void 0;return}const{x:u,y:h,z:n}=t;this.listener.set(u,h,-n),s?(this.core.set(s.center.x,-s.center.z,s.base),this.axes.set(s.heading.x,-s.heading.z,1/s.halfLength,1/s.halfWidth)):(this.core.z=e.rainRate>e.snowRate?lt:1300,this.axes.set(0,0,0,0));const l=Math.floor(u/$)*$-3*$,a=Math.floor(-n/$)*$-3*$;if(this.floorRefresh&&o<this.floorRefresh.time&&(this.floorRefresh=void 0),o<this.sampledAt||o-this.sampledAt>.25||l!==this.floorOrigin.x||a!==this.floorOrigin.y){const w=this.floorRefresh??={x:l,z:a,time:o,next:0};for(;w.next<this.nextFloors.length&&performance.now()<f;){const p=w.next%W,v=Math.floor(w.next/W);this.nextFloors[w.next++]=i(w.x+p*$,-w.z-v*$)}w.next===this.nextFloors.length&&(this.sampledAt=w.time,this.material.uniforms.sheltered.value=+(i(u,n)>h+1.2),this.floorOrigin.set(w.x,w.z),this.floors.set(this.nextFloors),this.floorRefresh=void 0)}const m=r(u,h,n);this.material.uniforms.time.value=o,this.material.uniforms.wind.value.set(m.x,-m.z);const x=e.rainRate,y=e.snowRate;this.material.uniforms.rates.value.set(Math.min(.56,.38*x/175+.49*y/55),y/(x+y))}}const te=$t.islands.find(c=>c.id==="voxel-iceberg"),ee=()=>Array.from({length:Z},()=>new St);class se extends Y{constructor(t){super(new At(2,1),new at({transparent:!0,depthWrite:!1,side:Mt,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uOpacity:{value:0},uSeed:{value:t}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 sheet = position;
          sheet.x += 0.17 * (0.5 - uv.y);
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
          vec2 drift = vUv + vec2(uSeed * 0.19 + vUv.y * .045, uTime * 0.08);
          float broad = noise(drift * vec2(12.0, 0.55));
          float fine = noise(drift * vec2(68.0, 1.5) + 7.3);
          float folds = smoothstep(0.27, 0.82, broad * 0.72 + fine * 0.28);
          float edges = smoothstep(0.0, 0.13, vUv.x) * (1.0 - smoothstep(0.87, 1.0, vUv.x));
          float top = smoothstep(0., .54 - .28 * broad, 1. - vUv.y);
          float bottom = smoothstep(.02, .44 - .20 * fine, vUv.y);
          float streak = noise(drift * vec2(147., 2.7));
          float alpha = uOpacity * (.12 + .64 * folds + .24 * streak) * edges * top * bottom;
          vec3 color = mix(vec3(.21,.29,.39), vec3(.042,.065,.115), folds);
          color *= 1.15 - .52 * vUv.y;
          gl_FragColor = vec4(color, alpha);
          #include <colorspace_fragment>
        }
      `})),this.frustumCulled=!1,this.renderOrder=5}prepare(t,e,s,o,r,i){this.position.copy(s),this.rotation.y=o,this.scale.set(r,i,1),this.material.uniforms.uTime.value=t,this.material.uniforms.uOpacity.value=e,this.visible=e>.01}}function oe(){const c=[[.14,.94,.94,-.004,0],[.25,.79,.84,-.025,.02],[.41,.61,.69,-.08,.045],[.57,.54,.6,-.16,.08],[.7,.6,.63,-.25,.12],[.81,.78,.68,-.42,.17],[.9,.77,.62,-.46,.22],[.97,.54,.43,-.4,.25],[1.01,.26,.23,-.33,.25],[1.02,0,0,-.3,.25]],t=7,e=Array.from({length:(c.length-1)*t+1},(l,a)=>{const m=Math.floor(a/t),x=a/t-m,y=p=>c[Math.min(c.length-1,Math.max(0,p))],w=p=>{const v=y(m-1)[p],d=y(m)[p],g=y(m+1)[p],z=y(m+2)[p];return d+.5*x*(g-v+x*(2*v-5*d+4*g-z+x*(3*(d-g)+z-v)))};return[w(0),w(1),w(4),"#303e59",w(2),w(3)]}),s=[...Array.from({length:49},(l,a)=>[0,.92*a/48,0,"#536685"]),[.042,.98,0,"#445776"],[.083,1,0,"#354563"],...e],o=[],r=[],i=[],f=144,u=new J("#8796b7"),h=new J("#ffe2bb");s.forEach(([l,a,m,x,y=a,w=-.2*l*l],p)=>{const v=new J(x);v.lerp(u,k.smoothstep(l,.18,.99)).lerp(h,.72*k.smoothstep(l,.86,1.04));for(let d=0;d<f;d++){const g=d*Math.PI*2/f,z=Math.sin(5*g+l*8)+.55*Math.cos(11*g-l*9)+.28*Math.sin(19*g+5*l),C=a*(1+.054*z+.055*Math.cos(3*g)),A=C*Math.cos(g),b=C*Math.sin(g),I=Math.sin(17*A+5*b+Math.sin(b*12))*Math.cos(9*b-4*A)+.51*Math.cos(32*A-7*b)*Math.sin(17*b+3*A)+.27*Math.sin(47*A+21*b),M=Math.tanh(I*1.24),O=1-k.smoothstep(l,0,.14),R=l+Math.min(l,.13)*a*.15*z+O*(.02-.032*M+.01*Math.sin(13*A-7*b)),_=k.smoothstep(l,.14,.34),L=(p-s.length+e.length)/t,q=Math.sin(7*g+.35*L)*Math.cos(2.1*L+.75*Math.sin(4*g))+.48*Math.sin(14*g-.8*L+Math.sin(5*g))*Math.cos(3.8*L+g)+.15*Math.cos(21*g+3.2*L),H=_*Math.min(1,a*3)*Math.tanh(q+.25),G=k.smoothstep(l,.82,1),T=.096*H*(1-.63*G);o.push(w+A+T*Math.cos(g),R+.048*G*H,m+(C*y/Math.max(a,.001)+T)*Math.sin(g));const S=k.lerp(1+a*(.22*z-.29*Math.cos(g)),1.18-.78*M+.24*Math.cos(27*A+16*b),O)*(1+.32*H-.2*_*(1-G));if(r.push(v.r*S,v.g*S,v.b*S),p){const U=(p-1)*f+d,E=(p-1)*f+(d+1)%f;i.push(U,U+f,E,E,U+f,E+f)}}});const n=new it;return n.setAttribute("position",new dt(o,3)),n.setAttribute("color",new dt(r,3)),n.setIndex(i),n}function ie(c){const t=new zt({vertexColors:!0,transparent:!0,fog:!1});return t.onBeforeCompile=e=>{e.uniforms.bankFlash={value:c},e.vertexShader=`varying vec3 bankLocal; varying float innerGlow; uniform vec4 bankFlash;
`+e.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        bankLocal = position;
        vec3 delta = ((modelMatrix * vec4(position,1.)).xyz - bankFlash.xyz) * vec3(.0016,.001,.0016);
        innerGlow = bankFlash.w * exp2(-dot(delta,delta) * 1.8);
      `),e.fragmentShader=`varying vec3 bankLocal; varying float innerGlow;
`+e.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float low = 1. - smoothstep(.025,.16,bankLocal.y);
        if (low > 0.) {
          vec2 p = bankLocal.xz * vec2(87.,39.);
          float folds = sin(p.x + sin(p.y * 1.7)) * cos(p.y + .48 * sin(p.x * 2.2));
          float curl = sin(p.x * 2.4 + p.y + folds) * cos(2.1 * p.y - .38 * p.x);
          diffuseColor.rgb *= 1. + low * (.21 * folds + .10 * curl);
        }
        diffuseColor.rgb += vec3(.69,.78,1.08) * innerGlow * (.55 + 3. * diffuseColor.b);
      `)},t}function vt(c){return{center:c.precipitationCenter,heading:c.heading,halfWidth:c.precipitationHalfWidth,halfLength:c.precipitationHalfLength,base:c.baseHeight}}class ne{group=new bt;shade=new Nt;layers=ee();bankGeometry=oe();bankFlash=new nt(0,0,0,0);banks=Array.from({length:Z},()=>new Y(this.bankGeometry,ie(this.bankFlash)));distantCurtains=Array.from({length:Z},()=>Array.from({length:5},(t,e)=>new se(e)));drops=new Qt;peaks=new St;bolt=new Yt;frame;enabled=!0;metrics={fronts:0,nearPrecipitation:!1,rainRate:0,snowRate:0,lightning:!1,shade:1};constructor(){for(const t of this.layers)this.group.add(t.group);this.group.add(...this.banks,...this.distantCurtains.flat(),this.peaks.group,this.drops.mesh,this.bolt.mesh)}mount(t){const e=({child:s})=>this.shade.install(s);return this.shade.install(t),t.add(this.group),t.addEventListener("childadded",e),{update:({fixedView:s})=>{const o=this.frame;o&&this.update(t,o.run,o.listener,o.time,o.frontId,s||o.frontId?1/0:performance.now()+2)},dispose:()=>{t.removeEventListener("childadded",e),Q.delete(t),this.group.removeFromParent()}}}prepare(t,e,s,o){this.frame={run:t,listener:e,time:s,frontId:o}}update(t,e,s,o,r,i){if(this.group.visible=this.enabled,!this.enabled){Q.set(t,{field:e.field,time:o,observer:s,fronts:[],precipitation:!1,mist:pt}),this.shade.update([],void 0,0);return}const f=e.field.frontsAt(o).filter(p=>r?p.id===r:N(p,s)<6500);f.sort((p,v)=>N(p,s)-N(v,s));const u=f.slice(0,Z),h=e.flash,n=h?Xt(o-h.at):0,l=u[0],a=l&&e.windAt(l.precipitationCenter.x,l.baseHeight*.48,l.precipitationCenter.z);if(this.bolt.update(h,n),e.cloudFlash){const{position:p,power:v}=e.cloudFlash;this.bankFlash.set(p.x,p.y,-p.z,v)}else this.bankFlash.w=0;for(const[p,v]of this.layers.entries()){const d=u[p];if(!d){v.group.visible=!1,this.banks[p].visible=!1;for(const S of this.distantCurtains[p])S.visible=!1;continue}const g=N(d,s),z=k.smoothstep(g,-950,250),{floor:C,width:A,length:b,height:I}=Gt(d),M=this.banks[p];M.visible=!0,M.renderOrder=-50,M.position.set(d.precipitationCenter.x,C,-d.precipitationCenter.z),M.rotation.y=Math.atan2(-d.heading.x,d.heading.z),M.scale.set(A,I,b),M.material.opacity=d.strength;const O=k.smoothstep(e.field.clock.clockAt(o).sunlight,0,.73);M.material.color.setScalar(.18+.82*O+this.bankFlash.w*.23);const R=C,_=A*.8,L=Math.atan2(-d.heading.x,d.heading.z);for(const[S,U]of this.distantCurtains[p].entries()){const E=(S-2)*_*.4,Ct=Math.abs(S-2)/2,ht=b*(.35*Math.sin(S*2.3)-.13),Rt=U.position.set(d.precipitationCenter.x-d.heading.z*E+d.heading.x*ht,R*(.53+.11*Math.sin(S)),-(d.precipitationCenter.z+d.heading.x*E+d.heading.z*ht));U.prepare(o,(.55+.45*z)*d.strength*(.94-.2*Ct),Rt,L+.15*Math.sin(S*4),_*.36,(R-wt)*(2.1+.25*Math.cos(S)))}const q=vt(d),{x:H,z:G}=q.center,T=e.field.weatherAt(H,G,o),rt=T.snowRate/Math.max(1,T.snowRate+T.rainRate);v.update(q,d.strength*(1-z),rt,e.windAt),z===1&&(v.group.visible=!1)}const m=e.field.weatherAt(s.x,s.z,o),x=f.find(({id:p})=>p===m.stormFrontId);let y=pt;const w=x??u[0];if(w){const p=1-k.smoothstep(N(w,s),1600,6500),v=.22+.78*k.smoothstep(e.field.clock.clockAt(o).sunlight,0,.73),d=k.smoothstep(m.stormIntensity,.12,.92),g=1-k.smoothstep(s.y,w.baseHeight*.85,w.baseHeight);y=[.043*v,.066*v,.105*v,p*w.strength*g*(.8+.16*d)]}this.shade.update(u,h,n,a,y),this.drops.update(s,m,x&&vt(x),o,e.windAt,e.floor,i),this.updatePeaks(e,s,o),Q.set(t,{field:e.field,time:o,observer:s,fronts:u,precipitation:!!l||this.drops.mesh.visible||this.peaks.group.visible,mist:y,flash:e.cloudFlash}),this.metrics={fronts:u.length,nearPrecipitation:this.drops.mesh.visible,rainRate:m.rainRate,snowRate:m.snowRate,lightning:n>.04,shade:m.transmission}}updatePeaks(t,e,s){const{origin:o,radius:r}=te;if(this.peaks.group.visible=!1,Math.hypot(e.x-o.x,e.z-o.z)>2600)return;const i=t.field.weatherAt(o.x,o.z,s);if(i.snowRate<2||i.stormIntensity>.3)return;const f=Math.hypot(i.cloudWind.x,i.cloudWind.z),u=f>.001?{x:i.cloudWind.x/f,z:i.cloudWind.z/f}:{x:1,z:0};this.peaks.update({center:o,heading:u,halfWidth:r,halfLength:r*.8,base:560},Math.min(.62,i.snowRate/75),1,t.windAt)}}function N(c,t){return Math.hypot(c.center.x-t.x,c.center.z-t.z)-Math.max(c.halfLength,c.halfWidth)}class gt{constructor(t,e,s,o=t.weather){this.air=t,this.queries=e,this.field=o,this.lastTime=s}air;queries;field;flash;cloudFlash;heard=new Set;strikes=new Map;recentFronts=new Map;lastTime;floor=(t,e)=>Math.max(this.queries.waterAt(t,e).level,this.queries.groundAt(t,e)?.height??wt);windAt=(t,e,s)=>{const o=this.field.weatherAt(t,s,this.lastTime),{river:r}=this.air.airAt(t,e,s,this.lastTime),i=k.clamp((e-this.floor(t,s))/320,0,1);return{x:ct(o.surfaceWind.x,o.cloudWind.x,i)+r.x,z:ct(o.surfaceWind.z,o.cloudWind.z,i)+r.z}};update(t,e,s){const o=this.lastTime;this.lastTime=t,this.flash=void 0,this.cloudFlash=void 0;for(const r of this.field.frontsAt(t))this.recentFronts.set(r.id,r);for(const[r,i]of this.recentFronts){if(t-i.startsAt-i.durationSeconds>13){this.recentFronts.delete(r);continue}const f=Math.max(0,xt(i,t-13)-1),u=xt(i,t+ot);for(let h=f;h<=u;h++){const n=qt(i,h);if(n>t+ot||t-n>13)continue;const l=`${i.id}:${h}:${n}`;this.strikes.has(l)||this.strikes.set(l,Zt(this.field,i.id,h,n,this.floor));const a=this.strikes.get(l);if(!a)continue;const m=t-n;m>=0&&m<.38&&(!this.flash||this.flash.at<n)&&(this.flash=a);const x=Kt(m);if(x>(this.cloudFlash?.power??0)){const{x:g,y:z,z:C}=a.origin;this.cloudFlash={position:{x:g,y:z+(m>1?160:25),z:C},power:x}}if(!s||m<0)continue;o<n&&s("weather.lightning",a);const{x:y,y:w,z:p}=a.impact,v=Math.hypot(e.x-y,e.y-w,e.z-p),d=n+v/jt;v<=4200&&o<=d&&d<=t&&!this.heard.has(l)&&(this.heard.add(l),s(mt,{cue:mt,strikeId:a.id,position:a.impact,distance:v,at:d}))}}this.strikes.size>32&&this.strikes.delete(this.strikes.keys().next().value),this.heard.size>32&&this.heard.delete(this.heard.values().next().value)}}const st="storm-coming-harbour",B="storm-over-harbour",V="storm-under-bank",yt="storm-harbour-shot";class ae{constructor(t,e,s,o){this.visuals=t,this.sim=e,this.environment=s,this.solo=o}visuals;sim;environment;solo;run;weather;shot;tick(){const{tick:t,gull:e,screen:s}=this.sim.state,o=this.shot;if(o&&(this.solo||o.id===s)){this.sim.teleport(o.listener,o.heading,.22);return}this.currentWeather().update(t*D,e.position,(r,i)=>this.sim.fact(r,i))}draw(t,e){const{tick:s,screen:o,gull:r}=this.sim.state;if(this.solo&&!this.shot){const f=this.solo.shot===V?V:this.solo.shot===B?B:st;this.enter(f)}const i=this.shot;if(i&&(this.solo||o===i.id)&&t instanceof Ht){const{position:f,target:u,fov:h}=i.camera;t.position.set(f.x,f.y,-f.z),t.lookAt(u.x,u.y,-u.z),t.fov!==h&&(t.fov=h,t.updateProjectionMatrix());const n=this.solo&&!this.solo.shot?i.time+e:i.time,{weather:l}=i;l.update(n,i.listener),this.visuals.prepare(l,i.listener,n,yt);return}this.shot=void 0,this.visuals.prepare(this.currentWeather(),r.position,s*D)}enter(t){const e=t===V,s=t===B,{manifests:o}=this.environment,i=o.find(R=>R.id==="home-lookkit")??o.find(R=>R.id==="graybox-a");if(!i)return;const{origin:f,anchors:u}=i,h={x:f.x+u.entry.position.x,y:f.y,z:f.z+u.entry.position.z},n=e?.85:0,l=this.environment.airFor(this.sim.state),a=new Ot(this.sim.state.seed,o.map(({id:R,origin:_,farProxy:L})=>({id:R,origin:_,radius:L.radius})),new _t);a.clock.setHour(13.2);const m=new gt(l,this.environment.queries,n,a),x=s?{x:h.x+20,y:h.y+82,z:h.z+116}:{x:h.x+20,y:h.y+60,z:h.z+116},y=s?{x:h.x-30,y:h.y+10,z:h.z-500}:{x:h.x-100,y:h.y+490,z:h.z-2800},w=Math.hypot(y.x-x.x,y.z-x.z),p={x:(y.x-x.x)/w,z:(y.z-x.z)/w},v=e?{x:h.x+225,z:h.z-1870}:s?{x:h.x,z:h.z-884}:{x:x.x+p.x*5e3,z:x.z+p.z*5e3},d=e?{x:-12,z:-15}:{x:-p.x*a.tuning.front.speed,z:-p.z*a.tuning.front.speed},g=e?100:45,z={id:yt,startsAt:n-g,durationSeconds:a.tuning.front.durationSeconds,velocity:d,origin:{x:v.x-g*d.x,z:v.z-g*d.z},halfLength:a.tuning.front.halfLength,halfWidth:a.tuning.front.halfWidth,baseHeight:a.tuning.front.baseHeight,depth:a.tuning.front.depth,intensity:1};m.field.scheduleFront(z);const C=this.currentWeather();C.field.scheduleFront(z),this.saveWeather(C);const A=e?{position:{x:v.x+55,y:77,z:v.z+55},target:{x:v.x-205,y:82,z:v.z-420},fov:60}:{position:x,target:y,fov:s?68:62},{position:b,target:I}=A,M=Math.atan2(I.x-b.x,I.z-b.z);this.sim.state.target=null;const O={x:b.x+12*Math.sin(M),y:b.y-1.7,z:b.z+12*Math.cos(M)};this.sim.teleport(O,M,.22),this.shot={id:t,camera:A,listener:O,heading:M,time:n,weather:m}}registerShots(t,e){t.screens.set(st,()=>{e(),this.enter(st)}),t.screens.set(B,()=>{e(),this.enter(B)}),t.screens.set(V,()=>{e(),this.enter(V)}),t.state.set("storm",()=>this.visuals.metrics),t.actions.set("set_storm_render",({enabled:s})=>(this.visuals.enabled=s!==!1,!0)),t.actions.set("schedule_storm",()=>{const s=this.sim.state.gull.heading,o=this.currentWeather(),r=o.field.scheduleLandfall({id:"storm-test-landfall",startsAt:this.sim.state.tick*D,target:this.sim.state.gull.position,heading:{x:-Math.sin(s),z:-Math.cos(s)}});return this.saveWeather(o),r})}saveWeather(t){const e=this.sim.state,s=Pt(e),o=t.field.save();o.scheduledFronts=o.scheduledFronts.filter(r=>r.id!==s?.id),e.parts.stormWeather=o}currentWeather(){const t=this.sim.state,e=this.environment.airFor(t);return(this.run!==t||this.weather?.air!==e)&&(this.run=t,this.weather=new gt(e,this.environment.queries,t.tick*D),this.weather.update(t.tick*D,t.gull.position)),this.weather}}const ye={layer:"weather",companions:["clouds","sea"],create(c){const t=new ne,e=t.mount(c);let s,o,r;return{connect({sim:i,registrations:f,preview:u,refresh:h,takeOff:n,setHour:l}){const a=ft(i.airAt);if(!a)return;o=i,s=new ae(t,i,a,u);const m=u?u.shot??"storm-coming-harbour":void 0;return s.registerShots(f,()=>{l(13.2),n(),h()}),m},syncWorld(){s?.tick()},prepareObject:i=>t.shade.install(i),update(i){if(o){const{state:f}=o,u=It(f);u&&(r??=new Vt(c));const h=u&&ft(o.airAt)?.airFor(f);r?.update(u,h,f.tick*D)}s?.draw(i.camera,i.seconds),e.update(i)},dispose(){r?.dispose(),e.dispose()}}}};export{ye as effect};
