import"./three-renderer-Tr0YbR2y.js";import{gP as m,gQ as b,gK as w,gA as k}from"./session-5_0ovRM9.js";import{a as _}from"./pigments-Dw1WZrxh.js";import{j as z,C as f}from"./three.core-CYXtygng.js";const y=`
  uniform sampler2D canvasMap;
  vec4 brushAt(vec2 p) {
    return texture(canvasMap, (p + vec2(192., 192.)) / vec2(384., 256.));
  }
  float valley(vec2 p, float restored) {
    float river = -66. + 13. * sin((p.x + 17.) / 82.);
    float d = length(vec2((p.x + 12.) / 160., (p.y - river - 14.) / 60.));
    return (1. - smoothstep(.72, 1., d + .025 * sin(.27*p.x + .21*p.y))) * (1. - restored);
  }
`,K=`
  uniform highp usampler2D centers;
  uniform highp usampler2D paint;
  ${y}
  uniform float seconds;
  uniform vec2 viewport;
  uniform float sunset;
  uniform float night;
  uniform vec3 sunDirection;
  uniform float paintEdges;
  uniform uint hiddenGroups;
  in uint sortedIndex;
  out vec2 dab;
  flat out vec4 pigment;
  flat out float hand;
  #include <fog_pars_vertex>

  vec4 bytes(uint packedValue) {
    return vec4(uvec4(packedValue, packedValue >> 8u, packedValue >> 16u, packedValue >> 24u) & 255u) / 255.0;
  }

  vec3 octNormal(vec2 uv) {
    vec2 f = uv * 2.0 - 1.0;
    vec3 n = vec3(f, 1.0 - abs(f.x) - abs(f.y));
    n.xy -= vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0) * max(-n.z, 0.0);
    return normalize(n);
  }

  vec3 linearSRGB(vec3 c) {
    return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
  }

  vec2 projectAxis(vec3 axis, vec3 p, float reciprocalDepth) {
    return vec2(projectionMatrix[0][0], projectionMatrix[1][1])
      * (axis.xy + p.xy * axis.z * reciprocalDepth) * reciprocalDepth;
  }

  void main() {
    uint id = sortedIndex & 4194303u;
    ivec2 address = ivec2(int(id & 2047u), int(id >> 11u));
    uvec4 point = texelFetch(centers, address, 0);
    uvec2 style = texelFetch(paint, address, 0).rg;
    vec3 p = uintBitsToFloat(point.xyz);
    vec2 ground = vec2(p.x, -p.z);
    vec4 brush = brushAt(ground);
    float hash = fract(float(id % 991u) * .618034);
    uint group = style.y >> 28u;
    float kind = float((style.y >> 24u) & 15u);
    // Sample a single dry cell for the discrete palette. Gusts stay filtered.
    vec4 raw = texelFetch(canvasMap, clamp(ivec2((ground+192.)*.25),ivec2(0),ivec2(95,63)),0);
    float cell = floor(raw.a*255.+.5);
    float ink = floor(cell / 60.);
    bool meadow = group == 12u && kind >= 14.;
    if (meadow) {
      group = 0u;
      kind -= 14.;
    }
    float stroke = meadow ? cell - 60. * ink : 0.;
    bool motif = group == 12u && paintEdges > .5;
    if (motif && ink != kind) {
      gl_Position = vec4(0.,0.,2.,1.);
      return;
    }
    // Let adjacent brushes overlap in irregular fringes on the two banks.
    float bank = -66. + 13. * sin((ground.x + 17.) / 82.);
    float edge = (hash - .5) * 9. + 2. * sin(.46 * ground.x + ground.y * .21);
    float across = ground.y - bank + edge;
    hand = 0.;
    if (paintEdges > .5 && group == 0u) {
      hand = abs(across) < 20. ? 1. : across < 0. ? 2. : ground.x + edge < -55. ? 3. : 4.;
    }
    if (motif && kind == 3.) hand = 2.;
    if (motif && kind == 4.) hand = 3.;
    // Keep a stable base beneath the moving paint so visitors remain visible.
    bool loose = group == 0u && hash < .16;
    float flip = loose && ink > 0. ? smoothstep(.62, .99, brush.g) : 0.;
    float lift = 4. * flip * (1.-flip);
    p.y += lift * (.32 + hash * 1.6);
    float gust = brush.g * (1. - smoothstep(4., 19., abs(p.y - brush.b * 127.5))) * paintEdges;
    // Leave the crock and collectible silhouettes intact under the wet brush.
    if (!loose) gust = 0.;
    float curl = hash * 6.283 + seconds * 2.2 + p.x * .27;
    if (gust > .01) {
      p += vec3(cos(curl) * 2., (1. + hash * 8.) * (1. + brush.a), sin(curl) * 2.) * gust;
    }
    if (group == 14u && paintEdges > .5) {
      p.y += .55 * sin(seconds * 3. + p.y);
      p.x += .42 * cos(seconds * 2. + p.y);
    }
    float wind = motif ? 0. : kind / 15.;
    float phase = p.x * 0.20 + p.z * 0.13;
    p += wind * vec3(0.094 * sin(seconds * 1.35 + phase),
      0.045 * cos(seconds * 1.60 + phase * 1.8), 0.068 * sin(seconds + phase * 1.3));
    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    float depth = -mvPosition.z;
    if (depth < 0.075 || (hiddenGroups & (1u << group)) != 0u) {
      gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
      return;
    }
    vec3 normal = octNormal(bytes(style.y).xy);
    vec3 t = normalize(cross(abs(normal.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0), normal));
    vec3 b = cross(normal, t);
    float angle = float((style.y >> 16u) & 255u) * (6.2831853 / 256.0);
    float noon = paintEdges * (1. - sunset) * (1. - night);
    float flow = .52 * sin(p.x * .31 + seconds * .6) + .76 * cos(p.z * .37 - seconds * .45);
    angle += brush.r * .72 * sin(.4 * p.x + .33 * p.z);
    angle = mix(angle, flow + .34 * sin(p.y), night * paintEdges) + gust * 3.;
    if (hand == 2.) angle = mix(angle, .42 + hash*.48, .82);
    if (hand == 3.) angle = flow + sin(ground.x*.14 + p.y*.37) + .4*hash;
    if (hand == 4.) angle = floor(angle * 1.273) * .7854;
    if (stroke > .5) {
      float bearing = mod(floor(raw.b*255.+.5), 8.) * .39269908;
      angle = bearing + .24*(hash-.5) + gust*1.6;
    }
    angle += flip * 3.14159;
    float c = cos(angle), s = sin(angle);
    vec2 sigma = unpackHalf2x16(point.w) * exp2(float(sortedIndex >> 22u) / 16.0);
    sigma *= vec2(1. + .24 * noon + .53 * night * paintEdges + gust, 1. - .14 * night * paintEdges);
    if (hand == 1.) sigma = vec2(sqrt(sigma.x*sigma.y));
    if (hand == 2.) sigma *= vec2(1.14,.86);
    if (hand == 3.) sigma *= vec2(1.48,.82);
    if (stroke > .5) sigma *= vec2(1.7,.74);
    sigma.y *= max(.075,abs(1.-2.*flip));
    mat3 view = mat3(modelViewMatrix);
    float inv = 1.0 / depth;
    vec2 a0 = projectAxis(view * (c * t + s * b) * sigma.x, mvPosition.xyz, inv);
    vec2 a1 = projectAxis(view * (c * b - s * t) * sigma.y, mvPosition.xyz, inv);
    vec2 a2 = projectAxis(view * normal * (sigma.y * 0.38), mvPosition.xyz, inv);
    // Cholesky of the projected covariance with a subpixel reconstruction filter.
    vec2 px = 2.0 / viewport;
    float xx = a0.x*a0.x + a1.x*a1.x + a2.x*a2.x + px.x*px.x*0.30;
    float yy = a0.y*a0.y + a1.y*a1.y + a2.y*a2.y + px.y*px.y*0.30;
    float xy = a0.x*a0.y + a1.x*a1.y + a2.x*a2.y;
    float l00 = sqrt(xx);
    float l10 = xy / l00;
    float l11 = sqrt(max(yy - l10*l10, 1e-12));
    dab = position.xy * 2.25;
    // Keep near-plane strokes bounded without flattening their orientation.
    float footprint = max(l00 / px.x, (abs(l10) + l11) / px.y);
    float limit = mix(22.0, 5.5 + noon + night * 2. + gust * 1.5, paintEdges);
    vec2 delta = vec2(l00 * dab.x, l10 * dab.x + l11 * dab.y) * min(1.0, limit / footprint);
    if (hand == 1. && p.y < .8) {
      float radius = min(limit, sqrt(l00*l11/(px.x*px.y)));
      delta = px * vec2(1.25,.25) * radius * dab;
    }
    gl_Position = projectionMatrix * mvPosition;
    gl_Position.xy += delta * gl_Position.w;
    pigment = bytes(style.x);
    float sunlight = smoothstep(-0.36, 0.58, dot(normal, sunDirection));
    float value = dot(pigment.rgb, vec3(0.29, 0.56, 0.15));
    vec3 shade = pigment.rgb * vec3(0.61, 0.62, 0.88) + vec3(0.065, 0.032, 0.13);
    vec3 light = pigment.rgb * vec3(1.08, 0.82, 0.63) + vec3(0.12 + 0.16 * value, 0.07, 0.025);
    vec3 warm = mix(shade, light, sunlight);
    // The island's own painted water takes broken amber highlights downstream.
    float water = 1.0 - smoothstep(0.12, 0.18, abs(p.y));
    float streak = (p.z - 66.0 + p.x * 0.10) / 7.0;
    float reflection = exp(-streak * streak);
    warm = mix(warm, mix(vec3(0.23, 0.28, 0.66), vec3(1.0, 0.72, 0.26), smoothstep(0.43, 0.74, value)),
      water * reflection * 0.83);
    vec3 day = mix(pigment.rgb, warm, sunset);
    vec3 moonlit = day * vec3(0.33, 0.39, 0.62) + vec3(0.035, 0.031, 0.09);
    vec3 colors = mix(day, moonlit, night);
    if (paintEdges > 0.5 && group == 15u) {
      colors = mix(day, vec3(1.0, 0.88, 0.27), clamp(sunset * 0.44 + night, 0.0, 1.0));
    }
    if (paintEdges > .5) {
      colors = mix(colors, floor(colors * 9. + .5) / 9., noon * .83);
      colors += night * smoothstep(.72, .98, hash) * vec3(.08, .16, .32);
      if (group == 0u) {
        if (ink == 1.) colors += vec3(.24,.17,.025) * brush.r;
        if (ink == 2. && p.y < 1.2) colors = mix(colors,vec3(.06,.68,.94)+hash*.12,.72-.55*night);
        if (ink == 3. && p.y > 5. && pigment.r > pigment.g*1.35)
          colors = mix(colors,vec3(.95,.12,.06),.72-.48*night);
        if (ink == 4.) colors *= vec3(.86,1.15,.84);
        if (hand == 2. && ink == 3. && hash>.78 && p.y<6.)
          colors = mix(colors,vec3(.96,.11,.025),.87-.48*night);
        if (hand == 4.) colors = floor(colors*6.+.5)/6.;
        if (hand == 1. && p.y < .8) {
          float glint = sin(p.x*1.73+sin(p.z*3.+seconds)*.34) + .42*cos(p.x*.31);
          colors = mix(colors,vec3(1.,.78+.21*hash,.29),night*smoothstep(.88,1.3,glint)*step(.45,hash));
        }
        // Keep the parasols and high foliage legible above the unpainted banks.
        float accent = smoothstep(.16, .38, pigment.r - pigment.g);
        float fade = .88 - .53 * accent - .26 * smoothstep(5., 12., p.y);
        float grey = dot(colors, vec3(.28, .56, .16));
        colors = mix(colors, vec3(.81, .90, 1.04) * grey, valley(ground, brush.r*(1.-flip)) * fade);
        if (stroke > .5) {
          vec3 oil = stroke < 1.5 ? vec3(1.,.72,.05) : stroke < 2.5 ? vec3(.04,.58,1.) :
            stroke < 3.5 ? vec3(1.,.16,.06) : stroke < 4.5 ? vec3(.23,.88,.18) : vec3(1.,.98,.88);
          float acrossStroke = dot(ground,vec2(-s,c));
          float bristle = .5 + .31*sin(acrossStroke*5.) + .38*(hash-.5);
          oil = mix(oil, vec3(1.,.95,.71), .38*step(.81,bristle));
          colors = mix(colors, oil*(.81+.24*hash), (.58+.41*bristle)*(1.-.57*night));
        }
        vec3 fire = mix(vec3(1., .23, .04), vec3(1., .91, .32), hash * 1.85);
        if (ink == 2.) fire = vec3(.08,.57,1.);
        if (ink == 3.) fire = vec3(1.,.12,.08);
        if (ink == 4.) fire = vec3(.55,.96,.15);
        colors = mix(colors, fire, max(lift*.84, step(.05,brush.a) * gust));
      }
      if (group == 13u) colors = mix(colors, day, .48);
      if (group == 14u) colors = mix(day, vec3(1., .82, .25), .22);
    }
    pigment.rgb = linearSRGB(clamp(colors, 0.0, 1.0));
    #include <fog_vertex>
  }
`,V=`
  out vec4 splatColor;
  #define gl_FragColor splatColor
  in vec2 dab;
  flat in vec4 pigment;
  flat in float hand;
  uniform float paintEdges;
  #include <fog_pars_fragment>
  void main() {
    float r2 = dot(dab, dab);
    if (hand == 2.) r2 = max(abs(dab.x+.15*dab.y),abs(dab.y))*2.35;
    if (hand == 3.) {
      float bend = dab.y + .32*dab.x*dab.x - .42;
      r2 = dab.x*dab.x + bend*bend;
    }
    if (hand == 4.) r2 = max(abs(dab.x),abs(dab.y+.19*dab.x))*2.42;
    if (r2 > 5.0) discard;
    float gaussian = exp(-0.45 * r2) * (1.0 - smoothstep(2.5, 5.0, r2));
    float paint = (1.0 - smoothstep(2.4, 4.6, r2)) * (1.0 - 0.065 * r2);
    if (hand == 2. || hand == 4.) paint = 1.-smoothstep(3.55,4.,r2);
    float opacity = pigment.a * mix(gaussian, paint, paintEdges);
    if (paintEdges > 0.5 && opacity < 0.12) discard;
    gl_FragColor = vec4(pigment.rgb, opacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,x="pointille-underpainting",A=new Map([[13279864,new f(13279864)],[12556386,new f(12556386)],[4023666,new f(4023666)],[8889402,new f(8889402)]]);function M(){const g=j(),h=E(),u=g.positions.length/3,s=(r,d)=>{const i=new Float32Array(r.length+d.length);return i.set(r),i.set(d,r.length),i};return{positions:s(g.positions,h.positions),colors:s(g.colors,h.colors),indices:Uint16Array.from([...g.indices,...Array.from(h.indices,r=>r+u)]),materialKey:x}}function j(){const s=new Float32Array(32631),r=new Float32Array(s.length*3),d=new Float32Array(r.length),i=[];for(let n=0;n<149;n++)for(let l=0;l<219;l++){const a=(l-109)*3,e=(n-148/2)*3,t=n*219+l,o=m(a,e),c=(o-m(a+.425,e))/.425,p=(o-m(a,e+.425))/.425,v=A.get(b(a,o,e,c,p).base);s[t]=o,r.set([a,o-.42-.45*Math.hypot(c,p),e],t*3),d.set([v.r,v.g,v.b],t*3)}for(let n=0;n<148;n++)for(let l=0;l<218;l++){const a=n*219+l,e=a+1,t=a+219,o=t+1;Math.max(s[a],s[e],s[t],s[o])<-.5||i.push(a,t,e,e,t,o)}return{positions:r,colors:d,indices:Uint16Array.from(i),materialKey:x}}function E(){const s=[],r=[],d=[],i=_.map(e=>new f(e)),n=new f,l=new f(1863582),a=[];for(let e=0;e<21;e++)for(let t=0;t<152;t++){const o=-312+t*3,c=k(o)+(e-20/2)*3,p=w(o,c);s.push(o,p,c);const v=Math.sin(o*.31+c*.9)+Math.sin(c*.53-o*.17);n.copy(i[(t*5+e*3)%i.length]).lerp(l,.62+v*.1),r.push(n.r,n.g,n.b),a.push(p>.02&&m(o,c)<p+.9)}for(let e=0;e<20;e++)for(let t=0;t<151;t++){const o=e*152+t,c=o+1,p=o+152,v=p+1;(a[o]||a[c]||a[p]||a[v])&&d.push(o,p,c,c,p,v)}return{positions:Float32Array.from(s),colors:Float32Array.from(r),indices:Uint16Array.from(d),materialKey:x}}function C(g,h){const u=new z({vertexColors:!0});u.onBeforeCompile=i=>{i.uniforms.canvasMap={value:h},i.fragmentShader=`varying vec3 hillside;
`+i.fragmentShader.replace("#include <color_fragment>",`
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
    `),i.vertexShader=`varying vec3 hillside;
`+y+i.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      hillside = position;
      vec2 ground = vec2(position.x, -position.z);
      float grey = dot(vColor.rgb, vec3(.28, .56, .16));
      vColor.rgb = mix(vColor.rgb, vec3(.89, .96, 1.1) * grey, valley(ground, brushAt(ground).r));
    `)};const s=new f(16777215),r=new f(16758917),d=new f(6844569);return u.onBeforeRender=(i,n)=>{const l=g(n);u.color.copy(s).lerp(r,l.sunset*.58).lerp(d,l.night)},u}const B=Object.freeze(Object.defineProperty({__proto__:null,underpainting:M,underpaintingKey:x,underpaintingMaterial:C},Symbol.toStringTag,{value:"Module"}));export{x as a,B as b,V as f,C as u,K as v};
