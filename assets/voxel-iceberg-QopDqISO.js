import{fM as s,fN as O,fO as Q,as as Ce,b_ as Ae,fP as oe,fQ as Le,fR as W,D as Re,fS as Fe,fT as Te,fU as E,aV as Ee,g as ae,fV as Be,fW as j,fX as _e,fY as Ge,S as De,fZ as ce,f_ as C}from"./session-DzZlXJ0s.js";import{s as $e}from"./street-cast-DYn1YrLN.js";import{r as re,q as Oe}from"./saves-DuCUzf1W.js";import{iceFloor as X,iceSurfaces as Ke}from"./terrain-Dzn_y-b8.js";import{g as K}from"./geometry-buffers-CfeBdtF7.js";import{z as Ne,G as Ue,v as ye,cN as we,aB as Ve,bz as je,D as qe,i as G,cc as H,cd as D,d0 as We,b$ as He,cJ as xe,d3 as Xe,c9 as k,j as le,dz as ee,ca as Ye,cn as Ze,cC as Je,d8 as Qe,ce as et,C as ie,a as tt,cB as ot}from"./three.core-VjKQJyhA.js";import{t as F,P as $,n as be,r as de,c as st,s as nt,p as it}from"./shore-Dhur92Ek.js";import{m as V,a as fe}from"./outer-work-BME4gP0x.js";import"./three-renderer-GK5FH2EO.js";import"./settings-B8MqEI2r.js";import"./index-D5jt022v.js";import"./table-DhtxEXcS.js";import"./credits-page-Cs3xisXV.js";import"./modules-CEKRk1fr.js";const N=[s(174,-.55,-130.12),s(174,3.36,-130.12),s(175.22,3.32,-130.83),s(O.x,3.08,O.z),s(O.x,2.11,O.z),s(O.x,-1.2,O.z),s(181,-1.2,-141.5),s(174,-1.2,-130.12)],Me=1.15,Se=N.map((o,e)=>{const t=N[(e+1)%N.length];return{from:o,to:t,length:Math.hypot(t.x-o.x,t.y-o.y,t.z-o.z)}}),at=Se.reduce((o,e)=>o+e.length,0);function ct(o){let e=o*Me%at;for(const{from:t,to:n,length:a}of Se){if(e<a){const i=e/a;return s(t.x+(n.x-t.x)*i,t.y+(n.y-t.y)*i,t.z+(n.z-t.z)*i)}e-=a}return N[0]}const B=(o,e,t)=>s(o,X(o,e,t)+.24,e);function R(o,e,t,n,a){return{id:o,nameKey:e,place:t,position:n,color:a,kind:"item",tags:["trinket"]}}const ke=[{...R("frozen-herring","Frozen herring","fishing-shelf",N[0],"#a4d7de"),ownerActor:"ice-fisher",souvenir:"frozen-herring",route:N.map(o=>({position:o})),speed:Me,loop:!0},R("tin-mug","Tin mug","station",B(103,-123),"#c7d9d8"),R("lost-mitten","Lost mitten","station",B(137,-121),"#d96f54"),R("radio-dial","Radio dial","station",B(129,-108),"#ca864b"),R("sample-vial","Sample vial","ice-cave",B(49,-43,24),"#87e5df"),R("ice-core-cap","Ice core cap","ice-cave",B(92,-20,25),"#e89545"),R("seaglass","Sea glass","ice-arch",B(-169,-133),"#71e4c7"),R("tide-gauge-float","Tide gauge float","fishing-shelf",B(185,-139),"#ff964d"),R("survey-pennant","Survey pennant","walrus-shelf",B(-218,-78),"#f5aa43"),R("snow-goggles","Snow goggles","summit",B(63.8,26),"#a5775d")],rt=ke.map(({id:o,place:e})=>({id:`find-${o}`,kind:"find",place:e,steps:[{fact:"grabbed",thing:o}],reward:o==="frozen-herring"?{coins:3,souvenir:o}:{coins:1}}));function lt(o){const t=new Float32Array(6900);for(let c=0;c<2300;c++)t[c*3]=Q(c,0,17),t[c*3+1]=Q(c,1,17),t[c*3+2]=Q(c,2,17);const n=new Ne;n.setAttribute("position",new Ue(t,3));const a=new ye({uniforms:{time:{value:o.seconds}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),i=new we(n,a);return i.frustumCulled=!1,i}function dt(){const o=new Ve(1320,166,144,14),e=new ye({transparent:!0,side:qe,blending:je,uniforms:{time:{value:0},strength:{value:0}},vertexShader:`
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
    `}),t=new G(o,e);return t.position.set(-20,307,-335),t.rotation.y=-.16,t}function ft(o,e,t,n){const a=o.material,i=e.material;a.uniforms.time.value=i.uniforms.time.value=t,i.uniforms.strength.value=n?1.48:0,e.visible=n}function ht(o){const e=new H({vertexColors:!0,roughness:.7});return e.onBeforeCompile=t=>{t.uniforms.polarDay=o;const n=`varying vec3 polarPosition, polarNormal;
      flat varying float polarPlane;
      varying vec2 polarFace;`;t.vertexShader=`${n}
${t.vertexShader}`.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      polarPosition = position;
      polarNormal = normal;
      polarPlane = round(dot(position, abs(normal)));
      polarFace = uv;
    `),t.fragmentShader=`${n}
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
        // The same drifts and bedding under the moon: snow holds a cold glow, walls sink to deep blue.
        vec3 moonIce = mix(ice * vec3(0.10, 0.17, 0.27), snow * vec3(0.13, 0.19, 0.31), snowCover);
        moonIce *= 0.62 + 0.85 * sunward;
        moonIce += shine * wall * vec3(0.018, 0.030, 0.046);
        outgoingLight = mix(outgoingLight, daylightIce, polarDay * 0.89);
        outgoingLight = mix(outgoingLight, moonIce, 1.0 - polarDay);
      }
      #include <opaque_fragment>
    `)},e}const pt=["seal","puffin"],mt=[0,2,3,4,6,8],ut=[[-126,-145],[-117,-134],[-108,-143],[-99,-135],[-90,-138],[-81,-135]],he=1,gt=[[-113,-103],[-106,-100],[-98,-101],[-91,-99],[-17,-102],[-10,-102],[-3,-104],[16,-103],[23,-102],[30,-99]],vt=[[7,-4.2,.8,-.83],[7,-2.1,-.8,.52],[7,0,.8,-.46],[7,2.1,-.8,.27],[7,4.2,.8,-1.07]],yt=[...[-3.4,2.7].map((o,e)=>{const[t,n,,a]=W[he];return{id:`walrus-${e+1}`,archetype:"walrus",position:s(t+2.5,a,n+o),floe:he,heading:Math.PI+(e===0?.85:-.7)}}),...ut.map(([o,e],t)=>({id:`walrus-${t+3}`,archetype:"walrus",position:s(o,X(o,e),e)})),...mt.map((o,e)=>{const[t,n,,a]=W[o];return{id:`seal-${e+1}`,archetype:"seal",position:s(t,a,n),floe:o}}),...gt.map(([o,e],t)=>({id:`puffin-${t+1}`,archetype:"puffin",position:s(o,X(o,e),e)})),...vt.map(([o,e,t,n],a)=>{const[i,c,,u]=W[o];return{id:`penguin-${a+1}`,archetype:"penguin",position:s(i+e,u,c+t),heading:n,floe:o}})];async function wt(o){const e=new Ce,t=await Promise.allSettled(pt.map(async i=>{const c=Ae.archetypes[i].model,u=await fetch(`./${c.slice(1)}`,{signal:o});if(!u.ok)throw new Error(`Could not load Blockhorn cast: ${c}`);return[i,await e.parseAsync(await u.arrayBuffer(),"")]})),n=t.flatMap(i=>i.status==="fulfilled"?[i.value]:[]),a=t.find(i=>i.status==="rejected");if(a||o.aborted){for(const[,i]of n)ze(i.scene);throw o.throwIfAborted(),a?.reason}return Object.fromEntries(n)}function ze(o){const e=new Set;o.traverse(t=>{if(t instanceof we||t instanceof G){e.add(t.geometry);for(const n of[t.material].flat()){e.add(n);for(const a of Object.values(n))a instanceof He&&e.add(a)}}t instanceof xe&&e.add(t.skeleton)});for(const t of e)t.dispose()}function xt(o){const e=new $;function t(n,a,i,c,u,f=0){e.add(new k(1,9,6).scale(a,i,c).rotateX(f),n,u)}t(s(0,.66,-.39),.86,.66,1.54,"#80584b",.14),t(s(0,.8,.47),.79,.77,.86,"#956557"),t(s(0,1.15,1.03),.61,.59,.57,"#b2806d"),t(s(0,1.04,1.45),.42,.27,.28,"#a57969");for(const n of[-1,1])t(s(n*.19,1.08,1.64),.2,.16,.11,"#c58e72"),t(s(n*.38,1.39,1.38),.045,.045,.035,"#251d29"),t(s(n*.78,.19,.23),.26,.14,.62,"#684d48",.12),t(s(n*.34,.14,-1.69),.29,.14,.52,"#715149"),e.rod(s(n*.22,1.04,1.55),s(n*.22,.65,1.63),.093,"#f5dfbc"),e.add(new Xe(.094,.38,7).rotateZ(Math.PI).rotateX(-.22),s(n*.22,.47,1.65),"#f5dfbc");return t(s(0,1.14,1.72),.13,.083,.066,"#65483f"),e.mesh(o)}function bt(o){const e=new $;e.add(new k(1,9,6).scale(.92,.72,1.91).rotateX(-.16),s(0,.7,-.3),"#4c6373"),e.add(new k(1,8,5).scale(.54,.58,.67),s(0,1.17,1.13),"#819ca4"),e.add(new k(1,7,5).scale(.45,.29,.42),s(0,1.02,1.54),"#afc3c5");for(const t of[-1,1])e.add(new k(1,7,4).scale(.25,.15,.71).rotateY(t*.46),s(t*.43,.18,-1.92),"#394e60"),e.add(new k(1,7,4).scale(.57,.13,.28),s(t*.64,.27,.31),"#394e60");return e.mesh(o)}function Mt(o){const e=new $;e.box(s(0,.49,-.38),1.52,.94,2.72,"#465b67"),e.box(s(0,.84,.17),1.33,.6,1.49,"#536d78"),e.box(s(0,1.12,1),.91,.91,1.03,"#6b858d"),e.box(s(0,.94,1.56),.7,.41,.42,"#abc1c1"),e.box(s(0,1.09,1.79),.27,.16,.07,"#263946");for(const t of[-1,1])e.box(s(t*.35,.18,-1.94),.46,.35,.85,"#364a58"),e.box(s(t*.8,.25,.3),.6,.28,.89,"#3c5260"),e.box(s(t*.32,1.32,1.52),.12,.12,.03,"#263946");return e.mesh(o)}function St(o){const e=new $,t="#243443";e.box(s(0,.85,0),.74,1.3,.67,t),e.box(s(0,.86,.32),.57,1.12,.2,"#fff2dc"),e.box(s(0,1.61,.07),.62,.5,.61,t),e.box(s(0,1.44,.38),.39,.25,.12,"#ffdd9d"),e.box(s(0,1.52,.52),.22,.14,.25,"#dba053");for(const n of[-1,1])e.box(s(n*.42,.79,-.1),.19,.75,.45,"#182b3b"),e.box(s(n*.2,.12,.17),.29,.23,.47,"#766058"),e.box(s(n*.17,1.72,.38),.06,.06,.015,"#f2e9e1");return e.mesh(o)}function kt(o){const e=new $;e.add(new k(1,8,6).scale(.57,.83,.48),s(0,.88,-.1),"#243743"),e.add(new k(1,8,6).scale(.49,.66,.34),s(0,.9,.23),"#fff8e9"),e.add(new k(1,8,5).scale(.44,.46,.41),s(0,1.66,.12),"#23333d"),e.add(new k(1,7,5).scale(.43,.31,.29),s(0,1.63,.37),"#fff8e9"),e.add(new k(1,6,4).scale(.25,.27,.42),s(0,1.53,.67),"#ff8536");for(const t of[-1,1])e.box(s(t*.23,.08,.27),.28,.16,.44,"#ea7834");return e.mesh(o)}function zt(o){const e=new $,t="#f08d35",n="#b6512f",a="#263746",i="#e6d8bb";e.box(s(0,.82,.02),.6,.62,.44,t),e.box(s(0,.51,-.07),.57,.18,.39,n),e.box(s(0,1.18,-.025),.56,.18,.52,n),e.box(s(0,.84,.25),.42,.08,.035,"#f5b657"),e.add(new k(1,9,6).scale(.31,.33,.28),s(0,1.44,.025),t),e.add(new k(1,8,6).scale(.25,.25,.18),s(0,1.41,.17),i),e.add(new k(1,8,6).scale(.16,.18,.11),s(0,1.41,.26),"#c89573"),e.box(s(0,1.45,.355),.27,.073,.044,"#384c52"),e.box(s(0,1.23,.26),.29,.11,.16,"#a44b39");for(const g of[-.18,.18])e.rod(s(g,.5,.04),s(g,.44,.34),.12,"#455866"),e.rod(s(g,.45,.34),s(g,.1,.36),.105,"#3a4a57"),e.box(s(g,.07,.46),.2,.14,.31,a);e.rod(s(-.26,1.04,.05),s(-.34,.72,.16),.099,n),e.rod(s(-.34,.72,.16),s(-.2,.62,.38),.076,t),e.box(s(-.2,.62,.38),.14,.14,.13,a);const c=s(.26,1.07,.065),u=new $;u.rod(c,s(.4,.91,.2),.106,n),u.rod(s(.4,.91,.2),s(.21,1.06,.34),.077,t),u.box(s(.21,1.06,.34),.15,.15,.14,a);const f=u.mesh(o);return f.name="fisher-arm",f.position.copy(F(c)),f.geometry.translate(-f.position.x,-f.position.y,-f.position.z),new D().add(e.mesh(o),f)}function Pt(o,e){const t=xt(e),n=bt(e),a=Mt(e),i=St(e),c=kt(e);return[...yt.map((u,f)=>{const{archetype:g,position:w,heading:x,floe:z}=u;if(g==="walrus"){const I=t.clone();return I.scale.setScalar(z===void 0?2.84+f%4*.32:1.95),{node:I,position:w,heading:x??Math.sin(f*1.2)*.54,pose:"idle",floe:z}}if(x!==void 0){const I=i.clone();return I.scale.setScalar(1.47+f%3*.13),{node:I,position:w,heading:x,floe:z,pose:"idle",daylightOnly:!0}}const v=g==="seal"?"seal":"puffin",m=o[v],P=Le(m.scene),y=v==="seal";P.scale.multiplyScalar(y?2.72:4.1);const A=y?new D().add(n.clone(),a.clone()):c.clone();return A.scale.setScalar(y?2.2:2.38),y&&(A.rotation.y=Math.PI),{node:P,distant:A,position:w,heading:y?Math.PI:Math.sin(f*1.3)*.82,clips:m.animations,pose:"idle",floe:z}}),{node:zt(e),position:{...oe,y:2.04},heading:Math.PI,pose:"sit"}]}function It(o,e){o.position.copy(F(e.position)),o.rotation.y=Math.PI-e.heading}class pe{constructor(e,t){this.node=e,this.actor=t,t.clips&&(this.mixer=new We(e))}node;actor;mixer;action;pose;update(e,t){if(!(!this.mixer||!this.actor.clips)){if(e!==this.pose){this.action?.stop(),this.pose=e;const n=this.actor.clips.find(a=>a.name===e);n&&(this.action=this.mixer.clipAction(n).play())}this.mixer.setTime(t)}}stop(){this.mixer?.stopAllAction(),this.mixer?.uncacheRoot(this.node)}}const q="blockhorn-scenery",se="blockhorn-ice-material",ne="blockhorn-cave-material",me=new ie(be),ue=new ie("#e83f32"),ge=new ie("#ffc32c");function Ct(){const o=new H({vertexColors:!0,roughness:.66,emissive:"#90f0ff",emissiveIntensity:1.12});return o.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      totalEmissiveRadiance *= vColor.rgb;
    `)},o}function At(){const o=new D;for(const[e,t,n,a,i]of[[54,21,-81,2600,37],[-78,12,-109,1300,24],[64,25,5,1900,31]]){const c=new ot("#52deff",a,i);c.position.copy(F(s(e,t,n))),o.add(c)}return o}function ve(o,e,t){o.scale.y=o.scale.x*(1+.022*Math.sin(e*1.6)),o.rotation.z=.025*Math.sin(e*.9+t),o.rotation.y+=.09*Math.sin(e*.31+t)}function te(o,e){const t=o*1.83,n=e*.043+t,a=e*.031+t;return s(Math.sin(n)*2.8,Math.sin(n*2.4)*.18,Math.cos(a)*2.2)}class Y extends D{source;copies=new Map;actors=[];fleeing=new Map;frame={seconds:0,fishingSeconds:0};preview;clock=new Re;airSeconds=0;night=!1;runStands=!0;daylight={value:0};lamps;cave;redPaint;yellowPaint;static async load(e,t){const n=await t;e.throwIfAborted();const a=await wt(e),i=new Y,c=Fe(new URLSearchParams(location.search));c?.kind==="island"&&c.name==="voxel-iceberg"&&c.shot&&(i.preview={seconds:c.shot.seconds,hour:c.shot.view?.hour});const u=ht(i.daylight),f=new H({vertexColors:!0,roughness:.7}),g=i.cave=Ct(),w=new H({vertexColors:!0,roughness:.85}),x=i.redPaint=new H({color:be,roughness:.85}),z=i.yellowPaint=x.clone(),v=i.lamps=new le({vertexColors:!0});i.actors=Pt(a,w);const m=lt(i.frame),P=dt(),y=new D;for(const{geometry:d,heading:p}of n.floes){const b=new G(K(d),w);b.rotation.y=p,y.add(b)}const A=new D;for(const d of i.actors)if(d.clips){const p=new ee;p.addLevel(d.node,0),d.distant&&p.addLevel(d.distant,d.floe!==void 0?145:120),A.add(p)}else A.add(d.node);const I=new Ye(.047,.047,1,6).translate(0,-.5,0),r=new G(I,new le({color:"#313a4a"}));r.position.copy(F(de));const h=new D,l=[w,v,x,z,w,x];n.station.forEach((d,p)=>h.add(new G(K(d),l[p])));const L=new Ze(K(n.brash),w,n.brashMatrices.length/16);L.instanceMatrix=new Je(n.brashMatrices,16),i.add(h,new G(K(n.fishing),w),y,A,r,m,P,new G(K(n.herring),w),new G(K(n.arch),f),At(),L);const M=i.actors.map(({node:d},p)=>new pe(d,i.actors[p]));return i.apply(i,M),i.addEventListener("removed",()=>M.forEach(d=>d.stop())),{scenery:i,ice:u,cave:g,release(){M.forEach(d=>d.stop());for(const d of i.copies.values())d.forEach(p=>p.stop());i.copies.clear(),ze(i),u.dispose(),g.dispose();for(const d of Object.values(a))d.scene.traverse(p=>{p instanceof xe&&p.skeleton.dispose()})}}}copy(e,t=!0){return super.copy(e,t),t&&(this.source=e,e.copies.set(this,[])),this}updateMatrixWorld(e){if(this.source){const t=this.source.copies.get(this);t&&!t.length&&this.source.actors.forEach((n,a)=>{const i=this.children[3].children[a];t.push(new pe(i instanceof ee?i.levels[0].object:i,n))}),this.source.apply(this,t??[])}super.updateMatrixWorld(e)}advance(e){this.frame=e;for(const[t,n]of this.copies){let a=!1;for(let i=t.parent;i;i=i.parent)if(i instanceof Qe){a=!0;break}a||(n.forEach(i=>i.stop()),this.copies.delete(t))}}renderFrame({hour:e,seconds:t}){this.clock.setHour(this.preview?.hour??e);const n=this.clock.clockAt();this.night=n.night;const a=et.smoothstep(n.sunlight,.03,.39);this.daylight.value=a,this.redPaint&&this.yellowPaint&&(this.redPaint.color.copy(me).lerp(ue,a),this.yellowPaint.color.copy(me).lerp(ge,a),this.redPaint.emissive.copy(ue).multiplyScalar(.095*a),this.yellowPaint.emissive.copy(ge).multiplyScalar(.14*a)),this.airSeconds=this.preview?.seconds??t,this.lamps?.color.setScalar(this.night?1.55:1),this.cave&&(this.cave.emissiveIntensity=this.night?1.35:1.12)}apply(e,t){const[n,,a,i,c,u,f,g,,,w]=e.children;n.children[4].visible=n.children[5].visible=this.runStands;const{position:x,stolen:z,fisher:v}=this.frame,m=this.preview?.seconds??this.frame.seconds,P=this.preview?.seconds??this.frame.fishingSeconds;w.visible=!this.night,w.position.set(Math.sin(m*.052)*.64,Math.sin(m*.78)*.11,(Math.cos(m*.063)-1)*.42),ft(u,f,this.airSeconds,this.night),a.children.forEach((r,h)=>{const[l,L]=W[h],M=te(h,m);r.position.copy(F(s(l+M.x,M.y,L+M.z)))});const y=ct(P);this.actors.forEach((r,h)=>{const l=i.children[h];r.daylightOnly&&(l.visible=!this.night);const L=m+h*.43;let M=r.pose;if(It(l,r),r.floe!==void 0&&!r.clips)l.position.add(F(te(r.floe,m))),ve(l,L,h);else if(r.floe!==void 0){const d=W[r.floe],p=te(r.floe,m),b=x&&Math.hypot(x.x-r.position.x,x.y-r.position.y,x.z-r.position.z)<11,T=this.fleeing.get(h);b&&T===void 0&&this.fleeing.set(h,m),!b&&T!==void 0&&m-T>16&&this.fleeing.delete(h);const _=T===void 0?0:Math.min(1,(m-T)/3.2),U=T===void 0?0:Math.max(0,Math.min(12,m-T-3.2)),Pe=d[2]*.83,Ie=Math.max(0,(_-.64)/.36);if(l.position.add(F(s(p.x,p.y-(d[3]+.26)*Ie**2,p.z-_*Pe-U))),l.rotation.x=.24*Math.sin(Math.PI*_),M=_>=1?"swim":_>0?"flee":r.pose,l instanceof ee){const Z=l.levels[1],J=!this.night&&_===0;Z.distance=J?.01:145,Z.object.children[0].visible=!J,Z.object.children[1].visible=J}}else if(M==="sit"){const d=v&&(v.reaction||v.clip==="walk"),p=l.getObjectByName("fisher-arm");if(p.rotation.set(0,0,0),d){l.position.copy(F(v.position)),l.rotation.y=Math.PI-v.heading;const b=Math.min(1,Math.hypot(v.velocity.x,v.velocity.z));l.rotation.x=.14*b,l.position.y+=.12*b*Math.abs(Math.sin(m*9)),p.rotation.x=v.clip==="shoo"?-1.12-.46*Math.sin(m*12):.6*b*Math.sin(m*9)}else l.rotation.x=-Math.max(0,y.y-2)*.045}else r.clips||ve(l,L,h);t[h]?.update(M,L)});const A=!z&&y.y>2&&y.x<175.9?y:s(Te.x,.05,de.z),I=F(A).sub(c.position);c.scale.y=I.length(),c.quaternion.setFromUnitVectors(new tt(0,-1,0),I.normalize()),g.visible=!z&&y.y>.12,g.position.copy(F(y)),g.rotation.set(-1.13,P*2.1,.06*Math.sin(P*8))}}const S=(o,e)=>s(o,X(o,e),e),Lt=[...j.map((o,e)=>({position:o,speed:Math.min(30,Math.sqrt(36+9*(j[0].y-o.y))),...e===j.length-1?{stop:"ice-lip",wait:3}:{}})),...j.slice(0,-1).reverse().map((o,e,t)=>({position:o,speed:24,...e===t.length-1?{stop:"ice-top",wait:1.6}:{}}))],Rt=[[74,26],[-6,10],[-134,30],[-102,-14],[-206,-6],[-246,-122]],Ft=/ice--?\d+,-?\d+$/,Tt={landmarks:[..._e,{id:"ice-cave",position:Ge}],actors:{individuals:[fe("polar-scientist","station",S(118,-125),"ranger",!0),fe("summit-observer","summit",S(64,27),"maintenance-worker"),...[104,105,106].map((o,e)=>({id:"census-"+o,place:"station",archetype:"penguin",position:S(113+e*2,-127),behavior:{noticeRange:7,reactions:{knocked:"flee",close:"flee"}}})),...$e("station",101,[S(C.x-10,C.z-4),S(C.x-5,C.z-4),S(C.x-2,C.z-7),S(C.x-10,C.z-7)],[["ranger","notice"],["maintenance-worker","shoo"]]),{id:"CHARACTER0103",character:"pebble",archetype:"penguin",place:"station",position:S(C.x-12,C.z-6),motion:"ground",day:{position:S(C.x-12,C.z-6),fixed:!0,heading:Math.PI,activities:["idle"]},behavior:{noticeRange:6,reactions:{close:"ignore",squawk:"shoo"}}}]},finds:ke,interactions:[V("penguin-counter","station",S(116,-125),"counter","#ea5e29"),V("anemometer","station",S(121,-125),"vane","#f29e27"),V("census-bell","station",S(118,-129),"gong","#ba4934","ring"),V("summit-scope","summit",S(66.4,23),"scope","#fb812b"),V("summit-wind","summit",S(59,27),"vane","#e95825"),{id:"ice-slide",kind:"ride",place:"summit",position:j[0],mountHeight:.55,appearance:{work:"sled",size:s(2.2,.5,1.3)},color:"#e94229",loop:!0,waitsForRider:!0,speed:5,route:Lt}],rules:[...rt,{id:"ice-run",steps:[{fact:"rode_to",thing:"ice-slide",target:"ice-lip"}],reward:{coins:3}}],assetKeys:[q,se,ne],metadata:{climate:"snow",latitude:"polar"}},Ht={manifest:E,async loadContent({signal:o}){return o.throwIfAborted(),Tt},async buildChunk({key:o,signal:e}){if(e.throwIfAborted(),o===Be)return{models:[{assetKey:q,position:s(0,0,0)}],surfaces:{boxes:it,waterAt:nt,groundAt:st}};const t=await ae("ice",{key:o},e),{mesh:n,glow:a}=t,i=[];return n&&i.push({...n,materialKey:se}),a&&i.push({...a,materialKey:ne}),{meshes:i,surfaces:Ke(o,t)}},async loadAssets(o,{signal:e}){if(!o.includes(q))return{handles:new Map,release(){}};const{scenery:t,ice:n,cave:a,release:i}=await Y.load(e,ae("polarProps",{},e));return{handles:new Map([[q,t],[se,n],[ne,a]]),release:i}},activate({assets:o,facts:e,ticks:t,frames:n,state:a,seed:i,queries:c,emitFact:u}){const f=o.handles.get(q);if(!(f instanceof Y))return()=>{};const g=()=>!c||Rt.every(([r,h])=>Ft.test(c.groundAt(r+E.origin.x,h+E.origin.z)?.id??""));f.runStands=g();const w=n.subscribe(r=>{f.runStands||(f.runStands=g()),f.renderFrame(r)});let x=typeof a.fishingSeconds=="number"?a.fishingSeconds:0,z=a.herringStolen===!0;const v=new Ee(E.id,{individuals:[{id:"ice-fisher",archetype:"fisher",position:oe,day:{position:oe,heading:Math.PI,activities:["sit"]},behavior:{reactions:{close:"ignore",theft:"chase",squawk:"shoo"}}}]},i),m=v.actors[0];let P;const y=e.subscribe(({type:r,data:h})=>{const l=h;r==="squawked"&&l?.position&&v.stimulate({kind:"squawk",position:re(l.position,E.origin)}),!(r!=="grabbed"||l?.thing!==`${E.id}:frozen-herring`)&&(a.herringStolen=z=!0,l.actor===m.id&&v.stimulate({kind:"theft",actor:m.id,thing:l.thing}))}),A=r=>{const h=r.tick*De,l=re(r.position,E.origin);if(P??=h-ce,h-P>=ce-1e-7){P=h;const{x:L,y:M,z:d}=E.origin;for(const p of v.update(r.tick,h,{gull:l,gullMode:"flying",night:!1,rain:!1,groundAt:c&&((b,T,_)=>{const U=c.groundAt(b+L,T+d,_+M);return U&&{...U,height:U.height-M}})})){const b=p.data;u?.({...p,data:b.position?{...b,position:Oe(b.position,E.origin)}:b})}}x+=r.dt,a.fishingSeconds=x,f.advance({seconds:h,position:l,fisher:m,fishingSeconds:x,stolen:z})},I=t.subscribe(A);return()=>{y(),I(),w()}}};export{Ht as island,Rt as runTiles};
