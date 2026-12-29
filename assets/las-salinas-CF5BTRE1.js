import{eS as $,eT as j,eU as Y,eV as D,eW as Ie,eX as Ye,eY as Ue,eZ as ce,e_ as u,e$ as M,f0 as st,f1 as it,f2 as rt,P as nt,f3 as he,f4 as ye,f5 as Se,f6 as lt,f7 as ct}from"./session-5_0ovRM9.js";import{cb as se,a as we,F as Ze,P as _e,aq as ft,V as ie,M as Be,b as mt,H as dt,d2 as Ee,v as ht,bP as ut,i as Z,aB as pt,dw as gt,C as Ae,ca as Te,cC as Ge,cp as vt,j as xe,D as yt,l as xt,cc as le,c6 as Qe,db as $e,bz as bt,cs as wt,di as kt,dp as Mt,cP as zt,cV as Ct,ci as ue}from"./three.core-CYXtygng.js";import"./three-renderer-Tr0YbR2y.js";import{c as Lt,C as St,f as Tt,d as Nt}from"./clouds-shaders-BNTP0Vdd.js";import{q as Rt}from"./settings-D3pz5ACa.js";import{m as ne}from"./outer-work-BME4gP0x.js";import{c as At,o as Pt,d as qt,a as Ne,r as Wt,s as jt,b as Ft}from"./works-DvqkGloE.js";import"./saves-C4oSAx27.js";import"./index-CGQf4sJy.js";import"./table-CPoPTZgw.js";import"./credits-page-BF3n7FIF.js";import"./modules-BL41yC-l.js";import"./clouds-density-urLUYaGM.js";import"./storm-cloud-BYgmGuqW.js";import"./night-sky-BBvNXfcW.js";function Ht(){const t=new $,i=16775659,o=15200255,e=16767690,a=7628937;t.drum(0,.19,0,10,12,.56,e,16),t.drum(0,.58,0,8.6,10,.36,i,16);function s(l,n,m,p,g){t.drum(l,p/2,n,m*.82,m,p,o,12),t.drum(l,p-.6,n,m*.91,m*.81,.38,e,12),t.drum(l,p-.25,n,m,m*.91,.42,i,12);for(let x=0;x<8;x++){const v=x*Math.PI/4,C=Math.sin(v)*m,y=Math.cos(v)*m;t.box(l+C*.84,p+.28,n+y*.84,m*.34,.68,m*.34,i),x%2===0&&t.box(l+C*.86,p-1.94,n+y*.86,.31,1.14,.31,a)}g&&(t.drum(l,p+m,n,.08,m*.97,m*2.35,i,8),t.drum(l,p+m*2.24,n,.02,.28,.84,e,5))}for(const l of[-1,1]){for(const n of[-1,1])t.box(l*5,2.4,n*2.85,1.1,4,3.3,i),t.box(l*5.56,2,n*1.35,.24,2.7,.32,e);t.box(l*5,4.07,0,1.1,.66,2.45,i);for(let n=0;n<9;n++){const m=Math.PI*n/8;t.box(l*5.55,2.67+1.18*Math.sin(m),1.2*Math.cos(m),.32,.52,.52,o)}for(const n of[-1,1])s(l*5,n*4,1.68,6.8,!1),t.box(l*3,2.4,n*4,3.8,4,1.1,i),t.box(0,4,n*4,2.4,1,1.1,i);for(let n=-3;n<=3;n++)t.box(l*5,4.7,n*1.14,.95,.8,.63,o),t.box(n*1.14,4.7,l*4,.63,.8,.95,o);s(l*2.6,0,1.47,9,!0)}s(0,0,2.25,12,!0);const f=new se({vertexColors:!0,roughness:.74,flatShading:!0}),r={value:0};f.onBeforeCompile=l=>{l.uniforms.dissolved=r,l.vertexShader=`uniform float dissolved;
`+l.vertexShader.replace("#include <begin_vertex>",`
      vec3 transformed=position;
      // The eaves slump first, then the curtain walls sink into the pan.
      float runnel=sin(position.x*1.7)*cos(position.z*1.3);
      float wet=smoothstep(0.,1.,dissolved*(1.04+.18*runnel+.035*position.y));
      transformed.y*=1.-wet;
      transformed.xz*=1.+wet*.15;
      transformed.y-=smoothstep(.76,1.,dissolved);
    `)};const c=t.mesh(f);let d=NaN;return{mesh:c,dissolved:r,frame(l,n){const m=Number.isFinite(d)?Math.min(.5,Math.max(0,l-d)):0;d=l,r.value=Math.min(1,Math.max(0,r.value+m*(n?.105:-.034))),f.visible=r.value<1},dispose(){c.geometry.dispose(),f.dispose()}}}function It(){const t=Lt(59,{x:0,y:0,z:0},[[890,192,365,222,93,145],[1160,174,88,157,63,130],[980,260,-425,292,123,185],[710,182,-185,103,49,85],[680,224,-675,246,116,200]]).slice(0,5),i=new St(t,{uHorizon:{value:new we}}),o=new Ze;for(const s of o.planes)s.constant=2e3;i.update(t,[],o),i.mesh.frustumCulled=!0;const e=i.material;let a;return e.onBeforeRender=(s,f)=>{const r=f.userData.skyDomeUniforms;if(r&&r!==a){a=r;for(const c of["uEye","uSun","uMoon","uNight","uTwilight","uAir","uAirHaze"])e.uniforms[c]=r[c];e.uniforms.uHorizon=r.uAirHaze}},i}function Ut(t,i){const o=new _e,e=new we,a=new ft,s=new ie,f=new ie,r={value:new Be},c=new Ze,d={value:null},l={value:0},n=new mt(960,540,{type:dt}),m=new Ee,p=new Ee;p.matrixWorldAutoUpdate=!1;const g=new ht({glslVersion:ut,vertexShader:Tt,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:Nt.replace("gl_FragColor = vec4(dome(normalize(worldAt(vUv, 1.0) - uEye)), 0.0);",`
      vec3 ray = normalize(worldAt(vUv, 1.0) - uEye);
      vec3 light = dome(ray);
      if (uNight > 0.) light += nightStars(ray,132.,uTime)*uNight*uNight*(1.-domeMist(ray))*(1.-uAir.x);
      gl_FragColor = vec4(light, 1.);
    `)}),x=new Z(new pt(2,2),g);x.frustumCulled=!1,m.add(x);const v={value:new Be},C={value:o.position};let y,N=!1;return t.onBeforeRender=(h,w,L)=>{if(N||L===o||!(L instanceof _e))return;const q=w.userData.skyDomeUniforms;if(l.value=0,!i.value||!q||L.position.y<=j||Math.abs(L.position.x-Y.origin.x)>650||Math.abs(L.position.z+Y.origin.z)>480||L.position.y>390)return;N=!0,y!==q&&(y=q,Object.assign(g.uniforms,q,{uWorldFromClip:v,uEye:C})),o.position.copy(L.position),o.position.y=2*j-L.position.y,L.getWorldDirection(e),e.y*=-1,o.up.set(0,1,0).applyQuaternion(L.quaternion),o.up.y*=-1,o.lookAt(e.add(o.position)),o.updateMatrixWorld(),o.near=L.near,o.far=L.far,o.layers.mask=L.layers.mask,o.projectionMatrix.copy(L.projectionMatrix),v.value.multiplyMatrices(o.matrixWorld,L.projectionMatrixInverse),r.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),w.userData.waterFrustum=c.setFromProjectionMatrix(r.value),a.normal.set(0,1,0),a.constant=-j,a.applyMatrix4(o.matrixWorldInverse),s.set(a.normal.x,a.normal.y,a.normal.z,a.constant),f.set(Math.sign(s.x),Math.sign(s.y),1,1).applyMatrix4(L.projectionMatrixInverse),s.multiplyScalar(2/s.dot(f));const F=o.projectionMatrix.elements;F[2]=s.x,F[6]=s.y,F[10]=s.z+1,F[14]=s.w,o.projectionMatrixInverse.copy(o.projectionMatrix).invert();const K=h.getRenderTarget(),Q=h.autoClear,ke=h.shadowMap.autoUpdate;p.fog=w.fog,p.userData.skyDomeUniforms=q,p.environment=w.environment;for(let G=0;G<w.children.length;G++){const _=w.children[G];_ instanceof Z&&_.geometry.hasAttribute("stroke")&&_.geometry.hasAttribute("endpoint")||_.visible&&_.name!=="Sea"&&_.name!=="Sea spray"&&p.children.push(_)}try{t.visible=!1,h.shadowMap.autoUpdate=!1,h.autoClear=!1,h.setRenderTarget(n),h.clear(),h.render(m,o),h.render(p,o),d.value=n.texture,l.value=1}finally{h.setRenderTarget(K),p.children.length=0,h.autoClear=Q,h.shadowMap.autoUpdate=ke,t.visible=!0}},{sky:m,uniforms:{salMap:d,salProjection:r,salActive:l},reset(){N=!1},dispose(){n.dispose(),x.geometry.dispose(),g.dispose()}}}function _t(){const t={value:0},i={value:0},o={value:0},e={value:0},a={value:1},s={value:1},f=new se({vertexColors:!0,roughness:.64,metalness:0}),r=Ut(f,s),c=Array.from({length:24},()=>new ie(0,0,10,0)),d=c.map(()=>new ie(0,0,0,0));return f.onBeforeCompile=l=>{Object.assign(l.uniforms,r.uniforms,{salStrokes:{value:c},salTrails:{value:d}}),Object.assign(l.uniforms,{salHeat:t,salTime:i,salNight:o,salWarmth:e,salEffects:a,salReflect:s});const n="varying vec2 saltUv; varying vec3 saltLocal; varying vec3 saltWorld;";l.vertexShader=n+`
`+l.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      saltUv=uv; saltLocal=position; saltWorld=(modelMatrix*vec4(position,1.0)).xyz;
    `),l.fragmentShader=n+`
      uniform float salHeat, salTime, salNight, salWarmth, salEffects, salReflect;
      uniform sampler2D salMap;
      uniform mat4 salProjection;
      uniform float salActive;
      uniform vec4 salStrokes[24], salTrails[24];
      float saltHash(vec2 p) {
        vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);
      }
      float saltNoise(vec2 p) {
        vec2 f=fract(p); f=f*f*(3.-2.*f); vec2 i=floor(p);
        return mix(mix(saltHash(i),saltHash(i+vec2(1,0)),f.x),
                   mix(saltHash(i+vec2(0,1)),saltHash(i+1.),f.x),f.y);
      }
      float crystalEdge(vec2 pos) {
        vec2 cell=floor(pos), f=fract(pos); float a=8., b=8.;
        for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){
          vec2 d=vec2(float(x),float(y));
          vec2 v=d+.18+.64*vec2(saltHash(cell+d),saltHash(cell+d+43.7))-f;
          float dist=dot(v,v); b=min(b,max(a,dist)); a=min(a,dist);
        }
        return 1.-smoothstep(.015,.095,b-a);
      }
      // Intersect the reflected sightline with the stockpiles' conical profiles.
      float pileReflection(vec3 eye,vec3 ray,vec2 centre,float radius,float height){
        vec2 delta=centre-eye.xz; float t=dot(delta,ray.xz)/max(.001,dot(ray.xz,ray.xz));
        float r=length(delta-ray.xz*t);
        float crest=3.2+height*max(0.,1.-r/radius);
        return step(0.,t)*step(r,radius)*smoothstep(-.35,.35,crest-(eye.y+ray.y*t));
      }
      float pumpReflection(vec3 eye,vec3 ray,vec2 centre,float height,float phase){
        if(abs(ray.z)<.012)return 0.;
        float t=(centre.y-eye.z)/ray.z;
        if(t<0.)return 0.;
        vec2 hit=eye.xy+t*ray.xy-vec2(centre.x,3.2);
        float halfTower=height*mix(.16,.052,clamp(hit.y/height,0.,1.));
        float pole=(1.-smoothstep(.20,.43,abs(abs(hit.x)-halfTower)))*step(0.,hit.y)*step(hit.y,height);
        vec2 blade=hit-vec2(0.,height);
        float a=atan(blade.y,blade.x)-phase;
        float r=length(blade)/height;
        float sail=step(.14,r)*step(r,.54)*step(.93,cos(4.*a));
        return max(pole,sail);
      }
    `+l.fragmentShader,l.fragmentShader=l.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 ground=saltLocal.xz;
      float s=saltUv.x;
      float range=length(cameraPosition-saltWorld);
      float nearSalt=1.-smoothstep(42.,155.,range);
      float grain=.5;
      if(salEffects>1.5) grain=saltNoise(ground*1.3);
      if(salEffects<1.5) {
        // The graded vertex colours carry the distant pond. The cheap tier only adds depth and its salt rim.
        if(s>=0.) {
          float rim=1.-smoothstep(.02,.95,saltUv.y);
          vec3 depthTint=mix(vec3(.81,.96,.92),vec3(1.,.70,.83),smoothstep(.38,.65,s));
          diffuseColor.rgb*=mix(vec3(1.),depthTint,saltUv.y*(1.-smoothstep(.85,1.,s)));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.96,.81,.76),rim*(.12+s*.42));
        }
      } else if(s<0.) {
        float dust=saltNoise(ground*.24)+.45*saltNoise(ground*2.8);
        diffuseColor.rgb*=.73+.29*dust+.14*grain;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.75,.61),smoothstep(.88,1.17,dust)*.42);
      } else {
        float rim=1.-smoothstep(.02,.95,saltUv.y);
        float crust=smoothstep(.84,.985,s);
        float mats=saltNoise(ground*.087)+.42*saltNoise(ground*.32);
        float deep=smoothstep(.18,1.17,mats)*saltUv.y;
        vec3 depthTint=mix(vec3(.66,.92,.85),vec3(1.,.39,.72),smoothstep(.38,.65,s));
        diffuseColor.rgb*=mix(vec3(1.),depthTint,deep*(1.-crust)*.72);
        float bloom=smoothstep(.90,1.19,mats+rim*.42);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.96,.81,.76),rim*(.12+s*.42)+bloom*(.075+crust*.12));
        if(salEffects>1.5 && crust>.002 && nearSalt>.001){
          float seam=crystalEdge(ground*.78);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.58,.62),seam*crust*nearSalt*.42);
          diffuseColor.rgb+=crust*nearSalt*(grain-.4)*.09;
        }
      }
    `).replace("#include <opaque_fragment>",`
      if(s<0. && salEffects>1.5){
        float facets=crystalEdge(ground*2.7)*nearSalt;
        outgoingLight+=vec3(.39,.36,.33)*(.65+.35*grain+facets*.55)*(1.-salNight);
      }
      if(s>=0. && salEffects>.5 && salEffects<1.5) {
        float phase=dot(ground,vec2(.80,.23))+salTime;
        float band=sin(phase);
        float visible=1.-smoothstep(.30,2.,fwidth(phase));
        float shimmer=smoothstep(.63,.99,band)*visible;
        float grainGlint=smoothstep(.88,.99,s)*smoothstep(.97,1.,band)
          *smoothstep(.92,1.,sin(dot(ground,vec2(.62,.63))-salTime))*nearSalt;
        outgoingLight+=vec3(1.,.86,.72)*(.046*shimmer+.42*grainGlint)*(1.-salNight);
      } else if(s>=0. && salActive>.5){
        vec4 projected=salProjection*vec4(saltWorld,1.);
        vec2 st=.5+.5*projected.xy/projected.w;
        float shimmer=grain-.5;
        float wake=0.;
        float foam=0.;
        if(range<96.){
          for(int i=0;i<24;i++){
            vec4 mark=salStrokes[i];
            if(mark.z>3.)continue;
            vec2 delta=ground-mark.xy;
            float radius=length(delta);
            float ring=radius-mark.z*1.65+.027*shimmer;
            float envelope=(1.-smoothstep(.0,.034+.014*mark.z,abs(ring)))*(1.-mark.z/3.)*mark.w;
            wake+=envelope;
            // Each footfall remembers its path to the next one. Two fine
            // crests peel away from the contact line as the water settles.
            vec4 trail=salTrails[i];
            if(trail.w>0. && mark.z<2.){
              float t=clamp(dot(delta,trail.xy)*trail.w,0.,1.);
              float age=max(0.,mark.z-t*trail.z);
              float d=length(delta-t*trail.xy);
              float crest=abs(d-.06-age*.52+.035*shimmer);
              float line=1.-smoothstep(.01,.085+.055*age,crest);
              foam=max(foam,line*mark.w*(1.-smoothstep(.05,1.5,age)));
            }
          }
        }
        wake+=foam;
        st.y+=(shimmer*.0018+wake*.005)*nearSalt;
        // Long, inverted slivers of the skyline swim above the reflected bank.
        float mirage=salHeat*smoothstep(28.,100.,range)
          *(1.-smoothstep(.08,.38,abs(normalize(cameraPosition-saltWorld).y)));
        float wave=sin(range*.8+salTime*3.+shimmer*4.)+.4*sin(range*2.-salTime*4.);
        st.y+=mirage*(.008*wave+.013);
        vec3 reflection=texture2D(salMap,clamp(st,.001,.999)).rgb;
        reflection=mix(reflection,vec3(1.,.91,.73),mirage*(.13+.08*wave));
        float dye=smoothstep(.22,.85,s*.9+salWarmth*.85);
        vec3 film=mix(vec3(.0,.73,.65),vec3(1.,.035,.22),dye);
        float edge=1.-smoothstep(.0,.72,saltUv.y);
        float depth=abs(normalize(cameraPosition-saltWorld).y);
        float tint=(.41+.23*depth-.03*salWarmth)*(1.-salNight);
        vec3 water=reflection*mix(vec3(1.),.28+.72*film,tint*1.6);
        water+=film*tint*(.48+.20*grain);
        // A broken fringe of floating salt tiles, thickest at the dry end of the works.
        float saltBand=smoothstep(.57,1.,s);
        float crystals=crystalEdge(ground*.87)*nearSalt;
        float crust=clamp(edge*(.55+.6*grain)+(.12+.48*saltBand)*crystals,0.,1.);
        outgoingLight=mix(water,outgoingLight,.035+.22*edge);
        outgoingLight=mix(outgoingLight,vec3(1.,.95,.89)*(.84+.38*grain),crust*(1.-salNight));
        float spark=step(.973,saltHash(floor(ground*5.)))*smoothstep(.86,1.,sin(salTime*2.+grain*91.));
        outgoingLight+=spark*(edge+saltBand)*nearSalt*(1.-salNight);
        outgoingLight+=vec3(.83,.94,1.)*min(1.,wake)*(.64-.46*salNight);
      } else if(s>=0. && salEffects>1.5){
        vec2 pos=ground;
        float phase=pos.x*1.87+pos.y*.54+salTime*1.45+2.*sin(pos.y*.34+salTime*.24);
        float broad=cos(dot(pos,vec2(.42,-.58))+salTime*.8);
        float ripple=cos(phase)*(1.-smoothstep(.18,2.2,fwidth(phase)));
        vec3 N=normalize(vec3(.025*ripple+.009*broad,1.,.012*broad));
        vec3 V=normalize(cameraPosition-saltWorld);
        vec3 R=reflect(-V,N);
        float fresnel=.042+.32*pow(1.-max(0.,dot(N,V)),3.);
        float liquid=1.-smoothstep(.88,1.,s)*.90;
        vec3 sky=mix(vec3(.68,.79,.86),vec3(.29,.56,.79),smoothstep(0.,.7,R.y));
        vec3 sun=normalize(vec3(-.5,.72,.42));
        #if NUM_DIR_LIGHTS > 0
          sun=inverseTransformDirection(directionalLights[0].direction,viewMatrix);
        #endif
        float dusk=1.-smoothstep(.08,.52,sun.y);
        sky=mix(sky,vec3(1.,.48,.29),max(dusk*.48,salWarmth*.72));
        sky=mix(sky,vec3(.027,.048,.083),salNight);
        if(salReflect>.5){
          float mound=0.;
          ${D.cones.map(([m,p,g,x])=>`mound=max(mound,pileReflection(saltLocal,R,vec2(${m.toFixed(1)},${(-p).toFixed(1)}),${g.toFixed(1)},${x.toFixed(1)}));`).join(`
`)}
          sky=mix(sky,mix(vec3(.88,.78,.73),vec3(.105,.13,.17),salNight),mound);
          float mill=0.;
          ${D.mills.map(([m,p,g])=>`mill=max(mill,pumpReflection(saltLocal,R,vec2(${m.toFixed(1)},${(-p-1.87).toFixed(2)}),${g.toFixed(1)},${(.51+m*.031).toFixed(3)}+salTime*.32));`).join(`
`)}
          sky=mix(sky,vec3(.16,.115,.095)*(1.-salNight*.88),mill*.83);
        }
        vec2 field=R.xz/max(.14,.8+R.y)*188.;
        float star=step(.963,saltHash(floor(field)))*(1.-smoothstep(.045,.32,length(fract(field)-.5)));
        sky+=star*salNight*3.6;
        outgoingLight*=mix(vec3(1.),vec3(1.19,.87,.81),salWarmth*.68);
        outgoingLight=mix(outgoingLight,diffuseColor.rgb*(.85+.25*salWarmth),.23*liquid*(1.-salNight));
        outgoingLight=mix(outgoingLight,sky,liquid*fresnel);
        if(salEffects>1.5 && salWarmth>.03 && saltLocal.z < -15.){
          float shade=0.;
          ${D.cones.map(([m,p,g,x])=>`shade=max(shade,pileReflection(saltLocal,sun,vec2(${m.toFixed(1)},${(-p).toFixed(1)}),${g.toFixed(1)},${x.toFixed(1)}));`).join(`
`)}
          outgoingLight*=mix(vec3(1.),vec3(.64,.72,.86),shade*salWarmth*.68);
        }
        float streak=smoothstep(.60,.98,ripple)*smoothstep(.20,.82,grain);
        outgoingLight+=liquid*(.026+.12*salWarmth)*streak*(1.-salNight);
        float sparkle=pow(max(0.,dot(R,sun)),85.)*liquid;
        float fleck=step(.96,saltHash(floor(pos*7.)))*smoothstep(.75,.99,sin(phase+V.x*20.));
        sparkle+=smoothstep(.81,.96,s)*fleck*nearSalt;
        outgoingLight+=vec3(1.,.87,.69)*sparkle*.84*(1.-salNight);
      }
      #include <opaque_fragment>
    `)},{material:f,heat:t,time:i,night:o,warmth:e,effects:a,reflections:s,mirror:r,strokes:c,trails:d}}function Bt(t,i,o){const e=new gt,a=[],s=[],f=[],r=[],c=new Ae;function d(b,k,S,z=0){a.push(...b),s.push(...k,z),c.setHex(S),f.push(c.r,c.g,c.b)}function l(b,k,S,z){const W=a.length/3;for(let R=0;R<6;R++){const P=S*Math.cos(R*Math.PI/3),B=S*Math.sin(R*Math.PI/3);d([b[0],b[1]+P,b[2]+B],[k[0],k[1]+P,k[2]+B],z);const I=W+R,E=W+(R+1)%6;W&&r.push(I-6,E-6,I,E-6,E,I)}}l([-.49,.78,0],[-.49,.78,0],.01,13972824),l([-.32,.8,0],[-.32,.8,0],.14,15684461),l([-.11,.8,0],[-.11,.8,0],.21,16737666),l([.17,.82,0],[.17,.82,0],.17,16756160),l([.3,.9,0],[.3,.85,0],.056,16747156),l([.28,1.04,0],[.45,.84,0],.044,16752298),l([.17,1.18,0],[.61,.84,0],.038,16745619),l([.18,1.34,0],[.76,.86,0],.042,16755882),l([.29,1.43,0],[.89,.89,0],.046,16758699),l([.39,1.43,0],[.99,.89,0],.1,16762810),l([.48,1.4,0],[1.08,.86,0],.055,16741239),l([.54,1.35,0],[1.14,.81,0],.047,3350075),l([.54,1.28,0],[1.14,.74,0],.005,2168615);for(const b of[-1,1]){const k=a.length/3,S=b*.064;for(const W of[-.015,.015])d([W,.74,S],[W,.74,S],15874658),d([W-.055,-.09,S+W],[-1.21,.68+W,S+W],11938124,-1);r.push(k,k+1,k+2,k+2,k+1,k+3);const z=k+4;d([.21,.87,b*.08],[.21,.87,b*.08],16758202,1),d([-.25,.76,b*.1],[-.25,.76,b*.1],15154772,1),d([-.03,.96,b*.19],[.24,.93,b*.57],16728405,1),d([-.32,.78,b*.15],[-.09,.86,b*.68],16261702,1),d([-.47,.78,b*.1],[-.31,.84,b*.61],3545653,1),d([-.52,.81,b*.05],[-.16,.81,b*1.04],1052442,1),d([-.45,.79,b*.07],[.08,.85,b*.93],1512227,1),d([-.49,.79,b*.06],[-.41,.8,b*.91],1249825,1),r.push(z+2,z+6,z+5,z+4,z+5,z+7),r.push(z,z+1,z+2,z+1,z+3,z+2,z+1,z+4,z+3,z+2,z+3,z+5,z+3,z+4,z+5)}e.setAttribute("position",new Te(a,3)),e.setAttribute("color",new Te(f,3)),e.setAttribute("flight",new Te(s,4)),e.setIndex(r);const n=new Float32Array(4e3);let m=59;function p(){return m=Math.imul(m,1664525)+1013904223>>>0,m/4294967296}const g=new Float32Array(2e3),x=new Uint16Array(Ie.length),v=[21,16,10,4,19,12,8,2,24,17,16,19,8,8,24];for(let b=0;b<1e3;b++){const k=v[b%v.length],S=Ie[k],z=x[k]++;g[b*2]=(S.left+S.right)*.5+(z%15-7)*2.65,g[b*2+1]=-(S.top+S.bottom)*.5+(Math.floor(z/15)-3)*3;let W=0,R=0;for(let P=0;P<14;P++){const B=p()*2-1;W=(S.left+S.right)*.5+B*(16+7*Math.sin(k)),R=-(S.top+S.bottom)*.5+7*Math.sin(k+B*2.7)+(p()-.5)*(10+7*Math.cos(k));let I=!1;for(let E=0;E<b*4;E+=4)if((n[E]-W)**2+(n[E+1]-R)**2<1.3){I=!0;break}if(!I)break}n.set([W,R,p(),p()],b*4)}e.setAttribute("seat",new Ge(g,2)),e.setAttribute("home",new Ge(n,4)),e.instanceCount=1e3,e.boundingSphere=new vt(new we(-65,8,0),410);const C=new xe({vertexColors:!0,side:yt}),y=Array.from({length:40},()=>new ie),N={value:0},h={value:0},w={value:0},L={value:new xt},q={value:0},F={value:new ie},K={value:0},Q={value:0};C.onBeforeCompile=b=>{Object.assign(b.uniforms,{dance:F,pathPoints:{value:y},flockTime:N,rise:h,trailProgress:w,launchPoint:L,secondsFlying:q,skyGull:K,settling:Q}),b.vertexShader=`
      attribute vec2 seat;
      uniform vec4 dance;
      attribute vec4 flight, home;
      uniform float flockTime, rise, trailProgress;
      uniform vec2 launchPoint;
      uniform float secondsFlying, skyGull, settling;
      uniform vec4 pathPoints[40];
    `+b.vertexShader.replace("#include <begin_vertex>",`
      float delay=home.z*35.;
      float sampleAt=delay+1.-trailProgress;
      int j=int(sampleAt);
      vec4 guide=mix(pathPoints[j],pathPoints[j+1],fract(sampleAt));
      vec2 dir=guide.zw/max(.01,length(guide.zw));
      float side=home.w*2.-1.;
      float phase=flockTime*(5.6+home.z)+home.w*31.;
      // End the glide two metres short. Reserve the last second for footfalls.
      float runUp=smoothstep(0.,.14,rise);
      float running=settling*smoothstep(0.,.04,rise)*(1.-smoothstep(.12,.17,rise));
      float air=mix(smoothstep(.15*home.w,.8+.2*home.w,rise),
                    smoothstep(.14,.92,rise),settling);
      float openWing=smoothstep(0.,.32,air);
      float chorus=dance.x*(1.-runUp);
      float stepPhase=flockTime*3.6+seat.y*.08;
      float kick=sin(stepPhase);
      float bow=chorus*max(dance.z,.22+.22*cos(stepPhase*2.));
      float fan=chorus*smoothstep(-.4,.84,cos(stepPhase));
      vec3 transformed=mix(position,flight.xyz,openWing);
      if(flight.w>.5) transformed=mix(transformed,flight.xyz,fan);
      if(position.y>.95 && flight.w==0.){
        vec2 neck=transformed.xy-vec2(.27,.94);
        float a=bow*1.7;
        transformed.xy=vec2(.27,.94)+mat2(cos(a),-sin(a),sin(a),cos(a))*neck;
      }
      if(flight.w>.5){
        float span=abs(transformed.z);
        float beat=sin(phase-.65*span)*openWing;
        float bend=fan*.98+beat*.96-.28*span*cos(phase)*openWing;
        transformed.y+=span*sin(bend);
        transformed.z*=cos(bend);
        transformed.x+=.10*beat*span;
      } else if(flight.w<-.5){
        float stride=sin(phase*3.)*sign(position.z);
        transformed=mix(position,flight.xyz,smoothstep(.04,.31,air));
        float foot=chorus*max(0.,kick*sign(position.z));
        transformed.xy+=vec2(.42,.39)*foot;
        transformed.x+=stride*.25*running;
        transformed.y+=max(0.,stride)*.18*running;
      }
      float rank=sign(side)*(5.+abs(side)*(7.+12.*home.z));
      vec2 target=guide.xy+vec2(-dir.y,dir.x)*(rank+sin(delay*.38)*3.);
      // The leading ranks flank the gull in the chase view. The tail traces its turns.
      target+=dir*max(0.,32.-delay*2.);
      vec2 delta=target-home.xy;
      vec2 route=delta/max(.01,length(delta));
      // Take off together, then feed the distant colonies into the ranks in waves.
      // Measure from the launch point so steering cannot restart a bird's approach.
      float crossing=distance(launchPoint,home.xy);
      float joinTime=max(4.,crossing/19.)+.65*home.w;
      float joined=min(air,smoothstep(.15,joinTime,secondsFlying));
      float facing=home.z*6.28+.18*sin(phase*.15);
      float leader=mix(1.57+.56*kick,dance.y,dance.w);
      facing+=chorus*atan(sin(leader-facing),cos(leader-facing));
      vec2 heading=mix(vec2(cos(facing),sin(facing)),mix(route,dir,smoothstep(.58,1.,joined)),openWing);
      vec2 approach=length(delta)>.1 ? -route : vec2(1.,0.);
      float aligning=settling*smoothstep(0.,.05,rise)*(1.-smoothstep(.55,.93,rise));
      heading=mix(heading,approach,aligning);
      heading/=max(.01,length(heading));
      vec2 centre=mix(home.xy,target,joined);
      centre+=chorus*(seat-home.xy+vec2(.54*kick,0.));
      centre-=approach*(2.4*runUp*settling*(1.-joined));
      float altitude=2.05+air*(2.5+home.z*8.+side*side*4.+sin(phase*.5)*.7)+sin(air*3.14159)*10.
        +air*(1.-joined)*(5.+9.*home.w);
      // On a tight turn the tail can swing past the lens. Keep the near field clear.
      // Two swept wings with a dipped breast, seen looking east out of the last ring.
      float u=abs(side);
      float arch=sin(u*3.14159);
      float fold=sin(flockTime*.63)*u;
      vec2 silhouette=vec2(258.+home.z*7.-u*12.,-72.+side*89.);
      float skyHeight=37.+arch*19.+fold*5.+(home.z-.5)*(4.+6.*arch);
      centre=mix(centre,silhouette,skyGull);
      altitude=mix(altitude,skyHeight,skyGull);
      vec3 worldCentre=(modelMatrix*vec4(centre.x,altitude+.8,centre.y,1.)).xyz;
      float clearLens=smoothstep(2.5,6.,distance(cameraPosition,worldCentre));
      transformed*=mix(1.,clearLens,openWing);
      transformed.xz=mat2(heading,vec2(-heading.y,heading.x))*transformed.xz+centre;
      transformed.y+=altitude;
    `)};const ke=new Z(e,C);let G=!1,_=0,re=0,O=0,J=-1,Pe=0,qe=0;function Me(b,k,S){i[re].set(0,0,0,0),t[re].set(b,k,0,S),re=(re+1)%t.length}function ot({position:b,dt:k,heading:S,peck:z,speed:W}){const R=b.x-Y.origin.x,P=Y.origin.z-b.z,B=Math.abs(R+75)<245&&Math.abs(P)<104,I=b.y-j,E=B&&I<4&&I>-.8&&Ye(R,-P);for(let T=0;T<t.length;T++)t[T].z+=k;_-=k;const We=E&&I<1.65;if((!We||(R-Pe)**2+(P-qe)**2>(40*k+.1)**2)&&(J=-1),J>=0){const T=t[J],Ce=R-T.x,Le=P-T.y,He=Ce*Ce+Le*Le;i[J].set(Ce,Le,T.z,He>.01?1/He:0)}if(Pe=R,qe=P,We&&(_<=0||J<0)){J=re;const T=y[0];Me(R,P,1-Math.max(0,I)*.36),I<.68&&G&&(Me(R+.78*T.w,P-.78*T.z,.58),Me(R-.78*T.w,P+.78*T.z,.58)),_=I<.68?.41:.15}K.value=o?.reward??0;const me=F.value.x>0&&B&&I<10&&S!==void 0,ee=F.value;if(me){const T=S-Math.PI/2-ee.y;ee.y+=Math.atan2(Math.sin(T),Math.cos(T))*Math.min(1,k*7)}ee.w=le.clamp(ee.w+(me?k:-k)*3,0,1),ee.z=me&&z?1:Math.max(0,ee.z-k*1.65);const at=me&&W!==void 0&&W<4;if(E&&!at||o?.leading?O=9:O=Math.max(0,O-k),Q.value=le.clamp(Q.value+k*(O>0?-2:2),0,1),!h.value&&O>0&&L.value.set(R,P),h.value=le.clamp(h.value+k*(O>0?.19:-.12),0,1),h.value||(Q.value=0),q.value=h.value?q.value+k:0,!O&&h.value)return;if(!B&&!h.value){G=!1;return}if(w.value=Math.min(1,w.value+k*5),w.value<1&&G)return;const ze=y[0],je=R-ze.x,Fe=P-ze.y,de=Math.hypot(je,Fe);if(!G||B&&de>80){for(let T=0;T<y.length;T++)y[T].set(R-T*3,P,1,0);G=!0,w.value=1}else if(de>1.8&&B){for(let T=y.length-1;T>0;T--)y[T].copy(y[T-1]);ze.set(R,P,je/de,Fe/de),w.value=0}}return{mesh:ke,tick:ot,get lift(){return h.value},frame(b,k,S,z=0){F.value.x=1-le.smoothstep(Math.abs(z-12.5),1,2),N.value=b,e.instanceCount=S?1e3:240,C.color.setRGB(1-k*.78,.87-k*.69,.92-k*.62)},dispose(){e.dispose(),C.dispose()}}}const pe=[-210,-114,-16],De=72,Ve=10,ge=8;function Et(){const t=new Qe,i=new $e(ge,.16,8,96).rotateY(Math.PI/2),o=new $e(ge,.66,8,96).rotateY(Math.PI/2),e=pe.map((v,C)=>{const y=new xe({color:16770723}),N=new xe({color:16746539,transparent:!0,depthWrite:!1,blending:bt}),h=new Z(i,y);return h.position.set(v,Ve,-De),h.add(new Z(o,N)),t.add(h),{ring:h,core:y,glow:N,i:C}}),a=D.mills.map(()=>0);let s=0,f=!1,r=NaN,c=0,d=0,l=0,n=0,m=0,p=0;function g({position:v,dt:C}){const y=v.x-Y.origin.x,N=v.y,h=v.z-Y.origin.z;for(let q=0;q<D.mills.length;q++){const F=D.mills[q];(y-F[0])**2+(h-F[1])**2<24**2&&N<32&&(a[q]+=C*1.65)}const w=222+84*Math.sin(s),L=Math.abs(h+108)<15&&Math.abs(y-w)<28&&N<16;if(s+=C*(L?.13:.046),d=Math.max(0,d-C),l=le.clamp(l+C*(d>0?.22:-.3),0,1),p=Math.max(0,p-C),p||(c=0),!f||d>0)c=0;else if(r<pe[c]&&y>=pe[c]&&(y-r)**2+(N-n)**2+(h-m)**2<12**2){const q=(pe[c]-r)/(y-r),F=n+(N-n)*q-Ve,K=m+(h-m)*q-De;F*F+K*K<ge*ge&&(c++,p=22,c===3&&(d=65,c=0))}r=y,n=N,m=h}function x(v,C){f=v>=17.5&&v<20.5;for(const y of e){const N=y.i===c,h=.5+.5*Math.sin(C*3-y.i);y.core.opacity=f&&d<=0&&y.i>=c?N?.8+.2*h:.32:0,y.core.color.setHex(16770723).multiplyScalar(3*y.core.opacity),y.glow.opacity=y.core.opacity*(.12+.17*h),y.core.visible=y.glow.visible=y.core.opacity>0}}return{mesh:t,tick:g,frame:x,sails:a,get wagon(){return s},get progress(){return c},get reward(){return l},get leading(){return c>0||d>0},dispose(){i.dispose(),o.dispose();for(const v of e)v.core.dispose(),v.glow.dispose()}}}const Je=["hauler","raker","bare-raker","seller","keeper","villager","neighbour","elder","flamingo","egret","roof-cat"],be=t=>"salinas-cast/"+t;function Gt(t){const i=new Qe,o=new se({vertexColors:!0,roughness:.86}),e=new $,a=[],s=(r,c,d,l,n)=>{const m=c.mesh(o);m.name=r,m.position.set(d,l,n),i.add(m)},f=(r,c,d)=>a.push(new zt(r,c,d.map(([l,n])=>new Ct(l,n.map((m,p)=>c*p/(n.length-1)),n))));if(t==="flamingo"||t==="egret"){const r=t==="flamingo",c=r?15967150:15921124,d=r?15105684:14802640,l=r?7224650:5987403,n=r?1.2:.79,m=r?16176086:c;e.oval(0,1.03,0,.24,.25,.49,c,.06);const p=[[0,1.11,.28],[0,1.28,.46],[0,1.48,.48],[0,1.65,.37],[0,1.8,.35],[0,1.92,.5]],g=new $,x=new wt(p.map(([h,w,L])=>new we(h,w-1.11,L-.28)));g.add(new kt(x,20,.071,8,!1),0,0,0,m),g.oval(0,.8,.26,.111,.124,.146,m),g.rod([0,.79,.36],[0,.75,.51],.073,r?16764861:14067537,.058),g.rod([0,.75,.51],[0,r?.6:.73,r?.55:.71],.058,r?3617597:12293205,.012);for(const h of[-1,1]){g.oval(h*.092,.836,.31,.021,.023,.022,2697004);const w=new $;w.rod([0,0,0],[0,-.38,-.07],.03,l,.025),w.rod([0,-.38,-.07],[0,-.91,.02],.025,l,.017),w.rod([0,-.91,.02],[0,-.92,.2],.022,l,.014),s(h<0?"LeftLeg":"RightLeg",w,h*.087,.94,h*.08);const L=new $;L.oval(h*.11,-.025,-.13,.135,.17,.46,d,.12),L.oval(h*.13,-.08,-.39,.085,.095,.27,r?5587530:12369588,-.2),s(h<0?"LeftWing":"RightWing",L,h*.13,1.1,.08)}s("Neck",g,0,1.11,.28);const v=(h,w)=>[h,[w,w,w,w]],C=[v("LeftWing.rotation[z]",0),v("RightWing.rotation[z]",0),v("LeftWing.scale[x]",1),v("RightWing.scale[x]",1),v("LeftLeg.rotation[x]",0),v("RightLeg.rotation[x]",0)],y=r?[-1,1].map(h=>{const w=new Z(new Mt(.09,.16,14).rotateX(-Math.PI/2),new xe({color:15399163,transparent:!0,opacity:.6,depthWrite:!1}));return w.name=h<0?"LeftRipple":"RightRipple",w.position.set(h*.087,(.16+.01)/n,h*.08+.2),w}):[];for(const h of y)i.add(h);const N=h=>y.flatMap(w=>[v(w.name+".scale[x]",h),v(w.name+".scale[z]",h)]);f("idle",6.4,[["Neck.rotation[x]",[.18,.66,.22,.18]],["Neck.rotation[y]",[-.13,.1,.2,-.13]],...C,...N(1)]),f("fly",.56,[["LeftWing.rotation[z]",[-1,-1.92,-.45,-1]],["RightWing.rotation[z]",[1,1.92,.45,1]],["LeftWing.scale[x]",[3.2,3.4,3.3,3.2]],["RightWing.scale[x]",[3.2,3.4,3.3,3.2]],["LeftLeg.rotation[x]",[1.05,1.18,1.05]],["RightLeg.rotation[x]",[1.12,1.25,1.12]],...N(0)]),i.scale.setScalar(n)}else if(t==="roof-cat"){e.oval(0,.3,0,.16,.18,.38,12024907),e.oval(0,.49,.29,.16,.16,.14,13210460);for(const r of[-1,1]){e.rod([r*.1,.54,.28],[r*.12,.75,.26],.08,12024907,.006),e.oval(r*.08,.51,.414,.022,.025,.013,4346425);for(const c of[-.2,.2])e.rod([r*.1,.27,c],[r*.11,.04,c+.04],.047,11170375,.039)}e.rod([0,.32,-.26],[.12,.52,-.55],.058,13210460,.048),e.rod([.12,.52,-.55],[.17,.8,-.53],.048,8412225,.032)}else{const r=t==="hauler",c=t.includes("raker"),d=12025953,l=t==="villager"||t==="neighbour",n=r?1473937:c?14866873:t==="seller"?5540247:t==="villager"?16050902:t==="neighbour"?14721596:t==="elder"?16446436:6450552;if(r){for(const g of[-1,1])e.rod([g*.25,.94,.06],[g*.075,.21,1.43],.036,8864556),e.rod([g*.28,.56,.58],[g*.28,.56,1.18],.042,8864556);e.rod([-.06,.21,1.43],[.06,.21,1.43],.21,3683387),e.rod([-.105,.21,1.43],[.105,.21,1.43],.082,16164676),e.drum(0,.64,.91,.47,.29,.31,12868658,8),e.drum(0,.79,.91,.49,.48,.055,16756807,8),e.drum(0,.96,.91,.034,.46,.32,16775920,8),e.drum(.13,.91,.71,.02,.19,.23,14936314,5)}if(e.oval(0,1.12,0,.259,.37,.157,n),e.drum(0,.85,0,.213,.19,.16,4742504),e.oval(0,1.66,.015,.157,.197,.145,d),e.oval(0,1.66,.146,.042,.042,.055,d),l){const p=t==="villager"?13123930:3112851,g=t==="villager"?3108771:16183264;e.oval(0,.72,0,.3,.36,.25,p),e.drum(0,.38,0,.33,.37,.24,p),e.drum(0,.33,0,.37,.38,.06,16248018),e.drum(0,.97,0,.222,.232,.07,g),e.oval(0,1.74,-.035,.178,.165,.165,g),e.oval(0,1.58,-.18,.07,.1,.06,g)}else t==="elder"?(Ue(e,1.81),e.oval(0,1.565,.11,.11,.1,.07,15855336),e.drum(0,.95,0,.222,.23,.1,11680571)):r||t==="raker"?Ue(e,1.81):e.oval(0,1.79,-.014,.157,.092,.142,5654071);for(const p of[-1,1]){const g=new $;g.rod([0,0,0],[0,-.64,.015],.09,5663344,.071),g.oval(0,-.69,.054,.081,.07,.133,5851708),s(p<0?"LeftLeg":"RightLeg",g,p*.112,.76,0);const x=new $;if(x.rod([0,0,0],[p*.05,-.23,.03],.092,n,.074),x.rod([p*.05,-.23,.03],[p*.02,-.43,.16],.067,d,.058),p===1&&c){x.rod([0,-.93,.75],[0,.3,-.22],.027,8937274),x.box(0,-.93,.75,.69,.07,.08,9921596);for(let v=-3;v<=3;v++)x.rod([v*.094,-.94,.76],[v*.094,-1.05,.82],.017,8607285)}s(p<0?"LeftArm":"RightArm",x,p*.23,1.33,0)}const m=(p,g,x)=>{const v=r?0:x;f(p,g,[["LeftLeg.rotation[x]",[-x,x,-x]],["RightLeg.rotation[x]",[x,-x,x]],["LeftArm.rotation[x]",[v*.62,-v*.62,v*.62]],["RightArm.rotation[x]",[-v*.48,v*.48,-v*.48]]])};m("walk",1.05,.47),m("chase",.64,.72),f("shoo",.69,[["RightArm.rotation[x]",[-.7,-2.3,-.7]]])}return s("Body",e,0,0,0),{scene:i,animations:a}}const H="salinas-pans",ae="salinas-village",A=(t,i)=>u(t,st(t,i),i),V=[];function fe(t){return{model:be(t),kind:t==="roof-cat"?"land":["egret","flamingo"].includes(t)?"bird":"person",height:t==="roof-cat"?.75:1.9,scale:1,tint:"#ffffff",clips:{}}}function U(t,i,o,e){V.push({id:t,archetype:i,model:fe(i),position:o,route:e,place:o.x<146?H:ae,behavior:{movementSpeed:1.28,noticeRange:8,noiseRange:26,reactions:{knocked:i==="keeper"?"chase":"shoo",theft:i==="keeper"?"shoo":"chase",squawk:"shoo",close:i==="raker"?"shoo":"notice"}}})}U("raker-1","bare-raker",u(-82,M,-3),[u(-50,M,-3),u(-96,M,-3)]);for(const[t,[i,o]]of[[-206,49],[-53,-54],[53,-3],[108,49],[-129,104],[32,104]].entries())U("raker-"+(t+2),t%2?"hauler":"raker",u(i,M,o),[u(i+14,M,o),u(i-11,M,o)]);U("fish-curer","raker",u(180,M,-102));U("pump-tender","keeper",u(-99,M,-3));U("salt-packer","raker",u(-60,M,104));U("salt-weigher","keeper",u(ce.x+1,ce.y,ce.z));for(const[t,i]of[-262,-257,-253].entries())V.push({id:"shore-egret-"+t,archetype:"egret",model:fe("egret"),position:u(i,M,49),place:H,motion:"air",flock:"intake",behavior:{noticeRange:8,movementSpeed:6,reactions:{knocked:"flee",close:"flee"}}});U("cafe-owner","seller",A(195.5,20),[A(195.5,20),A(201.6,19),A(202,13)]);U("bell-keeper","keeper",A(211.4,32.1));for(const[t,[i,o,e,a,s]]of[["villager",198.6,12.3,199.7,13.6],["elder",199.9,13.9,198.7,12.4],["neighbour",201.4,26.6,200.2,25.3],["villager",200,24.9,201.3,26.5],["elder",213.6,21.5,212.4,22.9],["neighbour",212.1,23.2,213.5,21.7],["elder",215.9,34.2,211.4,32.1]].entries()){U("square-"+t,i,A(o,e));const f=V[V.length-1],r=Math.atan2(a-o,s-e);f.day={position:A(o,e),heading:r},f.shotPriority=!0}U("errand-1","villager",A(193,28),[A(193,28),A(207,14),A(219,10)]);U("errand-2","neighbour",A(220,27),[A(220,27),A(209,27),A(207,9)]);U("errand-3","elder",A(222,14),[A(222,14),A(210,17),A(208,30)]);for(const[t,[i,o]]of D.flocks.entries())for(let e=0;e<6;e++){const a=i+Math.sin(e*2.43)*Math.sqrt(e)*2,s=o+Math.cos(e*2.43)*Math.sqrt(e)*1.4,f=u(a,j-.16,s);V.push({id:`flamingo-${t+1}-${e+1}`,archetype:"flamingo",model:fe("flamingo"),place:H,position:f,day:{position:f,heading:e*2.37},night:{position:f,heading:e*2.37},flock:"pan-flock-"+t,motion:"ground",behavior:{movementSpeed:8.2,noticeRange:7,noiseRange:120,reactions:{knocked:"flee",theft:"flee",plunge:"flee",close:"flee",squawk:"flee"}}})}for(const[t,[i,o]]of[[-142,-54],[-115,49],[-187,-3],[94,104],[57,-54]].entries())V.push({id:"egret-"+t,archetype:"egret",model:fe("egret"),position:u(i,M,o),place:H,motion:"air",behavior:{noticeRange:5,movementSpeed:5,reactions:{close:"flee",squawk:"flee"}}});V.push({id:"store-cat",archetype:"roof-cat",model:fe("roof-cat"),position:u(207,M+8.6,-99),place:ae,day:{position:u(207,M+8.6,-99),heading:-.85},behavior:{noticeRange:4,reactions:{close:"notice",squawk:"notice"}}});const te=(t,i,o,e,a={})=>({id:t,place:i,position:o,kind:"item",nameKey:"salinas.items."+t,color:e,visual:t,...a}),Ke=[te("straw-hat",H,u(-82,M+1.8,-3),"#d9b76f",{owner:"raker-1",ownerOffset:u(0,1.69,0)}),te("salted-fish",ae,u(182,M+1.3,-103),"#bbac92",{owner:"fish-curer",food:!0,tags:["food"]}),te("sardine-tin",ae,u(197,A(197,19).y+.87,19),"#c89058",{owner:"cafe-owner"}),te("bell-tassel",ae,u(212.3,A(215,42).y+1.58,33.32),"#dcb567",{owner:"bell-keeper"}),te("flamingo-feather",H,u(-29,j+.015,31),"#e997aa",{owner:"flamingo-1-1"}),te("pink-salt-jar",ae,u(192,M+1.05,-103),"#efb0bc",{souvenir:"pink-salt-jar",weight:.27}),...[[-225,49],[-105,-3],[96,104]].map(([t,i],o)=>({id:["brass-cotter","blue-pottery","salt-crystal"][o],nameKey:"salinas.items."+["brass-cotter","blue-pottery","salt-crystal"][o],position:u(t,M+.08,i),kind:"glint",glint:!0,tags:["trinket"],place:H,color:["#c7a065","#6296aa","#edd2cf"][o]}))],$t={actors:{individuals:V,groups:[{id:"sea-gate-dolphins",place:H,kind:"school",archetype:"dolphin",count:3,route:[u(-338,j+.4,-18),u(-314,j+.55,-4),u(-326,j+.35,18)],speed:4.2,spacing:3.4,behavior:{voice:"seal",noticeRange:18,reactions:{close:"follow",plunge:"follow"}}},{id:"sea-gate-seals",place:H,kind:"school",archetype:"seal",count:2,route:[u(-345,j,30),u(-326,j,39),u(-336,j,48)],speed:1.8,spacing:2.8,behavior:{voice:"seal",reactions:{close:"flee",squawk:"flee"}}}]},finds:Ke,landmarks:[{id:"salt-cone",position:ce},{id:"church",position:u(215,32,42)},{id:"loading-jetty",position:u(270,M,-108)}],interactions:[{id:"salt-store-nest",position:u(194.2,M+8.72,-94),kind:"target",nest:!0,customVisual:!0,acceptRadius:2.4},{id:"salt-cart",kind:"ride",place:H,position:u(-58,M,48),mountHeight:1.34,appearance:{work:"salt-cart",size:{x:2.2,y:1.34,z:1.4}},color:"#e65f36",speed:9,loop:!0,waitsForRider:!0,route:[{position:u(-58,M,48)},{position:u(-64,M,48),speed:4},{position:u(-178,M,48)},{position:u(-184,M,48),speed:4,stop:"west-pans",wait:3},{position:u(-178,M,48),speed:4},{position:u(-64,M,48)},{position:u(-58,M,48),speed:4}]},ne("pump-alarm",H,u(-97,M,-3),"gong","#258694","ring"),ne("pump-cable",H,u(-92,M,-3),"reel","#298e91","push"),ne("brine-rake",H,u(-58,M,104),"rake","#dc5734"),ne("packing-pail",H,u(-64,M,104),"pail","#12959c","push"),ne("summit-salt",H,u(-44,ce.y,133),"pail","#ec6137")],rules:Ke.map(t=>({id:"find-"+t.id,place:t.place,steps:[{fact:t.souvenir?"souvenir_in_nest":"grabbed",thing:t.id}],reward:{coins:t.souvenir?5:t.owner?2:1,...t.owner?{book:"salinas.finds."+t.id}:{}}}))};function Dt(t,i,o){const e=new se({vertexColors:!0,roughness:.88});return e.onBeforeCompile=a=>{a.uniforms.portNight=t,a.uniforms.yardDetail=i,a.uniforms.loadingTime=o;const s="varying vec3 yardPoint; varying vec3 yardNormal; varying float saltTravel;";a.vertexShader=s+`
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      yardPoint=vec3(position.x,position.y,-position.z);
      yardNormal=normal;
      saltTravel=uv.x==${it.toFixed(1)} ? uv.y : -1.;
    `),a.fragmentShader=s+`
      uniform float portNight, yardDetail, loadingTime;
      float yardHash(vec2 v){return fract(sin(mod(dot(v,vec2(37.1,13.7)),6.283185))*4375.13);}
      float yardNoise(vec2 v){
        vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);
        return mix(mix(yardHash(i),yardHash(i+vec2(1,0)),f.x),mix(yardHash(i+vec2(0,1)),yardHash(i+1.),f.x),f.y);
      }
    `+a.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 q=yardPoint;
      vec2 st=abs(yardNormal.y)>.65?q.xz:vec2(abs(yardNormal.x)>.65?q.z:q.x,q.y);
      float coarse=.5,fine=.5;
      if(yardDetail>1.5){coarse=yardNoise(st*.71);fine=yardNoise(st*4.6);}
      diffuseColor.rgb*=.88+.13*coarse+.085*fine;
      if(saltTravel>=0.){
        float travel=saltTravel-3.6*loadingTime;
        float stripe=sin(4.5*travel+1.6*sin(1.8*travel+.61*q.z));
        float grains=sin(15.*travel+8.*q.x+12.*q.z);
        diffuseColor.rgb*=.81+.21*stripe+.07*grains;
      }
      if(q.z>103. && q.x<90. && q.y>3.28 && yardNormal.y>.20){
        float rakes=sin(dot(q.xz,vec2(.87,1.32))*3.4+1.8*coarse);
        diffuseColor.rgb*=.95+.05*rakes+.065*fine;
      }
      if(yardDetail>1.5 && q.z < -116. && q.x>248. && q.y<5.27 && abs(yardNormal.y)<.29){
        float rust=yardNoise(st*vec2(.96,.16))*.75+yardNoise(st*vec2(3.,.62))*.25;
        rust+=.24*smoothstep(2.4,5.1,q.y);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.126,.068),smoothstep(.67,.87,rust)*.9);
        float seam=min(abs(fract((st.x+1.)/6.)-.5)*6.,abs(fract((q.y+.25)/1.42)-.5)*1.42);
        diffuseColor.rgb*=.79+.21*smoothstep(.012,.064,seam);
      }
    `).replace("#include <opaque_fragment>",`
      if(portNight>.001 && yardNormal.y>.50 && q.y<5.8 && q.x>205. && q.x<335. && q.z < -100.){
        vec2 lamp=vec2(mod(q.x-215.+15.,30.)-15.,q.z+104.);
        outgoingLight+=vec3(.46,.249,.091)*exp(-dot(lamp,lamp)*.044)*portNight;
      }
      #include <opaque_fragment>
    `)},e}const X=8410941,Re=5326141,oe=4806229,ve=16116440,et=["barrow","sluice","terrace","parasol","olive","vine","fish-rack","tipper"];function Vt(t,i){const o=new $;switch(t){case"sluice":for(const e of[-.85,.85])o.box(e,.52,0,.23,1.24,.25,X);for(let e=0;e<4;e++)o.box(0,.16+e*.19,0,1.65,.16,.15,10518102);o.box(0,1.18,0,2,.17,.36,Re),o.drum(0,1.3,0,.18,.19,.13,oe);break;case"barrow":o.add(new ue(.3,.3,.13,12).rotateZ(Math.PI/2),0,.3,.72,oe);for(const e of[-1,1])o.rod([e*.12,.37,.75],[e*.42,.89,-1],.036,X),o.rod([e*.3,.07,-.17],[e*.32,.63,-.24],.038,oe);o.box(0,.61,.08,.72,.23,.94,9731161),o.oval(0,.76,.08,.36,.21,.47,ve);break;case"fish-rack":for(const e of[-1.7,1.7])for(const a of[-.55,.55])o.rod([e,0,a],[e,1.8,0],.073,X);o.box(0,1.72,0,3.9,.15,.15,X);for(const e of[-1.31,-.87,.64,1.18])o.rod([e,1.7,0],[e,1.37,0],.014,Re),rt(o,e,1.3,0);break;case"terrace":o.drum(0,.81,0,.69,.7,.1,ve,16),o.drum(0,.42,0,.09,.11,.78,oe),o.drum(0,.08,0,.38,.4,.11,oe);for(const e of[-1,1]){o.box(e*1.02,.47,0,.53,.09,.52,4618892),o.box(e*1.27,.79,0,.085,.56,.54,5014161);for(const a of[-.2,.2])for(const s of[-.2,.2])o.rod([e*1.02+a,0,s],[e*1.02+a,.47,s],.033,X)}o.drum(.25,.94,-.17,.09,.07,.15,13602651);break;case"parasol":o.rod([0,0,0],[0,3.15,0],.052,X);for(let e=0;e<12;e++){const a=e*Math.PI/6;o.add(new ue(.045,1.95,.6,1,1,!0,a,Math.PI/6),0,2.85,0,e%2?ve:14056290)}break;case"vine":o.rod([0,0,0],[-.3,2,.03],.078,X,.045);for(let e=0;e<17;e++){const a=Math.sin(e*2.41)*1.25+Math.max(0,e-8)*.19,s=1.7+e*.17,f=Math.cos(e*2)*.18;o.oval(a,s,f,.52,.4,.35,6718810),o.oval(a+.13,s+.17,f+.19,.34,.28,.23,[13058672,14374276,11746664][e%3])}break;case"olive":o.rod([0,0,0],[.25,2.1,0],.28,9271646,.18);for(let e=0;e<7;e++){const a=e*2.4,s=Math.cos(a)*1.4,f=Math.sin(a)*1.4,r=3.2+e%3*.39;o.rod([.2,1.7,0],[s,r,f],.13,9271646,.06),o.oval(s,r,f,1.4,.87,1.25,[8689017,9477503,7703408][e%3])}break;case"tipper":for(const e of[-.76,.76])for(const a of[-.54,.54])o.add(new ue(.31,.31,.13,12).rotateX(Math.PI/2),e,.32,a,oe);o.box(0,.62,0,2.58,.23,1.31,Re),o.add(new ue(1.1,.59,.88,4).rotateY(Math.PI/4).scale(1.55,1,1.05),0,1.21,0,11367765),o.oval(0,1.56,0,1.08,.31,.69,ve);break}return o.mesh(i)}const tt=["salinas-masonry","salinas-brine","salinas-lights","sails","salinas-flock",...et,...Je.map(be)];tt.push("salinas-gates","salinas-castle");const Oe=new WeakMap;function Kt(t){const i=new Map,o=[],e=new se({vertexColors:!0,roughness:.91}),a=new se({color:4352377,vertexColors:!0,emissive:16759399,emissiveIntensity:0}),s=_t(),f=Et(),r=It(),c=Ht();f.mesh.add(r.mesh),i.set("salinas-castle",{scene:c.mesh}),i.set("salinas-gates",{scene:f.mesh});const d=Bt(s.strokes,s.trails,f);i.set("salinas-flock",{scene:d.mesh});const l=Dt(s.night,s.effects,s.time);i.set("salinas-masonry",l),i.set("salinas-brine",s.material),i.set("salinas-lights",a);for(const n of Je)t.includes(be(n))&&i.set(be(n),{createActor:()=>Gt(n)});for(const n of et)if(t.includes(n)){const m=Vt(n,e);m.castShadow=m.receiveShadow=!0,i.set(n,{scene:m}),o.push(m)}if(t.includes("sails")){const n=new ct("");jt(n,u(0,0,0),9.55);const m=new Z(lt(n.finish()[0]).rotateY(Math.PI/2),e);m.castShadow=m.receiveShadow=!0,i.set("sails",{scene:m}),o.push(m)}return{handles:i,brine:s,flock:d,activity:f,lamps:a,banks:r,castle:c,release(){f.dispose(),r.dispose(),c.dispose(),d.dispose(),s.mirror.dispose();for(const n of o)n.geometry.dispose();e.dispose(),l.dispose(),a.dispose(),s.material.dispose(),i.clear()}}}const Xe=new WeakMap,Ot=new Ae(16766359),Xt=new Ae(4352377);function Yt(t,i){const o=[];t===2&&o.push({assetKey:"salinas-castle",position:u(-5,j,-28),seaContact:!1}),t===1&&o.push({assetKey:"salinas-gates",position:u(0,0,0),seaContact:!1}),t===1&&o.push({assetKey:"salinas-flock",position:u(0,0,0),heading:0,scale:u(1,1,1),seaContact:!1});for(const[e,[a,s,f]]of D.mills.entries())if(ye(a)===t){const r={position:u(a,M+f,s+1.87),heading:Math.PI/2,scale:u(f/18,f/18,f/18)},c={...r,pitch:0};o.push({assetKey:"sails",...r,seaContact:!1,poseAt:d=>(c.pitch=.51+a*.031+d*.32+(i?.sails[e]??0),c)})}if(t===3)for(let e=0;e<6;e++){const a={position:u(0,M+.26,-108)},s=f=>(a.position.x=222+84*Math.sin(i?.wagon??f*.046)+e*3.32,a);o.push({assetKey:"tipper",...s(0),poseAt:s,seaContact:!1})}return o}function Zt(t){const i=ye(Ft)===t,o=(a,s)=>ye(a)===t?Se(a,s):void 0,e=(a,s)=>(t===3?Ne(a,s):void 0)??o(a,s);return{terrainBounds:{min:{x:he[t],z:-135},max:{x:he[t+1],z:170}},cameraBoxes:i?At:void 0,raycast({origin:a,direction:s,distance:f}){const r=i?Wt({origin:a,direction:s,distance:f}):void 0;let c=0,d=r?.distance??f;for(const[g,x,v]of[["x",he[t],he[t+1]],["z",-135,170],["y",-2,34]]){if(Math.abs(s[g])<1e-9){if(a[g]<x||a[g]>v)return r;continue}const C=(x-a[g])/s[g],y=(v-a[g])/s[g];c=Math.max(c,Math.min(C,y)),d=Math.min(d,Math.max(C,y))}if(c>d)return r;const l=g=>u(a.x+s.x*g,a.y+s.y*g,a.z+s.z*g),n=g=>{const x=l(g),v=e(x.x,x.z);return v!==void 0&&x.y<=v},m=Math.max(1,Math.ceil((d-c)/1.4));let p=c;for(let g=0;g<=m;g++){const x=c+(d-c)*g/m;if(n(x)){let v=p,C=x;for(let h=0;h<11;h++){const w=(v+C)/2;n(w)?C=w:v=w}const y=l(C),N=this.groundAt(y.x,y.z);return{id:N.id,point:y,distance:C,normal:N.normal}}p=x}return r},groundAt(a,s){if(i&&Pt(a,s))return{id:"coaster-deck",height:qt,normal:u(0,1,0),walkable:!0};const f=e(a,s);if(f===void 0)return;const r=t===3&&Ne(a,s)!==void 0,c=r?Ne:Se,d=((c(a+.1,s)??f)-(c(a-.1,s)??f))/.2,l=((c(a,s+.1)??f)-(c(a,s-.1)??f))/.2,n=Math.hypot(d,1,l);return{id:r?"chapel-dome":"saltworks-ground",height:f,normal:u(-d/n,1/n,-l/n),walkable:!0}},waterAt(a,s){if(ye(a)!==t||!Ye(a,s))return;const f=Se(a,s);if(!(f>=j))return{level:j,floor:f,depth:j-f,flow:u(0,0,0),type:"brine"}},renderFloorAt:o,seaFloorAt:o}}const uo={manifest:Y,async loadContent({signal:t}){return t.throwIfAborted(),{...$t,assetKeys:tt}},async buildChunk({key:t,lod:i,signal:o,lifetime:e}){const{meshes:a,instances:s,boxes:f,perches:r}=await nt("saltworks",{key:t,lod:i},o);return{meshes:a,instances:s,models:Yt(Number(t),Oe.get(e??o)),surfaces:{...Zt(Number(t)),boxes:f,perches:r}}},async loadAssets(t,{signal:i}){i.throwIfAborted();const o=Kt(t);return Oe.set(i,o.activity),Xe.set(o,o),o},activate({assets:t,frames:i,ticks:o,prepareVisual:e}){const a=Xe.get(t);if(!a)return()=>{};const s=new AbortController;e?.(a.brine.mirror.sky,s.signal).catch(c=>{s.signal.aborted||console.warn("Las Salinas sky preparation failed",c)});const f=o.subscribe(c=>{a.activity.tick(c),a.flock.tick(c)}),r=i.subscribe(({seconds:c,hour:d,weather:l,quality:n=Rt.high})=>{const m=Math.max(0,Math.min(1,Math.max((d-18.3)/2.3,(7.3-d)/1.6)));a.lamps.color.copy(Xt).lerp(Ot,m),a.lamps.emissiveIntensity=m*1.65;const p=l==="rain"||l==="storm";a.castle.frame(c,p),a.brine.heat.value=p?0:Math.max(0,1-Math.abs(d-12.5)/3),a.brine.time.value=c,a.brine.night.value=m,a.brine.warmth.value=Math.max(0,1-Math.abs(d-18.7)/1.8),a.brine.effects.value=n.water==="flat"?0:n.water==="simple"?1:2,a.brine.reflections.value=Number(n.reflections),a.brine.mirror.reset(),a.banks.material.visible=n.reflections,a.activity.frame(d,c),a.flock.frame(c,m,n.reflections,d)});return()=>{s.abort(),f(),r()}}};export{uo as island,Y as manifest,Zt as surfaces};
