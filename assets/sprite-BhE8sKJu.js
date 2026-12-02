import"./three-renderer-5QqEX8q-.js";import{v as a$,w as c$}from"./saves-fDXl2A7p.js";import{cO as r$,S as l$,cx as U,cQ as d$,cP as p$,V as X,ch as f$,bF as h$,cy as H}from"./three.core-DrcBrzbo.js";const D=100,G=320,q=240,$$=147,d="#252b37",Y="#fff0d4",K="#f9b540",Q$="#ffe8ac";function N(p,i,g=0){const b=document.createElement("canvas");b.width=G*2,b.height=q*2;const r=b.getContext("2d");r.scale(2,2),r.translate(G/2,$$),r.lineJoin="round",r.lineCap="round";const v=p*Math.PI/4,Q=Math.sin(v),m=Math.cos(v),L=Math.max(0,m),f=Math.max(0,-m),x=i==="float",y=i==="peck",S=x||y||i==="perch"||i.startsWith("step")||i==="sleep"||i==="call",$=x?3:-30,M=$-(y?-9:i==="sleep"?12:23),c=(y?47:i==="sleep"?8:26)*Q,s=-5*Q,h=18+Q*25,l=(o,t,e=d,n=2.4)=>{const a=new Path2D(o);r.fillStyle=t,r.fill(a),n&&(r.strokeStyle=e,r.lineWidth=n,r.stroke(a))},w=([o,t,e])=>[o*m+e*Q,$-t+(o*Q-e*m)*.35],F=o=>w(o).join(",");function W(o){const t=i==="up"?68:i==="down"?-40:i==="recover"?-14:i==="bank"?o*g>0?50:-27:i==="flare"?32:13,e=i==="dive"?60:i==="up"?105:i==="down"?111:137,n=i==="dive"?64:11,a=(R,j,Z)=>F([o*R,j,Z]),k=a(14,8+f*4,-11+f*5),V=a(e*.44,t*.54+12,6-n*.24),O=a(e*.72,t*.83,-5-n*.6),_=a(e,t,-34-n),z=a(e*.86,t*.92-7,-48-n*.92),t$=a(e*.58,t*.74-3,-28-n*.64),o$=a(e*.31,t*.34-5-f*12,-43-n*.32+f*10),e$=a(13,1-f*12,-28+f*6),A=a(e*.77,t*.85-8,-48-n*.87),J=`M ${k} Q ${V} ${O} Q ${a(e*.91,t*.97,-21-n*.83)} ${_}
      Q ${a(e*.99,t-8,-42-n)} ${z}
      Q ${a(e*.86,t*.89-12,-50-n*.9)} ${A}
      Q ${a(e*.72,t*.85-12,-45-n*.86)} ${o$}
      Q ${a(20,t*.07,-27)} ${e$} Z`;l(J,o>0?"#8f9dab":"#697b91"),l(`M ${O} Q ${a(e*.91,t*.97,-21-n*.83)} ${_}
      Q ${a(e*.99,t-8,-42-n)} ${z} L ${A} L ${t$} Z`,d,d,0),l(`M ${V} Q ${a(e*.57,t*.53+12,3-n*.5)} ${O}
      L ${a(e*.58,t*.67,-8-n*.54)} Q ${a(e*.34,t*.36+8,1-n*.23)} ${k} Z`,o>0?"#bec4be":"#9aa8ad",d,0),l(`M ${a(e*.87,t*.92-2,-30-n*.89)}
      L ${a(e*.947,t*.97-3,-34-n*.95)}
      L ${a(e*.912,t*.96-7,-40-n*.92)}
      L ${a(e*.865,t*.91-6,-36-n*.88)} Z`,Y,d,0),r.save(),r.clip(new Path2D(J));const n$=["#d8cfb6","#afb6b5","#929fa7","#78899b"];for(const[R,j]of n$.entries()){const Z=.22+.15*R,I=(B,s$,i$)=>a(B*e,t*B+s$,i$-n*B);l(`M ${I(Z-.09,12,7)} Q ${I(Z+.03,15,4)} ${I(Z+.15,3,-16)}
        Q ${I(Z+.23,-5,-42)} ${I(Z+.13,-9,-44)}
        Q ${I(Z+.01,-5,-28)} ${I(Z-.09,12,7)} Z`,j,d,0)}r.restore()}if(S||(W(m>=0?-1:1),W(m>=0?1:-1)),!x&&(S||i==="flare"))for(const o of[-1,1]){const t=s+o*(8+Math.abs(m)*4),e=i==="step-left"?o*7:i==="step-right"?-o*7:0,n=(i==="flare"?-9:0)-Math.max(e,0)*.45,a=t+e,k=a+6+8*Q;l(`M ${t-2.5},${$+12} L ${t+2.5},${$+12}
        L ${a+2},${n-6} Q ${k-3},${n-6} ${k+2},${n-4}
        Q ${k+4},${n-2} ${k},${n-2} L ${k-4},${n-2.5}
        Q ${k-1},${n+1} ${k-6},${n} L ${k-9},${n-1}
        Q ${k-10},${n+1} ${a-5},${n} Z`,K,d,1.65),l(`M ${a+1},${n-4} Q ${k-5},${n-3} ${k-4},${n-2.5}`,"#bc7140","#bc7140",.9)}const C=-62*Q;f||l(`M ${s-17},${$-6} Q ${C+4},${$-2} ${C-10*Math.abs(m)},${$+3}
      Q ${C-8},${$+11} ${C+9},${$+13} L ${s+5},${$+11} Z`,"#ddd2ca");const T=f?`M ${c-13},${M+7}
    Q ${c-18},${M-9} ${c-2},${M-13}
    Q ${c+16},${M-16} ${c+17},${M+4}
    Q ${s+23},${$-13} ${s+25},${$+2}
    Q ${s+19},${$+17} ${s-2},${$+18}
    Q ${s-26},${$+14} ${s-27},${$+4}
    Q ${s-32},${$-8} ${c-13},${M+7} Z`:`M ${s-h},${$+2}
    Q ${s-h*.89},${$-18} ${s-8},${$-19}
    Q ${c-13},${M-16} ${c+5},${M-12}
    Q ${c+18},${M-9} ${c+15},${M+9}
    Q ${s+h+5},${$+9} ${s+h*.41},${$+19}
    Q ${s-11},${$+24} ${s-h},${$+2} Z`;l(T,Y),r.save(),r.clip(new Path2D(T)),l(`M ${s-h-6},${$-2} Q ${s-13},${$+18} ${s+h+7},${$+9}
    L ${s+h+7},${$+30} L ${s-h-6},${$+30} Z`,"#c3bcc2",d,0),l(`M ${s-h+5},${$-1} Q ${s},${$+19} ${s+h-2},${$+8}
    Q ${s+5},${$+27} ${s-h+5},${$-1} Z`,"#e8d2bb",d,0);for(let o=0;o<29;o++){const t=Math.sin(o*2.39),e=s-h+9+o%15*h/9,n=$-8+(o<15?0:12)+t*3.6;r.strokeStyle=o%4?"#fff9e2b3":"#d5b8a268",r.lineWidth=.65+Math.abs(t),r.beginPath(),r.moveTo(e,n),r.quadraticCurveTo(e+4,n+1,e+7+t*3,n+2),r.stroke()}if(r.restore(),f){const o=s-10*Q,t=-43*Q,e=$+15+f*9,n=12+f*9;l(`M ${o-13},${$-1}
      Q ${t-n+3},${e-14} ${t-n},${e-4}
      Q ${t-n+3},${e+2} ${t-8},${e-1}
      Q ${t-3},${e+4} ${t+3},${e}
      Q ${t+10},${e+3} ${t+12},${e-2}
      Q ${t+n-1},${e} ${t+n},${e-5}
      L ${o+12},${$-1} Z`,"#e7d8c2",d,2);const a=S?24:28+f*11;l(`M ${o-a},${$-10}
      Q ${o-18},${$-15} ${o-5},${$-16}
      Q ${o+13},${$-16} ${o+a},${$-10}
      Q ${o+24},${$-5} ${o+17},${$+3}
      Q ${t+11},${e-6} ${t+1},${e-8}
      Q ${o-12},${$+12} ${o-20},${$+3} Z`,"#8392a4",d,0),l(`M ${o-a+5},${$-10} Q ${o-10},${$-17} ${o+6},${$-12}
      Q ${o+18},${$-11} ${o+a-4},${$-9}
      Q ${o+17},${$-4} ${o+8},${$-3}
      Q ${o-8},${$-8} ${o-a+5},${$-10} Z`,"#aab5b5",d,0)}else if(S){const o=s+10*Q,t=s-h*.8;l(`M ${o+10},${$-10} Q ${o+17},${$+2} ${o},${$+9}
      Q ${t+3},${$+13} ${t-5},${$+6}
      Q ${t+3},${$-12} ${o+10},${$-10} Z`,"#909fac"),l(`M ${t+9},${$-1} Q ${t+21},${$+4} ${t+23},${$+9}
      Q ${t+2},${$+12} ${t-5},${$+6} Z`,d,d,0),l(`M ${t+1},${$+4} l 8,1 -3,3 -6,-1 Z`,Y,d,0)}else{const o=s-13*Q,t=s-h-8;r.save(),r.clip(new Path2D(T)),l(`M ${t},${$-16} Q ${o-7},${$-20} ${o+9},${$-8}
      Q ${o+5},${$-3} ${o-5},${$-2}
      Q ${o-10},${$+7} ${t},${$+8} Z`,"#919fac",d,0),l(`M ${t},${$-19} Q ${o-3},${$-17} ${o+4},${$-9}
      Q ${o-13},${$-14} ${t},${$-6} Z`,"#bec3bf",d,0),r.restore()}if(!f){const o=c+Q*14,t=o+Q*29,e=M+3+9*L,n=i==="call"?9:0;l(`M ${o-5},${e-1} L ${t+1},${e+1}
      Q ${t-2},${e+6+n} ${o-5},${e+5} Z`,"#cd6832",d,1.6),l(`M ${o-6},${e-5} Q ${o+6},${e-9} ${t-2},${e-4}
      Q ${t+5},${e-2} ${t+3},${e+4}
      Q ${t+1},${e+4} ${t},${e+1} Q ${o+5},${e+2} ${o-6},${e+1} Z`,K,d,1.8),l(`M ${o-3},${e-4} Q ${o+5},${e-7} ${t+2},${e-3}
      L ${t+2},${e-2} Z`,Q$,d,0)}const P=L>.9?[-1,1]:[1];if(!f)for(const o of P){const t=c+o*(3+L*6),e=M-4+L*3;i==="sleep"?l(`M ${t-4},${e} q 4,4 8,0 q -4,7 -8,0 Z`,d,d,0):(l(`M ${t-4},${e} a 4,4 0 1 0 8,0 a 4,4 0 1 0 -8,0 Z`,"#d97c39",d,0),l(`M ${t-3},${e} a 3,3 0 1 0 6,0 a 3,3 0 1 0 -6,0 Z`,d,d,0),l(`M ${t},${e-2} l 2,0 0,2 -2,0 Z`,Y,d,0))}const E=new r$(b);return E.colorSpace=l$,E}function u$(p){if(p.mode==="float")return"float";if(p.mode==="ground"){const i=p.action;if(i?.name==="sleep")return"sleep";if(i&&(i.name==="peck"||i.name==="eat")&&Math.sin(Math.PI*i.phase)*(i.weight??1)>.35)return"peck";if(p.beakOpen>.25)return"call";if(p.gait&&p.gait.weight>.25){const g=Math.floor(H.euclideanModulo(p.gait.phase,1)*4);return["step-left","perch","step-right","perch"][g]}return"perch"}if(p.mode==="plunge"||p.diveTuck>.55||p.wingFold>.65)return"dive";if(p.flare>.5||p.footState==="reaching")return"flare";if(p.flapPhase!==null){const i=Math.floor(H.clamp(p.flapPhase,0,.999)*8);return["glide","up","up","glide","down","down","recover","glide"][i]}return Math.abs(p.bank)>.23?"bank":"glide"}const m$={id:"sprite",name:"Sprite",method:"Eight-facing painted cel billboard",scaleAgainstHero:1,async create(){const p=new U;p.name="Sprite Gull";const i=new U,g=new d$({alphaTest:.1,toneMapped:!1}),b=new p$(g);b.center.set(.5,1-$$/q),b.scale.set(G/D,q/D,1),b.frustumCulled=!1,i.rotation.x=Math.PI/2,p.add(b,i);const r=new Map,v=new X,Q=new X,m=new f$,L=new h$;let f="perch",x=0,y=0,S=0,$=0;b.onBeforeRender=(u,c,s)=>{p.getWorldQuaternion(m).invert(),"isOrthographicCamera"in s?v.setFromMatrixColumn(s.matrixWorld,2):(v.setFromMatrixPosition(s.matrixWorld),Q.setFromMatrixPosition(p.matrixWorld),v.sub(Q));const h=v.applyQuaternion(m),l=Math.atan2(h.x,h.z)-S,w=H.euclideanModulo(Math.round(l/(Math.PI/4)),8),F=Math.min(w,8-w),W=w<4&&w>0,C=f==="bank"?Math.sign(x)*(W?-1:1):0,T=`${F}/${f}/${C}`;let P=r.get(T);if(P)r.delete(T);else if(P=N(F,f,C),r.size>=24){const E=r.keys().next().value;r.get(E).dispose(),r.delete(E)}r.set(T,P),P.repeat.x=W?-1:1,P.offset.x=W?1:0,g.map=P,g.rotation=-Math.sin(l)*y+Math.cos(l)*x+$};const M=N(0,f);return g.map=M,r.set("0/perch/0",M),{object:p,carrySocket:i,pose(u){const c=u.idle;f=c?.kind==="call"?"call":c?.kind==="wing"||c?.kind==="settle"?"up":u$(u),x=u.bank,y=u.pitch;const s=c?a$(c):0;S=c?.kind==="look"?c.direction*s*1.24:c?.kind==="call"?Math.PI*.58*s:0,$=c?.kind==="shake"||c?.kind==="shake-off"?c$(c)*1.12:c?.kind==="down"?s*.85:c?.kind==="preen"?s*.64:c?.kind==="call"?s*.36:c?.kind==="tail"?c.direction*s*.55:c?.kind==="wing"?c.direction*s*.34:0;const h=u.action?.name==="hop"?Math.sin(Math.PI*u.action.phase)*(u.action.weight??1)*.11:0;b.position.y=h+(u.mode==="float"?Math.sin(u.time*2.4)*.012:0)+(c?.kind==="call"?s*.16:0),b.position.x=c&&["look","down","preen"].includes(c.kind)?c.direction*s*.18:0;const l=1+(c?.kind==="settle"?s*.2:0);b.scale.set(G/D*l,q/D*l,1);const w=f==="peck";i.position.set(0,w?.12:u.mode==="float"?.18:.48,w?.69:.62),u.mode!=="ground"&&u.mode!=="float"&&(L.set(-y,0,x),i.position.y-=.29,i.position.applyEuler(L),i.position.y+=.29),i.position.y+=b.position.y,i.rotation.x=Math.PI/2-y},dispose(){i.clear(),p.removeFromParent(),r.forEach(u=>u.dispose()),g.dispose()}}}};export{m$ as gull,u$ as selectCel};
