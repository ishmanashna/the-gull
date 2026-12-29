import"./three-renderer-Tr0YbR2y.js";import{d9 as z,S as $$}from"./three.core-CYXtygng.js";const a$=100,I=320,t$=240,o$=147,r="#252b37",x="#fff0d4",J="#f9b540",s$="#ffe8ac";function r$(R,i,X=0){const L=document.createElement("canvas");L.width=I*2,L.height=t$*2;const Q=L.getContext("2d");Q.scale(2,2),Q.translate(I/2,o$),Q.lineJoin="round",Q.lineCap="round";const T=R*Math.PI/4,M=Math.sin(T),Z=Math.cos(T),w=Math.max(0,Z),d=Math.max(0,-Z),g=i==="float",k=i==="peck",v=g||k||i==="perch"||i.startsWith("step")||i==="sleep"||i==="call",$=g?3:-30,p=$-(k?-9:i==="sleep"?12:23),b=(k?47:i==="sleep"?8:26)*M,c=-5*M,f=18+M*25,a=(o,t,s=r,n=2.4)=>{const e=new Path2D(o);Q.fillStyle=t,Q.fill(e),n&&(Q.strokeStyle=s,Q.lineWidth=n,Q.stroke(e))},A=([o,t,s])=>[o*Z+s*M,$-t+(o*M-s*Z)*.35],F=o=>A(o).join(",");function Y(o){const t=i==="up"?68:i==="down"?-40:i==="recover"?-14:i==="bank"?o*X>0?50:-27:i==="flare"?32:13,s=i==="dive"?60:i==="up"?105:i==="down"?111:137,n=i==="dive"?64:11,e=(S,C,l)=>F([o*S,C,l]),h=e(14,8+d*4,-11+d*5),W=e(s*.44,t*.54+12,6-n*.24),P=e(s*.72,t*.83,-5-n*.6),E=e(s,t,-34-n),j=e(s*.86,t*.92-7,-48-n*.92),K=e(s*.58,t*.74-3,-28-n*.64),N=e(s*.31,t*.34-5-d*12,-43-n*.32+d*10),O=e(13,1-d*12,-28+d*6),B=e(s*.77,t*.85-8,-48-n*.87),G=`M ${h} Q ${W} ${P} Q ${e(s*.91,t*.97,-21-n*.83)} ${E}
      Q ${e(s*.99,t-8,-42-n)} ${j}
      Q ${e(s*.86,t*.89-12,-50-n*.9)} ${B}
      Q ${e(s*.72,t*.85-12,-45-n*.86)} ${N}
      Q ${e(20,t*.07,-27)} ${O} Z`;a(G,o>0?"#8f9dab":"#697b91"),a(`M ${P} Q ${e(s*.91,t*.97,-21-n*.83)} ${E}
      Q ${e(s*.99,t-8,-42-n)} ${j} L ${B} L ${K} Z`,r,r,0),a(`M ${W} Q ${e(s*.57,t*.53+12,3-n*.5)} ${P}
      L ${e(s*.58,t*.67,-8-n*.54)} Q ${e(s*.34,t*.36+8,1-n*.23)} ${h} Z`,o>0?"#bec4be":"#9aa8ad",r,0),a(`M ${e(s*.87,t*.92-2,-30-n*.89)}
      L ${e(s*.947,t*.97-3,-34-n*.95)}
      L ${e(s*.912,t*.96-7,-40-n*.92)}
      L ${e(s*.865,t*.91-6,-36-n*.88)} Z`,x,r,0),Q.save(),Q.clip(new Path2D(G));const U=["#d8cfb6","#afb6b5","#929fa7","#78899b"];for(const[S,C]of U.entries()){const l=.22+.15*S,u=(D,V,_)=>e(D*s,t*D+V,_-n*D);a(`M ${u(l-.09,12,7)} Q ${u(l+.03,15,4)} ${u(l+.15,3,-16)}
        Q ${u(l+.23,-5,-42)} ${u(l+.13,-9,-44)}
        Q ${u(l+.01,-5,-28)} ${u(l-.09,12,7)} Z`,C,r,0)}Q.restore()}if(v||(Y(Z>=0?-1:1),Y(Z>=0?1:-1)),!g&&(v||i==="flare"))for(const o of[-1,1]){const t=c+o*(8+Math.abs(Z)*4),s=i==="step-left"?o*7:i==="step-right"?-o*7:0,n=(i==="flare"?-9:0)-Math.max(s,0)*.45,e=t+s,h=e+6+8*M;a(`M ${t-2.5},${$+12} L ${t+2.5},${$+12}
        L ${e+2},${n-6} Q ${h-3},${n-6} ${h+2},${n-4}
        Q ${h+4},${n-2} ${h},${n-2} L ${h-4},${n-2.5}
        Q ${h-1},${n+1} ${h-6},${n} L ${h-9},${n-1}
        Q ${h-10},${n+1} ${e-5},${n} Z`,J,r,1.65),a(`M ${e+1},${n-4} Q ${h-5},${n-3} ${h-4},${n-2.5}`,"#bc7140","#bc7140",.9)}const m=-62*M;d||a(`M ${c-17},${$-6} Q ${m+4},${$-2} ${m-10*Math.abs(Z)},${$+3}
      Q ${m-8},${$+11} ${m+9},${$+13} L ${c+5},${$+11} Z`,"#ddd2ca");const y=d?`M ${b-13},${p+7}
    Q ${b-18},${p-9} ${b-2},${p-13}
    Q ${b+16},${p-16} ${b+17},${p+4}
    Q ${c+23},${$-13} ${c+25},${$+2}
    Q ${c+19},${$+17} ${c-2},${$+18}
    Q ${c-26},${$+14} ${c-27},${$+4}
    Q ${c-32},${$-8} ${b-13},${p+7} Z`:`M ${c-f},${$+2}
    Q ${c-f*.89},${$-18} ${c-8},${$-19}
    Q ${b-13},${p-16} ${b+5},${p-12}
    Q ${b+18},${p-9} ${b+15},${p+9}
    Q ${c+f+5},${$+9} ${c+f*.41},${$+19}
    Q ${c-11},${$+24} ${c-f},${$+2} Z`;a(y,x),Q.save(),Q.clip(new Path2D(y)),a(`M ${c-f-6},${$-2} Q ${c-13},${$+18} ${c+f+7},${$+9}
    L ${c+f+7},${$+30} L ${c-f-6},${$+30} Z`,"#c3bcc2",r,0),a(`M ${c-f+5},${$-1} Q ${c},${$+19} ${c+f-2},${$+8}
    Q ${c+5},${$+27} ${c-f+5},${$-1} Z`,"#e8d2bb",r,0);for(let o=0;o<29;o++){const t=Math.sin(o*2.39),s=c-f+9+o%15*f/9,n=$-8+(o<15?0:12)+t*3.6;Q.strokeStyle=o%4?"#fff9e2b3":"#d5b8a268",Q.lineWidth=.65+Math.abs(t),Q.beginPath(),Q.moveTo(s,n),Q.quadraticCurveTo(s+4,n+1,s+7+t*3,n+2),Q.stroke()}if(Q.restore(),d){const o=c-10*M,t=-43*M,s=$+15+d*9,n=12+d*9;a(`M ${o-13},${$-1}
      Q ${t-n+3},${s-14} ${t-n},${s-4}
      Q ${t-n+3},${s+2} ${t-8},${s-1}
      Q ${t-3},${s+4} ${t+3},${s}
      Q ${t+10},${s+3} ${t+12},${s-2}
      Q ${t+n-1},${s} ${t+n},${s-5}
      L ${o+12},${$-1} Z`,"#e7d8c2",r,2);const e=v?24:28+d*11;a(`M ${o-e},${$-10}
      Q ${o-18},${$-15} ${o-5},${$-16}
      Q ${o+13},${$-16} ${o+e},${$-10}
      Q ${o+24},${$-5} ${o+17},${$+3}
      Q ${t+11},${s-6} ${t+1},${s-8}
      Q ${o-12},${$+12} ${o-20},${$+3} Z`,"#8392a4",r,0),a(`M ${o-e+5},${$-10} Q ${o-10},${$-17} ${o+6},${$-12}
      Q ${o+18},${$-11} ${o+e-4},${$-9}
      Q ${o+17},${$-4} ${o+8},${$-3}
      Q ${o-8},${$-8} ${o-e+5},${$-10} Z`,"#aab5b5",r,0)}else if(v){const o=c+10*M,t=c-f*.8;a(`M ${o+10},${$-10} Q ${o+17},${$+2} ${o},${$+9}
      Q ${t+3},${$+13} ${t-5},${$+6}
      Q ${t+3},${$-12} ${o+10},${$-10} Z`,"#909fac"),a(`M ${t+9},${$-1} Q ${t+21},${$+4} ${t+23},${$+9}
      Q ${t+2},${$+12} ${t-5},${$+6} Z`,r,r,0),a(`M ${t+1},${$+4} l 8,1 -3,3 -6,-1 Z`,x,r,0)}else{const o=c-13*M,t=c-f-8;Q.save(),Q.clip(new Path2D(y)),a(`M ${t},${$-16} Q ${o-7},${$-20} ${o+9},${$-8}
      Q ${o+5},${$-3} ${o-5},${$-2}
      Q ${o-10},${$+7} ${t},${$+8} Z`,"#919fac",r,0),a(`M ${t},${$-19} Q ${o-3},${$-17} ${o+4},${$-9}
      Q ${o-13},${$-14} ${t},${$-6} Z`,"#bec3bf",r,0),Q.restore()}if(!d){const o=b+M*14,t=o+M*29,s=p+3+9*w,n=i==="call"?9:0;a(`M ${o-5},${s-1} L ${t+1},${s+1}
      Q ${t-2},${s+6+n} ${o-5},${s+5} Z`,"#cd6832",r,1.6),a(`M ${o-6},${s-5} Q ${o+6},${s-9} ${t-2},${s-4}
      Q ${t+5},${s-2} ${t+3},${s+4}
      Q ${t+1},${s+4} ${t},${s+1} Q ${o+5},${s+2} ${o-6},${s+1} Z`,J,r,1.8),a(`M ${o-3},${s-4} Q ${o+5},${s-7} ${t+2},${s-3}
      L ${t+2},${s-2} Z`,s$,r,0)}const H=w>.9?[-1,1]:[1];if(!d)for(const o of H){const t=b+o*(3+w*6),s=p-4+w*3;i==="sleep"?a(`M ${t-4},${s} q 4,4 8,0 q -4,7 -8,0 Z`,r,r,0):(a(`M ${t-4},${s} a 4,4 0 1 0 8,0 a 4,4 0 1 0 -8,0 Z`,"#d97c39",r,0),a(`M ${t-3},${s} a 3,3 0 1 0 6,0 a 3,3 0 1 0 -6,0 Z`,r,r,0),a(`M ${t},${s-2} l 2,0 0,2 -2,0 Z`,x,r,0))}const q=new z(L);return q.colorSpace=$$,q}export{r$ as a,o$ as g,t$ as h,a$ as p,I as w};
