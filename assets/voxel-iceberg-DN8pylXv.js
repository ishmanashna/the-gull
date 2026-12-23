import{dJ as s,dK as $,dL as Q,ai as Ie,bu as Ce,dM as te,dN as Ae,dO as j,w as Le,dP as Re,dQ as Fe,dR as B,aI as Ee,g as ne,dS as Ge,dT as N,dU as Te,dV as Be,S as _e,dW as ae,dX as C}from"./session-DBfKj9O9.js";import{s as De}from"./street-cast-DYn1YrLN.js";import{p as ce,n as $e}from"./saves-BER824Jo.js";import{iceFloor as H,iceSurfaces as Oe}from"./terrain-Dzsj-NVl.js";import{g as O}from"./geometry-buffers-B9vEIdPd.js";import{z as Ke,G as Ue,v as ve,cE as ye,aB as qe,bz as Ne,D as Ve,i as T,cc as W,cd as _,da as je,b$ as We,cA as we,df as He,c9 as x,j as re,dw as Z,ca as Xe,cp as Ye,cr as Je,d3 as Qe,cF as Ze,C as ie,a as et,cn as tt}from"./three.core-DvL5gYHw.js";import{t as R,P as D,n as xe,r as le,s as ot,p as st}from"./shore-BafOdMMm.js";import{m as q,a as de}from"./outer-work-BME4gP0x.js";import"./three-renderer-DV8r6ogm.js";import"./settings-Bhg-HPKw.js";import"./index-BWycBuB3.js";import"./table-C3qpPaAt.js";import"./credits-page-bhPUCgbp.js";import"./modules-_4nD2oFH.js";const K=[s(174,-.55,-130.12),s(174,3.36,-130.12),s(175.22,3.32,-130.83),s($.x,3.08,$.z),s($.x,2.11,$.z),s($.x,-1.2,$.z),s(181,-1.2,-141.5),s(174,-1.2,-130.12)],be=1.15,Me=K.map((o,e)=>{const t=K[(e+1)%K.length];return{from:o,to:t,length:Math.hypot(t.x-o.x,t.y-o.y,t.z-o.z)}}),it=Me.reduce((o,e)=>o+e.length,0);function nt(o){let e=o*be%it;for(const{from:t,to:i,length:a}of Me){if(e<a){const n=e/a;return s(t.x+(i.x-t.x)*n,t.y+(i.y-t.y)*n,t.z+(i.z-t.z)*n)}e-=a}return K[0]}const E=(o,e,t)=>s(o,H(o,e,t)+.24,e);function L(o,e,t,i,a){return{id:o,nameKey:e,place:t,position:i,color:a,kind:"item",tags:["trinket"]}}const Se=[{...L("frozen-herring","Frozen herring","fishing-shelf",K[0],"#a4d7de"),ownerActor:"ice-fisher",souvenir:"frozen-herring",route:K.map(o=>({position:o})),speed:be,loop:!0},L("tin-mug","Tin mug","station",E(103,-123),"#c7d9d8"),L("lost-mitten","Lost mitten","station",E(137,-121),"#d96f54"),L("radio-dial","Radio dial","station",E(129,-108),"#ca864b"),L("sample-vial","Sample vial","ice-cave",E(49,-43,24),"#87e5df"),L("ice-core-cap","Ice core cap","ice-cave",E(92,-20,25),"#e89545"),L("seaglass","Sea glass","ice-arch",E(-169,-133),"#71e4c7"),L("tide-gauge-float","Tide gauge float","fishing-shelf",E(185,-139),"#ff964d"),L("survey-pennant","Survey pennant","walrus-shelf",E(-218,-78),"#f5aa43"),L("snow-goggles","Snow goggles","summit",E(62,26),"#a5775d")],at=Se.map(({id:o,place:e})=>({id:`find-${o}`,kind:"find",place:e,steps:[{fact:"grabbed",thing:o}],reward:o==="frozen-herring"?{coins:3,souvenir:o}:{coins:1}}));function ct(o){const t=new Float32Array(6900);for(let c=0;c<2300;c++)t[c*3]=Q(c,0,17),t[c*3+1]=Q(c,1,17),t[c*3+2]=Q(c,2,17);const i=new Ke;i.setAttribute("position",new Ue(t,3));const a=new ve({uniforms:{time:{value:o.seconds}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),n=new ye(i,a);return n.frustumCulled=!1,n}function rt(){const o=new qe(1320,166,144,14),e=new ve({transparent:!0,side:Ve,blending:Ne,uniforms:{time:{value:0},strength:{value:0}},vertexShader:`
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
    `}),t=new T(o,e);return t.position.set(-20,307,-335),t.rotation.y=-.16,t}function lt(o,e,t,i){const a=o.material,n=e.material;a.uniforms.time.value=n.uniforms.time.value=t,n.uniforms.strength.value=i?1.48:0,e.visible=i}function dt(o){const e=new W({vertexColors:!0,roughness:.7});return e.onBeforeCompile=t=>{t.uniforms.polarDay=o;const i=`varying vec3 polarPosition, polarNormal;
      flat varying float polarPlane;
      varying vec2 polarFace;`;t.vertexShader=`${i}
${t.vertexShader}`.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      polarPosition = position;
      polarNormal = normal;
      polarPlane = round(dot(position, abs(normal)));
      polarFace = uv;
    `),t.fragmentShader=`${i}
      uniform float polarDay;

      float blockGrain(vec2 p) {
        return fract(21.71 * fract(dot(p, vec2(0.06711, 0.00584))));
      }
    ${t.fragmentShader}`.replace("#include <opaque_fragment>",`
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
        // Snow stays below white: each tread takes its own blue, drifts cross it, and only the lit lip is bright.
        float tread = blockGrain(vec2(floor((p.y + 0.1) * 0.25), 7.0));
        vec3 snow = mix(vec3(0.43, 0.60, 0.86), vec3(0.90, 0.93, 0.96), clamp(0.12 + 0.86 * key, 0.0, 1.0));
        snow *= 1.0 + face.y * ((tread - 0.5) * 0.17 + (sheet - 0.5) * 0.09) + (slab - 0.5) * 0.045;
        float innerEdge = max(max(exposed.x * (1.0 - edge.x), exposed.y * edge.x), max(exposed.z * (1.0 - edge.y), exposed.w * edge.y));
        snow *= mix(vec3(1.0), vec3(0.83, 0.91, 0.99), face.y * smoothstep(0.15, 0.80, innerEdge));
        snow += face.y * shine * vec3(0.17, 0.14, 0.09);
        snow *= 1.0 - 0.26 * recess;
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
    `)},e}const ft=["seal","puffin"],ht=[0,2,3,4,6,8],pt=[[-126,-145],[-117,-134],[-108,-143],[-99,-135],[-90,-138],[-81,-135]],fe=1,mt=[[-113,-103],[-106,-100],[-98,-101],[-91,-99],[-17,-102],[-10,-102],[-3,-104],[16,-103],[23,-102],[30,-99]],ut=[[7,-4.2,.8,-.83],[7,-2.1,-.8,.52],[7,0,.8,-.46],[7,2.1,-.8,.27],[7,4.2,.8,-1.07]],gt=[...[-3.4,2.7].map((o,e)=>{const[t,i,,a]=j[fe];return{id:`walrus-${e+1}`,archetype:"walrus",position:s(t+2.5,a,i+o),floe:fe,heading:Math.PI+(e===0?.85:-.7)}}),...pt.map(([o,e],t)=>({id:`walrus-${t+3}`,archetype:"walrus",position:s(o,H(o,e),e)})),...ht.map((o,e)=>{const[t,i,,a]=j[o];return{id:`seal-${e+1}`,archetype:"seal",position:s(t,a,i),floe:o}}),...mt.map(([o,e],t)=>({id:`puffin-${t+1}`,archetype:"puffin",position:s(o,H(o,e),e)})),...ut.map(([o,e,t,i],a)=>{const[n,c,,u]=j[o];return{id:`penguin-${a+1}`,archetype:"penguin",position:s(n+e,u,c+t),heading:i,floe:o}})];async function vt(o){const e=new Ie,t=await Promise.allSettled(ft.map(async n=>{const c=Ce.archetypes[n].model,u=await fetch(`./${c.slice(1)}`,{signal:o});if(!u.ok)throw new Error(`Could not load Blockhorn cast: ${c}`);return[n,await e.parseAsync(await u.arrayBuffer(),"")]})),i=t.flatMap(n=>n.status==="fulfilled"?[n.value]:[]),a=t.find(n=>n.status==="rejected");if(a||o.aborted){for(const[,n]of i)ke(n.scene);throw o.throwIfAborted(),a?.reason}return Object.fromEntries(i)}function ke(o){const e=new Set;o.traverse(t=>{if(t instanceof ye||t instanceof T){e.add(t.geometry);for(const i of[t.material].flat()){e.add(i);for(const a of Object.values(i))a instanceof We&&e.add(a)}}t instanceof we&&e.add(t.skeleton)});for(const t of e)t.dispose()}function yt(o){const e=new D;function t(i,a,n,c,u,h=0){e.add(new x(1,9,6).scale(a,n,c).rotateX(h),i,u)}t(s(0,.66,-.39),.86,.66,1.54,"#80584b",.14),t(s(0,.8,.47),.79,.77,.86,"#956557"),t(s(0,1.15,1.03),.61,.59,.57,"#b2806d"),t(s(0,1.04,1.45),.42,.27,.28,"#a57969");for(const i of[-1,1])t(s(i*.19,1.08,1.64),.2,.16,.11,"#c58e72"),t(s(i*.38,1.39,1.38),.045,.045,.035,"#251d29"),t(s(i*.78,.19,.23),.26,.14,.62,"#684d48",.12),t(s(i*.34,.14,-1.69),.29,.14,.52,"#715149"),e.rod(s(i*.22,1.04,1.55),s(i*.22,.65,1.63),.093,"#f5dfbc"),e.add(new He(.094,.38,7).rotateZ(Math.PI).rotateX(-.22),s(i*.22,.47,1.65),"#f5dfbc");return t(s(0,1.14,1.72),.13,.083,.066,"#65483f"),e.mesh(o)}function wt(o){const e=new D;e.add(new x(1,9,6).scale(.92,.72,1.91).rotateX(-.16),s(0,.7,-.3),"#4c6373"),e.add(new x(1,8,5).scale(.54,.58,.67),s(0,1.17,1.13),"#819ca4"),e.add(new x(1,7,5).scale(.45,.29,.42),s(0,1.02,1.54),"#afc3c5");for(const t of[-1,1])e.add(new x(1,7,4).scale(.25,.15,.71).rotateY(t*.46),s(t*.43,.18,-1.92),"#394e60"),e.add(new x(1,7,4).scale(.57,.13,.28),s(t*.64,.27,.31),"#394e60");return e.mesh(o)}function xt(o){const e=new D;e.box(s(0,.49,-.38),1.52,.94,2.72,"#465b67"),e.box(s(0,.84,.17),1.33,.6,1.49,"#536d78"),e.box(s(0,1.12,1),.91,.91,1.03,"#6b858d"),e.box(s(0,.94,1.56),.7,.41,.42,"#abc1c1"),e.box(s(0,1.09,1.79),.27,.16,.07,"#263946");for(const t of[-1,1])e.box(s(t*.35,.18,-1.94),.46,.35,.85,"#364a58"),e.box(s(t*.8,.25,.3),.6,.28,.89,"#3c5260"),e.box(s(t*.32,1.32,1.52),.12,.12,.03,"#263946");return e.mesh(o)}function bt(o){const e=new D,t="#243443";e.box(s(0,.85,0),.74,1.3,.67,t),e.box(s(0,.86,.32),.57,1.12,.2,"#fff2dc"),e.box(s(0,1.61,.07),.62,.5,.61,t),e.box(s(0,1.44,.38),.39,.25,.12,"#ffdd9d"),e.box(s(0,1.52,.52),.22,.14,.25,"#dba053");for(const i of[-1,1])e.box(s(i*.42,.79,-.1),.19,.75,.45,"#182b3b"),e.box(s(i*.2,.12,.17),.29,.23,.47,"#766058"),e.box(s(i*.17,1.72,.38),.06,.06,.015,"#f2e9e1");return e.mesh(o)}function Mt(o){const e=new D;e.add(new x(1,8,6).scale(.57,.83,.48),s(0,.88,-.1),"#243743"),e.add(new x(1,8,6).scale(.49,.66,.34),s(0,.9,.23),"#fff8e9"),e.add(new x(1,8,5).scale(.44,.46,.41),s(0,1.66,.12),"#23333d"),e.add(new x(1,7,5).scale(.43,.31,.29),s(0,1.63,.37),"#fff8e9"),e.add(new x(1,6,4).scale(.25,.27,.42),s(0,1.53,.67),"#ff8536");for(const t of[-1,1])e.box(s(t*.23,.08,.27),.28,.16,.44,"#ea7834");return e.mesh(o)}function St(o){const e=new D,t="#f08d35",i="#b6512f",a="#263746",n="#e6d8bb";e.box(s(0,.82,.02),.6,.62,.44,t),e.box(s(0,.51,-.07),.57,.18,.39,i),e.box(s(0,1.18,-.025),.56,.18,.52,i),e.box(s(0,.84,.25),.42,.08,.035,"#f5b657"),e.add(new x(1,9,6).scale(.31,.33,.28),s(0,1.44,.025),t),e.add(new x(1,8,6).scale(.25,.25,.18),s(0,1.41,.17),n),e.add(new x(1,8,6).scale(.16,.18,.11),s(0,1.41,.26),"#c89573"),e.box(s(0,1.45,.355),.27,.073,.044,"#384c52"),e.box(s(0,1.23,.26),.29,.11,.16,"#a44b39");for(const y of[-.18,.18])e.rod(s(y,.5,.04),s(y,.44,.34),.12,"#455866"),e.rod(s(y,.45,.34),s(y,.1,.36),.105,"#3a4a57"),e.box(s(y,.07,.46),.2,.14,.31,a);e.rod(s(-.26,1.04,.05),s(-.34,.72,.16),.099,i),e.rod(s(-.34,.72,.16),s(-.2,.62,.38),.076,t),e.box(s(-.2,.62,.38),.14,.14,.13,a);const c=s(.26,1.07,.065),u=new D;u.rod(c,s(.4,.91,.2),.106,i),u.rod(s(.4,.91,.2),s(.21,1.06,.34),.077,t),u.box(s(.21,1.06,.34),.15,.15,.14,a);const h=u.mesh(o);return h.name="fisher-arm",h.position.copy(R(c)),h.geometry.translate(-h.position.x,-h.position.y,-h.position.z),new _().add(e.mesh(o),h)}function kt(o,e){const t=yt(e),i=wt(e),a=xt(e),n=bt(e),c=Mt(e);return[...gt.map((u,h)=>{const{archetype:y,position:g,heading:S,floe:v}=u;if(y==="walrus"){const r=t.clone();return r.scale.setScalar(v===void 0?2.84+h%4*.32:1.95),{node:r,position:g,heading:S??Math.sin(h*1.2)*.54,pose:"idle",floe:v}}if(S!==void 0){const r=n.clone();return r.scale.setScalar(1.47+h%3*.13),{node:r,position:g,heading:S,pose:"idle",daylightOnly:!0}}const p=y==="seal"?"seal":"puffin",k=o[p],b=Ae(k.scene),P=p==="seal";b.scale.multiplyScalar(P?2.72:4.1);const z=P?new _().add(i.clone(),a.clone()):c.clone();return z.scale.setScalar(P?2.2:2.38),P&&(z.rotation.y=Math.PI),{node:b,distant:z,position:g,heading:P?Math.PI:Math.sin(h*1.3)*.82,clips:k.animations,pose:"idle",floe:v}}),{node:St(e),position:{...te,y:2.04},heading:Math.PI,pose:"sit"}]}function Pt(o,e){o.position.copy(R(e.position)),o.rotation.y=Math.PI-e.heading}class he{constructor(e,t){this.node=e,this.actor=t,t.clips&&(this.mixer=new je(e))}node;actor;mixer;action;pose;update(e,t){if(!(!this.mixer||!this.actor.clips)){if(e!==this.pose){this.action?.stop(),this.pose=e;const i=this.actor.clips.find(a=>a.name===e);i&&(this.action=this.mixer.clipAction(i).play())}this.mixer.setTime(t)}}stop(){this.mixer?.stopAllAction(),this.mixer?.uncacheRoot(this.node)}}const V="blockhorn-scenery",oe="blockhorn-ice-material",se="blockhorn-cave-material",pe=new ie(xe),me=new ie("#e83f32"),ue=new ie("#ffc32c");function zt(){const o=new W({vertexColors:!0,roughness:.66,emissive:"#90f0ff",emissiveIntensity:1.12});return o.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      totalEmissiveRadiance *= vColor.rgb;
    `)},o}function It(){const o=new _;for(const[e,t,i,a,n]of[[54,21,-81,2600,37],[-78,12,-109,1300,24],[64,25,5,1900,31]]){const c=new tt("#52deff",a,n);c.position.copy(R(s(e,t,i))),o.add(c)}return o}function ge(o,e,t){o.scale.y=o.scale.x*(1+.022*Math.sin(e*1.6)),o.rotation.z=.025*Math.sin(e*.9+t),o.rotation.y+=.09*Math.sin(e*.31+t)}function ee(o,e){const t=o*1.83,i=e*.043+t,a=e*.031+t;return s(Math.sin(i)*2.8,Math.sin(i*2.4)*.18,Math.cos(a)*2.2)}class X extends _{source;copies=new Map;actors=[];fleeing=new Map;frame={seconds:0,fishingSeconds:0};preview;clock=new Le;airSeconds=0;night=!1;daylight={value:0};lamps;cave;redPaint;yellowPaint;static async load(e,t){const i=await t;e.throwIfAborted();const a=await vt(e),n=new X,c=Re(new URLSearchParams(location.search));c?.kind==="island"&&c.name==="voxel-iceberg"&&c.shot&&(n.preview={seconds:c.shot.seconds,hour:c.shot.view?.hour});const u=dt(n.daylight),h=new W({vertexColors:!0,roughness:.7}),y=n.cave=zt(),g=new W({vertexColors:!0,roughness:.85}),S=n.redPaint=new W({color:xe,roughness:.85}),v=n.yellowPaint=S.clone(),p=n.lamps=new re({vertexColors:!0});n.actors=kt(a,g);const k=ct(n.frame),b=rt(),P=new _;for(const{geometry:l,heading:f}of i.floes){const I=new T(O(l),g);I.rotation.y=f,P.add(I)}const z=new _;for(const l of n.actors)if(l.clips){const f=new Z;f.addLevel(l.node,0),l.distant&&f.addLevel(l.distant,l.floe!==void 0?145:120),z.add(f)}else z.add(l.node);const r=new Xe(.047,.047,1,6).translate(0,-.5,0),m=new T(r,new re({color:"#313a4a"}));m.position.copy(R(le));const d=new _,F=[g,p,S,v];i.station.forEach((l,f)=>d.add(new T(O(l),F[f])));const M=new Ye(O(i.brash),g,i.brashMatrices.length/16);M.instanceMatrix=new Je(i.brashMatrices,16),n.add(d,new T(O(i.fishing),g),P,z,m,k,b,new T(O(i.herring),g),new T(O(i.arch),h),It(),M);const A=n.actors.map(({node:l},f)=>new he(l,n.actors[f]));return n.apply(n,A),n.addEventListener("removed",()=>A.forEach(l=>l.stop())),{scenery:n,ice:u,cave:y,release(){A.forEach(l=>l.stop());for(const l of n.copies.values())l.forEach(f=>f.stop());n.copies.clear(),ke(n),u.dispose(),y.dispose();for(const l of Object.values(a))l.scene.traverse(f=>{f instanceof we&&f.skeleton.dispose()})}}}copy(e,t=!0){return super.copy(e,t),t&&(this.source=e,e.copies.set(this,[])),this}updateMatrixWorld(e){if(this.source){const t=this.source.copies.get(this);t&&!t.length&&this.source.actors.forEach((i,a)=>{const n=this.children[3].children[a];t.push(new he(n instanceof Z?n.levels[0].object:n,i))}),this.source.apply(this,t??[])}super.updateMatrixWorld(e)}advance(e){this.frame=e;for(const[t,i]of this.copies){let a=!1;for(let n=t.parent;n;n=n.parent)if(n instanceof Qe){a=!0;break}a||(i.forEach(n=>n.stop()),this.copies.delete(t))}}renderFrame({hour:e,seconds:t}){this.clock.setHour(this.preview?.hour??e);const i=this.clock.clockAt();this.night=i.night;const a=Ze.smoothstep(i.sunlight,.03,.39);this.daylight.value=a,this.redPaint&&this.yellowPaint&&(this.redPaint.color.copy(pe).lerp(me,a),this.yellowPaint.color.copy(pe).lerp(ue,a),this.redPaint.emissive.copy(me).multiplyScalar(.095*a),this.yellowPaint.emissive.copy(ue).multiplyScalar(.14*a)),this.airSeconds=this.preview?.seconds??t,this.lamps?.color.setScalar(this.night?1.55:1),this.cave&&(this.cave.emissiveIntensity=this.night?1.35:1.12)}apply(e,t){const[,,i,a,n,c,u,h,,,y]=e.children,{position:g,stolen:S,fisher:v}=this.frame,p=this.preview?.seconds??this.frame.seconds,k=this.preview?.seconds??this.frame.fishingSeconds;y.visible=!this.night,y.position.set(Math.sin(p*.052)*.64,Math.sin(p*.78)*.11,(Math.cos(p*.063)-1)*.42),lt(c,u,this.airSeconds,this.night),i.children.forEach((r,m)=>{const[d,F]=j[m],M=ee(m,p);r.position.copy(R(s(d+M.x,M.y,F+M.z)))});const b=nt(k);this.actors.forEach((r,m)=>{const d=a.children[m];r.daylightOnly&&(d.visible=!this.night);const F=p+m*.43;let M=r.pose;if(Pt(d,r),r.floe!==void 0&&!r.clips)d.position.add(R(ee(r.floe,p))),ge(d,F,m);else if(r.floe!==void 0){const A=j[r.floe],l=ee(r.floe,p),f=g&&Math.hypot(g.x-r.position.x,g.y-r.position.y,g.z-r.position.z)<11,I=this.fleeing.get(m);f&&I===void 0&&this.fleeing.set(m,p),!f&&I!==void 0&&p-I>16&&this.fleeing.delete(m);const G=I===void 0?0:Math.min(1,(p-I)/3.2),U=I===void 0?0:Math.max(0,Math.min(12,p-I-3.2)),Pe=A[2]*.83,ze=Math.max(0,(G-.64)/.36);if(d.position.add(R(s(l.x,l.y-(A[3]+.26)*ze**2,l.z-G*Pe-U))),d.rotation.x=.24*Math.sin(Math.PI*G),M=G>=1?"swim":G>0?"flee":r.pose,d instanceof Z){const Y=d.levels[1],J=!this.night&&G===0;Y.distance=J?.01:145,Y.object.children[0].visible=!J,Y.object.children[1].visible=J}}else if(M==="sit"){const A=v&&(v.reaction||v.clip==="walk"),l=d.getObjectByName("fisher-arm");if(l.rotation.set(0,0,0),A){d.position.copy(R(v.position)),d.rotation.y=Math.PI-v.heading;const f=Math.min(1,Math.hypot(v.velocity.x,v.velocity.z));d.rotation.x=.14*f,d.position.y+=.12*f*Math.abs(Math.sin(p*9)),l.rotation.x=v.clip==="shoo"?-1.12-.46*Math.sin(p*12):.6*f*Math.sin(p*9)}else d.rotation.x=-Math.max(0,b.y-2)*.045}else r.clips||ge(d,F,m);t[m]?.update(M,F)});const P=!S&&b.y>2&&b.x<175.9?b:s(Fe.x,.05,le.z),z=R(P).sub(n.position);n.scale.y=z.length(),n.quaternion.setFromUnitVectors(new et(0,-1,0),z.normalize()),h.visible=!S&&b.y>.12,h.position.copy(R(b)),h.rotation.set(-1.13,k*2.1,.06*Math.sin(k*8))}}const w=(o,e)=>s(o,H(o,e),e),Ct=[...N.map((o,e)=>({position:o,speed:Math.min(30,Math.sqrt(36+9*(N[0].y-o.y))),...e===N.length-1?{stop:"ice-lip",wait:3}:{}})),...N.slice(0,-1).reverse().map((o,e,t)=>({position:o,speed:24,...e===t.length-1?{stop:"ice-top",wait:1.6}:{}}))],At={landmarks:[...Te,{id:"ice-cave",position:Be}],actors:{individuals:[de("polar-scientist","station",w(118,-125),"ranger",!0),de("summit-observer","summit",w(64,27),"maintenance-worker"),...[104,105,106].map((o,e)=>({id:"census-"+o,place:"station",archetype:"penguin",position:w(113+e*2,-127),behavior:{noticeRange:7,reactions:{knocked:"flee",close:"flee"}}})),...De("station",101,[w(C.x-10,C.z-4),w(C.x-5,C.z-4),w(C.x-2,C.z-7),w(C.x-10,C.z-7)],[["ranger","notice"],["maintenance-worker","shoo"]]),{id:"CHARACTER0103",character:"pebble",archetype:"penguin",place:"station",position:w(C.x-12,C.z-6),motion:"ground",day:{position:w(C.x-12,C.z-6),fixed:!0,heading:Math.PI,activities:["idle"]},behavior:{noticeRange:6,reactions:{close:"ignore",squawk:"shoo"}}}]},finds:Se,interactions:[q("penguin-counter","station",w(116,-125),"counter","#ea5e29"),q("anemometer","station",w(121,-125),"vane","#f29e27"),q("census-bell","station",w(118,-129),"gong","#ba4934","ring"),q("summit-scope","summit",w(65,25),"scope","#fb812b"),q("summit-wind","summit",w(59,27),"vane","#e95825"),{id:"ice-slide",kind:"ride",place:"summit",position:N[0],mountHeight:.55,appearance:{work:"sled",size:s(2.2,.5,1.3)},color:"#e94229",loop:!0,waitsForRider:!0,speed:5,route:Ct}],rules:[...at,{id:"ice-run",steps:[{fact:"rode_to",thing:"ice-slide",target:"ice-lip"}],reward:{coins:3}}],assetKeys:[V,oe,se],metadata:{climate:"snow",latitude:"polar"}},Nt={manifest:B,async loadContent({signal:o}){return o.throwIfAborted(),At},async buildChunk({key:o,signal:e}){if(e.throwIfAborted(),o===Ge)return{models:[{assetKey:V,position:s(0,0,0)}],surfaces:{boxes:st,waterAt:ot}};const t=await ne("ice",{key:o},e),{mesh:i,glow:a}=t,n=[];return i&&n.push({...i,materialKey:oe}),a&&n.push({...a,materialKey:se}),{meshes:n,surfaces:Oe(o,t)}},async loadAssets(o,{signal:e}){if(!o.includes(V))return{handles:new Map,release(){}};const{scenery:t,ice:i,cave:a,release:n}=await X.load(e,ne("polarProps",{},e));return{handles:new Map([[V,t],[oe,i],[se,a]]),release:n}},activate({assets:o,facts:e,ticks:t,frames:i,state:a,seed:n,queries:c,emitFact:u}){const h=o.handles.get(V);if(!(h instanceof X))return()=>{};const y=i.subscribe(r=>h.renderFrame(r));let g=typeof a.fishingSeconds=="number"?a.fishingSeconds:0,S=a.herringStolen===!0;const v=new Ee(B.id,{individuals:[{id:"ice-fisher",archetype:"fisher",position:te,day:{position:te,heading:Math.PI,activities:["sit"]},behavior:{reactions:{close:"ignore",theft:"chase",squawk:"shoo"}}}]},n),p=v.actors[0];let k;const b=e.subscribe(({type:r,data:m})=>{const d=m;r==="squawked"&&d?.position&&v.stimulate({kind:"squawk",position:ce(d.position,B.origin)}),!(r!=="grabbed"||d?.thing!==`${B.id}:frozen-herring`)&&(a.herringStolen=S=!0,d.actor===p.id&&v.stimulate({kind:"theft",actor:p.id,thing:d.thing}))}),P=r=>{const m=r.tick*_e,d=ce(r.position,B.origin);if(k??=m-ae,m-k>=ae-1e-7){k=m;const{x:F,y:M,z:A}=B.origin;for(const l of v.update(r.tick,m,{gull:d,gullMode:"flying",night:!1,rain:!1,groundAt:c&&((f,I,G)=>{const U=c.groundAt(f+F,I+A,G+M);return U&&{...U,height:U.height-M}})})){const f=l.data;u?.({...l,data:f.position?{...f,position:$e(f.position,B.origin)}:f})}}g+=r.dt,a.fishingSeconds=g,h.advance({seconds:m,position:d,fisher:p,fishingSeconds:g,stolen:S})},z=t.subscribe(P);return()=>{b(),z(),y()}}};export{Nt as island};
