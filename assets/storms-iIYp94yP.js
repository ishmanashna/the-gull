import{a as ut,c as Wt,d as ee}from"./storm-cloud-BYgmGuqW.js";import{af as se,ag as Mt,L as $,ad as Ht,ah as Nt,ai as ht,aj as ie,ak as oe,R as mt,O as It,al as C,ac as Vt,N as ae,M as Ot,a3 as P,am as ne,W as re,an as le,ao as he,ap as ce,aq as Tt,ar as fe}from"./session-5_0ovRM9.js";import{cn as vt,j as ct,ck as de,k as pe,co as Gt,C as st,c$ as xt,z as D,ca as B,i as K,D as it,cc as z,G as Z,cN as wt,v as j,bz as Ct,aB as zt,a as V,l as G,V as _t,cK as ue,c6 as Bt,P as me}from"./three.core-CYXtygng.js";import{a as ve,S as gt}from"./storm-shade-DioNFsBH.js";import"./three-renderer-Tr0YbR2y.js";import"./saves-C4oSAx27.js";import"./index-CGQf4sJy.js";import"./settings-D3pz5ACa.js";import"./table-CPoPTZgw.js";import"./credits-page-BF3n7FIF.js";import"./modules-BL41yC-l.js";const W=16770733,q=2107195,Xt=15093809,yt=16759353,bt=2197383,xe=[yt,bt,Xt,4552868,12210252],$t=10078935,et=[-1,1],M=Math.sin,I=Math.cos;function ge(){const d=[],t=[],s=new st;for(let i=0;i<12;i++){const a=i*Math.PI/6,l=a+Math.PI/12,n=a+Math.PI/6;for(const r of[a,l]){const o=r+Math.PI/12;d.push(0,0,0,.86*M(r),r===l?.32:.42,-.86*I(r),.86*M(o),o<n-.001?.32:.42,-.86*I(o)),s.setHex(i%2?16364322:15616295).multiplyScalar(r===l?.84:1);for(let h=0;h<3;h++)t.push(s.r,s.g,s.b)}}const e=new D;return e.setAttribute("position",new B(d,3)),e.setAttribute("color",new B(t,3)),new K(e,new ct({side:it,vertexColors:!0}))}class ye{canopy=ge();umbrellas=new vt(this.canopy.geometry,this.canopy.material,3);material=new ct({fog:!1});round=new vt(new de(.5),this.material,360);box=new vt(new pe,this.material,300);pose=new Gt;colour=new st;point={x:0,y:0,z:0};batches=[this.round,this.box];daylight=1;constructor(t){this.canopy.visible=!1,this.umbrellas.frustumCulled=this.umbrellas.visible=!1,this.umbrellas.instanceMatrix.setUsage(xt),t.add(this.canopy,this.umbrellas);for(const s of this.batches)s.setColorAt(0,this.colour),s.instanceMatrix.setUsage(xt),s.instanceColor.setUsage(xt),s.frustumCulled=s.visible=!1,t.add(s)}part(t,s,e,i,a,l,n,r=0,o=0,h=0,c=this.box){const f=this.pose;f.position.set(s,e,-i),f.rotation.set(o,-h,r,"YXZ"),f.scale.set(a,l,n),f.updateMatrix(),c.setMatrixAt(c.count,f.matrix),c.setColorAt(c.count++,this.colour.setHex(t).multiplyScalar(this.daylight))}ball(t,s,e,i,a,l,n,r=0){this.part(t,s,e,i,a,l,n,r,0,0,this.round)}person(t,s,e,i,a,l,n,r){const o=t<2?.71:1,h=xe[t],c=t===2?11826256:15313530,f=M(a*12+t)*l;e+=n+.07*Math.abs(f);for(const p of et){this.part(q,s+p*.125*o,e+.35*o,i+p*f*.14,.16*o,.57*o,.19*o,0,p*f*.6),this.ball(5650482,s+p*.13*o,e+.088*o,i-.06+p*f*.26,.23*o,.21*o,.38*o);const u=r?.88+.28*M(a*12+t):n*1.6;this.part(h,s+p*.32*o,e+(.97+u*.31)*o,i,.18*o,.59*o,.21*o,p*(.36+1.6*u),-p*f*.6),this.ball(c,s+p*(.41+.1*u)*o,e+(.71+u*.63)*o,i-.06,.2*o,.21*o,.21*o)}this.ball(h,s,e+.94*o,i,.71*o,.93*o,.59*o),this.ball(W,s,e+1.27*o,i,.61*o,.16*o,.51*o),this.ball(c,s,e+1.49*o,i,.49*o,.52*o,.47*o),this.ball(c,s,e+1.47*o,i-.215*o,.15*o,.14*o,.16*o);for(const p of et)this.ball(q,s+p*.089*o,e+1.54*o,i-.19*o,.045,.06,.048);this.ball(q,s,e+1.69*o,i,.56*o,.23*o,.55*o),this.ball(h,s,e+1.79*o,i,.52*o,.26*o,.53*o),this.ball(W,s,e+1.93*o,i,.13,.13,.13)}umbrella(t,s,e){const{x:i,y:a,z:l}=t,n=.18*M(e*4);this.part(q,i,a,l,.045,1.26,.045,n),this.canopy.visible=!0,this.canopy.position.set(i-n*.56,a+.51,-l),this.canopy.scale.y=s,this.canopy.rotation.z=n,this.canopy.material.color.setScalar(this.daylight);for(let r=0;r<12;r++){const o=r*Math.PI/6;this.ball(W,i+.86*M(o)-n*(.56+.42*s),a+.51+.42*s+n*.86*M(o),l+.86*I(o),.068,.068,.068)}this.ball(yt,i-n*.56,a+.53,l,.37,.11,.37)}catch(t,s,e,i){if(!t)return this.umbrella(s,i?1:Math.tanh(5*M(e*.99)),e);const{x:a,y:l,z:n}=s;if(t%2){this.ball(14389832,a,l+.1,n,.35,.34,.29),this.ball(7815221,a,l+.1,n-.115,.2,.2,.09),this.ball(14992243,a+.09,l,n,.57,.13,.18);for(const r of et)this.part(q,a+.3,l+.1,n+r*.05,.025,.17,.025,-.32)}else for(let r=0;r<9;r++)this.ball(15697007,a+r*.065,l,n+.08*M(r*.91+e*4),.117,.089,.092)}splash(t,s,e,i){if(!(i<=0))for(let a=0;a<31;a++){const l=a*2.4,n=(a*.373+e*1.82)%1,r=.14+n*.58;this.ball(a%3?$t:W,t+I(l)*r,3.39+i*n*(1-n)*(1.2+a%4*.34),s+M(l)*r,.042,.105,.04,-I(l)*n)}}stalls(t,s){for(const e of et){const i=$(-36+e,-30+e,t);i>0&&(this.part(3499126,40+e*(2.68-i*1.34),4.66,-1975,2.7*i,.17,1.81),this.part(2311766,40+e*(2.68-i*1.34),4.36,-1975.87,2.7*i,.57,.06),this.part(W,40+e*(2.68-i*2.68),4.72,-1975,.115,.12,1.82))}if(this.ball(q,67,.63,-2014,4.6,2.1,10),this.ball(Xt,67,1.08,-2014,4.7,1.45,10.2),this.part(6766124,65.48,1.66,-2014,3.2,.19,.19),this.part(6766124,64,4.33,-2014,.14,8.48,.14),t<2)for(let e=0;e<12;e++){const i=5.86-e*.45;this.part(e%2?W:bt,64+i*.5,2+e*.51,-2014+.19*M(s*3+e*.26),i,.53,.08)}for(let e=0;e<2;e++){if(t<(e?2:-10)||t>52)continue;const i=se(t,!!e,this.point);for(let a=0;a<12;a++){const l=M(s*5+a*.65);this.part(a%2?W:e?bt:3500935,i.x+(a-5.5)*.49,i.y+.13*l,i.z,.51,.055,3.82,.14*I(s*5+a*.65),.064*l)}}for(let e=0;e<18;e++){const i=(e/17-.5)*Math.PI;this.part(e%2?W:bt,50+2.63*M(i),5.51+.84*I(i),-1973.74,.5,.1,1.64,-Math.atan2(.84*M(i),2.63*I(i)))}for(const e of et)this.part(q,50+e*2.62,4.46,-1974.54,.078,2.11,.078);this.part(W,50,12.68,-1970.55,1.36,.1,.79),this.ball(13989941,50,12.98,-1970.62,.52,.67,.46),this.ball(yt,50,13.33,-1970.7,.54,.43,.45);for(const e of et)this.ball(13989941,50+e*.17,13.53,-1970.7,.15,.25,.12,-e*.33),this.ball(q,50+e*.094,13.37,-1970.89,.064,.08,.04);for(let e=0;e<9;e++)this.ball(e%3?yt:W,50+.08*e,12.84+.14*M(e*.6+s*3),-1970.8,.14,.15,.14);this.part(4485749,50,14.87,-1970.68,6.12,.15,.19),this.part(3233123,47.02,14.77,-1970.86,.19,.2,.53)}shake(t,s,e,i){const a=i-42-(t-2)*2.1,l=$(-6,-4,a)*(1-$(8,10,a));if(l<=0)return;const n=M(a*13)*$(0,.35,a)*(1-$(5,6,a)),r=.21+.28*n,o=s-.41,h=4.23,c=o-1.42*M(r),f=h+1.42*I(r);this.part(q,(o+c)/2,(h+f)/2,e-.06,.032,1.44,.032,r);const p=this.pose;if(p.position.set(c,f,-e+.06),p.rotation.set(0,.3*n,r,"ZXY"),p.scale.set(l,-.84,l),p.updateMatrix(),this.umbrellas.setMatrixAt(this.umbrellas.count++,p.matrix),a>0&&a<6)for(let u=0;u<12;u++){const m=u*2.4,b=(a*2.07+u*.37)%1,v=.83+.43*b,g=v*I(m);this.ball($t,c+g,f-.34+g*M(r)-1.4*b*b,e+v*M(m),.024,.04,.024)}}update(t,s,e,i){const a=t.parts.interaction;this.daylight=t.hour>=6&&t.hour<20?e>34?.79:.44:.22,this.canopy.visible=!1,this.umbrellas.count=this.box.count=this.round.count=0;const l=Number.isFinite(e)&&Math.hypot(s.x-50,s.z+1980,s.y)<155;if(l){this.stalls(e,i);const n=Math.hypot(s.x-50,s.z+1973,s.y-4)<4;for(let r=0;r<5;r++){const o=$(-41+r,-35+r,e),h=r<2,c=h?$(34+r,39+r,e):$(35+r,40+r,e),p=r===4&&!a?.items[Mt[0].id]?1-$(31,35,e):0,u=48.25+r*.85+(1-o)*(r-2)*4-c*(h?4.64:2.5-(r-2)*1.3),m=-1973.28-(1-o)*9-c*(h?6.84:4.15+(r-2)*.7),b=i*4.5+r*2,v=h?c*.48*Math.max(0,M(b)):0;this.person(r,u+(43.28-u)*p,3.41,m+(-1980.14-m)*p,i,M(Math.PI*(o-c)),v,n),h?this.splash(u,m,i,c*Math.max(0,-M(b))):this.shake(r,u,m,e)}s.y<4&&Math.hypot(s.x-44,s.z+1980)<2.1&&this.splash(s.x,s.z,i,.86)}for(let n=0;n<Mt.length;n++){const r=Mt[n],o=a?.items[r.id];if(o){if(o.status==="eaten"||o.status==="given"||o.status==="stolen")continue;const h=o.cargo.position;Math.hypot(s.x-h.x,s.z-h.z)<90&&this.catch(n,h,i,o.status==="held")}else l&&(n?e>34:e>=-19&&e<32)&&this.catch(n,r,i,!1)}this.umbrellas.visible=this.umbrellas.count>0,this.umbrellas.visible&&(this.canopy.material.color.setScalar(this.daylight),this.umbrellas.instanceMatrix.needsUpdate=!0);for(const n of this.batches)n.visible=n.count>0,n.visible&&(n.instanceMatrix.needsUpdate=n.instanceColor.needsUpdate=!0)}dispose(){this.umbrellas.removeFromParent(),this.umbrellas.dispose(),this.canopy.removeFromParent(),this.canopy.geometry.dispose(),this.canopy.material.dispose();for(const t of this.batches)t.removeFromParent(),t.geometry.dispose(),t.dispose();this.material.dispose()}}function be(){const d=new D,t=new Float32Array(1500*3);for(let e=0;e<t.length;e++)t[e]=z.euclideanModulo(Math.sin(e*83.3)*46531,1);d.setAttribute("position",new Z(t,3));const s=new wt(d,new j({transparent:!0,depthWrite:!1,blending:Ct,uniforms:{time:{value:0},age:{value:0},found:{value:0}},vertexShader:`
      uniform float time, age, found;
      varying vec4 tint;
      void main(){
        // Remap each particle group to a full turn so the expanding rings close.
        float a = (position.x<.6 ? position.x/.6 : (position.x-.6)/.4)*6.2831853;
        vec2 axis = vec2(cos(a),sin(a));
        float t = fract(position.y+time*.16);
        float h = max(0.,9.-age);
        float tail = position.y*position.y;
        vec3 q;
        float brightness;
        if(h>0.){
          q = vec3(-162.,114.,-55.)*(h+tail*2.);
          q.xy += axis*position.z*(1.+tail*12.);
          brightness = 1.-tail;
        }else{
          float wave = fract(time*.26+floor(position.z*3.)/3.);
          float r = position.x<.6 ? .7+t*t*11. : 3.+wave*39.;
          float twist = a+7.*t+time*.6;
          if(position.x<.6) axis = vec2(cos(twist),sin(twist));
          q = vec3(axis.x*r,1.3+(position.x<.6 ? t*t*64. : position.y),axis.y*r);
          q.x += t*t*12.*step(position.x,.6);
          brightness = position.x<.6 ? .7*(1.-t) : .52*(1.-wave);
          q += found*vec3(axis.x,1.+position.z,axis.y)*t*28.;
        }
        vec4 eye = modelViewMatrix*vec4(q,1.);
        gl_Position = projectionMatrix*eye;
        gl_PointSize = clamp((330.+position.z*1120.)/max(1.,-eye.z),2.,35.);
        tint = vec4(mix(vec3(1.,.19,.04),vec3(.3,.76,1.),step(.72,position.z)),brightness);
      }`,fragmentShader:`
      varying vec4 tint;
      void main(){
        vec2 d = gl_PointCoord-.5;
        gl_FragColor = vec4(tint.rgb,tint.a*.65*exp(-20.*dot(d,d)));
      }`}));return s.position.set(ht.x,0,2280),s.frustumCulled=!1,s}function we(){const d=new zt(3400,2800,96,80);d.rotateX(-Math.PI/2);const t=new K(d,new j({transparent:!0,side:it,forceSinglePass:!0,depthWrite:!1,uniforms:{time:{value:0},strength:{value:1}},vertexShader:`
      uniform float time;
      varying vec3 local;
      void main(){
        local = position;
        vec2 p = position.xz + time*vec2(2.,.7);
        local.y = 21.*sin(p.x*.012+sin(p.y*.014))+15.*cos(p.y*.021)+6.*cos(dot(p,vec2(.036,.024)));
        gl_Position = projectionMatrix*modelViewMatrix*vec4(local,1.);
      }`,fragmentShader:`
      varying vec3 local;
      uniform float time,strength;
      float hash(vec2 p){return fract(sin(dot(p,vec2(17.23,63.41)))*41235.32);}
      float noise2d(vec2 p){
        vec2 c=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(c),hash(c+vec2(1,0)),f.x),mix(hash(c+vec2(0,1)),hash(c+1.),f.x),f.y);
      }
      void main(){
        vec2 p=(local.xz+time*vec2(2.,.7))*.014;
        float billow=.58*noise2d(p)+.28*noise2d(p*2.7)+.14*noise2d(p*7.);
        float edge=length(local.xz/vec2(1700.,1400.));
        float opacity=1.-smoothstep(.54,1.,edge+.34*(.5-billow));
        vec3 c=mix(vec3(.24,.27,.54),vec3(1.,.75,.54),smoothstep(.15,.83,billow+local.y*.006));
        gl_FragColor=vec4(c,strength*opacity*smoothstep(.12,.42,billow)*.94);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return t.position.set(980,332,-1200),t}class ze{star=be();deck=we();constructor(t){this.star.visible=this.deck.visible=!1,t.add(this.star,this.deck)}update(t,s){const e=Ht(s,t.hour,t.screen);if(this.star.visible=e==="storm-star",this.deck.visible=e==="storm-inversion",this.star.visible){const i=this.star.material.uniforms;i.time.value=s,i.age.value=Nt(t.hour);const a=t.gull.position;i.found.value=1-z.smoothstep(Math.hypot(a.x-ht.x,a.z-ht.z,a.y),6,34)}this.deck.visible&&(this.deck.material.uniforms.time.value=s,this.deck.material.uniforms.strength.value=z.smoothstep(t.hour,5,5.25)*(1-z.smoothstep(t.hour,7,7.5)))}get inversionStrength(){return this.deck.visible?this.deck.material.uniforms.strength.value:0}get needsDome(){return this.star.visible||this.deck.visible}dispose(){for(const t of[this.star,this.deck])t.removeFromParent(),t.geometry.dispose(),t.material.dispose()}}const kt=9,dt=7,Me={x:0,y:0,z:0};function qt(d,t,s,e){const i=s+e*5.3;return{x:d.x+Math.cos(i)*t+e*2.5,y:d.y+(e-.42)*d.verticalRange*1.55,z:d.z+Math.sin(i)*t}}class ke{batch=new ie(kt*dt*2,[.34,.94,.85]);route;drafts=[];constructor(t){t.add(this.batch.mesh)}update(t,s,e){if(t!==this.route&&(this.route=t,this.drafts=t?oe(t):[]),!s){this.batch.flush();return}for(const i of this.drafts){const a=s.weather.weatherAt(i.x,i.z,e);if(a.stormFrontId===i.frontId)for(let l=0;l<kt;l++){const n=(e*.25+l/kt)%1,r=i.radius*(.26+l%3*.08),o=l*2.4,h=Math.sin(n*Math.PI)*a.stormIntensity;let c=qt(i,r,o,n-.23);for(let f=0;f<dt;f++){const p=f/dt,u=(f+1)/dt,m=qt(i,r,o,n-.23*(1-u));this.batch.stroke(c,m,Me,.2+.06*p,Math.sin(p*Math.PI)*h,Math.sin(u*Math.PI)*h,.2+.06*u),c=m}}}this.batch.flush()}dispose(){this.batch.dispose()}}const Ut="weather.thunder",Ae=343,Zt=13,Kt=9;function _(d){let t=2166136261;for(let s=0;s<d.length;s++)t=Math.imul(t^d.charCodeAt(s),16777619);return t^=t>>>16,t=Math.imul(t,2146121005),((t^t>>>15)>>>0)/4294967296}function Yt(d,t){return d.startsAt+Zt+t*Kt+3*_(`${d.id}:${t}:time`)}function Et(d,t){return Math.floor((t-d.startsAt-Zt)/Kt)}const Ft=.24;function Se(d){const t=d>=0?Math.max(0,1-d/.3):.75*Math.max(0,1+d/Ft),s=Math.max(0,1-Math.abs(d-4.05)/.11);return Math.max(t,.84*s)}function Fe(d,t,s,e,i){const a=d.frontsAt(e).find(u=>u.id===t);if(!a||a.strength<.48)return;const l=`${t}:${s}`,n=(_(`${l}:side`)-.5)*a.precipitationHalfWidth*.8,r=(_(`${l}:along`)-.5)*a.precipitationHalfLength,{heading:o,precipitationCenter:h}=a,c=h.x+o.x*r-o.z*n,f=h.z+o.z*r+o.x*n,p=i(c,f);if(!(p>=a.baseHeight-20))return{id:l,frontId:t,at:e,origin:{x:c-o.x*32,y:a.baseHeight+a.depth*.12,z:f-o.z*32},impact:{x:c,y:p,z:f}}}function Pe(d){return d<0||d>=.38?0:Math.max(Math.exp(-d*21),.65*Math.max(0,1-Math.abs(d-.13)*23))}class Ce{position=new Z(new Float32Array(648*3),3).setUsage(xt);geometry=new D;material=new ct({color:15854079,transparent:!0,depthWrite:!1,blending:Ct,toneMapped:!1});mesh=new K(this.geometry,this.material);id;constructor(){this.geometry.setAttribute("position",this.position),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.visible=!1}update(t,s){if(this.mesh.visible=!!t&&s>.04,!t||!this.mesh.visible)return;this.material.opacity=Math.min(1,s*1.65);const e=`${t.id}:${t.origin.x},${t.origin.z},${t.impact.y}`;e!==this.id&&(this.id=e,this.writeMesh(t))}writeMesh({id:t,origin:s,impact:e}){const i=new V(s.x,s.y,-s.z),a=new V(e.x,e.y,-e.z),l=[i];for(let h=1;h<15;h++){const c=i.clone().lerp(a,h/15),f=Math.min(54,(i.y-a.y)*.22)*Math.sin(h/15*Math.PI);c.x+=(.5*Math.sin(h*.63)+_(`${t}:x:${h}`)-.5)*f,c.z+=(.46*Math.sin(h*.73+1.2)+_(`${t}:z:${h}`)-.5)*f,l.push(c)}l.push(a);let n=0;const r=(h,c,f,p)=>{const u=c.clone().sub(h).normalize(),m=u.clone().cross(new V(1,0,0)).normalize(),b=m.clone().cross(u),v=[m,m.clone().multiplyScalar(-.5).addScaledVector(b,.866),m.clone().multiplyScalar(-.5).addScaledVector(b,-.866)],g=(x,y,w)=>{this.position.setXYZ(n++,x.x+y.x*w,x.y+y.y*w,x.z+y.z*w)};for(let x=0;x<3;x++){const y=v[x],w=v[(x+1)%3];g(h,y,f),g(c,y,p),g(h,w,f),g(h,w,f),g(c,y,p),g(c,w,p)}};for(let h=0;h<15;h++)r(l[h],l[h+1],1.79-h*.077,1.713-h*.077);const o=_(`${t}:bearing`)*Math.PI*2;for(const[h,c]of[[3,0],[5,2.1],[9,4.2]]){let f=l[h];const p=o+c;for(let u=0;u<5;u++){const m=9+_(`${t}:branch:${h}:${u}`)*12,b=p+(_(`${t}:fork:${h}:${u}`)-.5)*1.2,v=Math.min(5+_(`${t}:drop:${h}:${u}`)*16,f.y-a.y-2);if(v<=0)break;const g=f.clone().add(new V(Math.cos(b)*m,-v,Math.sin(b)*m));r(f,g,1.02-u*.18,.84-u*.18),f=g}}this.geometry.setDrawRange(0,n),this.position.needsUpdate=!0}}const _e=[0,1].map(d=>{const t=new zt(2,1,42,12);return t.setAttribute("shaftLayer",new Z(new Float32Array(t.attributes.position.count).fill(d),1)),t});class Jt{group=new Bt;center=new V;axes=new _t;wind=new G;material=new j({side:it,forceSinglePass:!0,transparent:!0,depthWrite:!1,uniforms:{core:{value:this.center},axes:{value:this.axes},wind:{value:this.wind},rates:{value:new G}},vertexShader:`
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
    `});sheets=_e.map(t=>new K(t,this.material));constructor(){this.group.add(...this.sheets),this.sheets.forEach(t=>{t.frustumCulled=!1,t.renderOrder=-3})}update(t,s,e,i){const{center:a,heading:l,halfWidth:n,halfLength:r,base:o}=t;if(this.group.visible=s>.01,!this.group.visible)return;this.center.set(a.x,-a.z,o),this.axes.set(l.x,-l.z,1/r,1/n);const h=i(a.x,o*.48,a.z);this.wind.set(h.x,-h.z).multiplyScalar(Math.min(42,o/9)),this.material.uniforms.rates.value.set(s,e);for(const[c,f]of this.sheets.entries()){const p=c===0?-1:1,u=p*r*.24,m=-p*n*.25;f.position.set(a.x+l.x*u-l.z*m,o*.56-5,-a.z-l.z*u-l.x*m),f.rotation.y=Math.atan2(l.x,-l.z)+p*.25,f.scale.set(n*(c===0?.82:.61),o*1.12+10,1)}}}const Pt=360,pt=Pt*6,U=7,E=6.5;class Re{previousTime=-1/0;motion=new V;drift=new G;listener=new V;floorOrigin=new G;floors=new Float32Array(U**2);core=new V;axes=new _t;geometry=new D;material=new j({transparent:!0,depthWrite:!1,uniforms:{motion:{value:this.motion},drift:{value:this.drift},listener:{value:this.listener},time:{value:0},floorOrigin:{value:this.floorOrigin},floors:{value:this.floors},core:{value:this.core},axes:{value:this.axes},sheltered:{value:0},wind:{value:new G},rates:{value:new G},haze:mt.haze},vertexShader:`
      uniform vec3 listener, motion;
      uniform vec2 drift;
      uniform float time, sheltered;
      uniform vec2 floorOrigin;
      uniform float floors[${U**2}];
      uniform vec3 core;
      uniform vec4 axes;
      uniform vec2 wind;
      uniform vec2 rates;
      attribute vec2 drop;
      varying float opacity;
      varying float snow;
      float surfaceAt(vec2 point) {
        vec2 cell = clamp((point - floorOrigin) / ${E.toFixed(2)}, vec2(0.0), vec2(${U-1}.0 - 0.001));
        ivec2 index = ivec2(cell);
        int start = index.y * ${U} + index.x;
        vec2 uv = fract(cell);
        return mix(mix(floors[start], floors[start + 1], uv.x),
          mix(floors[start + ${U}], floors[start + ${U+1}], uv.x), uv.y);
      }
      void main() {
        snow = 1.0 - step(rates.y, drop.x);
        float speed = mix(12.0, 3.2, snow);
        float t = time - drop.x * 43.13;
        float tail = position.y;
        vec3 path = vec3(position.x * 44.0, drop.y * 34.0, position.z * 44.0);
        path.y -= t * speed;
        path.xz += drift * mix(1.0, 0.52, snow);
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
        opacity *= smoothstep(1.8, 5.5, length(point - cameraPosition)) * mix(1.0, 0.03, tail);
        // Under a roof the rain stays outside it.
        opacity *= mix(1.0, smoothstep(3.5, 7.0, length(offset.xz)), sheltered);
        // A shutter interval in the gull's frame. Keep the same fall angle
        // across the pool, including when diving or flying across the wind.
        vec2 flow = wind * mix(1.0, 0.52, snow);
        vec3 relative = vec3(flow.x, -speed, flow.y) - motion;
        float exposure = mix(.047, .085, snow) * (.8 + .4 * drop.y);
        point -= relative * tail * min(exposure, mix(.94, 4., snow) / max(length(relative), .01));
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
    `});mesh=new ue(this.geometry,this.material);sampledAt=-1/0;floorRefresh={x:0,z:0,time:0,next:-1};nextFloors=new Float32Array(U**2);constructor(){const t=new Float32Array(pt*6),s=new Float32Array(pt*4);for(let e=0;e<pt;e++){const i=_(`drop-x:${e}`),a=_(`drop-z:${e}`),l=_(`drop-phase:${e}`),n=_(`drop-size:${e}`);t.set([i,0,a,i,1,a],e*6),s.set([l,n,l,n],e*4)}this.geometry.setAttribute("position",new Z(t,3)),this.geometry.setAttribute("drop",new Z(s,2)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7}update(t,s,e,i,a,l,n=1/0){if(this.mesh.visible=s.rainRate+s.snowRate>2&&t.y<(e?.base??(s.rainRate>s.snowRate?It:1300)),!this.mesh.visible){this.floorRefresh.next=-1,this.previousTime=-1/0;return}const{x:r,y:o,z:h}=t,c=i-this.previousTime,f=a(r,o,h);c<0||c>.5||Math.hypot(r-this.listener.x,o-this.listener.y,-h-this.listener.z)>85*c?(this.motion.setScalar(0),this.drift.set(0,0)):c>0&&(this.motion.set(r-this.listener.x,o-this.listener.y,-h-this.listener.z).multiplyScalar(1/c),this.drift.x+=f.x*c,this.drift.y-=f.z*c),this.previousTime=i,this.listener.set(r,o,-h),e?(this.core.set(e.center.x,-e.center.z,e.base),this.axes.set(e.heading.x,-e.heading.z,1/e.halfLength,1/e.halfWidth)):(this.core.z=s.rainRate>s.snowRate?It:1300,this.axes.set(0,0,0,0));const p=Math.floor(r/E)*E-3*E,u=Math.floor(-h/E)*E-3*E,m=this.floorRefresh;if(i<m.time&&(m.next=-1),i<this.sampledAt||i-this.sampledAt>.25||p!==this.floorOrigin.x||u!==this.floorOrigin.y){for(m.next<0&&(m.x=p,m.z=u,m.time=i,m.next=0);m.next<this.nextFloors.length&&performance.now()<n;){const x=m.next%U,y=Math.floor(m.next/U);this.nextFloors[m.next++]=l(m.x+x*E,-m.z-y*E)}m.next===this.nextFloors.length&&(this.sampledAt=m.time,this.material.uniforms.sheltered.value=+(l(r,h)>o+1.2),this.floorOrigin.set(m.x,m.z),this.floors.set(this.nextFloors),m.next=-1)}this.material.uniforms.time.value=i,this.material.uniforms.wind.value.set(f.x,-f.z);const b=s.rainRate,v=s.snowRate,g=z.smoothstep(b,8,180);this.geometry.setDrawRange(0,2*Math.round(Pt+(pt-Pt)*g)),this.material.uniforms.rates.value.set(Math.min(.32,.26*b/175+.31*v/55),v/(b+v))}}class Le extends wt{center={x:0,z:0};constructor(){const t=new D,s=new Float32Array(4e3*3);for(let e=0;e<s.length;e++)s[e]=z.euclideanModulo(Math.sin(e*37.61)*43245,1);t.setAttribute("position",new Z(s,3)),super(t,new j({depthWrite:!1,transparent:!0,uniforms:{time:{value:0},power:{value:0}},vertexShader:`
        uniform float time,power;
        varying vec4 mist;
        void main(){
          bool spray = position.z < .27;
          float t = fract(position.y+time*(spray?.48:.106));
          float h = spray ? 38.*t*t : 287.*t;
          float a = 6.283*position.x+time*1.6-.046*h;
          float r = spray ? 13.+position.z*174.-t*9. :
            (14.+70.*pow(t,4.)+12.*exp(-t*14.))*(.36+.84*position.z+.16*sin(a*3.+t*9.));
          vec3 q = vec3(r*cos(a)+24.*sin(h*.018),h,r*sin(a));
          vec4 eye = modelViewMatrix*vec4(q,1.);
          gl_Position = projectionMatrix*eye;
          float size = spray ? 2.+6.*position.x : 10.+24.*t*t;
          gl_PointSize = clamp(size*projectionMatrix[1][1]*510./max(1.,-eye.z),1.,138.);
          vec3 fog = mix(vec3(.047,.079,.13),vec3(.61,.74,.87),.48+.38*cos(a)+.14*sin(a*3.+t*9.));
          float fade = 1.-smoothstep(.64,1.,t);
          // Shade the lee side and let the sea show through the outer spray.
          vec3 foam = mix(vec3(.18,.31,.39), vec3(.79,.91,.98), .5+.5*cos(a+.6));
          float opacity = spray ? .48*(1.-smoothstep(26.,63.,r)) : .81;
          mist = vec4(spray ? foam : fog, power*fade*opacity*smoothstep(3.,26.,-eye.z));
        }`,fragmentShader:`
        varying vec4 mist;
        void main(){
          vec2 uv=gl_PointCoord-.5;
          gl_FragColor=vec4(mist.rgb,mist.a*(1.-smoothstep(0.,.25,dot(uv,uv))));
          #include <colorspace_fragment>
        }`})),this.visible=!1,this.frustumCulled=!1,this.renderOrder=6}update(t,s,e){const i=t.spoutAt(s,this.center);this.visible=i>.01&&Math.hypot(e.x-this.center.x,e.z-this.center.z)<3200,this.visible&&(this.position.set(this.center.x,0,-this.center.z),this.material.uniforms.time.value=s,this.material.uniforms.power.value=i)}}class We extends vt{pose=new Gt;constructor(){const t=[],s=[];function e(l,...n){const r=new st(l);for(let o=2;o<n.length;o++)t.push(...n[0],...n[o-1],...n[o]),s.push(r.r,r.g,r.b,r.r,r.g,r.b,r.r,r.g,r.b)}const i=[0,1.5,-5];for(const l of[-1,1]){const n=l*1.6;e(2504784,i,[n,1.1,1],[n,1.1,4],[n*.75,-.6,3],[n*.72,-.6,0]),e(15300666,i,[n,1.1,1],[n,.65,1],[0,1.1,-5]),e(16445914,[n,.8,4],[n*1.9,.12,12],[n*4,.05,30],[n*3,.05,13])}e(4667182,[-1.6,1.1,4],[1.6,1.1,4],[1.2,-.6,3],[-1.2,-.6,3]),e(16773074,[0,1.25,0],[0,11,0],[-2.8,1.45,3.8]),e(15292977,[0,1.5,-.4],[0,8.4,-.4],[1.3,1.6,-4.7]),e(4995897,[-.1,0,0],[.1,0,0],[.1,11,0],[-.1,11,0]);const a=new D;a.setAttribute("position",new B(t,3)),a.setAttribute("color",new B(s,3)),super(a,new ct({vertexColors:!0,side:it}),5),this.frustumCulled=!1,this.visible=!1}update(t,s){if(this.visible=!1,!t||t.velocity.z<6)return;const e=(-1910-t.center.z)/t.velocity.z;if(!(e>154||e<0||Math.abs(t.center.x+e*t.velocity.x)>700)){this.visible=!0;for(let i=0;i<5;i++){const a=e-7*i,l=Math.max(0,a);this.pose.position.set(-96+i*48+(i-2)*l*.45,.2*Math.sin(s*2+i),2060+l*8),this.pose.rotation.set(.035*Math.cos(s*2+i),(i-2)*.056,.15+.11*Math.sin(s*2.7+i)),this.pose.scale.setScalar(z.smoothstep(a,0,12)*(1-z.smoothstep(e,134,154))),this.pose.updateMatrix(),this.setMatrixAt(i,this.pose.matrix)}this.instanceMatrix.needsUpdate=!0}}}const Ie=[[20.7,12.55,1989],[15.6,16.65,1981],[-63,14.9,1988],[-54,14.9,1985],[-46,14.9,1982],[-28,14.9,1977],[-18,14.9,1976],[50,14.9,1970],[62,14.9,1969],[72,14.9,1969],[124,14.9,1971],[139,14.9,1975]];class Oe extends wt{constructor(){const t=new D,s=[],e=[];for(const[i,a,l]of Ie)for(let n=0;n<72;n++){const r=n>=60;s.push(i+5.9*(n*.618%1-.5),a+(r?1.1:0),l+(r?-1.4:0)),e.push((n*.371+i*.24)%1,r?1:0)}for(let i=0;i<80;i++)s.push(47.02,14.73,1971.12),e.push(i/80,2);t.setAttribute("position",new B(s,3)),t.setAttribute("seed",new B(e,2)),super(t,new j({depthWrite:!1,transparent:!0,uniforms:{time:mt.time,wet:mt.wet,review:{value:0}},vertexShader:`
        uniform float time, review;
        uniform vec3 wet;
        attribute vec2 seed;
        varying vec2 fade;
        void main(){
          float steam=step(.5,seed.y)*(1.-step(1.5,seed.y));
          float drain=step(1.5,seed.y);
          float t=fract(seed.x+time*mix(.66,.17,steam));
          vec3 q=position;
          q.y+=mix(-(position.y-3.46)*t*t,3.*t,steam);
          q.x+=steam*t*(1.8+sin(position.x+time))+.055*t*sin(seed.x*81.);
          q.z+=mix(.42*t+.08*t*t,0.,steam);
          vec4 eye=modelViewMatrix*vec4(q,1.);
          float level=max(review,max(wet.y,wet.x*wet.x));
          float strength=mix(level*(.28+.72*wet.z),level*(1.-wet.y)*wet.z,steam);
          float depth=-eye.z;
          fade=vec2(steam,strength*(1.-t*(1.-.72*drain))*smoothstep(1.,4.,depth)
            *(1.-smoothstep(50.,180.,depth)));
          gl_Position=projectionMatrix*eye;
          gl_PointSize=clamp(mix(180.+90.*drain,1250.+t*2300.,steam)/max(1.,depth),2.,mix(22.,140.,steam));
        }`,fragmentShader:`
        varying vec2 fade;
        void main(){
          vec2 d=gl_PointCoord-.5;
          d.x*=mix(5.,1.,fade.x);
          float a=exp(-dot(d,d)*13.)*fade.y*mix(.56,.13,fade.x);
          gl_FragColor=vec4(.88,.96,1.,a);
        }`})),this.visible=!1}update(t,s,e){const i=mt.wet.value;this.material.uniforms.review.value=e?1:0,this.visible=Math.abs(t)<330&&Math.abs(s+1980)<210&&(e||i.y>.04||i.x>.2)}}class Te extends wt{constructor(){const t=new D,s=new Float32Array(4096*3);for(let e=0;e<s.length;e++)s[e]=z.euclideanModulo(Math.sin(e*83.3)*46531,1);t.setAttribute("position",new Z(s,3)),super(t,new j({depthWrite:!1,transparent:!0,blending:Ct,uniforms:{time:{value:0},light:{value:0},radii:{value:new G(C.inner,C.outer)}},vertexShader:`
        uniform float time, light;
        uniform vec2 radii;
        varying vec4 tint;
        void main(){
          vec3 q = position * 40.;
          q.xy += vec2(time*.87, -time*(.8+position.z)+.6*sin(time+q.x));
          q.xy = mod(q.xy-cameraPosition.xy,40.)-20.+cameraPosition.xy;
          q.z = (q.z-20.)*.72+sin(q.y*.4+time);
          vec2 offset = (length(q.xy)-radii)*vec2(.1,-.077);
          float t = abs(offset.x)<abs(offset.y)?offset.x:offset.y;
          vec3 rgb = .13+.87*cos(2.1*t-vec3(1.3,0.,-1.3));
          vec4 eye = modelViewMatrix*vec4(q,1.);
          float fade = (1.-smoothstep(11.,20.,length(eye.xyz)))*smoothstep(.2,1.8,-eye.z);
          tint = vec4(max(rgb,vec3(.07)),light*fade*(1.-smoothstep(.55,1.26,abs(t))));
          gl_Position = projectionMatrix*eye;
          gl_PointSize = clamp((62.+120.*position.x)/max(.1,-eye.z),3.,48.);
        }`,fragmentShader:`
        varying vec4 tint;
        void main(){
          vec2 d = gl_PointCoord-.5;
          float r = dot(d,d);
          gl_FragColor = vec4(tint.rgb+.48*exp(-120.*r),tint.a*(.9*exp(-43.*r)+.26*exp(-13.*r)));
          #include <colorspace_fragment>
        }`})),this.frustumCulled=!1}update(t,s,e){const i=Math.hypot(t.x-C.x,t.y);this.visible=Math.abs(t.z-C.z)<36&&i>C.inner-36&&i<C.outer+36,this.visible&&(this.material.uniforms.time.value=s,this.material.uniforms.light.value=e)}}class $e extends K{spray=new Te;constructor(){const t=new zt(1,1,96,1),s=t.getAttribute("position");for(let e=0;e<s.count;e++){const i=(s.getX(e)+.5)*Math.PI,a=s.getY(e)>0?C.outer+28:C.inner-36;s.setXYZ(e,a*Math.cos(i),a*Math.sin(i),0)}super(t,new j({transparent:!0,depthWrite:!1,side:it,forceSinglePass:!0,uniforms:{uLight:{value:0},uTime:{value:0},uRadii:{value:new G(C.inner,C.outer)}},vertexShader:`
        varying vec2 p;
        void main() {
          p = position.xy;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,fragmentShader:`
        varying vec2 p;
        uniform vec2 uRadii;
        uniform float uLight, uTime;
        vec4 spectrum(float t) {
          vec3 d = (t - vec3(.55, 0., -.55)) * 2.45;
          vec3 c = exp(-d*d);
          float strength = 1. - smoothstep(.44, 1.36, abs(t));
          return vec4(c + .19, 1.) * strength;
        }
        void main() {
          float r = length(p);
          // A bright inner bow, Alexander's dark band, then the reversed secondary.
          float foot = 1.-smoothstep(0.,54.,p.y);
          vec4 band = spectrum((r-uRadii.x)/(9.+4.*foot)) + .44*spectrum((uRadii.y-r)/(11.+4.*foot));
          float spray = sin(.12*p.x + uTime) * sin(p.y*.19 - uTime*1.6);
          float haze = .28 * (1.-smoothstep(0., 35., abs(r-uRadii.x))) * (1.-smoothstep(-2.,14.,r-uRadii.x));
          float shade = .19*smoothstep(4.,16.,r-uRadii.x)*smoothstep(4.,18.,uRadii.y-r);
          float weight = band.a + haze + shade;
          vec3 colour = (band.rgb + haze + vec3(.08,.14,.24)*shade) / max(.001, weight);
          float alpha = uLight * smoothstep(0., 32.+8.*spray, p.y) * (.52+.025*spray) * weight;
          gl_FragColor = vec4(colour, alpha * mix(.1,1.,smoothstep(3.,48.,abs(cameraPosition.z-2340.))));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.add(this.spray),this.position.set(C.x,0,2340),this.visible=!1}update(t,s,e){const i=Math.hypot(e.x-C.x,e.z-C.z),a=i<3200?t.bowAt(s)*(1-z.smoothstep(i,1600,3200)):0;this.visible=a>0,this.visible&&(this.spray.update(e,s,a),this.material.uniforms.uLight.value=a,this.material.uniforms.uTime.value=s)}}const qe=ae.islands.find(d=>d.id==="voxel-iceberg"),Ue=()=>Array.from({length:gt},()=>new Jt);class Ee extends K{constructor(t){super(new zt(2,1),new j({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:it,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uOpacity:{value:0},uSeed:{value:t}},vertexShader:`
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
          float tatter = noise(drift * vec2(39.,7.) + broad);
          float falloff = smoothstep(.16,.76,vUv.y+.29*tatter);
          float alpha = uOpacity * (.04 + .71 * folds + .21 * streak) * edges * top * bottom * falloff;
          vec3 color = mix(vec3(.21,.29,.39), vec3(.042,.065,.115), folds);
          color *= 1.15 - .52 * vUv.y;
          gl_FragColor = vec4(color, alpha);
          #include <colorspace_fragment>
        }
      `})),this.frustumCulled=!1,this.renderOrder=5}prepare(t,s,e,i,a,l){this.position.copy(e),this.rotation.y=i,this.scale.set(a,l,1),this.material.uniforms.uTime.value=t,this.material.uniforms.uOpacity.value=s,this.visible=s>.01}}function De(){const d=[[.14,.94,.94,-.004,0],[.25,.79,.84,-.025,.02],[.41,.61,.69,-.08,.045],[.57,.54,.6,-.16,.08],[.7,.6,.63,-.25,.12],[.81,.78,.68,-.42,.17],[.9,.77,.62,-.46,.22],[.97,.54,.43,-.4,.25],[1.01,.26,.23,-.33,.25],[1.02,0,0,-.3,.25]],t=7,s=Array.from({length:(d.length-1)*t+1},(c,f)=>{const p=Math.floor(f/t),u=f/t-p,m=v=>d[Math.min(d.length-1,Math.max(0,v))],b=v=>{const g=m(p-1)[v],x=m(p)[v],y=m(p+1)[v],w=m(p+2)[v];return x+.5*u*(y-g+u*(2*g-5*x+4*y-w+u*(3*(x-y)+w-g)))};return[b(0),b(1),b(4),"#303e59",b(2),b(3)]}),e=[...Array.from({length:49},(c,f)=>[0,.92*f/48,0,"#536685"]),[.042,.98,0,"#445776"],[.083,1,0,"#354563"],...s],i=[],a=[],l=[],n=144,r=new st("#8796b7"),o=new st("#ffe2bb");e.forEach(([c,f,p,u,m=f,b=-.2*c*c],v)=>{const g=new st(u);g.lerp(r,z.smoothstep(c,.18,.99)).lerp(o,.72*z.smoothstep(c,.86,1.04));for(let x=0;x<n;x++){const y=x*Math.PI*2/n,w=Math.sin(5*y+c*8)+.55*Math.cos(11*y-c*9)+.28*Math.sin(19*y+5*c),L=f*(1+.054*w+.055*Math.cos(3*y)),S=L*Math.cos(y),k=L*Math.sin(y),Y=Math.sin(17*S+5*k+Math.sin(k*12))*Math.cos(9*k-4*S)+.51*Math.cos(32*S-7*k)*Math.sin(17*k+3*S)+.27*Math.sin(47*S+21*k),A=Math.tanh(Y*1.24),X=1-z.smoothstep(c,0,.14),F=c+Math.min(c,.13)*f*.15*w+X*(.02-.032*A+.01*Math.sin(13*S-7*k)),O=z.smoothstep(c,.14,.34),T=(v-e.length+s.length)/t,ft=Math.sin(7*y+.35*T)*Math.cos(2.1*T+.75*Math.sin(4*y))+.48*Math.sin(14*y-.8*T+Math.sin(5*y))*Math.cos(3.8*T+y)+.15*Math.cos(21*y+3.2*T),ot=O*Math.min(1,f*3)*Math.tanh(ft+.25),at=z.smoothstep(c,.82,1),J=.096*ot*(1-.63*at);i.push(b+S+J*Math.cos(y),F+.048*at*ot,p+(L*m/Math.max(f,.001)+J)*Math.sin(y));const R=z.lerp(1+f*(.22*w-.29*Math.cos(y)),1.18-.78*A+.24*Math.cos(27*S+16*k),X)*(1+.32*ot-.2*O*(1-at));if(a.push(g.r*R,g.g*R,g.b*R),v){const Q=(v-1)*n+x,tt=(v-1)*n+(x+1)%n;l.push(Q,Q+n,tt,tt,Q+n,tt+n)}}});const h=new D;return h.setAttribute("position",new B(i,3)),h.setAttribute("color",new B(a,3)),h.setIndex(l),h.computeVertexNormals(),h}function je(d){const t=new ct({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1});return t.onBeforeCompile=s=>{s.uniforms.bankFlash={value:d},s.vertexShader=`varying float facing; varying vec3 bankLocal; varying float innerGlow; uniform vec4 bankFlash;
`+s.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        bankLocal = position;
        facing = abs(dot(normalize(normalMatrix * normal), normalize(mvPosition.xyz)));
        vec3 delta = ((modelMatrix * vec4(position,1.)).xyz - bankFlash.xyz) * vec3(.0016,.001,.0016);
        innerGlow = bankFlash.w * exp2(-dot(delta,delta) * 1.8);
      `),s.fragmentShader=`varying float facing; varying vec3 bankLocal; varying float innerGlow;
`+s.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float low = 1. - smoothstep(.025,.16,bankLocal.y);
        if (low > 0.) {
          vec2 p = bankLocal.xz * vec2(87.,39.);
          float folds = sin(p.x + sin(p.y * 1.7)) * cos(p.y + .48 * sin(p.x * 2.2));
          float curl = sin(p.x * 2.4 + p.y + folds) * cos(2.1 * p.y - .38 * p.x);
          diffuseColor.rgb *= 1. + low * (.21 * folds + .10 * curl);
          // Let light through the torn shelf, especially where one fold
          // occludes the next. Keep the anvil opaque above it.
          float rag = .13*folds+.09*curl+.05*sin(6.*p.x+curl*3.);
          float rim = length(bankLocal.xz);
          float veil = smoothstep(.03,.72,facing+rag)
            * (1.-smoothstep(.57,1.05,rim+.45*rag));
          diffuseColor.a *= mix(1.,veil,low);
        }
        diffuseColor.rgb += vec3(.69,.78,1.08) * innerGlow * (.55 + 3. * diffuseColor.b);
      `)},t}function Dt(d){return{center:d.precipitationCenter,heading:d.heading,halfWidth:d.precipitationHalfWidth,halfLength:d.precipitationHalfLength,base:d.baseHeight}}class He{group=new Bt;shade=new ve;layers=Ue();bankGeometry=De();bankFlash=new _t(0,0,0,0);banks=Array.from({length:gt},()=>new K(this.bankGeometry,je(this.bankFlash)));distantCurtains=Array.from({length:gt},()=>Array.from({length:5},(t,s)=>new Ee(s)));drops=new Re;peaks=new Jt;funnel=new Le;fleet=new We;eaves=new Oe;bow=new $e;bolt=new Ce;frame;enabled=!0;metrics={fronts:0,nearPrecipitation:!1,rainRate:0,snowRate:0,lightning:!1,shade:1};constructor(){for(const t of this.layers)this.group.add(t.group);this.group.add(...this.banks,...this.distantCurtains.flat(),this.peaks.group,this.drops.mesh,this.bolt.mesh,this.fleet,this.funnel,this.eaves,this.bow)}mount(t){const s=({child:e})=>this.shade.install(e);return this.shade.install(t),t.add(this.group),t.addEventListener("childadded",s),{update:({fixedView:e})=>{const i=this.frame;i&&this.update(t,i.run,i.listener,i.time,i.frontId,e||i.frontId?1/0:performance.now()+2)},dispose:()=>{t.removeEventListener("childadded",s),ut.delete(t),this.group.removeFromParent(),this.funnel.geometry.dispose(),this.funnel.material.dispose(),this.fleet.dispose(),this.fleet.geometry.dispose(),this.fleet.material.dispose(),this.eaves.geometry.dispose(),this.eaves.material.dispose(),this.bow.spray.geometry.dispose(),this.bow.spray.material.dispose(),this.bow.geometry.dispose(),this.bow.material.dispose()}}}prepare(t,s,e,i){this.frame={run:t,listener:s,time:e,frontId:i}}update(t,s,e,i,a,l){if(this.group.visible=this.enabled,!this.enabled){ut.set(t,{field:s.field,time:i,observer:e,fronts:[],precipitation:!1,mist:Wt}),this.shade.update([],void 0,0);return}const n=s.field.frontsAt(i).filter(v=>a?v.id===a:nt(v,e)<6500);n.sort((v,g)=>nt(v,e)-nt(g,e));const r=n.slice(0,gt);this.bow.update(s.field,i,e),this.eaves.update(e.x,e.z,!!a&&this.bow.visible),this.fleet.update(r[0],i),this.funnel.update(s.field,i,e);const o=s.flash,h=o?Pe(i-o.at):0,c=r[0],f=c&&s.windAt(c.precipitationCenter.x,c.baseHeight*.48,c.precipitationCenter.z);if(this.bolt.update(o,h),s.cloudFlash){const{position:v,power:g}=s.cloudFlash;this.bankFlash.set(v.x,v.y,-v.z,g)}else this.bankFlash.w=0;for(const[v,g]of this.layers.entries()){const x=r[v];if(!x){g.group.visible=!1,this.banks[v].visible=!1;for(const R of this.distantCurtains[v])R.visible=!1;continue}const y=nt(x,e),w=z.smoothstep(y,-950,250),{floor:L,width:S,length:k,height:Y}=ee(x),A=this.banks[v];A.visible=!0,A.renderOrder=-50,A.position.set(x.precipitationCenter.x,L,-x.precipitationCenter.z),A.rotation.y=Math.atan2(-x.heading.x,x.heading.z),A.scale.set(S,Y,k),A.material.opacity=x.strength;const X=z.smoothstep(s.field.clock.clockAt(i).sunlight,0,.73);A.material.color.setScalar(.18+.82*X+this.bankFlash.w*.23);const F=L,O=S*.8,T=Math.atan2(-x.heading.x,x.heading.z);for(const[R,Q]of this.distantCurtains[v].entries()){const tt=(R-2)*O*.4,Qt=Math.abs(R-2)/2,Lt=k*(.35*Math.sin(R*2.3)-.13),te=Q.position.set(x.precipitationCenter.x-x.heading.z*tt+x.heading.x*Lt,F*(.53+.11*Math.sin(R)),-(x.precipitationCenter.z+x.heading.x*tt+x.heading.z*Lt));Q.prepare(i,(.68+.32*w)*x.strength*(.94-.2*Qt),te,T+.15*Math.sin(R*4),O*.36,(F-Vt)*(2.1+.25*Math.cos(R)))}const ft=Dt(x),{x:ot,z:at}=ft.center,J=s.field.weatherAt(ot,at,i),Rt=J.snowRate/Math.max(1,J.snowRate+J.rainRate);g.update(ft,x.strength*(1-w),Rt,s.windAt),w===1&&(g.group.visible=!1)}const p=s.field.weatherAt(e.x,e.z,i),u=n.find(({id:v})=>v===p.stormFrontId);let m=Wt;const b=u??r[0];if(b){const v=1-z.smoothstep(nt(b,e),1600,6500),g=.22+.78*z.smoothstep(s.field.clock.clockAt(i).sunlight,0,.73),x=z.smoothstep(p.stormIntensity,.12,.92),y=1-z.smoothstep(e.y,b.baseHeight*.85,b.baseHeight);m=[.043*g,.066*g,.105*g,v*b.strength*y*(.8+.16*x)]}this.shade.update(r,o,h,f,m),a&&this.bow.visible&&this.shade.showWetStreet(),this.drops.update(e,p,u&&Dt(u),i,s.windAt,s.floor,l),this.updatePeaks(s,e,i),ut.set(t,{field:s.field,time:i,observer:e,fronts:r,precipitation:!!c||this.drops.mesh.visible||this.peaks.group.visible,localFall:this.drops.mesh.visible?Math.min(1,p.rainRate/35+p.snowRate/12):0,bayRainbow:this.bow.visible,mist:m,flash:s.cloudFlash}),this.metrics={fronts:r.length,nearPrecipitation:this.drops.mesh.visible,rainRate:p.rainRate,snowRate:p.snowRate,lightning:h>.04,shade:p.transmission}}updatePeaks(t,s,e){const{origin:i,radius:a}=qe;if(this.peaks.group.visible=!1,Math.hypot(s.x-i.x,s.z-i.z)>2600)return;const l=t.field.weatherAt(i.x,i.z,e);if(l.snowRate<2||l.stormIntensity>.3)return;const n=Math.hypot(l.cloudWind.x,l.cloudWind.z),r=n>.001?{x:l.cloudWind.x/n,z:l.cloudWind.z/n}:{x:1,z:0};this.peaks.update({center:i,heading:r,halfWidth:a,halfLength:a*.8,base:560},Math.min(.62,l.snowRate/75),1,t.windAt)}}function nt(d,t){return Math.hypot(d.center.x-t.x,d.center.z-t.z)-Math.max(d.halfLength,d.halfWidth)}class jt{constructor(t,s,e,i=t.weather){this.air=t,this.queries=s,this.field=i,this.lastTime=e}air;queries;field;flash;cloudFlash;heard=new Set;strikes=new Map;recentFronts=new Map;lastTime;floor=(t,s)=>Math.max(this.queries.waterAt(t,s).level,this.queries.groundAt(t,s)?.height??Vt);windAt=(t,s,e)=>{const i=this.field.weatherAt(t,e,this.lastTime),{river:a}=this.air.airAt(t,s,e,this.lastTime),l=z.clamp((s-this.floor(t,e))/320,0,1);return{x:Ot(i.surfaceWind.x,i.cloudWind.x,l)+a.x,z:Ot(i.surfaceWind.z,i.cloudWind.z,l)+a.z}};update(t,s,e){const i=this.lastTime;this.lastTime=t,this.flash=void 0,this.cloudFlash=void 0;for(const a of this.field.frontsAt(t))this.recentFronts.set(a.id,a);for(const[a,l]of this.recentFronts){if(t-l.startsAt-l.durationSeconds>13){this.recentFronts.delete(a);continue}const n=Math.max(0,Et(l,t-13)-1),r=Et(l,t+Ft);for(let o=n;o<=r;o++){const h=Yt(l,o);if(h>t+Ft||t-h>13)continue;const c=`${l.id}:${o}:${h}`;this.strikes.has(c)||this.strikes.set(c,Fe(this.field,l.id,o,h,this.floor));const f=this.strikes.get(c);if(!f)continue;const p=t-h;p>=0&&p<.38&&(!this.flash||this.flash.at<h)&&(this.flash=f);const u=Se(p);if(u>(this.cloudFlash?.power??0)){const{x:y,y:w,z:L}=f.origin;this.cloudFlash={position:{x:y,y:w+(p>1?160:25),z:L},power:u}}if(!e||p<0)continue;i<h&&e("weather.lightning",f);const{x:m,y:b,z:v}=f.impact,g=Math.hypot(s.x-m,s.y-b,s.z-v),x=h+g/Ae;g<=4200&&i<=x&&x<=t&&!this.heard.has(c)&&(this.heard.add(c),e(Ut,{cue:Ut,strikeId:f.id,position:f.impact,distance:g,at:x}))}}this.strikes.size>32&&this.strikes.delete(this.strikes.keys().next().value),this.heard.size>32&&this.heard.delete(this.heard.values().next().value)}}const H="storm-after-harbour",At="storm-coming-harbour",N="storm-over-harbour",rt="storm-under-bank",St="storm-harbour-shot",lt={x:168,y:7.95,z:-2123};class Ne{constructor(t,s,e,i){this.visuals=t,this.sim=s,this.environment=e,this.solo=i}visuals;sim;environment;solo;discovered=-1;run;weather;shot;tick(){const{tick:t,gull:s,screen:e}=this.sim.state,i=this.shot;if(i&&(this.solo||i.id===e)){this.sim.teleport(i.listener,i.heading,.22);return}const{hour:a,weather:l}=this.sim.state,n=Ht(t*P,a,e),r=s.position;n==="storm-aurora"&&l==="clear"&&t%Math.round(24/P)===0&&this.sim.fact("moment_cue",{cue:"weather.aurora",position:r}),n==="storm-star"&&Nt(a)>=9&&this.discovered<0&&Math.hypot(r.x-ht.x,r.z-ht.z,r.y)<24?(this.discovered=t,this.sim.fact("moment_cue",{cue:"world.bell",position:r})):n!=="storm-star"&&(this.discovered=-1);const o=this.currentWeather();t%Math.round(32/P)===Math.round(3/P)&&Math.hypot(r.x-lt.x,r.z-lt.z)<1250&&o.field.weatherAt(lt.x,lt.z,t*P).fogDensity>.0011&&this.sim.fact("moment_cue",{cue:"weather.foghorn",position:lt}),ne.set(this.sim.state,o.field),o.update(t*P,s.position,(h,c)=>this.sim.fact(h,c))}draw(t,s){const{tick:e,screen:i,gull:a}=this.sim.state;if(this.solo&&!this.shot){const n=this.solo.shot===rt?rt:this.solo.shot===N?N:At;this.enter(n)}const l=this.shot;if(l&&(this.solo||i===l.id)&&t instanceof me){const{position:n,target:r,fov:o}=l.camera;t.position.set(n.x,n.y,-n.z),t.lookAt(r.x,r.y,-r.z),t.fov!==o&&(t.fov=o,t.updateProjectionMatrix());const h=this.solo&&!this.solo.shot?l.time+s:l.time,{weather:c}=l;l.id===H&&(c.field.clock.elapsedSeconds<h&&c.field.clock.advance(h-c.field.clock.elapsedSeconds),c.field.clock.setHour(this.sim.state.hour)),c.update(h,l.listener),this.visuals.prepare(c,l.listener,h,St);return}this.shot=void 0,this.visuals.prepare(this.currentWeather(),a.position,e*P)}enter(t){const s=t===rt,e=t===N,{manifests:i}=this.environment,l=i.find(F=>F.id==="home-lookkit")??i.find(F=>F.id==="graybox-a");if(!l)return;const{origin:n,anchors:r}=l,o={x:n.x+r.entry.position.x,y:n.y,z:n.z+r.entry.position.z},h=t===H?960:s?.85:0,c=this.environment.airFor(this.sim.state),f=new re(this.sim.state.seed,i.map(({id:F,origin:O,farProxy:T})=>({id:F,origin:O,radius:T.radius})),new le);f.clock.setHour(t===H?8:13.2);const p=new jt(c,this.environment.queries,h,f),u=e?{x:o.x+20,y:o.y+82,z:o.z+116}:{x:o.x+20,y:o.y+60,z:o.z+116},m=e?{x:o.x-30,y:o.y+10,z:o.z-500}:{x:o.x-100,y:o.y+490,z:o.z-2800},b=Math.hypot(m.x-u.x,m.z-u.z),v={x:(m.x-u.x)/b,z:(m.z-u.z)/b},g=s?{x:o.x+225,z:o.z-1870}:e?{x:o.x,z:o.z-884}:{x:u.x+v.x*5e3,z:u.z+v.z*5e3},x=s?{x:-12,z:-15}:{x:-v.x*f.tuning.front.speed,z:-v.z*f.tuning.front.speed},y=s?100:45,w={id:St,startsAt:h-y,durationSeconds:f.tuning.front.durationSeconds,velocity:x,origin:{x:g.x-y*x.x,z:g.z-y*x.z},halfLength:f.tuning.front.halfLength,halfWidth:f.tuning.front.halfWidth,baseHeight:f.tuning.front.baseHeight,depth:f.tuning.front.depth,intensity:1};if(t===H){const F={x:25,y:82,z:-1880},O={position:F,target:{x:0,y:90,z:-2340},fov:58};this.shot={id:t,camera:O,listener:{...F,z:F.z-12},heading:Math.PI,time:h,weather:p};return}p.field.scheduleFront(w);const L=this.currentWeather();L.field.scheduleFront(w),this.saveWeather(L);const S=s?{position:{x:g.x+55,y:77,z:g.z+55},target:{x:g.x-205,y:82,z:g.z-420},fov:60}:{position:u,target:m,fov:e?68:62},{position:k,target:Y}=S,A=Math.atan2(Y.x-k.x,Y.z-k.z);this.sim.state.target=null;const X={x:k.x+12*Math.sin(A),y:k.y-1.7,z:k.z+12*Math.cos(A)};this.sim.teleport(X,A,.22),this.shot={id:t,camera:S,listener:X,heading:A,time:h,weather:p}}registerShots(t,s){for(const e of he)t.screens.set(e,()=>{this.shot=void 0;const i=e==="storm-inversion",a=i||e==="storm-aurora";s(i?6.4:23),this.sim.state.target=null;const l=i?{x:900,y:565,z:300}:a?{x:-850,y:140,z:2700}:{x:35,y:e==="storm-star"?12:1,z:-2080};this.sim.teleport(l,a?0:Math.PI,0)});t.screens.set(H,()=>{s(),this.enter(H)}),t.screens.set(At,()=>{s(),this.enter(At)}),t.screens.set(N,()=>{s(),this.enter(N)}),t.screens.set(rt,()=>{s(),this.enter(rt)}),t.state.set("storm",()=>this.visuals.metrics),t.actions.set("squall_view",({seconds:e,bolt:i,street:a,spout:l})=>{const n=this.shot;if(!n||n.id!==N&&n.id!==H)return!1;if(n.id===N){const r=n.weather.field.save().scheduledFronts.find(o=>o.id===St);if(!r)return!1;typeof i=="number"&&Number.isInteger(i)?n.time=Yt(r,i)+.025:typeof e=="number"&&Number.isFinite(e)&&(n.time=e)}if(l&&n.id===N&&(n.camera.position={x:-210,y:29,z:-2490},n.camera.target={x:-379,y:89,z:-2797},n.listener={x:-212,y:29,z:-2500}),a&&(n.camera.position={x:40.1,y:4.53,z:-1983.52},n.camera.target={x:47,y:5.32,z:-1975},n.listener={x:41.82,y:4.03,z:-1981.36}),a||l){const{position:r,target:o}=n.camera;n.heading=Math.atan2(o.x-r.x,o.z-r.z),this.sim.teleport(n.listener,n.heading,0),s()}return!0}),t.actions.set("bay_view",({distance:e,height:i})=>{if(this.shot?.id!==H||typeof e!="number"||typeof i!="number")return!1;const a=this.shot;return a.camera.position={x:0,y:i,z:-2340+e},a.camera.target={x:0,y:i,z:-2440+e},a.listener={x:0,y:i-1.7,z:-2352+e},!0}),t.actions.set("set_storm_render",({enabled:e})=>(this.visuals.enabled=e!==!1,!0)),t.actions.set("schedule_storm",()=>{const e=this.sim.state.gull.heading,i=this.currentWeather(),a=i.field.scheduleLandfall({id:"storm-test-landfall",startsAt:this.sim.state.tick*P,target:this.sim.state.gull.position,heading:{x:-Math.sin(e),z:-Math.cos(e)}});return this.saveWeather(i),a})}saveWeather(t){const s=this.sim.state,e=ce(s),i=t.field.save();i.scheduledFronts=i.scheduledFronts.filter(a=>a.id!==e?.id),s.parts.stormWeather=i}currentWeather(){const t=this.sim.state,s=this.environment.airFor(t);return(this.run!==t||this.weather?.air!==s)&&(this.run=t,this.weather=new jt(s,this.environment.queries,t.tick*P),this.weather.update(t.tick*P,t.gull.position)),this.weather}}const ss={layer:"weather",companions:["clouds","sea"],create(d){const t=new He,s=new ye(t.group),e=new ze(t.group),i=t.mount(d);let a,l,n;return{connect({sim:r,registrations:o,preview:h,refresh:c,takeOff:f,setHour:p}){const u=Tt(r.airAt);if(!u)return;l=r,a=new Ne(t,r,u,h);const m=h?h.shot??"storm-coming-harbour":void 0;return a.registerShots(o,(b=13.2)=>{p(b),f(),c()}),m},shaderCompileSteps(r,o,h,c){return c?[]:[()=>{o.compile(t.group,r,d)}]},syncWorld(){a?.tick()},prepareObject:r=>t.shade.install(r),update(r){if(l){const{state:h}=l;e.update(h,h.tick*P);const c=fe(h);c&&(n??=new ke(d));const f=c&&Tt(l.airAt)?.airFor(h);n?.update(c,f,h.tick*P)}a?.draw(r.camera,r.seconds),i.update(r);const o=ut.get(d);if(o&&l&&o.observer){const{x:h,z:c}=o.observer,p=Math.abs(h-60)<175&&Math.abs(c+1980)<160?l.state.screen==="storm-after-harbour"?54:o.field.marketTime(o.time):-1/0;s.update(l.state,o.observer,p,o.time),t.shade.market(p)}o&&(o.nightVeil=e.needsDome,o.inversion=e.inversionStrength,o.inversionTime=l?l.state.tick*P:0)},dispose(){s.dispose(),e.dispose(),n?.dispose(),i.dispose()}}}};export{ss as effect};
