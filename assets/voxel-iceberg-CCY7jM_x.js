import{d4 as s,d5 as $,d6 as Y,V as Se,aJ as Pe,d7 as Q,d8 as ke,d9 as W,da as ze,db as Ie,dc as D,ae as Ce,$ as se,dd as Ae,de as Le,df as Fe,S as Re,dg as ne,dh as C}from"./session-D1OpId-t.js";import{s as Ee}from"./street-cast-DYn1YrLN.js";import{W as Te,s as ae,a as De}from"./saves-fDXl2A7p.js";import{iceFloor as N,iceSurfaces as Ge}from"./terrain-CCHw6YTR.js";import{g as B}from"./geometry-buffers-DSplFm87.js";import{al as _e,am as $e,ak as pe,cw as me,av as Be,bt as Oe,D as Ke,an as T,cq as U,cx as G,cL as Ve,b$ as qe,cs as ue,dg as Ne,df as w,bL as ie,du as J,cN as Ue,cg as We,ci as je,cS as He,cy as Xe,C as te,V as Ye,ce as Je}from"./three.core-DrcBrzbo.js";import{t as L,P as _,n as ge,r as ce,s as Ze,p as Qe}from"./shore-Dr9oAywG.js";import"./index-DeU9gtLN.js";import"./three-renderer-5QqEX8q-.js";import"./table-VA2NFXTc.js";import"./credits-page-CYo7HhGI.js";import"./music-CSwzV95x.js";const O=[s(174,-.55,-130.12),s(174,3.36,-130.12),s(175.22,3.32,-130.83),s($.x,3.08,$.z),s($.x,2.11,$.z),s($.x,-1.2,$.z),s(181,-1.2,-141.5),s(174,-1.2,-130.12)],ve=1.15,ye=O.map((t,e)=>{const o=O[(e+1)%O.length];return{from:t,to:o,length:Math.hypot(o.x-t.x,o.y-t.y,o.z-t.z)}}),eo=ye.reduce((t,e)=>t+e.length,0);function oo(t){let e=t*ve%eo;for(const{from:o,to:n,length:i}of ye){if(e<i){const a=e/i;return s(o.x+(n.x-o.x)*a,o.y+(n.y-o.y)*a,o.z+(n.z-o.z)*a)}e-=i}return O[0]}const F=(t,e,o)=>s(t,N(t,e,o)+.24,e);function A(t,e,o,n,i){return{id:t,nameKey:e,place:o,position:n,color:i,kind:"item",tags:["trinket"]}}const we=[{...A("frozen-herring","Frozen herring","fishing-shelf",O[0],"#a4d7de"),ownerActor:"ice-fisher",souvenir:"frozen-herring",route:O.map(t=>({position:t})),speed:ve,loop:!0},A("tin-mug","Tin mug","station",F(103,-123),"#c7d9d8"),A("lost-mitten","Lost mitten","station",F(137,-121),"#d96f54"),A("radio-dial","Radio dial","station",F(129,-108),"#ca864b"),A("sample-vial","Sample vial","ice-cave",F(49,-43,24),"#87e5df"),A("ice-core-cap","Ice core cap","ice-cave",F(92,-20,25),"#e89545"),A("seaglass","Sea glass","ice-arch",F(-169,-133),"#71e4c7"),A("tide-gauge-float","Tide gauge float","fishing-shelf",F(185,-139),"#ff964d"),A("survey-pennant","Survey pennant","walrus-shelf",F(-218,-78),"#f5aa43"),A("snow-goggles","Snow goggles","summit",F(62,26),"#a5775d")],to=we.map(({id:t,place:e})=>({id:`find-${t}`,kind:"find",place:e,steps:[{fact:"grabbed",thing:t}],reward:t==="frozen-herring"?{coins:3,souvenir:t}:{coins:1}}));function so(t){const o=new Float32Array(6900);for(let r=0;r<2300;r++)o[r*3]=Y(r,0,17),o[r*3+1]=Y(r,1,17),o[r*3+2]=Y(r,2,17);const n=new _e;n.setAttribute("position",new $e(o,3));const i=new pe({uniforms:{time:{value:t.seconds}},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float time;
      varying float opacity;
      void main() {
        vec3 anchor = (modelMatrix * vec4(0., 0., 0., 1.)).xyz;
        vec3 extent = vec3(112., 56., 112.);
        vec3 drift = vec3(1.4, -1.8 - position.x * 1.1, 0.9) * time;
        vec3 offset = mod(position * extent + drift - cameraPosition + anchor, extent) - extent * 0.5;
        vec3 world = cameraPosition + offset;
        float distanceToIce = length((world - anchor).xz);
        float fade = smoothstep(1.8, 6.0, length(offset)) *
          (1.0 - smoothstep(29.0, 48.0, length(offset))) *
          (1.0 - smoothstep(265.0, 515.0, distanceToIce));
        vec3 local = world - anchor;
        float cave = 1.0 - smoothstep(28.0, 44.0, length((local.xz - vec2(57.0, 28.0)) * vec2(1.0, .55)));
        float shelter = cave * (1.0 - smoothstep(28.0, 47.0, local.y));
        opacity = fade * (1.0 - shelter) * smoothstep(2.0, 15.0, world.y) * 0.62;
        vec4 eye = viewMatrix * vec4(world, 1.);
        gl_Position = projectionMatrix * eye;
        gl_PointSize = clamp((30.0 + position.y * 26.0) / max(1.0, -eye.z), 1.0, 4.0);
      }
    `,fragmentShader:`
      varying float opacity;
      void main() {
        float mask = 1.0 - smoothstep(0.12, 0.5, length(gl_PointCoord - 0.5));
        gl_FragColor = vec4(0.84, 0.94, 1.0, mask * opacity);
      }
    `}),a=new me(n,i);return a.frustumCulled=!1,a}function no(){const t=new Be(1320,166,144,14),e=new pe({transparent:!0,side:Ke,blending:Oe,uniforms:{time:{value:0},strength:{value:0}},vertexShader:`
      uniform float time;
      varying vec2 curtain;
      void main() {
        curtain = uv;
        vec3 p = position;
        float t = uv.x;
        p.y += 35.0 * sin(t * 9.7 + time * .05) + 18. * sin(t * 23.0);
        p.z += 90.0 * cos(t * 17.0 + time * .025) + 33. * sin(t * 31.0);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      uniform float time;
      uniform float strength;
      varying vec2 curtain;
      void main() {
        float x = curtain.x;
        float h = curtain.y;
        float ray = .56 + .24 * sin(x * 531. + sin(x * 96.) * 1.4 + time * .14) + .16 * sin(x * 239.);
        float breadth = smoothstep(0., .17, x) * (1. - smoothstep(.69, 1., x));
        float fold = pow(.5 + .5 * cos(x * 32. + time * .045), 1.45);
        float veil = smoothstep(0., .085, h) * exp(-h * (2.45 + fold)) * (1. - smoothstep(.58, 1., h));
        float edgeDistance = (h - .103) * 12.5;
        float edge = exp(-edgeDistance * edgeDistance) * smoothstep(.06, .09, h);
        vec3 color = mix(vec3(.075, 1., .45), vec3(.39, .32, .95), smoothstep(.18, .72, h));
        float glow = (0.32 + 0.68 * ray) * (0.34 + 0.66 * fold) * veil + edge * fold * .35;
        float opacity = min(.93, strength * breadth * glow);
        float coverage = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
        if (opacity < .003 + .14 * coverage) discard;
        gl_FragColor = vec4(color, opacity);
      }
    `}),o=new T(t,e);return o.position.set(-20,307,-335),o.rotation.y=-.16,o}function ao(t,e,o,n){const i=t.material,a=e.material;i.uniforms.time.value=a.uniforms.time.value=o,a.uniforms.strength.value=n?1.48:0,e.visible=n}function io(t){const e=new U({vertexColors:!0,roughness:.7});return e.onBeforeCompile=o=>{o.uniforms.polarDay=t;const n=`varying vec3 polarPosition, polarNormal;
      flat varying float polarPlane;
      varying vec2 polarFace;`;o.vertexShader=`${n}
${o.vertexShader}`.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      polarPosition = position;
      polarNormal = normal;
      polarPlane = round(dot(position, abs(normal)));
      polarFace = uv;
    `),o.fragmentShader=`${n}
      uniform float polarDay;

      float blockGrain(vec2 p) {
        return fract(21.71 * fract(dot(p, vec2(0.06711, 0.00584))));
      }
    ${o.fragmentShader}`.replace("#include <opaque_fragment>",`
      if (polarFace.y >= 0.0) {
        vec3 p = polarPosition;
        vec3 face = polarNormal;
        float wall = 1.0 - abs(face.y);
        vec2 plane = abs(face.x) > 0.5 ? p.zy : p.xy;
        if (face.y != 0.0) plane = p.xz;
        vec2 grid = (plane - vec2(0.0, 2.0 * wall)) * 0.25;
        vec2 edge = fract(grid + 0.0002);
        vec2 aa = clamp(fwidth(grid), vec2(0.002), vec2(0.14));
        float slabId = floor((polarFace.x + 0.002) / 32.0);
        float snowDepth = polarFace.x - slabId * 32.0;
        float edgeId = floor((polarFace.y + 0.002) * 0.25);
        float recess = clamp(polarFace.y - edgeId * 4.0, 0.0, 1.0);
        vec4 exposed = mod(floor(edgeId / vec4(1.0, 2.0, 4.0, 8.0)), 2.0);
        vec4 distanceToEdge = vec4(edge.x, 1.0 - edge.x, edge.y, 1.0 - edge.y);
        vec4 rim = exposed * (1.0 - smoothstep(vec4(0.015), vec4(0.13) + aa.xxyy, distanceToEdge));
        float slab = blockGrain(vec2(slabId, polarPlane * 0.25));
        float bedding = (plane.x + 0.16 * plane.y) * 0.091;
        vec2 sheetId = vec2(floor(bedding), polarPlane * 0.20);
        float sheet = mix(blockGrain(sheetId), blockGrain(sheetId + vec2(1.0, 0.0)),
          smoothstep(0.10, 0.90, fract(bedding)));
        vec3 iceSun = normalize(vec3(-0.6, 0.7, 0.4));
        #if NUM_DIR_LIGHTS > 0
          iceSun = inverseTransformDirection(directionalLights[0].direction, viewMatrix);
        #endif
        float sunward = max(0.0, dot(face, iceSun));
        float lightU = abs(face.x) > 0.5 ? iceSun.z : iceSun.x;
        float lightV = abs(face.y) > 0.5 ? iceSun.z : iceSun.y;
        vec4 edgeLight = vec4(-lightU, lightU, -lightV, lightV);
        vec4 litRim = rim * clamp(0.42 + edgeLight * 0.65, 0.0, 1.0);
        vec4 shadedRim = rim * max(-edgeLight, 0.0);
        float shine = max(max(litRim.x, litRim.y), max(litRim.z, litRim.w));
        float shade = max(max(shadedRim.x, shadedRim.y), max(shadedRim.z, shadedRim.w));
        float lowSun = 1.0 - smoothstep(0.32, 0.78, iceSun.y);
        float key = clamp(0.14 + 0.94 * sunward + 0.17 * face.z, 0.0, 1.0);
        vec3 cool = vec3(0.029, 0.20, 0.54);
        vec3 pale = vec3(0.52, 0.77, 0.98);
        float frost = 1.0 - smoothstep(1.8, 10.0, snowDepth);
        float blueBedding = smoothstep(0.55, 0.95, sheet) * wall;
        vec3 ice = mix(cool, pale, 0.40 + 0.52 * frost - 0.32 * blueBedding + (slab - 0.5) * 0.24);
        ice *= mix(vec3(0.38, 0.54, 0.83), vec3(1.09, 1.12, 1.12), key);
        ice *= 1.0 - shade * 0.39;
        ice += shine * wall * vec3(0.32, 0.40, 0.41);

        vec3 cyan = mix(vec3(0.008, 0.10, 0.22), vec3(0.024, 0.26, 0.46), sheet);
        ice = mix(ice, cyan, recess * (0.84 - 0.22 * sunward));
        if (face.y < 0.0) ice = mix(ice, cyan * 0.49, 0.82);
        float tide = 1.0 - smoothstep(-0.4, 7.5, p.y);
        ice = mix(ice, vec3(0.010, 0.23, 0.32) * (0.62 + 0.73 * sunward), tide * 0.81);

        float lip = snowDepth + (slab - 0.5) * 0.67;
        float snowLip = 1.0 - smoothstep(1.38, 1.83, lip);
        float underCap = smoothstep(1.35, 1.86, lip) * (1.0 - smoothstep(1.86, 2.45, lip));
        ice *= 1.0 - underCap * wall * (0.23 - 0.085 * sunward);
        float snowCover = max(max(face.y, 0.0), snowLip * wall * smoothstep(-0.10, 0.70, p.y));
        vec3 snow = mix(vec3(0.67, 0.77, 0.91), vec3(1.24, 1.20, 1.11),
          max(face.y * 0.89, key));
        snow *= (0.98 + shine * 0.15 + (slab - 0.5) * 0.045) * (1.0 - 0.26 * recess);
        vec3 daylightIce = mix(ice, snow, snowCover);
        daylightIce *= mix(vec3(0.85, 0.93, 1.0), vec3(1.18, 1.02, 0.79),
          mix(0.46, sunward, lowSun));
        vec3 moonIce = mix(vec3(0.002, 0.0025, 0.002), vec3(0.012, 0.013, 0.011),
          clamp(0.28 + sunward * 0.46 + shine * wall * 0.24 - shade * 0.12, 0.0, 1.0));
        moonIce += shine * wall * vec3(0.012, 0.012, 0.010);
        outgoingLight = mix(outgoingLight, daylightIce, polarDay * 0.89);
        outgoingLight = mix(outgoingLight, moonIce, 1.0 - polarDay);
      }
      #include <opaque_fragment>
    `)},e}const co=["seal","puffin"],ro=[0,2,3,4,6,7],lo=[[-126,-145],[-117,-134],[-108,-143],[-99,-135],[-90,-138],[-81,-135]],re=1,fo=[[-113,-103],[-106,-100],[-98,-101],[-91,-99],[-17,-102],[-10,-102],[-3,-104],[16,-103],[23,-102],[30,-99]],ho=[[164,-140,-.83],[159,-144,.52],[155,-139,-.46],[-128,-149,.27],[-120,-149,-1.07]],po=[...[-3.4,2.7].map((t,e)=>{const[o,n,,i]=W[re];return{id:`walrus-${e+1}`,archetype:"walrus",position:s(o+2.5,i,n+t),floe:re,heading:Math.PI+(e===0?.85:-.7)}}),...lo.map(([t,e],o)=>({id:`walrus-${o+3}`,archetype:"walrus",position:s(t,N(t,e),e)})),...ro.map((t,e)=>{const[o,n,,i]=W[t];return{id:`seal-${e+1}`,archetype:"seal",position:s(o,i,n),floe:t}}),...fo.map(([t,e],o)=>({id:`puffin-${o+1}`,archetype:"puffin",position:s(t,N(t,e),e)})),...ho.map(([t,e,o],n)=>({id:`penguin-${n+1}`,archetype:"penguin",position:s(t,N(t,e),e),heading:o}))];async function mo(t){const e=new Se,o=await Promise.allSettled(co.map(async a=>{const r=Pe.archetypes[a].model,v=await fetch(`./${r.slice(1)}`,{signal:t});if(!v.ok)throw new Error(`Could not load Blockhorn cast: ${r}`);return[a,await e.parseAsync(await v.arrayBuffer(),"")]})),n=o.flatMap(a=>a.status==="fulfilled"?[a.value]:[]),i=o.find(a=>a.status==="rejected");if(i||t.aborted){for(const[,a]of n)xe(a.scene);throw t.throwIfAborted(),i?.reason}return Object.fromEntries(n)}function xe(t){const e=new Set;t.traverse(o=>{if(o instanceof me||o instanceof T){e.add(o.geometry);for(const n of[o.material].flat()){e.add(n);for(const i of Object.values(n))i instanceof qe&&e.add(i)}}o instanceof ue&&e.add(o.skeleton)});for(const o of e)o.dispose()}function uo(t){const e=new _;function o(n,i,a,r,v,h=0){e.add(new w(1,9,6).scale(i,a,r).rotateX(h),n,v)}o(s(0,.66,-.39),.86,.66,1.54,"#80584b",.14),o(s(0,.8,.47),.79,.77,.86,"#956557"),o(s(0,1.15,1.03),.61,.59,.57,"#b2806d"),o(s(0,1.04,1.45),.42,.27,.28,"#a57969");for(const n of[-1,1])o(s(n*.19,1.08,1.64),.2,.16,.11,"#c58e72"),o(s(n*.38,1.39,1.38),.045,.045,.035,"#251d29"),o(s(n*.78,.19,.23),.26,.14,.62,"#684d48",.12),o(s(n*.34,.14,-1.69),.29,.14,.52,"#715149"),e.rod(s(n*.22,1.04,1.55),s(n*.22,.65,1.63),.093,"#f5dfbc"),e.add(new Ne(.094,.38,7).rotateZ(Math.PI).rotateX(-.22),s(n*.22,.47,1.65),"#f5dfbc");return o(s(0,1.14,1.72),.13,.083,.066,"#65483f"),e.mesh(t)}function go(t){const e=new _;e.add(new w(1,9,6).scale(.92,.72,1.91).rotateX(-.16),s(0,.7,-.3),"#4c6373"),e.add(new w(1,8,5).scale(.54,.58,.67),s(0,1.17,1.13),"#819ca4"),e.add(new w(1,7,5).scale(.45,.29,.42),s(0,1.02,1.54),"#afc3c5");for(const o of[-1,1])e.add(new w(1,7,4).scale(.25,.15,.71).rotateY(o*.46),s(o*.43,.18,-1.92),"#394e60"),e.add(new w(1,7,4).scale(.57,.13,.28),s(o*.64,.27,.31),"#394e60");return e.mesh(t)}function vo(t){const e=new _;e.box(s(0,.49,-.38),1.52,.94,2.72,"#465b67"),e.box(s(0,.84,.17),1.33,.6,1.49,"#536d78"),e.box(s(0,1.12,1),.91,.91,1.03,"#6b858d"),e.box(s(0,.94,1.56),.7,.41,.42,"#abc1c1"),e.box(s(0,1.09,1.79),.27,.16,.07,"#263946");for(const o of[-1,1])e.box(s(o*.35,.18,-1.94),.46,.35,.85,"#364a58"),e.box(s(o*.8,.25,.3),.6,.28,.89,"#3c5260"),e.box(s(o*.32,1.32,1.52),.12,.12,.03,"#263946");return e.mesh(t)}function yo(t){const e=new _,o="#243443";e.box(s(0,.85,0),.74,1.3,.67,o),e.box(s(0,.86,.32),.57,1.12,.2,"#fff2dc"),e.box(s(0,1.61,.07),.62,.5,.61,o),e.box(s(0,1.44,.38),.39,.25,.12,"#ffdd9d"),e.box(s(0,1.52,.52),.22,.14,.25,"#dba053");for(const n of[-1,1])e.box(s(n*.42,.79,-.1),.19,.75,.45,"#182b3b"),e.box(s(n*.2,.12,.17),.29,.23,.47,"#766058"),e.box(s(n*.17,1.72,.38),.06,.06,.015,"#f2e9e1");return e.mesh(t)}function wo(t){const e=new _;e.add(new w(1,8,6).scale(.57,.83,.48),s(0,.88,-.1),"#243743"),e.add(new w(1,8,6).scale(.49,.66,.34),s(0,.9,.23),"#fff8e9"),e.add(new w(1,8,5).scale(.44,.46,.41),s(0,1.66,.12),"#23333d"),e.add(new w(1,7,5).scale(.43,.31,.29),s(0,1.63,.37),"#fff8e9"),e.add(new w(1,6,4).scale(.25,.27,.42),s(0,1.53,.67),"#ff8536");for(const o of[-1,1])e.box(s(o*.23,.08,.27),.28,.16,.44,"#ea7834");return e.mesh(t)}function xo(t){const e=new _,o="#f08d35",n="#b6512f",i="#263746",a="#e6d8bb";e.box(s(0,.82,.02),.6,.62,.44,o),e.box(s(0,.51,-.07),.57,.18,.39,n),e.box(s(0,1.18,-.025),.56,.18,.52,n),e.box(s(0,.84,.25),.42,.08,.035,"#f5b657"),e.add(new w(1,9,6).scale(.31,.33,.28),s(0,1.44,.025),o),e.add(new w(1,8,6).scale(.25,.25,.18),s(0,1.41,.17),a),e.add(new w(1,8,6).scale(.16,.18,.11),s(0,1.41,.26),"#c89573"),e.box(s(0,1.45,.355),.27,.073,.044,"#384c52"),e.box(s(0,1.23,.26),.29,.11,.16,"#a44b39");for(const y of[-.18,.18])e.rod(s(y,.5,.04),s(y,.44,.34),.12,"#455866"),e.rod(s(y,.45,.34),s(y,.1,.36),.105,"#3a4a57"),e.box(s(y,.07,.46),.2,.14,.31,i);e.rod(s(-.26,1.04,.05),s(-.34,.72,.16),.099,n),e.rod(s(-.34,.72,.16),s(-.2,.62,.38),.076,o),e.box(s(-.2,.62,.38),.14,.14,.13,i);const r=s(.26,1.07,.065),v=new _;v.rod(r,s(.4,.91,.2),.106,n),v.rod(s(.4,.91,.2),s(.21,1.06,.34),.077,o),v.box(s(.21,1.06,.34),.15,.15,.14,i);const h=v.mesh(t);return h.name="fisher-arm",h.position.copy(L(r)),h.geometry.translate(-h.position.x,-h.position.y,-h.position.z),new G().add(e.mesh(t),h)}function bo(t,e){const o=uo(e),n=go(e),i=vo(e),a=yo(e),r=wo(e);return[...po.map((v,h)=>{const{archetype:y,position:u,heading:M,floe:g}=v;if(y==="walrus"){const c=o.clone();return c.scale.setScalar(g===void 0?2.84+h%4*.32:1.95),{node:c,position:u,heading:M??Math.sin(h*1.2)*.54,pose:"idle",floe:g}}if(M!==void 0){const c=a.clone();return c.scale.setScalar(1.47+h%3*.13),{node:c,position:u,heading:M,pose:"idle",daylightOnly:!0}}const p=y==="seal"?"seal":"puffin",S=t[p],x=ke(S.scene),P=p==="seal";x.scale.multiplyScalar(P?2.72:4.1);const k=P?new G().add(n.clone(),i.clone()):r.clone();return k.scale.setScalar(P?2.2:2.38),P&&(k.rotation.y=Math.PI),{node:x,distant:k,position:u,heading:P?Math.PI:Math.sin(h*1.3)*.82,clips:S.animations,pose:"idle",floe:g}}),{node:xo(e),position:{...Q,y:2.04},heading:Math.PI,pose:"sit"}]}function Mo(t,e){t.position.copy(L(e.position)),t.rotation.y=Math.PI-e.heading}class le{constructor(e,o){this.node=e,this.actor=o,o.clips&&(this.mixer=new Ve(e))}node;actor;mixer;action;pose;update(e,o){if(!(!this.mixer||!this.actor.clips)){if(e!==this.pose){this.action?.stop(),this.pose=e;const n=this.actor.clips.find(i=>i.name===e);n&&(this.action=this.mixer.clipAction(n).play())}this.mixer.setTime(o)}}stop(){this.mixer?.stopAllAction(),this.mixer?.uncacheRoot(this.node)}}const q="blockhorn-scenery",ee="blockhorn-ice-material",oe="blockhorn-cave-material",de=new te(ge),fe=new te("#e83f32"),he=new te("#ffc32c");function So(){const t=new U({vertexColors:!0,roughness:.66,emissive:"#90f0ff",emissiveIntensity:1.12});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      totalEmissiveRadiance *= vColor.rgb;
    `)},t}function Po(){const t=new G;for(const[e,o,n,i,a]of[[54,21,-81,2600,37],[-78,12,-109,1300,24],[64,25,5,1900,31]]){const r=new Je("#52deff",i,a);r.position.copy(L(s(e,o,n))),t.add(r)}return t}function Z(t,e){const o=t*1.83,n=e*.043+o,i=e*.031+o;return s(Math.sin(n)*2.8,Math.sin(n*2.4)*.18,Math.cos(i)*2.2)}class j extends G{source;copies=new Map;actors=[];fleeing=new Map;frame={seconds:0,fishingSeconds:0};preview;clock=new Te;airSeconds=0;night=!1;daylight={value:0};lamps;cave;redPaint;yellowPaint;static async load(e,o){const n=await o;e.throwIfAborted();const i=await mo(e),a=new j,r=ze(new URLSearchParams(location.search));r?.kind==="island"&&r.name==="voxel-iceberg"&&r.shot&&(a.preview={seconds:r.shot.seconds,hour:r.shot.view?.hour});const v=io(a.daylight),h=new U({vertexColors:!0,roughness:.7}),y=a.cave=So(),u=new U({vertexColors:!0,roughness:.85}),M=a.redPaint=new U({color:ge,roughness:.85}),g=a.yellowPaint=M.clone(),p=a.lamps=new ie({vertexColors:!0});a.actors=bo(i,u);const S=so(a.frame),x=no(),P=new G;for(const{geometry:l,heading:f}of n.floes){const z=new T(B(l),u);z.rotation.y=f,P.add(z)}const k=new G;for(const l of a.actors)if(l.clips){const f=new J;f.addLevel(l.node,0),l.distant&&f.addLevel(l.distant,l.floe!==void 0?145:120),k.add(f)}else k.add(l.node);const c=new Ue(.047,.047,1,6).translate(0,-.5,0),m=new T(c,new ie({color:"#313a4a"}));m.position.copy(L(ce));const d=new G,R=[u,p,M,g];n.station.forEach((l,f)=>d.add(new T(B(l),R[f])));const b=new We(B(n.brash),u,n.brashMatrices.length/16);b.instanceMatrix=new je(n.brashMatrices,16),a.add(d,new T(B(n.fishing),u),P,k,m,S,x,new T(B(n.herring),u),new T(B(n.arch),h),Po(),b);const I=a.actors.map(({node:l},f)=>new le(l,a.actors[f]));return a.apply(a,I),a.addEventListener("removed",()=>I.forEach(l=>l.stop())),{scenery:a,ice:v,cave:y,release(){I.forEach(l=>l.stop());for(const l of a.copies.values())l.forEach(f=>f.stop());a.copies.clear(),xe(a),v.dispose(),y.dispose();for(const l of Object.values(i))l.scene.traverse(f=>{f instanceof ue&&f.skeleton.dispose()})}}}copy(e,o=!0){return super.copy(e,o),o&&(this.source=e,e.copies.set(this,[])),this}updateMatrixWorld(e){if(this.source){const o=this.source.copies.get(this);o&&!o.length&&this.source.actors.forEach((n,i)=>{const a=this.children[3].children[i];o.push(new le(a instanceof J?a.levels[0].object:a,n))}),this.source.apply(this,o??[])}super.updateMatrixWorld(e)}advance(e){this.frame=e;for(const[o,n]of this.copies){let i=!1;for(let a=o.parent;a;a=a.parent)if(a instanceof He){i=!0;break}i||(n.forEach(a=>a.stop()),this.copies.delete(o))}}renderFrame({hour:e,seconds:o}){this.clock.setHour(this.preview?.hour??e);const n=this.clock.clockAt();this.night=n.night;const i=Xe.smoothstep(n.sunlight,.03,.39);this.daylight.value=i,this.redPaint&&this.yellowPaint&&(this.redPaint.color.copy(de).lerp(fe,i),this.yellowPaint.color.copy(de).lerp(he,i),this.redPaint.emissive.copy(fe).multiplyScalar(.095*i),this.yellowPaint.emissive.copy(he).multiplyScalar(.14*i)),this.airSeconds=this.preview?.seconds??o,this.lamps?.color.setScalar(this.night?1.55:1),this.cave&&(this.cave.emissiveIntensity=this.night?1.35:1.12)}apply(e,o){const[,,n,i,a,r,v,h,,,y]=e.children,{position:u,stolen:M,fisher:g}=this.frame,p=this.preview?.seconds??this.frame.seconds,S=this.preview?.seconds??this.frame.fishingSeconds;y.visible=!this.night,y.position.set(Math.sin(p*.052)*.64,Math.sin(p*.78)*.11,(Math.cos(p*.063)-1)*.42),ao(r,v,this.airSeconds,this.night),n.children.forEach((c,m)=>{const[d,R]=W[m],b=Z(m,p);c.position.copy(L(s(d+b.x,b.y,R+b.z)))});const x=oo(S);this.actors.forEach((c,m)=>{const d=i.children[m];c.daylightOnly&&(d.visible=!this.night);const R=p+m*.43;let b=c.pose;if(Mo(d,c),c.floe!==void 0&&!c.clips)d.position.add(L(Z(c.floe,p)));else if(c.floe!==void 0){const I=W[c.floe],l=Z(c.floe,p),f=u&&Math.hypot(u.x-c.position.x,u.y-c.position.y,u.z-c.position.z)<11,z=this.fleeing.get(m);f&&z===void 0&&this.fleeing.set(m,p),!f&&z!==void 0&&p-z>16&&this.fleeing.delete(m);const E=z===void 0?0:Math.min(1,(p-z)/3.2),K=z===void 0?0:Math.max(0,Math.min(12,p-z-3.2)),be=I[2]*.83,Me=Math.max(0,(E-.64)/.36);if(d.position.add(L(s(l.x,l.y-(I[3]+.26)*Me**2,l.z-E*be-K))),d.rotation.x=.24*Math.sin(Math.PI*E),b=E>=1?"swim":E>0?"flee":c.pose,d instanceof J){const H=d.levels[1],X=!this.night&&E===0;H.distance=X?.01:145,H.object.children[0].visible=!X,H.object.children[1].visible=X}}else if(b==="sit"){const I=g&&(g.reaction||g.clip==="walk"),l=d.getObjectByName("fisher-arm");if(l.rotation.set(0,0,0),I){d.position.copy(L(g.position)),d.rotation.y=Math.PI-g.heading;const f=Math.min(1,Math.hypot(g.velocity.x,g.velocity.z));d.rotation.x=.14*f,d.position.y+=.12*f*Math.abs(Math.sin(p*9)),l.rotation.x=g.clip==="shoo"?-1.12-.46*Math.sin(p*12):.6*f*Math.sin(p*9)}else d.rotation.x=-Math.max(0,x.y-2)*.045}else c.clips||(d.scale.y=d.scale.x*(1+.022*Math.sin(R*1.6)));o[m]?.update(b,R)});const P=!M&&x.y>2&&x.x<175.9?x:s(Ie.x,.05,ce.z),k=L(P).sub(a.position);a.scale.y=k.length(),a.quaternion.setFromUnitVectors(new Ye(0,-1,0),k.normalize()),h.visible=!M&&x.y>.12,h.position.copy(L(x)),h.rotation.set(-1.13,S*2.1,.06*Math.sin(S*8))}}const V=(t,e)=>s(t,N(t,e),e),ko={landmarks:[...Le,{id:"ice-cave",position:Fe}],actors:{individuals:[...Ee("station",101,[V(C.x-10,C.z-4),V(C.x-5,C.z-4),V(C.x-2,C.z-7),V(C.x-10,C.z-7)],[["ranger","notice"],["maintenance-worker","shoo"]]),{id:"CHARACTER0103",archetype:"penguin",place:"station",position:V(C.x-16,C.z-3),behavior:{noticeRange:6,reactions:{close:"flee",squawk:"flee"}}}]},finds:we,rules:to,assetKeys:[q,ee,oe],metadata:{climate:"snow",latitude:"polar"}},$o={manifest:D,async loadContent({signal:t}){return t.throwIfAborted(),ko},async buildChunk({key:t,signal:e}){if(e.throwIfAborted(),t===Ae)return{models:[{assetKey:q,position:s(0,0,0)}],surfaces:{boxes:Qe,waterAt:Ze}};const o=await se("ice",{key:t},e),{mesh:n,glow:i}=o,a=[];return n&&a.push({...n,materialKey:ee}),i&&a.push({...i,materialKey:oe}),{meshes:a,surfaces:Ge(t,o)}},async loadAssets(t,{signal:e}){if(!t.includes(q))return{handles:new Map,release(){}};const{scenery:o,ice:n,cave:i,release:a}=await j.load(e,se("polarProps",{},e));return{handles:new Map([[q,o],[ee,n],[oe,i]]),release:a}},activate({assets:t,facts:e,ticks:o,frames:n,state:i,seed:a,queries:r,emitFact:v}){const h=t.handles.get(q);if(!(h instanceof j))return()=>{};const y=n.subscribe(c=>h.renderFrame(c));let u=typeof i.fishingSeconds=="number"?i.fishingSeconds:0,M=i.herringStolen===!0;const g=new Ce(D.id,{individuals:[{id:"ice-fisher",archetype:"fisher",position:Q,day:{position:Q,heading:Math.PI,activities:["sit"]},behavior:{reactions:{close:"ignore",theft:"chase",squawk:"shoo"}}}]},a),p=g.actors[0];let S;const x=e.subscribe(({type:c,data:m})=>{const d=m;c==="squawked"&&d?.position&&g.stimulate({kind:"squawk",position:ae(d.position,D.origin)}),!(c!=="grabbed"||d?.thing!==`${D.id}:frozen-herring`)&&(i.herringStolen=M=!0,d.actor===p.id&&g.stimulate({kind:"theft",actor:p.id,thing:d.thing}))}),P=c=>{const m=c.tick*Re,d=ae(c.position,D.origin);if(S??=m-ne,m-S>=ne-1e-7){S=m;const{x:R,y:b,z:I}=D.origin;for(const l of g.update(c.tick,m,{gull:d,gullMode:"flying",night:!1,rain:!1,groundAt:r&&((f,z,E)=>{const K=r.groundAt(f+R,z+I,E+b);return K&&{...K,height:K.height-b}})})){const f=l.data;v?.({...l,data:f.position?{...f,position:De(f.position,D.origin)}:f})}}u+=c.dt,i.fishingSeconds=u,h.advance({seconds:m,position:d,fisher:p,fishingSeconds:u,stolen:M})},k=o.subscribe(P);return()=>{x(),k(),y()}}};export{$o as island};
