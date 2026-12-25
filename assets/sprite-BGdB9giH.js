import{s as a$}from"./anchors-Ba7Yd1V_.js";import"./three-renderer-GK5FH2EO.js";import{at as r$,au as c$}from"./session-DzEKQJAk.js";import{d2 as l$,S as d$,cd as V,d9 as p$,cs as f$,a as X,ck as h$,bJ as u$,ce as H}from"./three.core-VjKQJyhA.js";import"./saves-DuCUzf1W.js";import"./settings-mxqxUuzx.js";import"./index-DIgs5FLA.js";import"./table-DhtxEXcS.js";import"./credits-page-CVX-awU3.js";import"./modules-CEKRk1fr.js";const D=100,G=320,q=240,$$=147,p="#252b37",Y="#fff0d4",K="#f9b540",Q$="#ffe8ac";function N(d,i,g=0){const m=document.createElement("canvas");m.width=G*2,m.height=q*2;const c=m.getContext("2d");c.scale(2,2),c.translate(G/2,$$),c.lineJoin="round",c.lineCap="round";const v=d*Math.PI/4,u=Math.sin(v),k=Math.cos(v),L=Math.max(0,k),f=Math.max(0,-k),x=i==="float",y=i==="peck",S=x||y||i==="perch"||i.startsWith("step")||i==="sleep"||i==="call",$=x?3:-30,M=$-(y?-9:i==="sleep"?12:23),r=(y?47:i==="sleep"?8:26)*u,s=-5*u,h=18+u*25,l=(o,t,e=p,n=2.4)=>{const a=new Path2D(o);c.fillStyle=t,c.fill(a),n&&(c.strokeStyle=e,c.lineWidth=n,c.stroke(a))},w=([o,t,e])=>[o*k+e*u,$-t+(o*u-e*k)*.35],F=o=>w(o).join(",");function W(o){const t=i==="up"?68:i==="down"?-40:i==="recover"?-14:i==="bank"?o*g>0?50:-27:i==="flare"?32:13,e=i==="dive"?60:i==="up"?105:i==="down"?111:137,n=i==="dive"?64:11,a=(j,A,Z)=>F([o*j,A,Z]),b=a(14,8+f*4,-11+f*5),J=a(e*.44,t*.54+12,6-n*.24),R=a(e*.72,t*.83,-5-n*.6),O=a(e,t,-34-n),_=a(e*.86,t*.92-7,-48-n*.92),t$=a(e*.58,t*.74-3,-28-n*.64),o$=a(e*.31,t*.34-5-f*12,-43-n*.32+f*10),e$=a(13,1-f*12,-28+f*6),z=a(e*.77,t*.85-8,-48-n*.87),U=`M ${b} Q ${J} ${R} Q ${a(e*.91,t*.97,-21-n*.83)} ${O}
      Q ${a(e*.99,t-8,-42-n)} ${_}
      Q ${a(e*.86,t*.89-12,-50-n*.9)} ${z}
      Q ${a(e*.72,t*.85-12,-45-n*.86)} ${o$}
      Q ${a(20,t*.07,-27)} ${e$} Z`;l(U,o>0?"#8f9dab":"#697b91"),l(`M ${R} Q ${a(e*.91,t*.97,-21-n*.83)} ${O}
      Q ${a(e*.99,t-8,-42-n)} ${_} L ${z} L ${t$} Z`,p,p,0),l(`M ${J} Q ${a(e*.57,t*.53+12,3-n*.5)} ${R}
      L ${a(e*.58,t*.67,-8-n*.54)} Q ${a(e*.34,t*.36+8,1-n*.23)} ${b} Z`,o>0?"#bec4be":"#9aa8ad",p,0),l(`M ${a(e*.87,t*.92-2,-30-n*.89)}
      L ${a(e*.947,t*.97-3,-34-n*.95)}
      L ${a(e*.912,t*.96-7,-40-n*.92)}
      L ${a(e*.865,t*.91-6,-36-n*.88)} Z`,Y,p,0),c.save(),c.clip(new Path2D(U));const n$=["#d8cfb6","#afb6b5","#929fa7","#78899b"];for(const[j,A]of n$.entries()){const Z=.22+.15*j,I=(B,s$,i$)=>a(B*e,t*B+s$,i$-n*B);l(`M ${I(Z-.09,12,7)} Q ${I(Z+.03,15,4)} ${I(Z+.15,3,-16)}
        Q ${I(Z+.23,-5,-42)} ${I(Z+.13,-9,-44)}
        Q ${I(Z+.01,-5,-28)} ${I(Z-.09,12,7)} Z`,A,p,0)}c.restore()}if(S||(W(k>=0?-1:1),W(k>=0?1:-1)),!x&&(S||i==="flare"))for(const o of[-1,1]){const t=s+o*(8+Math.abs(k)*4),e=i==="step-left"?o*7:i==="step-right"?-o*7:0,n=(i==="flare"?-9:0)-Math.max(e,0)*.45,a=t+e,b=a+6+8*u;l(`M ${t-2.5},${$+12} L ${t+2.5},${$+12}
        L ${a+2},${n-6} Q ${b-3},${n-6} ${b+2},${n-4}
        Q ${b+4},${n-2} ${b},${n-2} L ${b-4},${n-2.5}
        Q ${b-1},${n+1} ${b-6},${n} L ${b-9},${n-1}
        Q ${b-10},${n+1} ${a-5},${n} Z`,K,p,1.65),l(`M ${a+1},${n-4} Q ${b-5},${n-3} ${b-4},${n-2.5}`,"#bc7140","#bc7140",.9)}const C=-62*u;f||l(`M ${s-17},${$-6} Q ${C+4},${$-2} ${C-10*Math.abs(k)},${$+3}
      Q ${C-8},${$+11} ${C+9},${$+13} L ${s+5},${$+11} Z`,"#ddd2ca");const T=f?`M ${r-13},${M+7}
    Q ${r-18},${M-9} ${r-2},${M-13}
    Q ${r+16},${M-16} ${r+17},${M+4}
    Q ${s+23},${$-13} ${s+25},${$+2}
    Q ${s+19},${$+17} ${s-2},${$+18}
    Q ${s-26},${$+14} ${s-27},${$+4}
    Q ${s-32},${$-8} ${r-13},${M+7} Z`:`M ${s-h},${$+2}
    Q ${s-h*.89},${$-18} ${s-8},${$-19}
    Q ${r-13},${M-16} ${r+5},${M-12}
    Q ${r+18},${M-9} ${r+15},${M+9}
    Q ${s+h+5},${$+9} ${s+h*.41},${$+19}
    Q ${s-11},${$+24} ${s-h},${$+2} Z`;l(T,Y),c.save(),c.clip(new Path2D(T)),l(`M ${s-h-6},${$-2} Q ${s-13},${$+18} ${s+h+7},${$+9}
    L ${s+h+7},${$+30} L ${s-h-6},${$+30} Z`,"#c3bcc2",p,0),l(`M ${s-h+5},${$-1} Q ${s},${$+19} ${s+h-2},${$+8}
    Q ${s+5},${$+27} ${s-h+5},${$-1} Z`,"#e8d2bb",p,0);for(let o=0;o<29;o++){const t=Math.sin(o*2.39),e=s-h+9+o%15*h/9,n=$-8+(o<15?0:12)+t*3.6;c.strokeStyle=o%4?"#fff9e2b3":"#d5b8a268",c.lineWidth=.65+Math.abs(t),c.beginPath(),c.moveTo(e,n),c.quadraticCurveTo(e+4,n+1,e+7+t*3,n+2),c.stroke()}if(c.restore(),f){const o=s-10*u,t=-43*u,e=$+15+f*9,n=12+f*9;l(`M ${o-13},${$-1}
      Q ${t-n+3},${e-14} ${t-n},${e-4}
      Q ${t-n+3},${e+2} ${t-8},${e-1}
      Q ${t-3},${e+4} ${t+3},${e}
      Q ${t+10},${e+3} ${t+12},${e-2}
      Q ${t+n-1},${e} ${t+n},${e-5}
      L ${o+12},${$-1} Z`,"#e7d8c2",p,2);const a=S?24:28+f*11;l(`M ${o-a},${$-10}
      Q ${o-18},${$-15} ${o-5},${$-16}
      Q ${o+13},${$-16} ${o+a},${$-10}
      Q ${o+24},${$-5} ${o+17},${$+3}
      Q ${t+11},${e-6} ${t+1},${e-8}
      Q ${o-12},${$+12} ${o-20},${$+3} Z`,"#8392a4",p,0),l(`M ${o-a+5},${$-10} Q ${o-10},${$-17} ${o+6},${$-12}
      Q ${o+18},${$-11} ${o+a-4},${$-9}
      Q ${o+17},${$-4} ${o+8},${$-3}
      Q ${o-8},${$-8} ${o-a+5},${$-10} Z`,"#aab5b5",p,0)}else if(S){const o=s+10*u,t=s-h*.8;l(`M ${o+10},${$-10} Q ${o+17},${$+2} ${o},${$+9}
      Q ${t+3},${$+13} ${t-5},${$+6}
      Q ${t+3},${$-12} ${o+10},${$-10} Z`,"#909fac"),l(`M ${t+9},${$-1} Q ${t+21},${$+4} ${t+23},${$+9}
      Q ${t+2},${$+12} ${t-5},${$+6} Z`,p,p,0),l(`M ${t+1},${$+4} l 8,1 -3,3 -6,-1 Z`,Y,p,0)}else{const o=s-13*u,t=s-h-8;c.save(),c.clip(new Path2D(T)),l(`M ${t},${$-16} Q ${o-7},${$-20} ${o+9},${$-8}
      Q ${o+5},${$-3} ${o-5},${$-2}
      Q ${o-10},${$+7} ${t},${$+8} Z`,"#919fac",p,0),l(`M ${t},${$-19} Q ${o-3},${$-17} ${o+4},${$-9}
      Q ${o-13},${$-14} ${t},${$-6} Z`,"#bec3bf",p,0),c.restore()}if(!f){const o=r+u*14,t=o+u*29,e=M+3+9*L,n=i==="call"?9:0;l(`M ${o-5},${e-1} L ${t+1},${e+1}
      Q ${t-2},${e+6+n} ${o-5},${e+5} Z`,"#cd6832",p,1.6),l(`M ${o-6},${e-5} Q ${o+6},${e-9} ${t-2},${e-4}
      Q ${t+5},${e-2} ${t+3},${e+4}
      Q ${t+1},${e+4} ${t},${e+1} Q ${o+5},${e+2} ${o-6},${e+1} Z`,K,p,1.8),l(`M ${o-3},${e-4} Q ${o+5},${e-7} ${t+2},${e-3}
      L ${t+2},${e-2} Z`,Q$,p,0)}const P=L>.9?[-1,1]:[1];if(!f)for(const o of P){const t=r+o*(3+L*6),e=M-4+L*3;i==="sleep"?l(`M ${t-4},${e} q 4,4 8,0 q -4,7 -8,0 Z`,p,p,0):(l(`M ${t-4},${e} a 4,4 0 1 0 8,0 a 4,4 0 1 0 -8,0 Z`,"#d97c39",p,0),l(`M ${t-3},${e} a 3,3 0 1 0 6,0 a 3,3 0 1 0 -6,0 Z`,p,p,0),l(`M ${t},${e-2} l 2,0 0,2 -2,0 Z`,Y,p,0))}const E=new l$(m);return E.colorSpace=d$,E}function M$(d){if(d.mode==="float"&&!d.underwater)return"float";if(d.mode==="float"&&d.underwater)return"glide";if(d.mode==="ground"){const i=d.action;if(i?.name==="sleep")return"sleep";if(i&&(i.name==="peck"||i.name==="eat")&&Math.sin(Math.PI*i.phase)*(i.weight??1)>.35)return"peck";if(d.beakOpen>.25)return"call";if(d.gait&&d.gait.weight>.25){const g=Math.floor(H.euclideanModulo(d.gait.phase,1)*4);return["step-left","perch","step-right","perch"][g]}return"perch"}if(d.mode==="plunge"||d.diveTuck>.55||d.wingFold>.65)return"dive";if(d.flare>.5||d.footState==="reaching")return"flare";if(d.flapPhase!==null){const i=Math.floor(H.clamp(d.flapPhase,0,.999)*8);return["glide","up","up","glide","down","down","recover","glide"][i]}return Math.abs(d.bank)>.23?"bank":"glide"}const L$={id:"sprite",name:"Sprite",method:"Eight-facing painted cel billboard",scaleAgainstHero:1,async create(){const d=new V;d.name="Sprite Gull";const i=new V,g=new p$({alphaTest:.1,toneMapped:!1}),m=new f$(g);m.center.set(.5,1-$$/q),m.scale.set(G/D,q/D,1),m.frustumCulled=!1,i.rotation.x=Math.PI/2,d.add(m,i);const c=new Map,v=new X,u=new X,k=new h$,L=new u$;let f="perch",x=0,y=0,S=0,$=0;m.onBeforeRender=(Q,r,s)=>{d.getWorldQuaternion(k).invert(),"isOrthographicCamera"in s?v.setFromMatrixColumn(s.matrixWorld,2):(v.setFromMatrixPosition(s.matrixWorld),u.setFromMatrixPosition(d.matrixWorld),v.sub(u));const h=v.applyQuaternion(k),l=Math.atan2(h.x,h.z)-S,w=H.euclideanModulo(Math.round(l/(Math.PI/4)),8),F=Math.min(w,8-w),W=w<4&&w>0,C=f==="bank"?Math.sign(x)*(W?-1:1):0,T=`${F}/${f}/${C}`;let P=c.get(T);if(P)c.delete(T);else if(P=N(F,f,C),c.size>=24){const E=c.keys().next().value;c.get(E).dispose(),c.delete(E)}c.set(T,P),P.repeat.x=W?-1:1,P.offset.x=W?1:0,g.map=P,g.rotation=-Math.sin(l)*y+Math.cos(l)*x+$};const M=N(0,f);return g.map=M,c.set("0/perch/0",M),{object:d,carrySocket:i,sockets:a$(d),pose(Q){const r=Q.idle;f=r?.kind==="call"?"call":r?.kind==="wing"||r?.kind==="settle"?"up":M$(Q),x=Q.bank,y=Q.pitch;const s=r?r$(r):0;S=r?.kind==="look"?r.direction*s*1.24:r?.kind==="call"?Math.PI*.58*s:0,$=r?.kind==="shake"||r?.kind==="shake-off"?c$(r)*1.12:r?.kind==="down"?s*.85:r?.kind==="preen"?s*.64:r?.kind==="call"?s*.36:r?.kind==="tail"?r.direction*s*.55:r?.kind==="wing"?r.direction*s*.34:0;const h=Q.action?.name==="hop"?Math.sin(Math.PI*Q.action.phase)*(Q.action.weight??1)*.11:0;m.position.y=h+(Q.mode==="float"?Math.sin(Q.time*2.4)*.012:0)+(r?.kind==="call"?s*.16:0),m.position.x=r&&["look","down","preen"].includes(r.kind)?r.direction*s*.18:0;const l=1+(r?.kind==="settle"?s*.2:0);m.scale.set(G/D*l,q/D*l,1);const w=f==="peck";i.position.set(0,w?.12:Q.mode==="float"?.18:.48,w?.69:.62),Q.mode!=="ground"&&Q.mode!=="float"&&(L.set(-y,0,x),i.position.y-=.29,i.position.applyEuler(L),i.position.y+=.29),i.position.y+=m.position.y,i.rotation.x=Math.PI/2-y},dispose(){i.clear(),d.removeFromParent(),c.forEach(Q=>Q.dispose()),g.dispose()}}}};export{L$ as gull,M$ as selectCel};
