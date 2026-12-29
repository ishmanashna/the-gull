import{c as v}from"./storm-cloud-BYgmGuqW.js";import{R as m}from"./session-5_0ovRM9.js";import{a as f,V as c,l as g,cc as h,i as x,cb as u,dq as y,d4 as w,d3 as S,v as z,aB as b}from"./three.core-CYXtygng.js";const l=2,p=`
  uniform vec3 stormCenter[${l}];
  uniform vec4 stormAxis[${l}];
  uniform vec4 stormStrike;
  uniform vec4 stormRainFoot;
  uniform vec4 stormMist;
  uniform vec2 stormWind;
  uniform vec3 airWet, airHaze;
  uniform float airTime, marketAge;
  float wetNoise(vec2 p) {
    vec2 c = floor(p), f = fract(p);
    f *= f * (3.0 - 2.0 * f);
    vec4 h = fract(sin(vec4(dot(c, vec2(127.1, 311.7))) + vec4(0.0, 127.1, 311.7, 438.8)) * 43758.5453);
    return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y);
  }
  // Rain darkens whatever it soaks, runs as a film over slopes and stands in the hollows of flat ground.
  vec3 wetSurface(vec3 color, vec3 point) {
    vec3 toEye = cameraPosition - point;
    float range = length(toEye);
    vec3 view = toEye / max(range, 0.01);
    vec3 n = normalize(cross(dFdx(point), dFdy(point)));
    if (dot(n, view) < 0.0) n = -n;
    float wet = airWet.x * smoothstep(-0.2, 0.5, point.y) * (1.0 - smoothstep(900.0, 2600.0, range));
    // The film reads the level, not each triangle, so smooth hills stay smooth.
    float up = smoothstep(0.20, 0.75, n.y);
    float fresnel = pow(1.0 - clamp(view.y, 0.0, 1.0), 5.0);
    float hollow = 0.68 * wetNoise(point.xz * 0.19) + 0.32 * wetNoise(point.xz * 0.83);
    float puddle = smoothstep(0.90, 0.99, n.y) * smoothstep(0.60 - 0.06 * airWet.x, 0.80, hollow)
      * (1.0 - smoothstep(110.0, 300.0, range));
    if (marketAge > -21. && abs(point.x-44.)<4. && abs(point.z-1980.)<4.) {
      vec2 delta = (point.xz-vec2(44.,1980.))*vec2(.39,.61);
      puddle=max(puddle,(1.-smoothstep(.72,1.08,length(delta)+.33*(hollow-.5)))*smoothstep(.94,.99,n.y));
    }
    float ring = 0.0;
    // Let the last drops fall from the eaves after the sky clears.
    float drips = airWet.y;
    if (marketAge > 0. && abs(point.x-44.)<3. && abs(point.z-1980.)<2.)
      drips = max(drips,.7*(1.-smoothstep(30.,84.,marketAge)));
    if (drips > 0.02 && puddle > 0.01 && range < 45.0) {
      vec2 q = point.xz * 1.65, c = floor(q);
      float h = fract(sin(dot(c, vec2(41.3, 289.1))) * 43758.5453);
      float age = fract(airTime * (.73+.57*h) + h);
      vec2 centre = .34 + .32 * fract(h*vec2(13.7,31.2));
      ring = (1.0 - smoothstep(0.0, 0.036, abs(length(fract(q) - centre) - 0.33 * age))) * (1.0 - age) * drips;
    }
    vec3 soaked = color * mix(1.0, 0.62, wet * (0.35 + 0.65 * up));
    float mirror = wet * max(up * (0.02 + 0.32 * fresnel), puddle * (0.25 + 0.55 * fresnel));
    vec3 reflection = airHaze;
    // Local planar proxy for the rows of painted houses facing the quay.
    // Intersect the reflected ray with the terrace instead of drawing a second scene.
    if (puddle > .01 && range < 75. && abs(point.x)<175. && abs(point.z-1988.)<36. && view.z>.05) {
      float travel = (point.z-1970.-.0019*point.x*point.x)/view.z;
      vec2 wall = point.xy + vec2(-view.x,view.y)*travel + .24*(hollow-.5)+.1*ring;
      float house = floor(wall.x/7.);
      float roof = 15.+3.*sin(house*4.3)-abs(fract(wall.x/7.)-.5)*3.;
      if (travel>0. && travel<32. && wall.y<roof) {
        mirror = max(mirror, wet * puddle * (.39 + .49*fresnel)*(1.-smoothstep(20.,32.,travel)));
        vec3 paint = mix(vec3(.24,.48,.56),vec3(.87,.41,.19),.5+.5*sin(house*12.));
        vec2 pane = abs(fract(wall*vec2(.45,.32))-.5);
        float glass = 1.-smoothstep(.15,.23,max(pane.x,pane.y));
        vec3 paneLight = mix(vec3(1.,.57,.19),vec3(.06,.13,.18),airWet.z);
        reflection = mix(paint*(.18+.82*airWet.z),paneLight,glass);
      }
    }
    return mix(soaked, reflection + ring * (.14 + .64*airWet.z), min(0.9, mirror));
  }
  vec3 applyStormShade(vec3 color, vec3 point, bool water, float breaker) {
    if (!water && airWet.x > 0.004) color = wetSurface(color, point);
    float shade = 0.0;
    for (int i = 0; i < ${l}; ++i) {
      if (stormCenter[i].z <= 0.0) continue;
      vec2 d = point.xz - stormCenter[i].xy;
      vec4 a = stormAxis[i];
      // The bank overhangs its precipitation core on both sides.
      vec2 ellipse = vec2(dot(d, a.xy) * a.z, dot(d, vec2(-a.y, a.x)) * a.w) * vec2(.41,.36);
      float radius = dot(ellipse, ellipse);
      float edge = 1.0 + 0.055 * sin(ellipse.y * 17.0 + 2.0 * ellipse.x);
      shade = max(shade, (1.0 - smoothstep(0.38, edge, radius)) * stormCenter[i].z);
    }
    vec3 tint = water ? vec3(0.20, 0.28, 0.40) : vec3(0.31, 0.36, 0.42);
    vec3 shaded = color * mix(vec3(1.0), tint, shade);
    shaded = mix(shaded, dot(shaded, vec3(0.22, 0.64, 0.14)) * vec3(0.86, 0.95, 1.16), shade * (water ? .77 : .34));
    vec2 across = vec2(-stormWind.y, stormWind.x);
    if (water && shade > 0.025) {
      vec2 delta = point.xz - stormRainFoot.xy;
      vec2 head = stormAxis[0].xy;
      vec2 core = vec2(dot(delta, head), dot(delta, vec2(-head.y, head.x))) * stormRainFoot.zw;
      float wet = 1.0 - smoothstep(0.12, 1.0, dot(core, core));
      shaded = mix(shaded, shaded * 0.66 + vec3(0.012, 0.019, 0.028), wet * shade * 0.55);
      // The ocean already has phase, packet breakup and filtered normals.
      // Whiten those crests instead of placing a second wave train over them.
      shaded += breaker * (.67 + .33 * wet) * shade * vec3(.56,.68,.78);
    }
    if (stormStrike.w > 0.0) {
      vec3 d = point - stormStrike.xyz;
      float glow = stormStrike.w * (1.0 - smoothstep(0.02, 1.0, dot(d, d) / 67600.0));
      // The whole country stands out for a blink, fading over two kilometres.
      float open = stormStrike.w * exp2(-dot(d, d) / 1400000.0);
      shaded += open * (color * vec3(0.95, 1.10, 1.45) + vec3(0.010, 0.013, 0.024));
      shaded += glow * (shaded * 0.7 + vec3(0.036, 0.030, 0.073));
      if (water && dot(d, d) < 9600.0) {
        vec2 glintPosition = vec2(dot(d.xz, stormWind), dot(d.xz, across));
        vec2 ellipse = glintPosition / vec2(59.0, 33.0);
        float pool = 1.0 - smoothstep(0.0, 1.0, dot(ellipse, ellipse));
        float ripples = smoothstep(0.08, 0.95, sin(glintPosition.x * 0.68 + sin(glintPosition.y * 0.18) * 1.3));
        float gaps = smoothstep(-0.5, 0.65, sin(glintPosition.y * 0.43 + glintPosition.x * 0.08));
        float pin = 1.0 - smoothstep(0.0, 55.0, dot(d.xz, d.xz));
        shaded += stormStrike.w * (pool * (0.16 + 1.72 * ripples * gaps) + pin) * vec3(0.64, 0.79, 1.0);
      }
    }
    if (stormMist.w > 0.0) {
      float mist = stormMist.w * (1.0 - exp2(-distance(point, cameraPosition) * 0.0016));
      shaded = mix(shaded, stormMist.rgb, mist);
    }
    return shaded;
  }
`;class A{materials=new WeakSet;centers=Array.from({length:l},()=>new f);axes=Array.from({length:l},()=>new c);strike=new c;rainFoot=new c;mist=new c;wind=new g(1,0);uniforms={marketAge:{value:-100},stormCenter:{value:this.centers},stormAxis:{value:this.axes},stormStrike:{value:this.strike},stormWind:{value:this.wind},airWet:{value:new f},airHaze:m.haze,airTime:m.time,stormRainFoot:{value:this.rainFoot},stormMist:{value:this.mist}};update(t,a,o,r,n=v){this.uniforms.airWet.value.copy(m.wet.value),this.mist.fromArray(n),r&&Math.hypot(r.x,r.z)>.05?this.wind.set(r.x,-r.z).normalize():t[0]&&this.wind.set(t[0].heading.x,-t[0].heading.z);const i=t[0];if(i){const e=Math.min(42,i.baseHeight/9)*.79;this.rainFoot.set(i.precipitationCenter.x+(r?.x??0)*e,-i.precipitationCenter.z-(r?.z??0)*e,1/i.precipitationHalfLength,1/i.precipitationHalfWidth)}for(let e=0;e<l;e++){const s=t[e];if(!s){this.centers[e].z=0;continue}this.centers[e].set(s.center.x,-s.center.z,s.strength),this.axes[e].set(s.heading.x,-s.heading.z,1/s.halfLength,1/s.halfWidth)}a?this.strike.set(a.impact.x,a.impact.y,-a.impact.z,o):this.strike.w=0}market(t){this.uniforms.marketAge.value=Number.isFinite(t)?t:-100,t>-20&&t<110&&(this.uniforms.airWet.value.x=Math.max(this.uniforms.airWet.value.x,h.smoothstep(t,-20,-9)*(1-h.smoothstep(t,55,110))))}showWetStreet(){this.uniforms.airWet.value.set(.94,0,1)}install(t){t.traverse(a=>{if(a instanceof x){for(const o of Array.isArray(a.material)?a.material:[a.material])if(!o.userData.skipStormShade){if(o instanceof u||o instanceof y||o instanceof w||o instanceof S)this.bind(o);else if(o instanceof z){const r=a.geometry,n=r instanceof b&&r.parameters.width>=42e3&&o.fragmentShader.includes("varying vec3 world;"),i=o.userData.stormWorldPosition??(n?"world":void 0);i&&this.bind(o,i,n||o.userData.stormWater===!0)}}}})}bind(t,a,o=!1){if(this.materials.has(t))return;this.materials.add(t);const r=t.onBeforeCompile,n=t.customProgramCacheKey();t.onBeforeCompile=(e,s)=>{if(r.call(t,e,s),Object.assign(e.uniforms,this.uniforms),e.vertexShader.includes("harbourPaintPosition")&&(e.vertexShader=`uniform vec3 stormCenter[2]; uniform float airTime, marketAge;
`+e.vertexShader.replace("#include <project_vertex>",`
          vec3 q = harbourPaintPosition;
          float gust = stormCenter[0].z * (1.-smoothstep(600.,2250.,length(q.xz-stormCenter[0].xy)));
          // Isolate both rows of the fish canopy including its scalloped
          // hem. The blue sign is only 7 cm behind it at the bottom.
          if (marketAge>=-10. && marketAge<52. && abs(q.x-40.)<3.04) {
            float across = q.z-1975.-.01*(q.x-40.);
            bool hem = abs(across-2.01)<.04 && q.y>5.58 && q.y<6.36;
            bool seam = abs(across+1.90)<.04 && q.y>6.70 && q.y<7.26;
            if (hem || seam) transformed.y-=4.;
          }
          if (gust>.01 && distance(cameraPosition,q)<220.) {
            float snap = sin(airTime*12.+q.x*2.)+.5*sin(airTime*19.+q.z*3.);
            if (abs(q.x-40.)<3.1 && abs(q.z-1977.)<.08 && q.y>5.7 && q.y<6.2) {
              transformed.y += gust*(.15+.16*snap);
              transformed.z += gust*.14*snap;
            }
            if (q.y>5. && (distance(color,vec3(.756,.707,.612))<.003 ||
                distance(color,vec3(.479,.078,.041))<.003 || distance(color,vec3(.061,.186,.288))<.003 ||
                distance(color,vec3(.642,.388,.084))<.003)) {
              transformed.z -= gust*(.35+.14*snap);
              transformed.y += gust*(.14+.09*snap);
            }
          }
          #include <project_vertex>`)),e.fragmentShader.includes("vec3 applyStormShade("))return;a?e.fragmentShader=e.fragmentShader.replace("void main()",`${p}
void main()`):(e.vertexShader=`varying vec3 stormWorld;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          vec4 stormPosition = vec4(transformed, 1.0);
          #ifdef USE_BATCHING
            stormPosition = batchingMatrix * stormPosition;
          #endif
          #ifdef USE_INSTANCING
            stormPosition = instanceMatrix * stormPosition;
          #endif
          stormWorld = (modelMatrix * stormPosition).xyz;
        `),e.fragmentShader=`varying vec3 stormWorld;
${p}
`+e.fragmentShader);const d=t.userData.stormWater?"stormBreaker":"0.0";e.fragmentShader=e.fragmentShader.replace("#include <tonemapping_fragment>",`gl_FragColor.rgb = applyStormShade(gl_FragColor.rgb, ${a??"stormWorld"}, ${o}, ${d});
        #include <tonemapping_fragment>`),a&&!e.fragmentShader.includes("gl_FragColor.rgb = applyStormShade")&&(e.fragmentShader=e.fragmentShader.replace("#include <colorspace_fragment>",`gl_FragColor.rgb = applyStormShade(gl_FragColor.rgb, ${a}, ${o}, ${d});
#include <colorspace_fragment>`))};const i=`:storm-shade:${a??"mesh"}:${o}`;t.customProgramCacheKey=()=>n.includes(i)?n:n+i,t.needsUpdate=!0}}export{l as S,A as a};
