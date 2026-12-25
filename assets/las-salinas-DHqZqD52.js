import"./three-renderer-GK5FH2EO.js";import{e0 as F,e1 as L,e2 as ee,e3 as _,e4 as i,e5 as f,e6 as w,e7 as te,e8 as oe,e9 as ae,ea as se,g as re,eb as j,ec as K,ed as ie,ee as V,ef as ne,eg as le}from"./session-DzEKQJAk.js";import{q as ce}from"./settings-mxqxUuzx.js";import{cc as I,cd as fe,cZ as de,a as me,dc as pe,i as Y,dl as he,j as ge,cP as ue,cV as ve,ca as E,C as Z}from"./three.core-VjKQJyhA.js";import{m as $}from"./outer-work-BME4gP0x.js";import{c as ye,o as xe,d as be,a as B,r as ke,s as we,b as qe}from"./works-ptOAtqJC.js";import"./saves-DuCUzf1W.js";import"./index-DIgs5FLA.js";import"./table-DhtxEXcS.js";import"./credits-page-CVX-awU3.js";import"./modules-CEKRk1fr.js";function ze(){const o={value:0},r={value:0},t={value:0},e={value:1},a={value:1},s=new I({vertexColors:!0,roughness:.64,metalness:0});return s.onBeforeCompile=l=>{Object.assign(l.uniforms,{salTime:o,salNight:r,salWarmth:t,salEffects:e,salReflect:a});const n="varying vec2 saltUv; varying vec3 saltLocal; varying vec3 saltWorld;";l.vertexShader=n+`
`+l.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      saltUv=uv; saltLocal=position; saltWorld=(modelMatrix*vec4(position,1.0)).xyz;
    `),l.fragmentShader=n+`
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
          ${F.cones.map(([c,g,u,d])=>`mound=max(mound,pileReflection(saltLocal,R,vec2(${c.toFixed(1)},${(-g).toFixed(1)}),${u.toFixed(1)},${d.toFixed(1)}));`).join(`
`)}
          sky=mix(sky,mix(vec3(.88,.78,.73),vec3(.105,.13,.17),salNight),mound);
          float mill=0.;
          ${F.mills.map(([c,g,u])=>`mill=max(mill,pumpReflection(saltLocal,R,vec2(${c.toFixed(1)},${(-g-1.87).toFixed(2)}),${u.toFixed(1)},${(.51+c*.031).toFixed(3)}+salTime*.32));`).join(`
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
          ${F.cones.map(([c,g,u,d])=>`shade=max(shade,pileReflection(saltLocal,sun,vec2(${c.toFixed(1)},${(-g).toFixed(1)}),${u.toFixed(1)},${d.toFixed(1)}));`).join(`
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
    `)},{material:s,time:o,night:r,warmth:t,effects:e,reflections:a}}const J=["raker","bare-raker","seller","keeper","flamingo","egret","roof-cat"],U=o=>"salinas-cast/"+o;function Me(o){const r=new fe,t=new I({vertexColors:!0,roughness:.86}),e=new L,a=[],s=(n,c,g,u,d)=>{const x=c.mesh(t);x.name=n,x.position.set(g,u,d),r.add(x)},l=(n,c,g)=>a.push(new ue(n,c,g.map(([u,d])=>new ve(u,d.map((x,p)=>c*p/(d.length-1)),d))));if(o==="flamingo"||o==="egret"){const n=o==="flamingo",c=n?15967150:15921124,g=n?15105684:14802640,u=n?7224650:5987403,d=n?1.2:.79,x=n?16176086:c;e.oval(0,1.03,0,.24,.25,.49,c,.06);const p=[[0,1.11,.28],[0,1.28,.46],[0,1.48,.48],[0,1.65,.37],[0,1.8,.35],[0,1.92,.5]],m=new L,k=new de(p.map(([h,v,A])=>new me(h,v-1.11,A-.28)));m.add(new pe(k,20,.071,8,!1),0,0,0,x),m.oval(0,.8,.26,.111,.124,.146,x),m.rod([0,.79,.36],[0,.75,.51],.073,n?16764861:14067537,.058),m.rod([0,.75,.51],[0,n?.6:.73,n?.55:.71],.058,n?3617597:12293205,.012);for(const h of[-1,1]){m.oval(h*.092,.836,.31,.021,.023,.022,2697004);const v=new L;v.rod([0,0,0],[0,-.38,-.07],.03,u,.025),v.rod([0,-.38,-.07],[0,-.91,.02],.025,u,.017),v.rod([0,-.91,.02],[0,-.92,.2],.022,u,.014),s(h<0?"LeftLeg":"RightLeg",v,h*.087,.94,h*.08);const A=new L;A.oval(h*.11,-.025,-.13,.135,.17,.46,g,.12),A.oval(h*.13,-.08,-.39,.085,.095,.27,n?5587530:12369588,-.2),s(h<0?"LeftWing":"RightWing",A,h*.13,1.1,.08)}s("Neck",m,0,1.11,.28);const y=(h,v)=>[h,[v,v,v,v]],q=[y("LeftWing.rotation[z]",0),y("RightWing.rotation[z]",0),y("LeftWing.scale[x]",1),y("RightWing.scale[x]",1),y("LeftLeg.rotation[x]",0),y("RightLeg.rotation[x]",0)],z=n?[-1,1].map(h=>{const v=new Y(new he(.09,.16,14).rotateX(-Math.PI/2),new ge({color:15399163,transparent:!0,opacity:.6,depthWrite:!1}));return v.name=h<0?"LeftRipple":"RightRipple",v.position.set(h*.087,(.16+.01)/d,h*.08+.2),v}):[];for(const h of z)r.add(h);const H=h=>z.flatMap(v=>[y(v.name+".scale[x]",h),y(v.name+".scale[z]",h)]);l("idle",6.4,[["Neck.rotation[x]",[.18,.66,.22,.18]],["Neck.rotation[y]",[-.13,.1,.2,-.13]],...q,...H(1)]),l("fly",.56,[["LeftWing.rotation[z]",[-1,-1.92,-.45,-1]],["RightWing.rotation[z]",[1,1.92,.45,1]],["LeftWing.scale[x]",[3.2,3.4,3.3,3.2]],["RightWing.scale[x]",[3.2,3.4,3.3,3.2]],["LeftLeg.rotation[x]",[1.05,1.18,1.05]],["RightLeg.rotation[x]",[1.12,1.25,1.12]],...H(0)]),r.scale.setScalar(d)}else if(o==="roof-cat"){e.oval(0,.3,0,.16,.18,.38,12024907),e.oval(0,.49,.29,.16,.16,.14,13210460);for(const n of[-1,1]){e.rod([n*.1,.54,.28],[n*.12,.75,.26],.08,12024907,.006),e.oval(n*.08,.51,.414,.022,.025,.013,4346425);for(const c of[-.2,.2])e.rod([n*.1,.27,c],[n*.11,.04,c+.04],.047,11170375,.039)}e.rod([0,.32,-.26],[.12,.52,-.55],.058,13210460,.048),e.rod([.12,.52,-.55],[.17,.8,-.53],.048,8412225,.032)}else{const n=o.includes("raker"),c=12025953,g=n?14866873:o==="seller"?5540247:6450552;e.oval(0,1.12,0,.259,.37,.157,g),e.drum(0,.85,0,.213,.19,.16,4742504),e.oval(0,1.66,.015,.157,.197,.145,c),e.oval(0,1.66,.146,.042,.042,.055,c),o==="raker"?ee(e,1.81):e.oval(0,1.79,-.014,.157,.092,.142,5654071);for(const d of[-1,1]){const x=new L;x.rod([0,0,0],[0,-.64,.015],.09,5663344,.071),x.oval(0,-.69,.054,.081,.07,.133,5851708),s(d<0?"LeftLeg":"RightLeg",x,d*.112,.76,0);const p=new L;if(p.rod([0,0,0],[d*.05,-.23,.03],.092,g,.074),p.rod([d*.05,-.23,.03],[d*.02,-.43,.16],.067,c,.058),d===1&&n){p.rod([0,-.93,.75],[0,.3,-.22],.027,8937274),p.box(0,-.93,.75,.69,.07,.08,9921596);for(let m=-3;m<=3;m++)p.rod([m*.094,-.94,.76],[m*.094,-1.05,.82],.017,8607285)}s(d<0?"LeftArm":"RightArm",p,d*.23,1.33,0)}const u=(d,x,p)=>l(d,x,[["LeftLeg.rotation[x]",[-p,p,-p]],["RightLeg.rotation[x]",[p,-p,p]],["LeftArm.rotation[x]",[p*.62,-p*.62,p*.62]],["RightArm.rotation[x]",[-p*.48,p*.48,-p*.48]]]);u("walk",1.05,.47),u("chase",.64,.72),l("shoo",.69,[["RightArm.rotation[x]",[-.7,-2.3,-.7]]])}return s("Body",e,0,0,0),{scene:r,animations:a}}const b="salinas-pans",T="salinas-village",N=(o,r)=>i(o,te(o,r),r),W=[];function P(o){return{model:U(o),kind:o==="roof-cat"?"land":["egret","flamingo"].includes(o)?"bird":"person",height:o==="roof-cat"?.75:1.9,scale:1,tint:"#ffffff",clips:{}}}function M(o,r,t,e){W.push({id:o,archetype:r,model:P(r),position:t,route:e,place:t.x<146?b:T,behavior:{movementSpeed:1.28,noticeRange:5,noiseRange:14,reactions:{knocked:r==="keeper"?"chase":"shoo",theft:r==="keeper"?"shoo":"chase",squawk:"shoo",close:"notice"}}})}M("raker-1","bare-raker",i(-82,f,-3),[i(-50,f,-3),i(-96,f,-3)]);for(const[o,[r,t]]of[[-206,49],[-53,-54],[53,-3],[108,49],[-129,104],[32,104]].entries())M("raker-"+(o+2),"raker",i(r,f,t),[i(r+14,f,t),i(r-11,f,t)]);M("fish-curer","raker",i(180,f,-102));M("pump-tender","keeper",i(-99,f,-3));M("salt-packer","raker",i(-60,f,104));M("salt-weigher","keeper",i(_.x+1,_.y,_.z));for(const[o,r]of[-262,-257,-253].entries())W.push({id:"shore-egret-"+o,archetype:"egret",model:P("egret"),position:i(r,f,49),place:b,motion:"air",flock:"intake",behavior:{noticeRange:8,movementSpeed:6,reactions:{knocked:"flee",close:"flee"}}});M("cafe-owner","seller",N(195.5,20),[N(195.5,20),N(201.6,19),N(202,13)]);M("bell-keeper","keeper",N(211.4,32.1));for(const[o,[r,t]]of F.flocks.entries())for(let e=0;e<6;e++){const a=r+Math.sin(e*2.43)*Math.sqrt(e)*2,s=t+Math.cos(e*2.43)*Math.sqrt(e)*1.4,l=i(a,w-.16,s);W.push({id:`flamingo-${o+1}-${e+1}`,archetype:"flamingo",model:P("flamingo"),place:b,position:l,day:{position:l,heading:e*2.37},night:{position:l,heading:e*2.37},flock:"pan-flock-"+o,motion:"ground",behavior:{movementSpeed:8.2,noticeRange:7,noiseRange:120,reactions:{knocked:"flee",theft:"flee",plunge:"flee",close:"flee",squawk:"flee"}}})}for(const[o,[r,t]]of[[-142,-54],[-115,49],[-187,-3],[94,104],[57,-54]].entries())W.push({id:"egret-"+o,archetype:"egret",model:P("egret"),position:i(r,f,t),place:b,motion:"air",behavior:{noticeRange:5,movementSpeed:5,reactions:{close:"flee",squawk:"flee"}}});W.push({id:"store-cat",archetype:"roof-cat",model:P("roof-cat"),position:i(207,f+8.6,-99),place:T,day:{position:i(207,f+8.6,-99),heading:-.85},behavior:{noticeRange:4,reactions:{close:"notice",squawk:"notice"}}});const C=(o,r,t,e,a={})=>({id:o,place:r,position:t,kind:"item",nameKey:"salinas.items."+o,color:e,visual:o,...a}),X=[C("straw-hat",b,i(-82,f+1.8,-3),"#d9b76f",{owner:"raker-1",ownerOffset:i(0,1.69,0)}),C("salted-fish",T,i(182,f+1.3,-103),"#bbac92",{owner:"fish-curer",food:!0,tags:["food"]}),C("sardine-tin",T,i(197,N(197,19).y+.87,19),"#c89058",{owner:"cafe-owner"}),C("bell-tassel",T,i(212.3,N(215,42).y+1.58,33.32),"#dcb567",{owner:"bell-keeper"}),C("flamingo-feather",b,i(-29,w+.015,31),"#e997aa",{owner:"flamingo-1-1"}),C("pink-salt-jar",T,i(192,f+1.05,-103),"#efb0bc",{souvenir:"pink-salt-jar",weight:.27}),...[[-225,49],[-105,-3],[96,104]].map(([o,r],t)=>({id:["brass-cotter","blue-pottery","salt-crystal"][t],nameKey:"salinas.items."+["brass-cotter","blue-pottery","salt-crystal"][t],position:i(o,f+.08,r),kind:"glint",glint:!0,tags:["trinket"],place:b,color:["#c7a065","#6296aa","#edd2cf"][t]}))],Re={actors:{individuals:W,groups:[{id:"sea-gate-dolphins",place:b,kind:"school",archetype:"dolphin",count:3,route:[i(-338,w+.4,-18),i(-314,w+.55,-4),i(-326,w+.35,18)],speed:4.2,spacing:3.4,behavior:{voice:"seal",noticeRange:18,reactions:{close:"follow",plunge:"follow"}}},{id:"sea-gate-seals",place:b,kind:"school",archetype:"seal",count:2,route:[i(-345,w,30),i(-326,w,39),i(-336,w,48)],speed:1.8,spacing:2.8,behavior:{voice:"seal",reactions:{close:"flee",squawk:"flee"}}}]},finds:X,landmarks:[{id:"salt-cone",position:_},{id:"church",position:i(215,32,42)},{id:"loading-jetty",position:i(270,f,-108)}],interactions:[{id:"salt-store-nest",position:i(194.2,f+8.72,-94),kind:"target",nest:!0,customVisual:!0,acceptRadius:2.4},{id:"salt-cart",kind:"ride",place:b,position:i(-58,f,48),mountHeight:1.34,appearance:{work:"salt-cart",size:{x:2.2,y:1.34,z:1.4}},color:"#e65f36",speed:9,loop:!0,waitsForRider:!0,route:[{position:i(-58,f,48)},{position:i(-64,f,48),speed:4},{position:i(-178,f,48)},{position:i(-184,f,48),speed:4,stop:"west-pans",wait:3},{position:i(-178,f,48),speed:4},{position:i(-64,f,48)},{position:i(-58,f,48),speed:4}]},$("pump-alarm",b,i(-97,f,-3),"gong","#258694","ring"),$("pump-cable",b,i(-92,f,-3),"reel","#298e91","push"),$("brine-rake",b,i(-58,f,104),"rake","#dc5734"),$("packing-pail",b,i(-64,f,104),"pail","#12959c","push"),$("summit-salt",b,i(-44,_.y,133),"pail","#ec6137")],rules:X.map(o=>({id:"find-"+o.id,place:o.place,steps:[{fact:o.souvenir?"souvenir_in_nest":"grabbed",thing:o.id}],reward:{coins:o.souvenir?5:o.owner?2:1,...o.owner?{book:"salinas.finds."+o.id}:{}}}))};function Le(o,r,t){const e=new I({vertexColors:!0,roughness:.88});return e.onBeforeCompile=a=>{a.uniforms.portNight=o,a.uniforms.yardDetail=r,a.uniforms.loadingTime=t;const s="varying vec3 yardPoint; varying vec3 yardNormal; varying float saltTravel;";a.vertexShader=s+`
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      yardPoint=vec3(position.x,position.y,-position.z);
      yardNormal=normal;
      saltTravel=uv.x==${oe.toFixed(1)} ? uv.y : -1.;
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
    `)},e}const R=8410941,D=5326141,S=4806229,G=16116440,Q=["barrow","sluice","terrace","parasol","olive","vine","fish-rack","tipper"];function Ne(o,r){const t=new L;switch(o){case"sluice":for(const e of[-.85,.85])t.box(e,.52,0,.23,1.24,.25,R);for(let e=0;e<4;e++)t.box(0,.16+e*.19,0,1.65,.16,.15,10518102);t.box(0,1.18,0,2,.17,.36,D),t.drum(0,1.3,0,.18,.19,.13,S);break;case"barrow":t.add(new E(.3,.3,.13,12).rotateZ(Math.PI/2),0,.3,.72,S);for(const e of[-1,1])t.rod([e*.12,.37,.75],[e*.42,.89,-1],.036,R),t.rod([e*.3,.07,-.17],[e*.32,.63,-.24],.038,S);t.box(0,.61,.08,.72,.23,.94,9731161),t.oval(0,.76,.08,.36,.21,.47,G);break;case"fish-rack":for(const e of[-1.7,1.7])for(const a of[-.55,.55])t.rod([e,0,a],[e,1.8,0],.073,R);t.box(0,1.72,0,3.9,.15,.15,R);for(const e of[-1.31,-.87,.64,1.18])t.rod([e,1.7,0],[e,1.37,0],.014,D),ae(t,e,1.3,0);break;case"terrace":t.drum(0,.81,0,.69,.7,.1,G,16),t.drum(0,.42,0,.09,.11,.78,S),t.drum(0,.08,0,.38,.4,.11,S);for(const e of[-1,1]){t.box(e*1.02,.47,0,.53,.09,.52,4618892),t.box(e*1.27,.79,0,.085,.56,.54,5014161);for(const a of[-.2,.2])for(const s of[-.2,.2])t.rod([e*1.02+a,0,s],[e*1.02+a,.47,s],.033,R)}t.drum(.25,.94,-.17,.09,.07,.15,13602651);break;case"parasol":t.rod([0,0,0],[0,3.15,0],.052,R);for(let e=0;e<12;e++){const a=e*Math.PI/6;t.add(new E(.045,1.95,.6,1,1,!0,a,Math.PI/6),0,2.85,0,e%2?G:14056290)}break;case"vine":t.rod([0,0,0],[-.3,2,.03],.078,R,.045);for(let e=0;e<17;e++){const a=Math.sin(e*2.41)*1.25+Math.max(0,e-8)*.19,s=1.7+e*.17,l=Math.cos(e*2)*.18;t.oval(a,s,l,.52,.4,.35,6718810),t.oval(a+.13,s+.17,l+.19,.34,.28,.23,[13058672,14374276,11746664][e%3])}break;case"olive":t.rod([0,0,0],[.25,2.1,0],.28,9271646,.18);for(let e=0;e<7;e++){const a=e*2.4,s=Math.cos(a)*1.4,l=Math.sin(a)*1.4,n=3.2+e%3*.39;t.rod([.2,1.7,0],[s,n,l],.13,9271646,.06),t.oval(s,n,l,1.4,.87,1.25,[8689017,9477503,7703408][e%3])}break;case"tipper":for(const e of[-.76,.76])for(const a of[-.54,.54])t.add(new E(.31,.31,.13,12).rotateX(Math.PI/2),e,.32,a,S);t.box(0,.62,0,2.58,.23,1.31,D),t.add(new E(1.1,.59,.88,4).rotateY(Math.PI/4).scale(1.55,1,1.05),0,1.21,0,11367765),t.oval(0,1.56,0,1.08,.31,.69,G);break}return t.mesh(r)}const Ce=["salinas-masonry","salinas-brine","salinas-lights","sails",...Q,...J.map(U)];function Se(o){const r=new Map,t=[],e=new I({vertexColors:!0,roughness:.91}),a=new I({color:4352377,vertexColors:!0,emissive:16759399,emissiveIntensity:0}),s=ze(),l=Le(s.night,s.effects,s.time);r.set("salinas-masonry",l),r.set("salinas-brine",s.material),r.set("salinas-lights",a);for(const n of J)o.includes(U(n))&&r.set(U(n),{createActor:()=>Me(n)});for(const n of Q)if(o.includes(n)){const c=Ne(n,e);c.castShadow=c.receiveShadow=!0,r.set(n,{scene:c}),t.push(c)}if(o.includes("sails")){const n=new le("");we(n,i(0,0,0),9.55);const c=new Y(ne(n.finish()[0]).rotateY(Math.PI/2),e);c.castShadow=c.receiveShadow=!0,r.set("sails",{scene:c}),t.push(c)}return{handles:r,brine:s,lamps:a,release(){for(const n of t)n.geometry.dispose();e.dispose(),l.dispose(),a.dispose(),s.material.dispose(),r.clear()}}}const O=new WeakMap,Te=new Z(16766359),We=new Z(4352377);function He(o){const r=[];for(const[t,e,a]of F.mills)if(K(t)===o){const s={position:i(t,f+a,e+1.87),heading:Math.PI/2,scale:i(a/18,a/18,a/18)};r.push({assetKey:"sails",...s,seaContact:!1,poseAt:l=>({...s,pitch:.51+t*.031+l*.32})})}if(o===3)for(let t=0;t<3;t++){const e=a=>({position:i(234+78*Math.sin(a*.029+.55)+t*3.32,f+.26,-108)});r.push({assetKey:"tipper",...e(0),poseAt:e,seaContact:!1})}return r}function Ae(o){const r=K(qe)===o,t=(a,s)=>K(a)===o?V(a,s):void 0,e=(a,s)=>(o===3?B(a,s):void 0)??t(a,s);return{terrainBounds:{min:{x:j[o],z:-135},max:{x:j[o+1],z:170}},cameraBoxes:r?ye:void 0,raycast({origin:a,direction:s,distance:l}){const n=r?ke({origin:a,direction:s,distance:l}):void 0;let c=0,g=n?.distance??l;for(const[m,k,y]of[["x",j[o],j[o+1]],["z",-135,170],["y",-2,34]]){if(Math.abs(s[m])<1e-9){if(a[m]<k||a[m]>y)return n;continue}const q=(k-a[m])/s[m],z=(y-a[m])/s[m];c=Math.max(c,Math.min(q,z)),g=Math.min(g,Math.max(q,z))}if(c>g)return n;const u=m=>i(a.x+s.x*m,a.y+s.y*m,a.z+s.z*m),d=m=>{const k=u(m),y=e(k.x,k.z);return y!==void 0&&k.y<=y},x=Math.max(1,Math.ceil((g-c)/1.4));let p=c;for(let m=0;m<=x;m++){const k=c+(g-c)*m/x;if(d(k)){let y=p,q=k;for(let h=0;h<11;h++){const v=(y+q)/2;d(v)?q=v:y=v}const z=u(q),H=this.groundAt(z.x,z.z);return{id:H.id,point:z,distance:q,normal:H.normal}}p=k}return n},groundAt(a,s){if(r&&xe(a,s))return{id:"coaster-deck",height:be,normal:i(0,1,0),walkable:!0};const l=e(a,s);if(l===void 0)return;const n=o===3&&B(a,s)!==void 0,c=n?B:V,g=((c(a+.1,s)??l)-(c(a-.1,s)??l))/.2,u=((c(a,s+.1)??l)-(c(a,s-.1)??l))/.2,d=Math.hypot(g,1,u);return{id:n?"chapel-dome":"saltworks-ground",height:l,normal:i(-g/d,1/d,-u/d),walkable:!0}},waterAt(a,s){if(K(a)!==o||!ie(a,s))return;const l=V(a,s);if(!(l>=w))return{level:w,floor:l,depth:w-l,flow:i(0,0,0),type:"brine"}},renderFloorAt:t,seaFloorAt:t}}const Be={manifest:se,async loadContent({signal:o}){return o.throwIfAborted(),{...Re,assetKeys:Ce}},async buildChunk({key:o,lod:r,signal:t}){const{meshes:e,instances:a,boxes:s,perches:l}=await re("saltworks",{key:o,lod:r},t);return{meshes:e,instances:a,models:He(Number(o)),surfaces:{...Ae(Number(o)),boxes:s,perches:l}}},async loadAssets(o,{signal:r}){r.throwIfAborted();const t=Se(o);return O.set(t,t),t},activate({assets:o,frames:r}){const t=O.get(o);return t?r.subscribe(({seconds:e,hour:a,quality:s=ce.high})=>{const l=Math.max(0,Math.min(1,Math.max((a-18.3)/2.3,(7.3-a)/1.6)));t.lamps.color.copy(We).lerp(Te,l),t.lamps.emissiveIntensity=l*1.65,t.brine.time.value=e,t.brine.night.value=l,t.brine.warmth.value=Math.max(0,1-Math.abs(a-18.7)/1.8),t.brine.effects.value=s.water==="flat"?0:s.water==="simple"?1:2,t.brine.reflections.value=Number(s.reflections)}):()=>{}}};export{Be as island,se as manifest,Ae as surfaces};
