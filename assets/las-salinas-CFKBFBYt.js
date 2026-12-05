import"./three-renderer-BLoKYU91.js";import{bY as $,bZ as M,b_ as Z,b$ as J,c0 as f,c1 as u,c2 as b,c3 as Q,c4 as ee,c5 as te,c6 as oe,am as ae,c7 as I,c8 as E,c9 as se,ca as N,cb as re,cc as ie}from"./session-DFj-5yQO.js";import{q as ne}from"./settings-BUR2F6sa.js";import{c7 as H,cz as le,dn as ce,a as fe,d2 as de,an as V,db as me,bL as he,cC as pe,cI as ge,cN as P,C as X}from"./three.core-DSvoxMT2.js";import{c as ue,o as ve,d as xe,r as ye,s as be,a as we}from"./works-M_Y8DDIZ.js";import"./table-DHI8VQN9.js";import"./saves-DVCwV3p0.js";import"./index-uvnA34-L.js";import"./credits-page-Dl8Y2MQs.js";import"./modules-CEtJ1ko1.js";function ke(){const o={value:0},r={value:0},t={value:0},e={value:1},a={value:1},i=new H({vertexColors:!0,roughness:.64,metalness:0});return i.onBeforeCompile=n=>{Object.assign(n.uniforms,{salTime:o,salNight:r,salWarmth:t,salEffects:e,salReflect:a});const s="varying vec2 saltUv; varying vec3 saltLocal; varying vec3 saltWorld;";n.vertexShader=s+`
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      saltUv=uv; saltLocal=position; saltWorld=(modelMatrix*vec4(position,1.0)).xyz;
    `),n.fragmentShader=s+`
      uniform float salTime, salNight, salWarmth, salEffects, salReflect;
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
    `+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`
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
      if(s>=0. && salEffects>.5 && salEffects<1.5) {
        float phase=dot(ground,vec2(.80,.23))+salTime;
        float band=sin(phase);
        float visible=1.-smoothstep(.30,2.,fwidth(phase));
        float shimmer=smoothstep(.63,.99,band)*visible;
        float grainGlint=smoothstep(.88,.99,s)*smoothstep(.97,1.,band)
          *smoothstep(.92,1.,sin(dot(ground,vec2(.62,.63))-salTime))*nearSalt;
        outgoingLight+=vec3(1.,.86,.72)*(.046*shimmer+.42*grainGlint)*(1.-salNight);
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
          ${$.cones.map(([l,v,p,d])=>`mound=max(mound,pileReflection(saltLocal,R,vec2(${l.toFixed(1)},${(-v).toFixed(1)}),${p.toFixed(1)},${d.toFixed(1)}));`).join(`
`)}
          sky=mix(sky,mix(vec3(.88,.78,.73),vec3(.105,.13,.17),salNight),mound);
          float mill=0.;
          ${$.mills.map(([l,v,p])=>`mill=max(mill,pumpReflection(saltLocal,R,vec2(${l.toFixed(1)},${(-v-1.87).toFixed(2)}),${p.toFixed(1)},${(.51+l*.031).toFixed(3)}+salTime*.32));`).join(`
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
          ${$.cones.map(([l,v,p,d])=>`shade=max(shade,pileReflection(saltLocal,sun,vec2(${l.toFixed(1)},${(-v).toFixed(1)}),${p.toFixed(1)},${d.toFixed(1)}));`).join(`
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
    `)},{material:i,time:o,night:r,warmth:t,effects:e,reflections:a}}const Y=["raker","bare-raker","seller","keeper","flamingo","egret","roof-cat"],G=o=>"salinas-cast/"+o;function qe(o){const r=new le,t=new H({vertexColors:!0,roughness:.86}),e=new M,a=[],i=(s,l,v,p,d)=>{const x=l.mesh(t);x.name=s,x.position.set(v,p,d),r.add(x)},n=(s,l,v)=>a.push(new pe(s,l,v.map(([p,d])=>new ge(p,d.map((x,c)=>l*c/(d.length-1)),d))));if(o==="flamingo"||o==="egret"){const s=o==="flamingo",l=s?15967150:15921124,v=s?15105684:14802640,p=s?7224650:5987403,d=s?1.2:.79,x=s?16176086:l;e.oval(0,1.03,0,.24,.25,.49,l,.06);const c=[[0,1.11,.28],[0,1.28,.46],[0,1.48,.48],[0,1.65,.37],[0,1.8,.35],[0,1.92,.5]],h=new M,w=new ce(c.map(([m,g,A])=>new fe(m,g-1.11,A-.28)));h.add(new de(w,20,.071,8,!1),0,0,0,x),h.oval(0,.8,.26,.111,.124,.146,x),h.rod([0,.79,.36],[0,.75,.51],.073,s?16764861:14067537,.058),h.rod([0,.75,.51],[0,s?.6:.73,s?.55:.71],.058,s?3617597:12293205,.012);for(const m of[-1,1]){h.oval(m*.092,.836,.31,.021,.023,.022,2697004);const g=new M;g.rod([0,0,0],[0,-.38,-.07],.03,p,.025),g.rod([0,-.38,-.07],[0,-.91,.02],.025,p,.017),g.rod([0,-.91,.02],[0,-.92,.2],.022,p,.014),i(m<0?"LeftLeg":"RightLeg",g,m*.087,.94,m*.08);const A=new M;A.oval(m*.11,-.025,-.13,.135,.17,.46,v,.12),A.oval(m*.13,-.08,-.39,.085,.095,.27,s?5587530:12369588,-.2),i(m<0?"LeftWing":"RightWing",A,m*.13,1.1,.08)}i("Neck",h,0,1.11,.28);const y=(m,g)=>[m,[g,g,g,g]],k=[y("LeftWing.rotation[z]",0),y("RightWing.rotation[z]",0),y("LeftWing.scale[x]",1),y("RightWing.scale[x]",1),y("LeftLeg.rotation[x]",0),y("RightLeg.rotation[x]",0)],T=s?[-1,1].map(m=>{const g=new V(new me(.09,.16,14).rotateX(-Math.PI/2),new he({color:15399163,transparent:!0,opacity:.6,depthWrite:!1}));return g.name=m<0?"LeftRipple":"RightRipple",g.position.set(m*.087,(.16+.01)/d,m*.08+.2),g}):[];r.add(...T);const W=m=>T.flatMap(g=>[y(g.name+".scale[x]",m),y(g.name+".scale[z]",m)]);n("idle",6.4,[["Neck.rotation[x]",[.18,.66,.22,.18]],["Neck.rotation[y]",[-.13,.1,.2,-.13]],...k,...W(1)]),n("fly",.56,[["LeftWing.rotation[z]",[-1,-1.92,-.45,-1]],["RightWing.rotation[z]",[1,1.92,.45,1]],["LeftWing.scale[x]",[3.2,3.4,3.3,3.2]],["RightWing.scale[x]",[3.2,3.4,3.3,3.2]],["LeftLeg.rotation[x]",[1.05,1.18,1.05]],["RightLeg.rotation[x]",[1.12,1.25,1.12]],...W(0)]),r.scale.setScalar(d)}else if(o==="roof-cat"){e.oval(0,.3,0,.16,.18,.38,12024907),e.oval(0,.49,.29,.16,.16,.14,13210460);for(const s of[-1,1]){e.rod([s*.1,.54,.28],[s*.12,.75,.26],.08,12024907,.006),e.oval(s*.08,.51,.414,.022,.025,.013,4346425);for(const l of[-.2,.2])e.rod([s*.1,.27,l],[s*.11,.04,l+.04],.047,11170375,.039)}e.rod([0,.32,-.26],[.12,.52,-.55],.058,13210460,.048),e.rod([.12,.52,-.55],[.17,.8,-.53],.048,8412225,.032)}else{const s=o.includes("raker"),l=12025953,v=s?14866873:o==="seller"?5540247:6450552;e.oval(0,1.12,0,.259,.37,.157,v),e.drum(0,.85,0,.213,.19,.16,4742504),e.oval(0,1.66,.015,.157,.197,.145,l),e.oval(0,1.66,.146,.042,.042,.055,l),o==="raker"?Z(e,1.81):e.oval(0,1.79,-.014,.157,.092,.142,5654071);for(const d of[-1,1]){const x=new M;x.rod([0,0,0],[0,-.64,.015],.09,5663344,.071),x.oval(0,-.69,.054,.081,.07,.133,5851708),i(d<0?"LeftLeg":"RightLeg",x,d*.112,.76,0);const c=new M;if(c.rod([0,0,0],[d*.05,-.23,.03],.092,v,.074),c.rod([d*.05,-.23,.03],[d*.02,-.43,.16],.067,l,.058),d===1&&s){c.rod([0,-.93,.75],[0,.3,-.22],.027,8937274),c.box(0,-.93,.75,.69,.07,.08,9921596);for(let h=-3;h<=3;h++)c.rod([h*.094,-.94,.76],[h*.094,-1.05,.82],.017,8607285)}i(d<0?"LeftArm":"RightArm",c,d*.23,1.33,0)}const p=(d,x,c)=>n(d,x,[["LeftLeg.rotation[x]",[-c,c,-c]],["RightLeg.rotation[x]",[c,-c,c]],["LeftArm.rotation[x]",[c*.62,-c*.62,c*.62]],["RightArm.rotation[x]",[-c*.48,c*.48,-c*.48]]]);p("walk",1.05,.47),p("chase",.64,.72),n("shoo",.69,[["RightArm.rotation[x]",[-.7,-2.3,-.7]]])}return i("Body",e,0,0,0),{scene:r,animations:a}}const q="salinas-pans",S="salinas-village",L=(o,r)=>f(o,Q(o,r),r),_=[];function K(o){return{model:G(o),kind:o==="roof-cat"?"land":["egret","flamingo"].includes(o)?"bird":"person",height:o==="roof-cat"?.75:1.9,scale:1,tint:"#ffffff",clips:{}}}function F(o,r,t,e){_.push({id:o,archetype:r,model:K(r),position:t,route:e,place:t.x<146?q:S,behavior:{movementSpeed:1.28,noticeRange:5,reactions:{theft:r==="keeper"?"shoo":"chase",squawk:"shoo",close:"notice"}}})}F("raker-1","bare-raker",f(-82,u,-3),[f(-50,u,-3),f(-96,u,-3)]);for(const[o,[r,t]]of[[-206,49],[-53,-54],[53,-3],[108,49],[-129,104],[32,104]].entries())F("raker-"+(o+2),"raker",f(r,u,t),[f(r+14,u,t),f(r-11,u,t)]);F("fish-curer","raker",f(180,u,-102));F("cafe-owner","seller",L(195.5,20),[L(195.5,20),L(201.6,19),L(202,13)]);F("bell-keeper","keeper",L(211.4,32.1));for(const[o,[r,t]]of $.flocks.entries())for(let e=0;e<6;e++){const a=r+Math.sin(e*2.43)*Math.sqrt(e)*2,i=t+Math.cos(e*2.43)*Math.sqrt(e)*1.4,n=f(a,b-.16,i);_.push({id:`flamingo-${o+1}-${e+1}`,archetype:"flamingo",model:K("flamingo"),place:q,position:n,day:{position:n,heading:e*2.37},night:{position:n,heading:e*2.37},flock:"pan-flock-"+o,motion:"ground",behavior:{movementSpeed:8.2,noticeRange:7,noiseRange:20,reactions:{theft:"flee",plunge:"flee",close:"flee",squawk:"flee"}}})}for(const[o,[r,t]]of[[-142,-54],[-115,49],[-187,-3],[94,104],[57,-54]].entries())_.push({id:"egret-"+o,archetype:"egret",model:K("egret"),position:f(r,u,t),place:q,motion:"air",behavior:{noticeRange:5,movementSpeed:5,reactions:{close:"flee",squawk:"flee"}}});_.push({id:"store-cat",archetype:"roof-cat",model:K("roof-cat"),position:f(207,u+8.6,-99),place:S,day:{position:f(207,u+8.6,-99),heading:-.85},behavior:{noticeRange:4,reactions:{close:"notice",squawk:"notice"}}});const C=(o,r,t,e,a={})=>({id:o,place:r,position:t,kind:"item",nameKey:"salinas.items."+o,color:e,visual:o,...a}),B=[C("straw-hat",q,f(-82,u+1.8,-3),"#d9b76f",{owner:"raker-1",ownerOffset:f(0,1.69,0)}),C("salted-fish",S,f(182,u+1.3,-103),"#bbac92",{owner:"fish-curer",food:!0,tags:["food"]}),C("sardine-tin",S,f(197,L(197,19).y+.87,19),"#c89058",{owner:"cafe-owner"}),C("bell-tassel",S,f(212.3,L(215,42).y+1.58,33.32),"#dcb567",{owner:"bell-keeper"}),C("flamingo-feather",q,f(-29,b+.015,31),"#e997aa",{owner:"flamingo-1-1"}),C("pink-salt-jar",S,f(192,u+1.05,-103),"#efb0bc",{souvenir:"pink-salt-jar",weight:.27}),...[[-225,49],[-105,-3],[96,104]].map(([o,r],t)=>({id:["brass-cotter","blue-pottery","salt-crystal"][t],nameKey:"salinas.items."+["brass-cotter","blue-pottery","salt-crystal"][t],position:f(o,u+.08,r),kind:"glint",glint:!0,tags:["trinket"],place:q,color:["#c7a065","#6296aa","#edd2cf"][t]}))],ze={actors:{individuals:_,groups:[{id:"sea-gate-dolphins",place:q,kind:"school",archetype:"dolphin",count:3,route:[f(-338,b+.4,-18),f(-314,b+.55,-4),f(-326,b+.35,18)],speed:4.2,spacing:3.4,behavior:{voice:"seal",noticeRange:18,reactions:{close:"follow",plunge:"follow"}}},{id:"sea-gate-seals",place:q,kind:"school",archetype:"seal",count:2,route:[f(-345,b,30),f(-326,b,39),f(-336,b,48)],speed:1.8,spacing:2.8,behavior:{voice:"seal",reactions:{close:"flee",squawk:"flee"}}}]},finds:B,landmarks:[{id:"salt-cone",position:J},{id:"church",position:f(215,32,42)},{id:"loading-jetty",position:f(270,u,-108)}],interactions:[{id:"salt-store-nest",position:f(194.2,u+8.72,-94),kind:"target",nest:!0,customVisual:!0,acceptRadius:2.4}],rules:B.map(o=>({id:"find-"+o.id,place:o.place,steps:[{fact:o.souvenir?"souvenir_in_nest":"grabbed",thing:o.id}],reward:{coins:o.souvenir?5:o.owner?2:1,...o.owner?{book:"salinas.finds."+o.id}:{}}}))};function Me(o,r,t){const e=new H({vertexColors:!0,roughness:.88});return e.onBeforeCompile=a=>{a.uniforms.portNight=o,a.uniforms.yardDetail=r,a.uniforms.loadingTime=t;const i="varying vec3 yardPoint; varying vec3 yardNormal; varying float saltTravel;";a.vertexShader=i+`
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      yardPoint=vec3(position.x,position.y,-position.z);
      yardNormal=normal;
      saltTravel=uv.x==${ee.toFixed(1)} ? uv.y : -1.;
    `),a.fragmentShader=i+`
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
    `)},e}const z=8410941,U=5326141,R=4806229,j=16116440,O=["barrow","sluice","terrace","parasol","olive","vine","fish-rack","tipper"];function Le(o,r){const t=new M;switch(o){case"sluice":for(const e of[-.85,.85])t.box(e,.52,0,.23,1.24,.25,z);for(let e=0;e<4;e++)t.box(0,.16+e*.19,0,1.65,.16,.15,10518102);t.box(0,1.18,0,2,.17,.36,U),t.drum(0,1.3,0,.18,.19,.13,R);break;case"barrow":t.add(new P(.3,.3,.13,12).rotateZ(Math.PI/2),0,.3,.72,R);for(const e of[-1,1])t.rod([e*.12,.37,.75],[e*.42,.89,-1],.036,z),t.rod([e*.3,.07,-.17],[e*.32,.63,-.24],.038,R);t.box(0,.61,.08,.72,.23,.94,9731161),t.oval(0,.76,.08,.36,.21,.47,j);break;case"fish-rack":for(const e of[-1.7,1.7])for(const a of[-.55,.55])t.rod([e,0,a],[e,1.8,0],.073,z);t.box(0,1.72,0,3.9,.15,.15,z);for(const e of[-1.31,-.87,.64,1.18])t.rod([e,1.7,0],[e,1.37,0],.014,U),te(t,e,1.3,0);break;case"terrace":t.drum(0,.81,0,.69,.7,.1,j,16),t.drum(0,.42,0,.09,.11,.78,R),t.drum(0,.08,0,.38,.4,.11,R);for(const e of[-1,1]){t.box(e*1.02,.47,0,.53,.09,.52,4618892),t.box(e*1.27,.79,0,.085,.56,.54,5014161);for(const a of[-.2,.2])for(const i of[-.2,.2])t.rod([e*1.02+a,0,i],[e*1.02+a,.47,i],.033,z)}t.drum(.25,.94,-.17,.09,.07,.15,13602651);break;case"parasol":t.rod([0,0,0],[0,3.15,0],.052,z);for(let e=0;e<12;e++){const a=e*Math.PI/6;t.add(new P(.045,1.95,.6,1,1,!0,a,Math.PI/6),0,2.85,0,e%2?j:14056290)}break;case"vine":t.rod([0,0,0],[-.3,2,.03],.078,z,.045);for(let e=0;e<17;e++){const a=Math.sin(e*2.41)*1.25+Math.max(0,e-8)*.19,i=1.7+e*.17,n=Math.cos(e*2)*.18;t.oval(a,i,n,.52,.4,.35,6718810),t.oval(a+.13,i+.17,n+.19,.34,.28,.23,[13058672,14374276,11746664][e%3])}break;case"olive":t.rod([0,0,0],[.25,2.1,0],.28,9271646,.18);for(let e=0;e<7;e++){const a=e*2.4,i=Math.cos(a)*1.4,n=Math.sin(a)*1.4,s=3.2+e%3*.39;t.rod([.2,1.7,0],[i,s,n],.13,9271646,.06),t.oval(i,s,n,1.4,.87,1.25,[8689017,9477503,7703408][e%3])}break;case"tipper":for(const e of[-.76,.76])for(const a of[-.54,.54])t.add(new P(.31,.31,.13,12).rotateX(Math.PI/2),e,.32,a,R);t.box(0,.62,0,2.58,.23,1.31,U),t.add(new P(1.1,.59,.88,4).rotateY(Math.PI/4).scale(1.55,1,1.05),0,1.21,0,11367765),t.oval(0,1.56,0,1.08,.31,.69,j);break}return t.mesh(r)}const Ne=["salinas-masonry","salinas-brine","salinas-lights","sails",...O,...Y.map(G)];function Ce(o){const r=new Map,t=[],e=new H({vertexColors:!0,roughness:.91}),a=new H({color:4352377,vertexColors:!0,emissive:16759399,emissiveIntensity:0}),i=ke(),n=Me(i.night,i.effects,i.time);r.set("salinas-masonry",n),r.set("salinas-brine",i.material),r.set("salinas-lights",a);for(const s of Y)o.includes(G(s))&&r.set(G(s),{createActor:()=>qe(s)});for(const s of O)if(o.includes(s)){const l=Le(s,e);l.castShadow=l.receiveShadow=!0,r.set(s,{scene:l}),t.push(l)}if(o.includes("sails")){const s=new ie("");be(s,f(0,0,0),9.55);const l=new V(re(s.finish()[0]).rotateY(Math.PI/2),e);l.castShadow=l.receiveShadow=!0,r.set("sails",{scene:l}),t.push(l)}return{handles:r,brine:i,lamps:a,release(){for(const s of t)s.geometry.dispose();e.dispose(),n.dispose(),a.dispose(),i.material.dispose(),r.clear()}}}const D=new WeakMap,Re=new X(16766359),Se=new X(4352377);function Te(o){const r=[];for(const[t,e,a]of $.mills)if(E(t)===o){const i={position:f(t,u+a,e+1.87),heading:Math.PI/2,scale:f(a/18,a/18,a/18)};r.push({assetKey:"sails",...i,seaContact:!1,poseAt:n=>({...i,pitch:.51+t*.031+n*.32})})}if(o===3)for(let t=0;t<3;t++){const e=a=>({position:f(234+78*Math.sin(a*.029+.55)+t*3.32,u+.26,-108)});r.push({assetKey:"tipper",...e(0),poseAt:e,seaContact:!1})}return r}function We(o){const r=E(we)===o,t=(e,a)=>E(e)===o?N(e,a):void 0;return{terrainBounds:{min:{x:I[o],z:-135},max:{x:I[o+1],z:170}},cameraBoxes:r?ue:void 0,raycast({origin:e,direction:a,distance:i}){const n=r?ye({origin:e,direction:a,distance:i}):void 0;let s=0,l=n?.distance??i;for(const[c,h,w]of[["x",I[o],I[o+1]],["z",-135,170],["y",-2,34]]){if(Math.abs(a[c])<1e-9){if(e[c]<h||e[c]>w)return n;continue}const y=(h-e[c])/a[c],k=(w-e[c])/a[c];s=Math.max(s,Math.min(y,k)),l=Math.min(l,Math.max(y,k))}if(s>l)return n;const v=c=>f(e.x+a.x*c,e.y+a.y*c,e.z+a.z*c),p=c=>{const h=v(c),w=t(h.x,h.z);return w!==void 0&&h.y<=w},d=Math.max(1,Math.ceil((l-s)/1.4));let x=s;for(let c=0;c<=d;c++){const h=s+(l-s)*c/d;if(p(h)){let w=x,y=h;for(let W=0;W<11;W++){const m=(w+y)/2;p(m)?y=m:w=m}const k=v(y),T=this.groundAt(k.x,k.z);return{id:T.id,point:k,distance:y,normal:T.normal}}x=h}return n},groundAt(e,a){if(r&&ve(e,a))return{id:"coaster-deck",height:xe,normal:f(0,1,0),walkable:!0};const i=t(e,a);if(i===void 0)return;const n=((N(e+.1,a)??i)-(N(e-.1,a)??i))/.2,s=((N(e,a+.1)??i)-(N(e,a-.1)??i))/.2,l=Math.hypot(n,1,s);return{id:"saltworks-ground",height:i,normal:f(-n/l,1/l,-s/l),walkable:!0}},waterAt(e,a){if(E(e)!==o||!se(e,a))return;const i=N(e,a);if(!(i>=b))return{level:b,floor:i,depth:b-i,flow:f(0,0,0),type:"brine"}},renderFloorAt:t,seaFloorAt:t}}const Ke={manifest:oe,async loadContent({signal:o}){return o.throwIfAborted(),{...ze,assetKeys:Ne}},async buildChunk({key:o,lod:r,signal:t}){const{meshes:e,instances:a,boxes:i,perches:n}=await ae("saltworks",{key:o,lod:r},t);return{meshes:e,instances:a,models:Te(Number(o)),surfaces:{...We(Number(o)),boxes:i,perches:n}}},async loadAssets(o,{signal:r}){r.throwIfAborted();const t=Ce(o);return D.set(t,t),t},activate({assets:o,frames:r}){const t=D.get(o);return t?r.subscribe(({seconds:e,hour:a,quality:i=ne.high})=>{const n=Math.max(0,Math.min(1,Math.max((a-18.3)/2.3,(7.3-a)/1.6)));t.lamps.color.copy(Se).lerp(Re,n),t.lamps.emissiveIntensity=n*1.65,t.brine.time.value=e,t.brine.night.value=n,t.brine.warmth.value=Math.max(0,1-Math.abs(a-18.7)/1.8),t.brine.effects.value=i.water==="flat"?0:i.water==="simple"?1:2,t.brine.reflections.value=Number(i.reflections)}):()=>{}}};export{Ke as island,oe as manifest,We as surfaces};
