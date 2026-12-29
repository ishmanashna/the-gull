import{d as He,s as j,a as be,c as We,l as H,f as le,b as $e,e as Ke,g as Qe,p as Je,h as we,r as Ye,n as et,i as tt}from"./generate-hGw2OGPN.js";import{q as nt}from"./saves-C4oSAx27.js";import{g9 as N,ga as k,at as st,gb as se,gc as U,gd as at,ge as L,gf as Le,gg as ot,gh as rt,gi as it,gj as ct,gk as lt,gl as ft,P as dt}from"./session-5_0ovRM9.js";import{a as Y,k as ae,ci as te,cq as pt,l as ut,db as Ae,V as Se,cm as ht,cp as ie,cb as mt,i as Q,ck as gt,cj as wt,C as $,G as re,cc as O,z as ue,ca as fe,j as yt,D as Ve,c6 as ke,cB as ne,c$ as de,cg as Ce,I as Te,cF as Xe,bz as Ze,cN as he,cA as vt,d1 as bt,v as xt,bv as kt,cn as Pe,cC as Fe}from"./three.core-CYXtygng.js";import{g as Re}from"./geometry-buffers-BrvJ-QGr.js";import{p as Mt}from"./street-cast-DYn1YrLN.js";import{m as oe,a as Be}from"./outer-work-BME4gP0x.js";import"./three-renderer-Tr0YbR2y.js";import"./index-CGQf4sJy.js";import"./settings-D3pz5ACa.js";import"./table-CPoPTZgw.js";import"./credits-page-BF3n7FIF.js";import"./modules-BL41yC-l.js";class zt{audio;x=1/0;z=1/0;step=0;volume=0;walk(t,r){if(!((t-this.x)**2+(r-this.z)**2<.42)&&(this.x=t,this.z=r,!(r<73||r>80||t<-56||t>-23))){for(const[o,c,e]of He)if(!(((t-o)/e)**2+((r-c)/1.3)**2>1)){this.play(1390+187*(this.step++%5),.22,.032);return}}}play(t,r,o,c=!1){if(!this.volume||typeof AudioContext>"u")return;const e=this.audio??=new AudioContext;e.state==="suspended"&&e.resume();const l=e.currentTime;for(const a of c?[1,2,3,4]:[1,2.63,4.12]){const m=e.createOscillator(),u=e.createGain();m.frequency.value=t*a;const A=o*this.volume/a;u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(A,l+(c?.055:.003)),c&&u.gain.setValueAtTime(A,l+.23),u.gain.exponentialRampToValueAtTime(1e-5,l+r),m.connect(u).connect(e.destination),m.start(l),m.stop(l+r)}}close(){this.audio?.close()}}const J=Array.from({length:5},(n,t)=>({id:"singing-glass-"+t,place:"cathedral",kind:"pokeable",position:k(-19+t*.94,24.79,3),customVisual:!0,effect:{kind:"ring"}})),At=J.map(n=>nt(N.origin,n.position)),Ie=J.map(n=>N.id+":"+n.id),ce=[0,2,4,3,1],St=[196,220,246.94,293.66,329.63],me=[-20,-18,-16,-14,-12].map((n,t)=>({id:"crystal-"+t,place:"cathedral",kind:"pokeable",customVisual:!0,effect:{kind:"knock_over"},position:k(n,25,-5)}));function Ct(n,t,r){const o=new zt,c=new Float32Array(me.length);let e=0;function l(){for(let y=0;y<5;y++)o.play(670+y*324,.32+y*.09,.027)}let a=J.length,m=0,u=0;function A(y){t(y),o.play(St[y],.94,.075,!0)}const x=n.facts.subscribe(({type:y,data:X})=>{const w=X;if(y==="pecked"&&w?.thing){const p=Ie.indexOf(w.thing);p>=0&&(a=J.length,A(p),u=ce[u]===p?u+1:+(p===ce[0]),u===ce.length&&(n.state.roseOpen=!0));const v=me.findIndex(b=>N.id+":"+b.id===w.thing);v>=0&&c[v]<=0&&(c[v]=12,r(v),v===4?e=.44:l())}if(y!=="squawked"||!w?.position)return;const d=w.position,M=d.x-N.origin.x,F=N.origin.z-d.z;Math.abs(M+13)<11.7&&F>-19.74&&F<12.26&&d.y>=24&&d.y<47&&(a=u=0,m=.1)}),g=n.ticks.subscribe(({dt:y,tick:X,walking:w,position:d,effectsVolume:M})=>{o.volume=M??0,e>0&&(e-=y)<=0&&l();for(let p=0;p<c.length;p++)c[p]>0&&(c[p]-=y);if(w&&o.walk(d.x-N.origin.x,N.origin.z-d.z),a>=J.length||(m-=y)>0)return;const F=ce[a++];A(F),typeof AudioContext>"u"&&n.emitFact?.({type:"moment_cue",tick:X,data:{thing:Ie[F],cue:"world.bell",position:At[F]}}),m+=.38});return()=>{x(),g(),o.close()}}function Tt(n){const t=[];function e(s,i,f){const z=s.index?s.toNonIndexed():s,h=z.attributes.position.count,C=new $(f),T=new re(new Float32Array(3*h),3);for(let D=0;D<h;D++)T.setXYZ(D,C.r,C.g,C.b);z.setAttribute("color",T),z.setAttribute("part",new re(new Float32Array(h).fill(i),1)),z.deleteAttribute("uv"),t.push(z)}function l(s,i,f,z,h,C,T,D){e(new gt(1,s<6&&C>.14?1:0).scale(C,T,D).translate(f,z,h),s,i)}function a(s,i,f,z,h){const C=z.clone().sub(f),T=f.clone().lerp(z,.5),D=new te(h*.88,h,C.length(),6);D.applyQuaternion(new wt().setFromUnitVectors(new Y(0,1,0),C.normalize())),e(D.translate(T.x,T.y,T.z),s,i)}for(const s of[!1,!0]){const i=s?3:1,f=s?556433:16750897,z=s?13861461:16758393;l(i,f,0,1.08,0,.24,.42,.3),l(i,9450785,.13,1.01,0,.16,.37,.26),l(i,1647682,0,.83,0,.23,.17,.27),l(i,z,.06,1.59,0,.205,.24,.21),l(i,1647682,-.06,1.64,0,.19,.21,.23),l(i,s?16756798:11935026,0,1.78,0,.26,.115,.26),l(i,z,.25,1.55,0,.065,.052,.054);for(const h of[-1,1]){const C=s?h<0?4:5:0,T=s?0:.15*h;a(C,1647682,new Y(0,.84,.13*h),new Y(T,.1,.17*h),.116),l(C,4990513,T+.05,.095,.17*h,.185,.11,.12),l(i,1647682,.228,1.62,.105*h,.054,.072,.077),l(i,8908287,.264,1.64,.11*h,.024,.021,.04);const D=new Y(0,1.31,h*.26),K=new Y(.2,1.1,h*.36),ee=s?new Y(.44,1.05,h*.32):new Y(h<0?.43:.72,1.49,0);a(i,f,D,K,.116);const S=s?i:h<0?30:2;a(S,9450785,K,ee,.085),l(S,16756798,ee.x,ee.y,ee.z,.1,.1,.1)}}const m=[47282,16727395,16755712,4090111,10831103];for(let s=0;s<4;s++){const i=s<2?-.19:.19,f=s%2?.16:-.16;e(new ae(.045,.38,.32).translate(0,i,f),6+s,1647682),e(new ae(.06,.35,.29).translate(0,i,f),6+s,m[s])}const u=new Float32Array(J.length).fill(-100);J.forEach(({position:s},i)=>{for(let h=-1;h<=1;h++){const C=3.6+Math.abs(i-2)*1.57-h*h*.72,T=s.x+h*.29;e(new te(.13,.13,C,8,1,!0).translate(T,24.1+C/2,1.8),10+i,m[i]),e(new te(.15,.15,.13,8).translate(T,24.1+C,1.8),10+i,16756798),e(new ae(.16,.29,.05).translate(T,25.6,1.92),15,1647682)}const f=.95-i*.095,z=new pt([[0,0],[.09,0],[.12,.16],[.27,f*.7],[.29,f],[.25,f],[.22,f*.7],[0,.2]].map(([h,C])=>new ut(h,C)),10);e(z.translate(s.x,24.36,-s.z),10+i,m[i]),e(new Ae(.27,.021,4,10).rotateX(Math.PI/2).translate(s.x,24.36+f,-s.z),10+i,16756798),e(new te(.13,.25,.3,8).translate(s.x,24.21,-s.z),10+i,1647682)});const A=new Float32Array(5).fill(-100),x=new Se,g=Y;for(const[s,i,f]of[[-8,4,16],[-6,1,18]]){const z=f===16?1533869:13382724;l(15,z,s,25.1,i,.31,.44,.28);for(const h of[-1,1])a(15,1647682,new g(s,24.9,i+h*.12),new g(s,24.16,i+h*.15),.103),l(15,1647682,s-.08,24.18,i+h*.15,.21,.1,.11);a(15,z,new g(s,25.3,i-.26),new g(s,24.82,i-.33),.11),l(f,16492913,s,25.64,i,.23,.26,.23),l(f,1647682,s+.07,25.72,i,.22,.21,.24),l(f,16756798,s,25.84,i,.29,.108,.27),l(f,16492913,s-.22,25.65,i,.07,.07,.06);for(const h of[-1,1])l(f,1647682,s-.19,25.7,i+h*.104,.027,.039,.025);a(f+1,z,new g(s,25.3,i+.26),new g(s-.56,25.3,i+.26),.105),l(f+1,16492913,s-.6,25.3,i+.26,.12,.086,.084),l(f+1,16492913,s-.74,25.33,i+.26,.13,.033,.036)}me.forEach(({position:s},i)=>{const f=s.x,z=20+i;if(i===4){a(z,16756798,new g(f,26,-5),new g(f,47.5,-5),.041),e(new Ae(1.09,.068,5,16).rotateX(Math.PI/2).translate(f,26,-5),z,16756798);for(let h=0;h<12;h++){const C=h*Math.PI/6,T=f+1.09*Math.cos(C),D=-5+1.09*Math.sin(C);a(z,16756798,new g(f,27,-5),new g(T,26,D),.03),l(z,m[h%5],T,25.72,D,.112,.36,.112)}l(z,16768358,f,25.51,-5,.23,.62,.23)}else e(new te(.3,.48,.69,8).translate(f,24.43,-5),15,1647682),i<2?(e(new ae(1,1.42,.07).translate(f,25.49,-5),z,m[i]),e(new ae(.55,.55,.09).rotateZ(.785).translate(f,25.49,-5),z,16756798)):(a(z,16756798,new g(f,24.78,-5),new g(f,25.25,-5),.055),e(new te(.32,.08,.51,9).translate(f,25.46,-5),z,m[i]),e(new te(.22,.22,.06,8).translate(f,24.8,-5),z,16756798));for(let h=0;h<22;h++){const C=h*2.4,T=.38+h*.046;e(new ht(.112).scale(1,.32,1.45).rotateY(C).translate(f+T*Math.cos(C),24.14,-5+T*Math.sin(C)),25+i,m[h%5])}});const y=st(t);y.boundingSphere=new ie(new Y(-39,24,28),64);const X=new mt({vertexColors:!0,flatShading:!0,roughness:.47}),w={value:0},d=new Se(-24,1,0,0);X.onBeforeCompile=s=>{s.uniforms.offer=w,s.uniforms.gaze={value:x},s.uniforms.broken={value:A},s.uniforms.struck={value:u},s.uniforms.seconds=n.seconds,s.uniforms.carrier={value:d},s.vertexShader=`uniform float offer; uniform vec4 gaze; uniform float broken[5]; uniform float struck[5]; varying float resonance; attribute float part; uniform float seconds; uniform vec4 carrier;
`+s.vertexShader.replace("#include <begin_vertex>",`
        vec3 transformed = position;
        resonance = 0.;
        if(part==30.){
          // Turn the free hand from the pipe toward the gift on the bench.
          vec3 elbow=vec3(.2,1.1,-.36);
          vec3 reach=position-elbow;
          float extension=clamp(dot(reach,vec3(.23,.39,.36))/.335,0.,1.);
          transformed+=vec3(.38,.07+.08*sin(seconds*4.),-.44)*offer*extension;
          transformed+=vec3(-77.61,10.,57.95);
        }else if(part>=20.){
          int k=int(mod(part,5.));
          float age=seconds-broken[k];
          float delay=k==4?.44:0.;
          if(part>=25.){
            float t=age-delay;
            if(t<0. || t>12.) transformed=vec3(0.);
            else{
              vec2 center=vec2(-20.+float(k)*2.,-5.);
              transformed.xz=mix(center,position.xz,min(1.,t*2.));
              transformed.y+=max(0.,1.05+sin(position.x*39.)*t-4.9*t*t);
            }
          }else if(age>=delay && age<12.) transformed=vec3(0.);
          else if(age>=0. && age<delay) transformed.y-=4.9*age*age;
        }else if(part>=16.){
          bool arm=mod(part,2.)>0.;
          vec3 pivot=vec3(part<18.?-8.:-6.,arm?25.3:25.64,(part<18.?4.:1.)+(arm?.26:0.));
          vec3 delta=gaze.xyz-pivot;
          float angle=mix(arm?1.32:0.,-atan(delta.y,max(.1,length(delta.xz))),gaze.w);
          float c=cos(angle),s=sin(angle);
          transformed.xy=pivot.xy+mat2(c,s,-s,c)*(position.xy-pivot.xy);
          float turn=atan(-delta.z,-delta.x+.0001)*gaze.w;
          c=cos(turn); s=sin(turn);
          transformed.xz=pivot.xz+mat2(c,s,-s,c)*(transformed.xz-pivot.xz);
        }else if(part==15.){
          transformed=position;
        }else if(part>=10.){
          float t = max(0.,seconds-struck[int(part)-10]);
          resonance = exp(-t*3.);
          if(position.z>2.) transformed.x += .13*resonance*sin(t*34.)*max(0.,position.y-24.36);
        } else if(part < 3.){
          if(part==1.) transformed.x += .048*sin(seconds*1.795)*max(0.,1.-abs(position.y-1.17)*3.);
          transformed += vec3(-77.61,10.,57.95);
        } else if(part<6.) {
          if(part>3.) {
            float stride = sin(seconds*6.)*(part==4. ? 1. : -1.);
            transformed.x += stride*.29*(.84-position.y);
            transformed.y += max(0.,stride)*.09*(.84-position.y);
          } else transformed.y += .035*abs(sin(seconds*6.));
          transformed.xz *= carrier.y;
          transformed += vec3(carrier.x,24.06,26.);
        } else {
          float age = carrier.z;
          float angle = min(1.57,age*3.4);
          float c = cos(angle), s = sin(angle);
          transformed.xy = mat2(c,s,-s,c)*transformed.xy;
          transformed.z += (mod(part,2.)-.5)*age*.8;
          transformed.x += (part-7.5)*.24*age;
          transformed.xz *= carrier.y;
          transformed.y += max(.05,1.09-4.9*age*age);
          transformed.x += carrier.w;
          transformed += vec3(0.,24.06,26.);
        }`),s.fragmentShader=`varying float resonance;
`+s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb*(.24+resonance*4.);`)};let M=-1,F=-1;function p(s,i){w.value=i?0:n.finale.value;const f=Math.floor(s/14);f!==F&&(F=f,M=-1),d.y=F%2?-1:1,d.x=-13+d.y*(s%14/14-.5)*22,d.z=M<0?0:Math.min(1,s-M),M<0&&(d.w=d.x+.46*d.y)}function v(s,i,f){return M>=0||Math.abs(f-26)>1||Math.abs(s-d.x)>1||Math.abs(i-25)>1.3?!1:(M=n.seconds.value,!0)}function b(s){u[s]=n.seconds.value}function R(s,i,f,z){x.set(s,i,f,O.lerp(x.w,z?1:0,.14))}function B(s){n.seconds.value-A[s]>=12&&(A[s]=n.seconds.value)}return{hit:b,mesh:new Q(y,X),animate:p,startle:v,watch:R,smash:B}}function Xt(n){const t=[],r=[],o=[],c=[16716888,1437400,16756234,6779903];for(let a=0;a<12;a++){let m=function(u,...A){const x=new $(u);t.push(...A);for(let g=0;g<3;g++)r.push(x.r,x.g,x.b),o.push(a)};for(const u of[-1,1])m(16773051,0,.19,.68,u*.16,0,0,0,.09,-.61),m(c[a%4],0,.1,.33,u*.74,.25,.12,u*.52,.14,-.27),m(8846079,0,.1,.33,u*.52,.14,-.27,0,.09,-.34),m(c[(a+1)%4],u*.74,.25,.12,u*1.38,.13,-.39,u*.52,.14,-.27)}const e=new ue;e.setAttribute("position",new fe(t,3)),e.setAttribute("color",new fe(r,3)),e.setAttribute("bird",new fe(o,1)),e.boundingSphere=new ie(new Y(-13,37,26),38);const l=new yt({side:Ve,vertexColors:!0});return l.onBeforeCompile=a=>{a.uniforms.clock=n.seconds,a.uniforms.lift=n.finale,a.vertexShader=`uniform float clock, lift; attribute float bird;
`+a.vertexShader.replace("#include <begin_vertex>",`
        float a = bird*2.4 + clock*.39;
        float t = smoothstep(bird*.036, .58+bird*.036, lift);
        vec3 transformed = position;
        transformed.y += abs(position.x)*sin(clock*7.+bird)*.58;
        transformed.xz = mat2(cos(a),-sin(a),sin(a),cos(a))*transformed.xz;
        transformed = transformed*t + mix(vec3(-13.,39.4,14.),
          vec3(-13.+sin(a)*(14.+bird),42.+bird*.94+sin(a*3.)*3.,26.+cos(a)*13.),t);
      `)},new Q(e,l)}const W=[105,28,26,0,0,9,9,7],Ge=[400,115,285,200,145,105,105,57];class Pt extends vt{copy(t,r=!0){super.copy(t,r);const o=this.getObjectByName(t.target.name);return o&&(this.target=o),this}}class Ft extends ke{copies=new Set;dusk=0;copy(t,r=!0){return super.copy(t,r),this.copies=t.copies,this.dusk=t.dusk,this.tracking=t.tracking,this.copies.add(new WeakRef(this)),this}tracking=!1;follow(t,r,o,c){if(!(!c&&!this.tracking)){this.moveEmber(t,r,o,c);for(const e of this.copies)e.deref()?.moveEmber(t,r,o,c)}}moveEmber(t,r,o,c){this.tracking=!!c;const e=this.children[7];c?(e.position.set(t-.38,r+1.24,o-.32),e.color.copy(c),e.distance=2.45,e.intensity=23):(e.position.set(U.x,U.y+.7,U.z),e.color.setHex(16738588),e.distance=5.5,e.intensity=O.lerp(W[7],Ge[7],this.dusk))}illuminate(t){this.dusk=t;for(let r=0;r<this.children.length;r++){const o=this.children[r];!(o instanceof bt)||this.tracking&&r===7||(o.intensity=O.lerp(W[r],Ge[r],t),o.visible=o.intensity>0)}}setDusk(t){if(this.dusk!==t){this.illuminate(t);for(const r of this.copies){const o=r.deref();o?o.illuminate(t):this.copies.delete(r)}}}}function Rt(n,t){const r=new ke,{x:o,y:c,z:e}=se.furnace,l=[new ne(16741161,W[0],16,2),new ne(16757597,W[1],8.5,2),new Pt(15308370,W[2],19,.49,.78,2),new ne(5621987,W[3],15,2),new ne(16756055,W[4],14,2),new ne(16745259,W[5],6,2),new ne(16745259,W[6],6,2),new ne(16738588,W[7],5.5,2)];l[0].position.set(o,c+1.35,e+7.51),l[1].position.set(o+2.45,c+1.8,e+11.9);const a=l[2];a.position.set(o+5,c+3.7,e+9.7),a.target.name="furnace-terrace-aim",a.target.position.set(11,-3.35,4.8),a.add(a.target),l[3].position.set(se.cathedral.x-5.4,se.cathedral.y+3.7,17.5),l[4].position.set(se.cathedral.x+4.1,se.cathedral.y+4.2,17.25),l[5].position.set(-88.34,11.8,58.3),l[6].position.set(-56.46,11.8,52.6),l[7].position.set(U.x,U.y+.7,U.z);const m=new Ft().add(...l);for(const S of l)S.visible=S.intensity>0;n&&r.add(m);const u=n?68:26,A=u+(n?120:0),x=new ue,g=n?24:0,y=new re(new Float32Array((A+g)*3),3),X=new re(new Float32Array((A+g)*3),3),w=new $(16757583);for(let S=0;S<A;S++)X.setXYZ(S,w.r,w.g,w.b);for(let S=u;S<A;S++)X.setXYZ(S,.46,.38,.19);x.setAttribute("color",X.setUsage(de)),x.setDrawRange(0,A),y.setUsage(de),x.setAttribute("position",y),x.boundingSphere=new ie(new Y(U.x+5,U.y+14,U.z-3),n?148:30);const d=new Uint8Array(256);for(let S=0;S<8;S++)for(let q=0;q<8;q++){const P=Math.hypot(q-3.5,S-3.5)/3.5,I=Math.round((1-O.smoothstep(P,.21,1))*255);d.set([255,255,255,I],(S*8+q)*4)}const M=new Ce(d,8,8);M.magFilter=M.minFilter=Te,M.needsUpdate=!0;const F=new Xe({map:M,vertexColors:!0,size:n?.28:.37,transparent:!0,alphaTest:.26,blending:Ze,depthWrite:!0});r.add(new he(x,F));let p=0,v=0;const b=new $,R=new $,B=x.boundingSphere,s=new Y;function i(S,q,P,I,E){if(!g||!E&&p<=0)return;if(E){if(p<=0){for(let G=A;G<A+g;G++)y.setXYZ(G,S,q,P);x.setDrawRange(0,A+g)}b.copy(E),p=5}if(v+=I,p-=I,p<=0){B.radius=148,x.setDrawRange(0,A);return}s.set(S,q,P),B.radius=Math.max(148,B.center.distanceTo(s)+32),R.copy(b).multiplyScalar(Math.min(1,p));const V=1-Math.exp(-I*40);for(let G=0;G<g;G++){const Z=A+G,ze=v*7+G*2.4,ge=1-G/g,je=G?y.getX(Z-1):S,Oe=G?y.getY(Z-1):q+.24,Ne=G?y.getZ(Z-1):P;y.setXYZ(Z,O.lerp(y.getX(Z),je,V)+.11*Math.sin(ze),O.lerp(y.getY(Z),Oe,V)+.019,O.lerp(y.getZ(Z),Ne,V)+.11*Math.cos(ze)),X.setXYZ(Z,R.r*ge,R.g*ge,R.b*ge)}return X.needsUpdate=y.needsUpdate=!0,R}const f=new ue,z=t?[U,...at]:[U],h=16,C=new re(new Float32Array(z.length*h*3),3).setUsage(de);f.setAttribute("position",C),f.boundingSphere=new ie(new Y(U.x+17,36,U.z+10),44);const T=32,D=new Uint8Array(T*T*4);for(let S=0;S<T;S++)for(let q=0;q<T;q++){const P=q/(T-1)*2-1,I=S/(T-1)*2-1,E=Math.sin(P*7.2+I*5.8)*Math.cos(I*12-P*5)*.15,V=1-O.smoothstep(Math.hypot(P,I)+E,.06,.88);D.set([255,255,255,Math.round(V*157)],(S*T+q)*4)}const K=new Ce(D,T,T);K.magFilter=K.minFilter=Te,K.needsUpdate=!0,r.add(new he(f,new Xe({map:K,color:9603202,size:3.65,transparent:!0,opacity:.39,depthWrite:!1})));function ee(S,q=0){for(let P=u;P<A;P++){const I=(P-u)%(j.length-1),E=j[I],V=j[I+1],G=(P*.618034+S*.06)%1,Z=P*1.71+S*.82;if(q<be[I+1]){y.setXYZ(P,-20+I*3.5+Math.cos(Z),24.3+12*G,10-17*G+Math.sin(Z));continue}y.setXYZ(P,E.x+G*(V.x-E.x)+.42*Math.cos(Z),E.y+G*(V.y-E.y)+.51*Math.sin(Z),E.z+G*(V.z-E.z)+.36*Math.cos(Z*.7))}for(let P=0;P<u;P++){const I=(P*.618034+S*(.125+P%4*.018))%1,E=P*2.4+S*(P%2?.48:-.36),V=(.42+I*2.4)*(.3+P%5/6);y.setXYZ(P,U.x+V*Math.cos(E)+I*I*8,U.y+I*I*24,U.z+V*Math.sin(E)-I*5)}y.needsUpdate=!0,z.forEach((P,I)=>{const E=I===0?1:.48;for(let V=0;V<h;V++){const G=(S*.21+V/h+I*.29)%1,Z=G*9+I+S*.86;C.setXYZ(I*h+V,P.x+E*(G*G*10+Math.sin(Z)*G*1.75),P.y+.8+E*G*15,P.z-E*(G*4+Math.cos(Z)*G*1.4))}}),C.needsUpdate=!0}return ee(2.2),{group:r,animate:ee,glow:m,carry:i,release(){K.dispose(),M.dispose()},setDusk(S){n&&m.setDusk(S)}}}function Bt(n){const t=[];return n.traverse(r=>{if(!(r instanceof Q)||!["amber","aqua","rope"].includes(r.name))return;const o=r.geometry.getAttribute("position"),c=[];for(let e=0;e<o.count;e++){const l=o.getX(e),a=o.getY(e),m=o.getZ(e);l>=-8&&l<=21&&a>-.5&&a<1&&m>73&&m<82&&c.push({index:e,y:a,phase:l*.27})}c.length&&(o.setUsage(de),t.push({position:o,vertices:c}))}),r=>{for(const{position:o,vertices:c}of t){for(const{index:e,y:l,phase:a}of c)o.setY(e,l+Math.sin(r*1.85+a)*.13);o.needsUpdate=!0}}}const It={id:"furnace-chimney",...k(U.x,U.y,U.z),radius:9,height:64,warmth:1},Ue=[["glassblowers-marble","Glassblower’s marble","furnace",-71.47,11.49,55.93,"#ffc444"],["sea-glass-shard","Sea-glass shard","beach",-42,Math.max(1.4,Le(-42,-78.7)?.height??0)+.26,78.7,"#79d3ce"],["amber-bottle","Amber bottle","furnace",-91,11.84,55.63,"#d89337"],["stained-glass-gull","Stained-glass gull","furnace",-76.1,11.54,57.1,"#df8ac3"],["threaded-bead","Threaded bead","cathedral",-36,24.23,19,"#fbca62"],["green-glass-bell","Green glass bell","greenhouses",28,19.23,37.8,"#83cca3"],["net-float","Net float","harbour",24,3.1,82.4,"#4db4ad"],["blue-cullet","Blue cullet","workshops",54,15.23,48.7,"#6f9bee"],["glass-lens","Glass lens","greenhouses",62,34.25,5.3,"#9fdedb"],["twisted-stirrer","Twisted stirrer","harbour",9,4.1,66,"#e9a461"]],De="CHARACTER0025",_=(n,t)=>k(n,24.06,t),Gt={individuals:[{id:De,archetype:"maintenance-worker",place:"furnace",position:k(-79.2,10,56.4),day:{position:k(-79.2,10,56.4),heading:Math.PI/2,activities:["work"]},night:{position:k(-79.2,10,56.4),heading:Math.PI/2,activities:["work"]},cover:{position:k(-79.2,10,56.4),heading:Math.PI/2,activities:["work"]},behavior:{reactions:{theft:"shoo",knocked:"chase"}}},{id:"CHARACTER0026",archetype:"vendor",place:"harbour",position:k(19.3,3.8,64.4),day:{position:k(20.4,3.8,62.4),heading:Math.PI,activities:["work"]},night:{position:k(23,3.8,61.2),heading:0,activities:["idle"]},behavior:{reactions:{close:"toss"}}},{id:"CHARACTER0072",archetype:"tourist",place:"cathedral",position:_(-19,28),route:[_(-19,28),_(-2,29),_(5,34),_(-23,36)],behavior:{movementSpeed:1.25}},{id:"CHARACTER0073",archetype:"courier",place:"cathedral",position:_(-5,35),route:[_(-5,35),_(-28,35),_(-29,25),_(-9,20),_(4,23)],behavior:{movementSpeed:1.5}},{id:"CHARACTER0074",archetype:"vendor",place:"cathedral",position:_(12,22.2),day:{position:_(12,22.2),heading:Math.PI,activities:["work","idle"]}},...Mt("harbour",101,[k(17.5,3.8,66.1),k(18.8,3.8,66.6),k(18.1,3.8,67.3)]),Be("glazier","cathedral",_(-15,32),"maintenance-worker"),Be("furnace-tender","furnace",k(-67,10,55),"deckhand",!0),{id:"CHARACTER0104",archetype:"cat",place:"furnace",position:k(-65,10,49)}]},Ut={places:[{id:"furnace",coast:[k(-98,10,61),k(-50,10,61),k(-50,10,27),k(-98,10,27)]},{id:"cathedral",coast:[k(-42,24,40),k(16,24,40),k(16,24,-8),k(-42,24,-8)]},{id:"greenhouses",coast:[k(16,19,39),k(40,19,39),k(74,34,7),k(74,34,-15)]}],landmarks:[{id:"chimney",position:k(U.x,U.y,U.z)}],actors:Gt,metadata:{thermals:[It]},interactions:[...We,...J,...me,{id:"cullet-hoist",kind:"ride",place:"furnace",position:k(L.x,L.low,L.z),mountHeight:1.05,color:"#b0693f",appearance:{work:"hoist",size:{x:1.6,y:1,z:1.6}},loop:!0,waitsForRider:!0,speed:5,route:[{position:k(L.x,L.low,L.z)},{position:k(L.x,L.low+2,L.z),speed:2},{position:k(L.x,L.high-3,L.z),speed:7},{position:k(L.x,L.high,L.z),speed:2.5,stop:"stack-top",wait:7},{position:k(L.x,L.low,L.z),speed:6,stop:"stack-foot",wait:1}]},oe("annealing-door","furnace",k(-67.5,10,53),"kiln","#ad4432","light"),oe("blowing-tools","furnace",k(-65,10,55),"pot","#4188ae"),oe("shift-bell","furnace",k(-79,10,54),"gong","#427482","ring"),oe("window-study","cathedral",_(-17,32),"easel","#f28260"),oe("enamel-brushes","cathedral",_(-13,32),"pot","#4061ae")],finds:Ue.map(([n,t,r,o,c,e,l])=>({id:n,nameKey:t,place:r,position:k(o,c,e),color:l,kind:"item",glint:!0,anchored:!0,...n==="glassblowers-marble"?{owner:De}:{},...n==="stained-glass-gull"?{souvenir:n,availableAfter:"light-gift"}:{tags:["trinket"]}})),rules:[{id:"light-gift",place:"furnace",steps:[{fact:"vitrail_lit"}]},...Ue.map(([n,t,r],o)=>({id:`find-${n}`,place:r,steps:o===0?[{fact:"grabbed",thing:n},{fact:"dropped",thing:n}]:[{fact:"grabbed",thing:n}],reward:{book:t}}))]};function Et(n,t){const{position:r,color:o,rayHeight:c}=n.attributes,e=[];for(let a=0;a<r.count;a+=9)o.getW(a+8)<.9||e.push({ax:r.getX(a)-.72*c.getX(a),ay:c.getX(a),bx:r.getX(a+1)-.72*c.getX(a+1),by:c.getX(a+1),cx:r.getX(a+8)-.72*c.getX(a+8),cy:c.getX(a+8),tint:new $(o.getX(a),o.getY(a),o.getZ(a))});const l=[16727324,16755213,579494,2645759,10887935,16718437].map(a=>new $(a));return(a,m,u)=>{if(u>=-9&&u<=11.6&&t.dark.value<.95){const w=(11.6-u)/20.6,d=(a+13-w*(-2+14*t.cast.value.x))/2.4;if(Math.abs(d)<1&&Math.abs(m-39.4+w*15.28)<1.8)return l[Math.floor((d+1)*3)]}if(u>14&&u<195&&Math.abs(t.cast.value.x)<.15){const w=(u-13.8)/180.2,d=(a+13+w*26)/(2.8+w*8);if(Math.abs(d)<1&&Math.abs(m-39.4+w*39.17)<3)return l[Math.floor((d+1)*3)]}if(m<23.8||m>39||u>40.5||u<-20||a<-42||a>16)return;const A=t.cast.value,x=t.seconds.value;if(u<12.5&&Math.abs(a+13)<11.99){const w=a+13+(m-24)*.84-A.x*10-.17*Math.sin(x*.38),d=u+(m-24)*.64-A.y*10-.09*Math.cos(x*.25),M=(w+.58*d)/4.3,F=(w-.8*d)/4.3;return l[O.euclideanModulo(3*Math.floor(M)+Math.floor(F)+ +(F-Math.floor(F)>=M-Math.floor(M)),6)]}if(u<14||t.dark.value>=1)return;const g=(u-13.89)/(1.73+A.y),y=a-g*(.72+A.x),X=g+m-24;for(let w=0;w<e.length;w++){const{ax:d,ay:M,bx:F,by:p,cx:v,cy:b,tint:R}=e[w],B=(y-d)*(p-M)-(X-M)*(F-d),s=(y-F)*(b-p)-(X-p)*(v-F),i=(y-v)*(M-b)-(X-b)*(d-v);if(B*s>=0&&s*i>=0&&B*i>=0)return R}}}function Yt(n,t){const r=new Y(-74,11.6,51),o=new Float32Array(j.length),c={solarShift:n.cast,time:n.seconds,dark:n.dark,advance:{value:o},finale:n.finale,skyStrip:{value:t},incident:{value:j.map((x,g)=>x.clone().sub(g?j[g-1]:r).normalize())}};function e(x){const g=[],y=[],X=[],w=[];function d(v,b,R,B,s){const i=new $(s);for(const f of[0,1,2,2,1,3])g.push(...R.toArray()),y.push(...B.toArray()),X.push(v,b,f&1,f>>1),w.push(...i.toArray())}if(x||d(H.length,0,r,j[0],16741397),H.forEach(({tint:v},b)=>{const R=j[b],B=j[b+1];x?d(b,4,R,B,v):(d(b,0,R,B,v),d(b,1,R,B,v),d(b,2,R,B,v),d(b,3,R,B,v),d(b,6,R,B,v),d(b,7,R,B,v))}),!x){const v=new Y(-39,.23,194);d(H.length,9,j[H.length],v,16777215),d(H.length,10,v,v,16777215);const b=new Y(-13,39.4,11.6);d(H.length,11,b,new Y(-15,24.12,-9),16777215)}if(x||d(H.length,5,j[H.length],r,16756007),!x)for(const{x:v,y:b,z:R}of ot){const B=new Y(v,b,R+.43);d(H.length,8,B,B,16751143)}const M=new ue;for(const[v,b,R]of[["position",g,3],["targetPoint",y,3],["flag",X,4],["tint",w,3]])M.setAttribute(v,new fe(b,R));M.computeBoundingSphere(),M.boundingSphere.radius+=56;const F=new xt({uniforms:c,side:Ve,transparent:!x,forceSinglePass:!0,blending:x?kt:Ze,depthWrite:x,vertexShader:`
        attribute vec3 targetPoint, tint;
        attribute vec4 flag;
        uniform vec2 solarShift;
        uniform vec3 incident[${j.length}];
        uniform float advance[${j.length}], time, finale, dark;
        varying vec3 dye, reflection;
        varying vec2 st;
        flat varying float kind, power, span, activeLamp;
        void main(){
          kind = flag.y;
          st = flag.zw*2.-1.;
          dye = tint;
          reflection = vec3(0.,0.,1.);
          vec3 d = targetPoint-position;
          float n = advance[int(flag.x)];
          float turn = max(0.,-n)*0.63;
          float c = cos(turn), s = sin(turn);
          mat2 rot = mat2(c,s,-s,c);
          activeLamp = step(-3.5,n)*(1.-step(0.,n));
          power = step(-3.5,n);
          vec3 p = position;
          span = length(d);
          if(kind>=9.){
            power = 1.-smoothstep(.055,.185,abs(solarShift.x));
            if(kind==11.){
              power = .74*(1.-dark)+.13*finale;
              d.x += solarShift.x*14.;
              p += d*flag.z;
            } else if(kind==9.) p += d*flag.z;
            else p.xz += vec2(st.x*14.-st.y*6.,st.y*43.);
          } else if(kind==4.){
            vec3 outgoing = normalize(d);
            outgoing.xz = rot * outgoing.xz;
            // The silvered discs bisect the two ray directions. The first
            // and third wheels are coloured filters square to the new ray.
            vec3 face = outgoing;
            if(flag.x==1. || flag.x>=3.) face = normalize(outgoing-incident[int(flag.x)]);
            vec3 right = normalize(cross(vec3(0.,1.,0.),face));
            vec3 up = cross(face,right);
            p += (right*st.x + up*st.y)*.96;
            vec3 normalWorld = normalize(mat3(modelMatrix)*(face+.09*(right*st.x+up*st.y)));
            vec3 sight = normalize((modelMatrix*vec4(p,1.)).xyz-cameraPosition);
            reflection = reflect(sight,normalWorld);
          } else if(kind==6.){
            vec2 along = normalize(rot*d.xz);
            p.xz += (along*st.y + vec2(-along.y,along.x)*st.x)*.84;
            p.y += 1.427;
          } else if(kind==7.){
            p.y += 1.5+flag.w*8.;
            power = activeLamp;
          } else if(kind==0.){
            d.xz = rot*d.xz;
            d *= mix(min(1.,8./span),1.,smoothstep(-.8,0.,n));
            p += d*flag.z;
          } else if(kind==2.){
            p.y -= 2.655;
            p.xz += st*4.;
          } else if(kind==3.){
            p.y += 1.62;
            power = activeLamp;
          } else if(kind==5.) power = finale*.56;
          else if(kind==8.){
            float delay = length(p.xz-vec2(-13.,13.))*.0075;
            power = smoothstep(0.,.15,finale-delay)*dark*.84;
          }
          vec4 mv = modelViewMatrix*vec4(p,1.);
          if(kind==0. || kind==9. || kind==11.){
            vec2 axis = (modelViewMatrix*vec4(d,0.)).xy;
            mv.xy += normalize(vec2(-axis.y,axis.x)+.00001)*st.y*(kind==9. ? 2.8+flag.z*8. : kind==11. ? 2.4 : .43);
          } else if(kind==7.){
            mv.x += st.x*(.34-.18*flag.w);
          } else if(kind<9. && kind!=4. && kind!=2. && kind!=6.){
            float radius = kind==3. ? 1.16+.2*sin(time*5.) : kind==5. ? 7.5 : kind==8. ? 2.85 : 2.64;
            mv.xy += st*radius;
          }
          gl_Position = projectionMatrix*mv;
        }`,fragmentShader:`
        uniform float time, dark;
        uniform sampler2D skyStrip;
        varying vec3 dye, reflection;
        varying vec2 st;
        flat varying float kind, power, span, activeLamp;
        void main(){
          float r=length(st);
          vec3 col=dye;
          if(kind==4.){
            if(r>1.) discard;
            float a=atan(st.y,st.x);
            float petal=cos(a*8.);
            float lead=1.-smoothstep(.955,.995,petal);
            vec3 ray = normalize(reflection);
            vec2 uvSky = .5+vec2(atan(ray.z,ray.x)*.159155,asin(clamp(ray.y,-1.,1.))*.31831);
            vec3 shine = texture2D(skyStrip,uvSky).rgb*(1.-.78*dark);
            col = mix(vec3(.033,.045,.086),dye*(.25+power*(.9+.38*petal))+shine*.83,lead);
            if(r>.91 || r<.19) col=vec3(.87,.46,.085);
          } else {
            if(power<.001) discard;
            if(kind>=9.){
              float u = kind!=10. ? st.y : st.x+.035*sin(91.*st.y+time);
              vec3 band = .5+.5*cos(vec3(0.,2.1,4.2)+5.*u);
              float edge = 1.-smoothstep(.55,1.,abs(u));
              float grain = .5+.5*sin(u*51.+sin(time+u*24.));
              float caustic = pow(.5+.5*cos(st.y*176.+sin(st.x*16.+time)+time*2.),5.);
              col = band*band*edge*(kind!=10. ? (.055+.11*grain) :
                (.21+caustic)*(1.-smoothstep(.18,1.,abs(st.y))));
            } else if(kind==6.){
              float arc = smoothstep(.59,.65,r)*(1.-smoothstep(.77,.82,r));
              float arrow = smoothstep(.77,.82,st.y-abs(st.x)*.76)*(1.-smoothstep(.87,.94,r));
              col = dye*(arc*.82+arrow*2.) + vec3(arrow);
            } else if(kind==7.){
              float streak = 1.-smoothstep(.0,.85,abs(st.x));
              float fleck = pow(max(0.,cos(st.y*19.-time*6.)),12.);
              col *= streak*streak*(.21+.35*fleck)*(1.-smoothstep(-1.,1.,st.y));
            } else if(kind==0.){
              float hot=exp(-abs(st.y)*17.);
              float pulse=pow(.5+.5*cos(st.x*span*.42-time*5.),9.);
              col=(dye*(.34*exp(-abs(st.y)*3.3)+hot*1.35)+hot*(.22+pulse*.78));
              col*=1.-activeLamp*smoothstep(-.45,1.,st.x);
            } else {
              float f=max(0.,1.-r);
              col*=f*f*f*(kind==2. ? .62 : kind==1. ? .44 : 1.18);
              if(kind==3. || kind==5.) col+=dye*pow(f,6.)*3.;
            }
            col*=power*(.54+.53*dark);
          }
          gl_FragColor=vec4(col,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),p=new Q(M,F);return p.name=x?"mirrors":"rays",p}const l=e(!0),a=e(!1);let m=-1,u=0;function A(x,g){const y=Math.max(0,x-u);m<0&&g===le&&(n.finale.value=1),u=x,m=m<0||g<m?g:Math.min(g,m+y*2.8);for(let X=0;X<H.length;X++)o[X]=m<be[X]?-5:Math.min(m-be[X+1],0);n.finale.value=g===le&&m===le?Math.min(1,n.finale.value+y*.7):0}return{wheels:l,rays:a,animate:A,release(){l.material.dispose(),a.material.dispose()}}}const _e=["near","mid","far"],pe=n=>`vitrail-town-${n}`,Lt=new $(16763784);function Me(n,t,r){const o=et(n,t)??(t>0&&r!=="far"?tt(n,t):void 0),c=Le(n,t);if(o&&o.height>(c?.height??0))return o;if(r!=="near")return c;const e=((n+39)/23)**2+((t+73)/10)**2;if(e>=1)return c;const l=.12+Math.sqrt(1-e)*1.28;return(c?.height??0)>=l?c:{id:"sea-glass-beach",height:l,normal:k(0,1,0),walkable:!0}}const Vt=(n,t)=>Me(n,t,"mid"),Zt=(n,t)=>Me(n,t,"far"),Dt=(n,t)=>Me(n,t,"near");function _t(n,t=Qe(n)){const r=n==="near",o=rt(),c=it(o,r),e=new ke,l=$e();e.add(l.ray);for(const{key:p,geometry:v}of t.meshes){const b=new Q(Re(v),c[p]);b.name=p,e.add(b)}const a=Yt(o,c.puddle.envMap);e.add(a.wheels,a.rays);const m=r?Xt(o):void 0,u=r?Tt(o):void 0;u&&e.add(u.mesh),m&&e.add(m);const A=r?ct(o):void 0;A&&e.add(A.mesh);for(const{name:p,geometry:v,matrices:b,colors:R,center:B,radius:s}of t.ornaments){const i=p==="glint"?c.glint:c.glintBottles,f=new Pe(Re(v),i,b.length/16);f.name=p,f.instanceMatrix=new Fe(b,16),f.instanceColor=new Fe(R,3),f.boundingSphere=new ie(new Y().fromArray(B),s),e.add(f)}const x=e.getObjectByName("projection");x instanceof Q&&(x.geometry.computeBoundingSphere(),x.geometry.boundingSphere.radius+=15);const g=Rt(r,n!=="far");e.add(g.group);const y=x instanceof Q?Et(x.geometry,o):void 0,X=e.getObjectByName("rose"),w=X.geometry.getAttribute("position"),d=w.array.slice();let M=0;const F=r?Bt(e):void 0;return{group:e,materials:c,shader:o,effects:{...g,smash(p){u?.smash(p)},hit(p){u?.hit(p)},gull(p,v,b,R,B){if(!y)return;u?.startle(p,v,b);const s=Math.abs(p+13)<11.6&&b>-19.7&&b<12.2&&v>25&&v<39;u?.watch(p,v,b,s);const i=g.carry(p,v,b,R,Ke(B,p,v+.25,b)??(s?y(p,v+.25,b):void 0));g.glow.follow(p,v,b,i??y(p,v+.25,b))},animate(p,v=14,b=0,R=!1,B=!1){const s=R?Math.min(1,M+Math.max(0,p-o.seconds.value)*.85):0;if(s!==M){M=s;for(let f=0;f<w.count;f++){const z=d[f*3+1]-42.48,h=d[f*3+2]-12.5,C=M*1.57;w.setY(f,42.48+z*Math.cos(C)+h*Math.sin(C)),w.setZ(f,12.5-z*Math.sin(C)+h*Math.cos(C))}w.needsUpdate=!0,X.geometry.computeBoundingSphere()}a.animate(p,b),u?.animate(p,B),c.projection.opacity=.97*ft(o,v,p);const i=o.dark.value;l.update(p,i),o.glow.value+=o.finale.value*.18,c.naveGlass.envMapIntensity=O.lerp(1.2,.25,i),c.windowlit.emissiveIntensity=O.lerp(.2,1.55+o.finale.value*1.7,i),c.molten.emissiveIntensity=O.lerp(1.45,3.25,i),c.hallLamp.color.copy(Lt).multiplyScalar(O.lerp(.32,2.3,i)),g.setDusk(i),g.animate(p,b),F?.(p)}},surfaces:qe(n,t),release(){e.traverse(p=>{(p instanceof Q||p instanceof he)&&p.geometry.dispose(),p instanceof Pe&&p.dispose(),p instanceof he&&p.material.dispose()}),lt(c),g.release(),A?.release(),a.release(),l.ray.material.dispose(),m?.material.dispose(),u?.mesh.material.dispose()}}}function qe(n,t){return{groundAt:n==="near"?Dt:n==="mid"?Vt:Zt,raycast:Ye,boxes:t.boxes}}const xe=new WeakMap,ye=new Map;function Ee(n,t){let r=xe.get(t);r||xe.set(t,r=new Map);let o=r.get(n);return o||r.set(n,o=dt("vitrail",{lod:n},t)),o}const ve=new WeakMap,qt=_e.map(pe),an={manifest:N,async loadContent({signal:n}){return n.throwIfAborted(),ve.set(n,{}),{...Ut,assetKeys:qt}},async buildChunk({key:n,lod:t,signal:r,state:o,lifetime:c}){if(r.throwIfAborted(),n!=="town")throw new Error(`Unknown Vitrail chunk: ${n}`);let e=ye.get(t);e||(e=qe(t,await Ee(t,r)),r.throwIfAborted(),ye.set(t,e));const l=ve.get(c??r);return{assetKeys:[pe(t)],models:[{assetKey:pe(t),position:k(0,0,0)}],surfaces:{...e,raycast:a=>Ye(a,(l?.state??o)?.roseOpen===!0)}}},async loadAssets(n,{signal:t}){t.throwIfAborted();const r=new Map,o=new Map;try{for(const c of n){const e=_e.find(m=>pe(m)===c);if(!e)throw new Error(`Unknown Vitrail asset: ${c}`);const l=await Ee(e,t);t.throwIfAborted(),xe.get(t)?.delete(e);const a=_t(e,l);ye.set(e,a.surfaces),r.set(e,a),o.set(c,a.group)}return o.set("vitrail-window",ve.get(t)),o.set("vitrail-effects",[...r.values()].map(c=>c.effects)),{handles:o,release:()=>{for(const c of r.values())c.release()}}}catch(c){for(const e of r.values())e.release();throw c}},activate(n){const{ticks:t,frames:r,assets:o,facts:c,state:e}=n,l=o.handles.get("vitrail-window");l&&(l.state=e);const a=o.handles.get("vitrail-effects"),m=Ct(n,w=>{if(a)for(const d of a)d.hit(w)},w=>{if(a)for(const d of a)d.smash(w)});let u=!1;function A(w){u||we(e)!==le||(u=!0,n.emitFact?.({type:"vitrail_lit",tick:w,data:{island:N.id}}))}const x=c.subscribe(({type:w,data:d,tick:M})=>{const F=d?.thing;w==="pecked"&&Je(e,F),w==="grabbed"&&F===N.id+":stained-glass-gull"&&(e.giftTaken=!0),A(M)}),g=N.origin,y=t.subscribe(({position:w,dt:d,tick:M})=>{if(A(M),!!a)for(const F of a)F.gull(w.x-g.x,w.y-g.y,g.z-w.z,d,we(e))}),X=r.subscribe(({seconds:w,hour:d})=>{for(const M of a??[])M.animate(w,d,we(e),e.roseOpen===!0,e.giftTaken===!0)});return()=>{x(),y(),X(),m()}}};export{_t as buildTown,an as island};
