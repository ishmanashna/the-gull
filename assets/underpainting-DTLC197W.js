import{m as w,a as g}from"./three.core-BKN9sR3H.js";import{p as b,r as x,t as m,b as A,a as M}from"./pigments-D6Cthzw9.js";const C=`
  uniform sampler2D canvasMap;
  vec4 brushAt(vec2 p) {
    return texture(canvasMap, (p + vec2(192., 192.)) / vec2(384., 256.));
  }
  float valley(vec2 p, float restored) {
    float river = -66. + 13. * sin((p.x + 17.) / 82.);
    float d = length(vec2((p.x + 12.) / 160., (p.y - river - 14.) / 60.));
    return (1. - smoothstep(.72, 1., d + .025 * sin(.27*p.x + .21*p.y))) * (1. - restored);
  }
`,y="pointille-underpainting",z=new Map([[13279864,new g(13279864)],[12556386,new g(12556386)],[4023666,new g(4023666)],[8889402,new g(8889402)]]);function _(){const u=F(),h=j(),v=u.positions.length/3,s=(l,d)=>{const r=new Float32Array(l.length+d.length);return r.set(l),r.set(d,l.length),r};return{positions:s(u.positions,h.positions),colors:s(u.colors,h.colors),indices:Uint16Array.from([...u.indices,...Array.from(h.indices,l=>l+v)]),materialKey:y}}function F(){const s=new Float32Array(32631),l=new Float32Array(s.length*3),d=new Float32Array(l.length),r=[];for(let i=0;i<149;i++)for(let a=0;a<219;a++){const t=(a-109)*3,e=(i-148/2)*3,o=i*219+a,n=m(t,e),c=(n-m(t+.425,e))/.425,p=(n-m(t,e+.425))/.425,f=z.get(b(t,n,e,c,p).base);s[o]=n,l.set([t,n-.42-.45*Math.hypot(c,p),e],o*3),d.set([f.r,f.g,f.b],o*3)}for(let i=0;i<148;i++)for(let a=0;a<218;a++){const t=i*219+a,e=t+1,o=t+219,n=o+1;Math.max(s[t],s[e],s[o],s[n])<-.5||r.push(t,o,e,e,o,n)}return{positions:l,colors:d,indices:Uint16Array.from(r),materialKey:y}}function j(){const s=[],l=[],d=[],r=x.map(e=>new g(e)),i=new g,a=new g(1863582),t=[];for(let e=0;e<21;e++)for(let o=0;o<152;o++){const n=-312+o*3,c=A(n)+(e-20/2)*3,p=M(n,c);s.push(n,p,c);const f=Math.sin(n*.31+c*.9)+Math.sin(c*.53-n*.17);i.copy(r[(o*5+e*3)%r.length]).lerp(a,.62+f*.1),l.push(i.r,i.g,i.b),t.push(p>.02&&m(n,c)<p+.9)}for(let e=0;e<20;e++)for(let o=0;o<151;o++){const n=e*152+o,c=n+1,p=n+152,f=p+1;(t[n]||t[c]||t[p]||t[f])&&d.push(n,p,c,c,p,f)}return{positions:Float32Array.from(s),colors:Float32Array.from(l),indices:Uint16Array.from(d),materialKey:y}}function k(u,h){const v=new w({vertexColors:!0});v.onBeforeCompile=r=>{r.uniforms.canvasMap={value:h},r.fragmentShader=`varying vec3 hillside;
`+r.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 uvHill = vec2(hillside.x * .75 + hillside.z * .36, hillside.y * 1.65 + hillside.z * .83);
      float grain = 0.;
      for(int layer=0; layer<2; layer++) {
        vec2 cell = floor(uvHill);
        float h = fract(sin(dot(cell, vec2(47.3, 83.1))) * 1793.);
        vec2 dab = fract(uvHill) - .5;
        dab.y += (h-.5)*dab.x;
        grain += (h-.45)*(1.-smoothstep(.09,.27,dot(dab,dab)));
        uvHill = uvHill*1.73+.37;
      }
      diffuseColor.rgb *= 1. + grain * .47;
    `),r.vertexShader=`varying vec3 hillside;
`+C+r.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      hillside = position;
      vec2 ground = vec2(position.x, -position.z);
      float grey = dot(vColor.rgb, vec3(.28, .56, .16));
      vColor.rgb = mix(vColor.rgb, vec3(.89, .96, 1.1) * grey, valley(ground, brushAt(ground).r));
    `)};const s=new g(16777215),l=new g(16758917),d=new g(6844569);return v.onBeforeRender=(r,i)=>{const a=u(i);v.color.copy(s).lerp(l,a.sunset*.58).lerp(d,a.night)},v}export{_ as underpainting,y as underpaintingKey,k as underpaintingMaterial};
