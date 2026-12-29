import{c as wr,N as At,S as Ir,V as dt,C as $e,F as rr,M as qt,a as We,R as Nr,w as Dn,W as Jn,b as Ht,d as it,L as Xt,H as hn,U as It,D as Mt,B as mt,e as $t,f as Zt,p as yr,g as Qt,h as Vt,i as xt,O as Or,P as sn,j as wn,k as ar,E as Fr,l as ut,A as Br,m as En,n as Tt,o as dn,q as Wn,r as Jt,s as jt,t as or,u as Gr,v as Nt,x as wt,y as _n,z as sr,G as cn,I as Bt,J as Ft,K as un,Q as Hr,T as Vr,X as zt,Y as kr,Z as Wr,_ as zr,$ as Xr,a0 as Yr,a1 as Kr,a2 as qr,a3 as $r,a4 as Zr,a5 as Qr,a6 as Jr,a7 as jr,a8 as ea,a9 as ta,aa as na,ab as ia,ac as ra,ad as aa,ae as Sn,af as nn,ag as oa,ah as Kt,ai as sa,aj as ca,ak as la,al as fa,am as cr,an as da,ao as ua,ap as pa,aq as ha,ar as Be,as as _a,at as ma,au as va,av as lr,aw as St,ax as pn,ay as fr,az as dr,aA as ur,aB as pr,aC as ft,aD as ga,aE as Ea,aF as Sa,aG as Ma,aH as hr,aI as Dt,aJ as Ta,aK as xa,aL as Aa,aM as _r,aN as Ra,aO as mr,aP as vr,aQ as Mn,aR as Tn,aS as xn,aT as An,aU as Ye,aV as jn,aW as ei,aX as ti,aY as ni,aZ as ii,a_ as ri,a$ as ai,b0 as oi,b1 as si,b2 as ci,b3 as li,b4 as fi,b5 as di,b6 as ui,b7 as pi,b8 as hi,b9 as _i,ba as mi,bb as vi,bc as gi,bd as Ei,be as Si,bf as Mi,bg as Ti,bh as xi,bi as Ai,bj as Ri,bk as Ci,bl as In,bm as Nn,bn as yn,bo as On,bp as Fn,bq as Bn,br as Gn,bs as Ca,bt as bi,bu as ba,bv as ln,bw as Pa,bx as Pi,by as Li,bz as Ui,bA as Hn,bB as Vn,bC as La,bD as gr,bE as Ua,bF as Da,bG as wa,bH as Er,bI as Di,bJ as Sr,bK as wi,bL as Mr,bM as Ia,bN as Na,bO as ya,bP as Ii,bQ as Oa,bR as Fa,bS as Ba,bT as Ga,bU as Ha,bV as Va,bW as ka,bX as Wa,bY as za,bZ as Xa,b_ as Ya,b$ as Ka,c0 as qa,c1 as $a,c2 as Za,c3 as Qa,c4 as Ja,c5 as ja}from"./three.core-CYXtygng.js";function Tr(){let e=null,n=!1,t=null,i=null;function c(s,h){t(s,h),i=e.requestAnimationFrame(c)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(c),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function eo(e){const n=new WeakMap;function t(d,P){const A=d.uploadAsFloat?Float32Array.from(d.array):d.array,U=d.usage,g=d.array.byteLength,E=e.createBuffer();e.bindBuffer(P,E),e.bufferData(P,A,U),d.onUploadCallback();let M;if(A instanceof Float32Array)M=e.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)M=e.HALF_FLOAT;else if(A instanceof Uint16Array)d.isFloat16BufferAttribute?M=e.HALF_FLOAT:M=e.UNSIGNED_SHORT;else if(A instanceof Int16Array)M=e.SHORT;else if(A instanceof Uint32Array)M=e.UNSIGNED_INT;else if(A instanceof Int32Array)M=e.INT;else if(A instanceof Int8Array)M=e.BYTE;else if(A instanceof Uint8Array)M=e.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)M=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:E,type:M,bytesPerElement:A.BYTES_PER_ELEMENT,version:d.version,size:g}}function i(d,P,A){const U=P.array,g=P.updateRanges;if(e.bindBuffer(A,d),g.length===0)e.bufferSubData(A,0,U);else{g.sort((M,F)=>M.start-F.start);let E=0;for(let M=1;M<g.length;M++){const F=g[E],D=g[M];D.start<=F.start+F.count+1?F.count=Math.max(F.count,D.start+D.count-F.start):(++E,g[E]=D)}g.length=E+1;for(let M=0,F=g.length;M<F;M++){const D=g[M];e.bufferSubData(A,D.start*U.BYTES_PER_ELEMENT,U,D.start,D.count)}P.clearUpdateRanges()}P.onUploadCallback()}function c(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function s(d){d.isInterleavedBufferAttribute&&(d=d.data);const P=n.get(d);P&&(e.deleteBuffer(P.buffer),n.delete(d))}function h(d,P){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const U=n.get(d);(!U||U.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const A=n.get(d);if(A===void 0)n.set(d,t(d,P));else if(A.version<d.version){if(A.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(A.buffer,d,P),A.version=d.version}}return{get:c,remove:s,update:h}}var to=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,no=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,io=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ro=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ao=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,so=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,co=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lo=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,po=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ho=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_o=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,mo=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vo=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,go=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,So=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mo=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,To=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ao=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ro=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Co=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,bo=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Po=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lo=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uo=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Do=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wo="gl_FragColor = linearToOutputTexel( gl_FragColor );",Io=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,No=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,yo=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Oo=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fo=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bo=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Go=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ho=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vo=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ko=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wo=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zo=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xo=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yo=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ko=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qo=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$o=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zo=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qo=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jo=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jo=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,es=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ts=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ns=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,is=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,as=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,os=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ss=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cs=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ls=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fs=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ds=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,us=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ps=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hs=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_s=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ms=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vs=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gs=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Es=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ss=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ms=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ts=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xs=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,As=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Rs=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cs=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bs=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ps=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ls=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Us=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ds=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ws=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Is=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ns=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ys=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Os=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fs=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Bs=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gs=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Hs=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Vs=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ks=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ws=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zs=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Xs=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ys=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ks=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qs=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$s=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zs=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Qs=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Js=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,js=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ec=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nc=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ic=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rc=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ac=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cc=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lc=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,fc=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,dc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pc=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hc=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_c=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,mc=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vc=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gc=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ec=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Sc=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mc=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Tc=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xc=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ac=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rc=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Cc=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bc=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pc=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lc=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Uc=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dc=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wc=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ic=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Nc=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ne={alphahash_fragment:to,alphahash_pars_fragment:no,alphamap_fragment:io,alphamap_pars_fragment:ro,alphatest_fragment:ao,alphatest_pars_fragment:oo,aomap_fragment:so,aomap_pars_fragment:co,batching_pars_vertex:lo,batching_vertex:fo,begin_vertex:uo,beginnormal_vertex:po,bsdfs:ho,iridescence_fragment:_o,bumpmap_pars_fragment:mo,clipping_planes_fragment:vo,clipping_planes_pars_fragment:go,clipping_planes_pars_vertex:Eo,clipping_planes_vertex:So,color_fragment:Mo,color_pars_fragment:To,color_pars_vertex:xo,color_vertex:Ao,common:Ro,cube_uv_reflection_fragment:Co,defaultnormal_vertex:bo,displacementmap_pars_vertex:Po,displacementmap_vertex:Lo,emissivemap_fragment:Uo,emissivemap_pars_fragment:Do,colorspace_fragment:wo,colorspace_pars_fragment:Io,envmap_fragment:No,envmap_common_pars_fragment:yo,envmap_pars_fragment:Oo,envmap_pars_vertex:Fo,envmap_physical_pars_fragment:qo,envmap_vertex:Bo,fog_vertex:Go,fog_pars_vertex:Ho,fog_fragment:Vo,fog_pars_fragment:ko,gradientmap_pars_fragment:Wo,lightmap_pars_fragment:zo,lights_lambert_fragment:Xo,lights_lambert_pars_fragment:Yo,lights_pars_begin:Ko,lights_toon_fragment:$o,lights_toon_pars_fragment:Zo,lights_phong_fragment:Qo,lights_phong_pars_fragment:Jo,lights_physical_fragment:jo,lights_physical_pars_fragment:es,lights_fragment_begin:ts,lights_fragment_maps:ns,lights_fragment_end:is,logdepthbuf_fragment:rs,logdepthbuf_pars_fragment:as,logdepthbuf_pars_vertex:os,logdepthbuf_vertex:ss,map_fragment:cs,map_pars_fragment:ls,map_particle_fragment:fs,map_particle_pars_fragment:ds,metalnessmap_fragment:us,metalnessmap_pars_fragment:ps,morphinstance_vertex:hs,morphcolor_vertex:_s,morphnormal_vertex:ms,morphtarget_pars_vertex:vs,morphtarget_vertex:gs,normal_fragment_begin:Es,normal_fragment_maps:Ss,normal_pars_fragment:Ms,normal_pars_vertex:Ts,normal_vertex:xs,normalmap_pars_fragment:As,clearcoat_normal_fragment_begin:Rs,clearcoat_normal_fragment_maps:Cs,clearcoat_pars_fragment:bs,iridescence_pars_fragment:Ps,opaque_fragment:Ls,packing:Us,premultiplied_alpha_fragment:Ds,project_vertex:ws,dithering_fragment:Is,dithering_pars_fragment:Ns,roughnessmap_fragment:ys,roughnessmap_pars_fragment:Os,shadowmap_pars_fragment:Fs,shadowmap_pars_vertex:Bs,shadowmap_vertex:Gs,shadowmask_pars_fragment:Hs,skinbase_vertex:Vs,skinning_pars_vertex:ks,skinning_vertex:Ws,skinnormal_vertex:zs,specularmap_fragment:Xs,specularmap_pars_fragment:Ys,tonemapping_fragment:Ks,tonemapping_pars_fragment:qs,transmission_fragment:$s,transmission_pars_fragment:Zs,uv_pars_fragment:Qs,uv_pars_vertex:Js,uv_vertex:js,worldpos_vertex:ec,background_vert:tc,background_frag:nc,backgroundCube_vert:ic,backgroundCube_frag:rc,cube_vert:ac,cube_frag:oc,depth_vert:sc,depth_frag:cc,distanceRGBA_vert:lc,distanceRGBA_frag:fc,equirect_vert:dc,equirect_frag:uc,linedashed_vert:pc,linedashed_frag:hc,meshbasic_vert:_c,meshbasic_frag:mc,meshlambert_vert:vc,meshlambert_frag:gc,meshmatcap_vert:Ec,meshmatcap_frag:Sc,meshnormal_vert:Mc,meshnormal_frag:Tc,meshphong_vert:xc,meshphong_frag:Ac,meshphysical_vert:Rc,meshphysical_frag:Cc,meshtoon_vert:bc,meshtoon_frag:Pc,points_vert:Lc,points_frag:Uc,shadow_vert:Dc,shadow_frag:wc,sprite_vert:Ic,sprite_frag:Nc},re={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},gt={basic:{uniforms:ft([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:ft([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:ft([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:ft([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:ft([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:ft([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:ft([re.points,re.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:ft([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:ft([re.common,re.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:ft([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:ft([re.sprite,re.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:ft([re.common,re.displacementmap,{referencePosition:{value:new We},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:ft([re.lights,re.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};gt.physical={uniforms:ft([gt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};const rn={r:0,b:0,g:0},bt=new Sr,yc=new qt;function Oc(e,n,t,i,c,s,h){const d=new $e(0);let P=s===!0?0:1,A,U,g=null,E=0,M=null;function F(R){let m=R.isScene===!0?R.background:null;return m&&m.isTexture&&(m=(R.backgroundBlurriness>0?t:n).get(m)),m}function D(R){let m=!1;const y=F(R);y===null?r(d,P):y&&y.isColor&&(r(y,1),m=!0);const C=e.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,h):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,h),(e.autoClear||m)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function l(R,m){const y=F(m);y&&(y.isCubeTexture||y.mapping===_n)?(U===void 0&&(U=new xt(new ar(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:Di(gt.backgroundCube.uniforms),vertexShader:gt.backgroundCube.vertexShader,fragmentShader:gt.backgroundCube.fragmentShader,side:mt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(C,N,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(U)),bt.copy(m.backgroundRotation),bt.x*=-1,bt.y*=-1,bt.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(bt.y*=-1,bt.z*=-1),U.material.uniforms.envMap.value=y,U.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,U.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(yc.makeRotationFromEuler(bt)),U.material.toneMapped=it.getTransfer(y.colorSpace)!==Ye,(g!==y||E!==y.version||M!==e.toneMapping)&&(U.material.needsUpdate=!0,g=y,E=y.version,M=e.toneMapping),U.layers.enableAll(),R.unshift(U,U.geometry,U.material,0,0,null)):y&&y.isTexture&&(A===void 0&&(A=new xt(new pr(2,2),new Nt({name:"BackgroundMaterial",uniforms:Di(gt.background.uniforms),vertexShader:gt.background.vertexShader,fragmentShader:gt.background.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(A)),A.material.uniforms.t2D.value=y,A.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,A.material.toneMapped=it.getTransfer(y.colorSpace)!==Ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),A.material.uniforms.uvTransform.value.copy(y.matrix),(g!==y||E!==y.version||M!==e.toneMapping)&&(A.material.needsUpdate=!0,g=y,E=y.version,M=e.toneMapping),A.layers.enableAll(),R.unshift(A,A.geometry,A.material,0,0,null))}function r(R,m){R.getRGB(rn,Er(e)),i.buffers.color.setClear(rn.r,rn.g,rn.b,m,h)}function L(){U!==void 0&&(U.geometry.dispose(),U.material.dispose(),U=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0)}return{getClearColor:function(){return d},setClearColor:function(R,m=1){d.set(R),P=m,r(d,P)},getClearAlpha:function(){return P},setClearAlpha:function(R){P=R,r(d,P)},render:D,addToRenderList:l,dispose:L}}function Fc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},c=E(null);let s=c,h=!1;function d(u,T,O,X,Y){let Z=!1;const z=g(X,O,T);s!==z&&(s=z,A(s.object)),Z=M(u,X,O,Y),Z&&F(u,X,O,Y),Y!==null&&n.update(Y,e.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,m(u,T,O,X),Y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Y).buffer))}function P(){return e.createVertexArray()}function A(u){return e.bindVertexArray(u)}function U(u){return e.deleteVertexArray(u)}function g(u,T,O){const X=O.wireframe===!0;let Y=i[u.id];Y===void 0&&(Y={},i[u.id]=Y);let Z=Y[T.id];Z===void 0&&(Z={},Y[T.id]=Z);let z=Z[X];return z===void 0&&(z=E(P()),Z[X]=z),z}function E(u){const T=[],O=[],X=[];for(let Y=0;Y<t;Y++)T[Y]=0,O[Y]=0,X[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:O,attributeDivisors:X,object:u,attributes:{},index:null}}function M(u,T,O,X){const Y=s.attributes,Z=T.attributes;let z=0;const ie=O.getAttributes();for(const H in ie)if(ie[H].location>=0){const Te=Y[H];let Ue=Z[H];if(Ue===void 0&&(H==="instanceMatrix"&&u.instanceMatrix&&(Ue=u.instanceMatrix),H==="instanceColor"&&u.instanceColor&&(Ue=u.instanceColor)),Te===void 0||Te.attribute!==Ue||Ue&&Te.data!==Ue.data)return!0;z++}return s.attributesNum!==z||s.index!==X}function F(u,T,O,X){const Y={},Z=T.attributes;let z=0;const ie=O.getAttributes();for(const H in ie)if(ie[H].location>=0){let Te=Z[H];Te===void 0&&(H==="instanceMatrix"&&u.instanceMatrix&&(Te=u.instanceMatrix),H==="instanceColor"&&u.instanceColor&&(Te=u.instanceColor));const Ue={};Ue.attribute=Te,Te&&Te.data&&(Ue.data=Te.data),Y[H]=Ue,z++}s.attributes=Y,s.attributesNum=z,s.index=X}function D(){const u=s.newAttributes;for(let T=0,O=u.length;T<O;T++)u[T]=0}function l(u){r(u,0)}function r(u,T){const O=s.newAttributes,X=s.enabledAttributes,Y=s.attributeDivisors;O[u]=1,X[u]===0&&(e.enableVertexAttribArray(u),X[u]=1),Y[u]!==T&&(e.vertexAttribDivisor(u,T),Y[u]=T)}function L(){const u=s.newAttributes,T=s.enabledAttributes;for(let O=0,X=T.length;O<X;O++)T[O]!==u[O]&&(e.disableVertexAttribArray(O),T[O]=0)}function R(u,T,O,X,Y,Z,z){z===!0?e.vertexAttribIPointer(u,T,O,Y,Z):e.vertexAttribPointer(u,T,O,X,Y,Z)}function m(u,T,O,X){D();const Y=X.attributes,Z=O.getAttributes(),z=T.defaultAttributeValues;for(const ie in Z){const H=Z[ie];if(H.location>=0){let ge=Y[ie];if(ge===void 0&&(ie==="instanceMatrix"&&u.instanceMatrix&&(ge=u.instanceMatrix),ie==="instanceColor"&&u.instanceColor&&(ge=u.instanceColor)),ge!==void 0){const Te=ge.normalized,Ue=ge.itemSize,Oe=n.get(ge);if(Oe===void 0)continue;const Ze=Oe.buffer,je=Oe.type,Ve=Oe.bytesPerElement,V=je===e.INT||je===e.UNSIGNED_INT||ge.gpuType===hr;if(ge.isInterleavedBufferAttribute){const q=ge.data,fe=q.stride,Ce=ge.offset;if(q.isInstancedInterleavedBuffer){for(let Se=0;Se<H.locationSize;Se++)r(H.location+Se,q.meshPerAttribute);u.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Se=0;Se<H.locationSize;Se++)l(H.location+Se);e.bindBuffer(e.ARRAY_BUFFER,Ze);for(let Se=0;Se<H.locationSize;Se++)R(H.location+Se,Ue/H.locationSize,je,Te,fe*Ve,(Ce+Ue/H.locationSize*Se)*Ve,V)}else{if(ge.isInstancedBufferAttribute){for(let q=0;q<H.locationSize;q++)r(H.location+q,ge.meshPerAttribute);u.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let q=0;q<H.locationSize;q++)l(H.location+q);e.bindBuffer(e.ARRAY_BUFFER,Ze);for(let q=0;q<H.locationSize;q++)R(H.location+q,Ue/H.locationSize,je,Te,Ue*Ve,Ue/H.locationSize*q*Ve,V)}}else if(z!==void 0){const Te=z[ie];if(Te!==void 0)switch(Te.length){case 2:e.vertexAttrib2fv(H.location,Te);break;case 3:e.vertexAttrib3fv(H.location,Te);break;case 4:e.vertexAttrib4fv(H.location,Te);break;default:e.vertexAttrib1fv(H.location,Te)}}}}L()}function y(){W();for(const u in i){const T=i[u];for(const O in T){const X=T[O];for(const Y in X)U(X[Y].object),delete X[Y];delete T[O]}delete i[u]}}function C(u){if(i[u.id]===void 0)return;const T=i[u.id];for(const O in T){const X=T[O];for(const Y in X)U(X[Y].object),delete X[Y];delete T[O]}delete i[u.id]}function N(u){for(const T in i){const O=i[T];if(O[u.id]===void 0)continue;const X=O[u.id];for(const Y in X)U(X[Y].object),delete X[Y];delete O[u.id]}}function W(){f(),h=!0,s!==c&&(s=c,A(s.object))}function f(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:W,resetDefaultState:f,dispose:y,releaseStatesOfGeometry:C,releaseStatesOfProgram:N,initAttributes:D,enableAttribute:l,disableUnusedAttributes:L}}function Bc(e,n,t){let i;function c(A){i=A}function s(A,U){e.drawArrays(i,A,U),t.update(U,i,1)}function h(A,U,g){g!==0&&(e.drawArraysInstanced(i,A,U,g),t.update(U,i,g))}function d(A,U,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,A,0,U,0,g);let M=0;for(let F=0;F<g;F++)M+=U[F];t.update(M,i,1)}function P(A,U,g,E){if(g===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let F=0;F<A.length;F++)h(A[F],U[F],E[F]);else{M.multiDrawArraysInstancedWEBGL(i,A,0,U,0,E,0,g);let F=0;for(let D=0;D<g;D++)F+=U[D]*E[D];t.update(F,i,1)}}this.setMode=c,this.render=s,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=P}function Gc(e,n,t,i){let c;function s(){if(c!==void 0)return c;if(n.has("EXT_texture_filter_anisotropic")===!0){const N=n.get("EXT_texture_filter_anisotropic");c=e.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function h(N){return!(N!==Tt&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(N){const W=N===hn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(N!==It&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Dt&&!W)}function P(N){if(N==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=t.precision!==void 0?t.precision:"highp";const U=P(A);U!==A&&(console.warn("THREE.WebGLRenderer:",A,"not supported, using",U,"instead."),A=U);const g=t.logarithmicDepthBuffer===!0,E=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),M=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),F=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=e.getParameter(e.MAX_TEXTURE_SIZE),l=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),r=e.getParameter(e.MAX_VERTEX_ATTRIBS),L=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),R=e.getParameter(e.MAX_VARYING_VECTORS),m=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=F>0,C=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:P,textureFormatReadable:h,textureTypeReadable:d,precision:A,logarithmicDepthBuffer:g,reversedDepthBuffer:E,maxTextures:M,maxVertexTextures:F,maxTextureSize:D,maxCubemapSize:l,maxAttributes:r,maxVertexUniforms:L,maxVaryings:R,maxFragmentUniforms:m,vertexTextures:y,maxSamples:C}}function Hc(e){const n=this;let t=null,i=0,c=!1,s=!1;const h=new ha,d=new Be,P={value:null,needsUpdate:!1};this.uniform=P,this.numPlanes=0,this.numIntersection=0,this.init=function(g,E){const M=g.length!==0||E||i!==0||c;return c=E,i=g.length,M},this.beginShadows=function(){s=!0,U(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,E){t=U(g,E,0)},this.setState=function(g,E,M){const F=g.clippingPlanes,D=g.clipIntersection,l=g.clipShadows,r=e.get(g);if(!c||F===null||F.length===0||s&&!l)s?U(null):A();else{const L=s?0:i,R=L*4;let m=r.clippingState||null;P.value=m,m=U(F,E,R,M);for(let y=0;y!==R;++y)m[y]=t[y];r.clippingState=m,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=L}};function A(){P.value!==t&&(P.value=t,P.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function U(g,E,M,F){const D=g!==null?g.length:0;let l=null;if(D!==0){if(l=P.value,F!==!0||l===null){const r=M+D*4,L=E.matrixWorldInverse;d.getNormalMatrix(L),(l===null||l.length<r)&&(l=new Float32Array(r));for(let R=0,m=M;R!==D;++R,m+=4)h.copy(g[R]).applyMatrix4(L,d),h.normal.toArray(l,m),l[m+3]=h.constant}P.value=l,P.needsUpdate=!0}return n.numPlanes=D,n.numIntersection=0,l}}function Vc(e){let n=new WeakMap;function t(h,d){return d===Hn?h.mapping=Qt:d===Vn&&(h.mapping=Vt),h}function i(h){if(h&&h.isTexture){const d=h.mapping;if(d===Hn||d===Vn)if(n.has(h)){const P=n.get(h).texture;return t(P,h.mapping)}else{const P=h.image;if(P&&P.height>0){const A=new La(P.height);return A.fromEquirectangularTexture(e,h),n.set(h,A),h.addEventListener("dispose",c),t(A.texture,h.mapping)}else return null}}return h}function c(h){const d=h.target;d.removeEventListener("dispose",c);const P=n.get(d);P!==void 0&&(n.delete(d),P.dispose())}function s(){n=new WeakMap}return{get:i,dispose:s}}const Gt=4,Ni=[.125,.215,.35,.446,.526,.582],Ut=20,Rn=new Or,yi=new $e;let Cn=null,bn=0,Pn=0,Ln=!1;const Lt=(1+Math.sqrt(5))/2,Ot=1/Lt,Oi=[new We(-Lt,Ot,0),new We(Lt,Ot,0),new We(-Ot,0,Lt),new We(Ot,0,Lt),new We(0,Lt,-Ot),new We(0,Lt,Ot),new We(-1,1,-1),new We(1,1,-1),new We(-1,1,1),new We(1,1,1)],kc=new We;class Fi{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,c=100,s={}){const{size:h=256,position:d=kc}=s;Cn=this._renderer.getRenderTarget(),bn=this._renderer.getActiveCubeFace(),Pn=this._renderer.getActiveMipmapLevel(),Ln=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const P=this._allocateTargets();return P.depthBuffer=!0,this._sceneToCubeUV(n,i,c,P,d),t>0&&this._blur(P,0,0,t),this._applyPMREM(P),this._cleanup(P),P}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hi(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gi(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Cn,bn,Pn),this._renderer.xr.enabled=Ln,n.scissorTest=!1,an(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Qt||n.mapping===Vt?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Cn=this._renderer.getRenderTarget(),bn=this._renderer.getActiveCubeFace(),Pn=this._renderer.getActiveMipmapLevel(),Ln=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:hn,format:Tt,colorSpace:Zt,depthBuffer:!1},c=Bi(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bi(n,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wc(s)),this._blurMaterial=zc(s,n,t)}return c}_compileMaterial(n){const t=new xt(this._lodPlanes[0],n);this._renderer.compile(t,Rn)}_sceneToCubeUV(n,t,i,c,s){const P=new sn(90,1,t,i),A=[1,-1,1,1,1,1],U=[1,1,1,-1,-1,-1],g=this._renderer,E=g.autoClear,M=g.toneMapping;g.getClearColor(yi),g.toneMapping=At,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(c),g.clearDepth(),g.setRenderTarget(null));const D=new wn({name:"PMREM.Background",side:mt,depthWrite:!1,depthTest:!1}),l=new xt(new ar,D);let r=!1;const L=n.background;L?L.isColor&&(D.color.copy(L),n.background=null,r=!0):(D.color.copy(yi),r=!0);for(let R=0;R<6;R++){const m=R%3;m===0?(P.up.set(0,A[R],0),P.position.set(s.x,s.y,s.z),P.lookAt(s.x+U[R],s.y,s.z)):m===1?(P.up.set(0,0,A[R]),P.position.set(s.x,s.y,s.z),P.lookAt(s.x,s.y+U[R],s.z)):(P.up.set(0,A[R],0),P.position.set(s.x,s.y,s.z),P.lookAt(s.x,s.y,s.z+U[R]));const y=this._cubeSize;an(c,m*y,R>2?y:0,y,y),g.setRenderTarget(c),r&&g.render(l,P),g.render(n,P)}l.geometry.dispose(),l.material.dispose(),g.toneMapping=M,g.autoClear=E,n.background=L}_textureToCubeUV(n,t){const i=this._renderer,c=n.mapping===Qt||n.mapping===Vt;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hi()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gi());const s=c?this._cubemapMaterial:this._equirectMaterial,h=new xt(this._lodPlanes[0],s),d=s.uniforms;d.envMap.value=n;const P=this._cubeSize;an(t,0,0,3*P,2*P),i.setRenderTarget(t),i.render(h,Rn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const c=this._lodPlanes.length;for(let s=1;s<c;s++){const h=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),d=Oi[(c-s-1)%Oi.length];this._blur(n,s-1,s,h,d)}t.autoClear=i}_blur(n,t,i,c,s){const h=this._pingPongRenderTarget;this._halfBlur(n,h,t,i,c,"latitudinal",s),this._halfBlur(h,n,i,i,c,"longitudinal",s)}_halfBlur(n,t,i,c,s,h,d){const P=this._renderer,A=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const U=3,g=new xt(this._lodPlanes[c],A),E=A.uniforms,M=this._sizeLods[i]-1,F=isFinite(s)?Math.PI/(2*M):2*Math.PI/(2*Ut-1),D=s/F,l=isFinite(s)?1+Math.floor(U*D):Ut;l>Ut&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${l} samples when the maximum is set to ${Ut}`);const r=[];let L=0;for(let N=0;N<Ut;++N){const W=N/D,f=Math.exp(-W*W/2);r.push(f),N===0?L+=f:N<l&&(L+=2*f)}for(let N=0;N<r.length;N++)r[N]=r[N]/L;E.envMap.value=n.texture,E.samples.value=l,E.weights.value=r,E.latitudinal.value=h==="latitudinal",d&&(E.poleAxis.value=d);const{_lodMax:R}=this;E.dTheta.value=F,E.mipInt.value=R-i;const m=this._sizeLods[c],y=3*m*(c>R-Gt?c-R+Gt:0),C=4*(this._cubeSize-m);an(t,y,C,3*m,2*m),P.setRenderTarget(t),P.render(g,Rn)}}function Wc(e){const n=[],t=[],i=[];let c=e;const s=e-Gt+1+Ni.length;for(let h=0;h<s;h++){const d=Math.pow(2,c);t.push(d);let P=1/d;h>e-Gt?P=Ni[h-e+Gt-1]:h===0&&(P=0),i.push(P);const A=1/(d-2),U=-A,g=1+A,E=[U,U,g,U,g,g,U,U,g,g,U,g],M=6,F=6,D=3,l=2,r=1,L=new Float32Array(D*F*M),R=new Float32Array(l*F*M),m=new Float32Array(r*F*M);for(let C=0;C<M;C++){const N=C%3*2/3-1,W=C>2?0:-1,f=[N,W,0,N+2/3,W,0,N+2/3,W+1,0,N,W,0,N+2/3,W+1,0,N,W+1,0];L.set(f,D*F*C),R.set(E,l*F*C);const u=[C,C,C,C,C,C];m.set(u,r*F*C)}const y=new sr;y.setAttribute("position",new cn(L,D)),y.setAttribute("uv",new cn(R,l)),y.setAttribute("faceIndex",new cn(m,r)),n.push(y),c>Gt&&c--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function Bi(e,n,t){const i=new Ht(e,n,t);return i.texture.mapping=_n,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function an(e,n,t,i,c){e.viewport.set(n,t,i,c),e.scissor.set(n,t,i,c)}function zc(e,n,t){const i=new Float32Array(Ut),c=new We(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:Ut,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:zn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:wt,depthTest:!1,depthWrite:!1})}function Gi(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wt,depthTest:!1,depthWrite:!1})}function Hi(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wt,depthTest:!1,depthWrite:!1})}function zn(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Xc(e){let n=new WeakMap,t=null;function i(d){if(d&&d.isTexture){const P=d.mapping,A=P===Hn||P===Vn,U=P===Qt||P===Vt;if(A||U){let g=n.get(d);const E=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==E)return t===null&&(t=new Fi(e)),g=A?t.fromEquirectangular(d,g):t.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return A&&M&&M.height>0||U&&M&&c(M)?(t===null&&(t=new Fi(e)),g=A?t.fromEquirectangular(d):t.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",s),g.texture):null}}}return d}function c(d){let P=0;const A=6;for(let U=0;U<A;U++)d[U]!==void 0&&P++;return P===A}function s(d){const P=d.target;P.removeEventListener("dispose",s);const A=n.get(P);A!==void 0&&(n.delete(P),A.dispose())}function h(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:h}}function Yc(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let c;switch(i){case"WEBGL_depth_texture":c=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=e.getExtension(i)}return n[i]=c,c}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const c=t(i);return c===null&&Dn("THREE.WebGLRenderer: "+i+" extension not supported."),c}}}function Kc(e,n,t,i){const c={},s=new WeakMap;function h(g){const E=g.target;E.index!==null&&n.remove(E.index);for(const F in E.attributes)n.remove(E.attributes[F]);E.removeEventListener("dispose",h),delete c[E.id];const M=s.get(E);M&&(n.remove(M),s.delete(E)),i.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function d(g,E){return c[E.id]===!0||(E.addEventListener("dispose",h),c[E.id]=!0,t.memory.geometries++),E}function P(g){const E=g.attributes,M=E.skinIndex;M&&M.isBufferAttribute&&!M.isFloat16BufferAttribute&&(M.uploadAsFloat=!0);for(const F in E)n.update(E[F],e.ARRAY_BUFFER)}function A(g){const E=[],M=g.index,F=g.attributes.position;let D=0;if(M!==null){const L=M.array;D=M.version;for(let R=0,m=L.length;R<m;R+=3){const y=L[R+0],C=L[R+1],N=L[R+2];E.push(y,C,C,N,N,y)}}else if(F!==void 0){const L=F.array;D=F.version;for(let R=0,m=L.length/3-1;R<m;R+=3){const y=R+0,C=R+1,N=R+2;E.push(y,C,C,N,N,y)}}else return;const l=new(ya(E)?Ia:Na)(E,1);l.version=D;const r=s.get(g);r&&n.remove(r),s.set(g,l)}function U(g){const E=s.get(g);if(E){const M=g.index;M!==null&&E.version<M.version&&A(g)}else A(g);return s.get(g)}return{get:d,update:P,getWireframeAttribute:U}}function qc(e,n,t){let i;function c(E){i=E}let s,h;function d(E){s=E.type,h=E.bytesPerElement}function P(E,M){e.drawElements(i,M,s,E*h),t.update(M,i,1)}function A(E,M,F){F!==0&&(e.drawElementsInstanced(i,M,s,E*h,F),t.update(M,i,F))}function U(E,M,F){if(F===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,M,0,s,E,0,F);let l=0;for(let r=0;r<F;r++)l+=M[r];t.update(l,i,1)}function g(E,M,F,D){if(F===0)return;const l=n.get("WEBGL_multi_draw");if(l===null)for(let r=0;r<E.length;r++)A(E[r]/h,M[r],D[r]);else{l.multiDrawElementsInstancedWEBGL(i,M,0,s,E,0,D,0,F);let r=0;for(let L=0;L<F;L++)r+=M[L]*D[L];t.update(r,i,1)}}this.setMode=c,this.setIndex=d,this.render=P,this.renderInstances=A,this.renderMultiDraw=U,this.renderMultiDrawInstances=g}function $c(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,h,d){switch(t.calls++,h){case e.TRIANGLES:t.triangles+=d*(s/3);break;case e.LINES:t.lines+=d*(s/2);break;case e.LINE_STRIP:t.lines+=d*(s-1);break;case e.LINE_LOOP:t.lines+=d*s;break;case e.POINTS:t.points+=d*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function c(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:c,update:i}}function Zc(e,n,t){const i=new WeakMap,c=new dt;function s(h,d,P){const A=h.morphTargetInfluences,U=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=U!==void 0?U.length:0;let E=i.get(d);if(E===void 0||E.count!==g){let f=function(){N.dispose(),i.delete(d),d.removeEventListener("dispose",f)};E!==void 0&&E.texture.dispose();const M=d.morphAttributes.position!==void 0,F=d.morphAttributes.normal!==void 0,D=d.morphAttributes.color!==void 0,l=d.morphAttributes.position||[],r=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let R=0;M===!0&&(R=1),F===!0&&(R=2),D===!0&&(R=3);let m=d.attributes.position.count*R,y=1;m>n.maxTextureSize&&(y=Math.ceil(m/n.maxTextureSize),m=n.maxTextureSize);const C=new Float32Array(m*y*4*g),N=new gr(C,m,y,g);N.type=Dt,N.needsUpdate=!0;const W=R*4;for(let u=0;u<g;u++){const T=l[u],O=r[u],X=L[u],Y=m*y*4*u;for(let Z=0;Z<T.count;Z++){const z=Z*W;M===!0&&(c.fromBufferAttribute(T,Z),C[Y+z+0]=c.x,C[Y+z+1]=c.y,C[Y+z+2]=c.z,C[Y+z+3]=0),F===!0&&(c.fromBufferAttribute(O,Z),C[Y+z+4]=c.x,C[Y+z+5]=c.y,C[Y+z+6]=c.z,C[Y+z+7]=0),D===!0&&(c.fromBufferAttribute(X,Z),C[Y+z+8]=c.x,C[Y+z+9]=c.y,C[Y+z+10]=c.z,C[Y+z+11]=X.itemSize===4?c.w:1)}}E={count:g,texture:N,size:new ut(m,y)},i.set(d,E),d.addEventListener("dispose",f)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)P.getUniforms().setValue(e,"morphTexture",h.morphTexture,t);else{let M=0;for(let D=0;D<A.length;D++)M+=A[D];const F=d.morphTargetsRelative?1:1-M;P.getUniforms().setValue(e,"morphTargetBaseInfluence",F),P.getUniforms().setValue(e,"morphTargetInfluences",A)}P.getUniforms().setValue(e,"morphTargetsTexture",E.texture,t),P.getUniforms().setValue(e,"morphTargetsTextureSize",E.size)}return{update:s}}function Qc(e,n,t,i){let c=new WeakMap;function s(P){const A=i.render.frame,U=P.geometry,g=n.get(P,U);if(c.get(g)!==A&&(n.update(g),c.set(g,A)),P.isInstancedMesh&&(P.hasEventListener("dispose",d)===!1&&P.addEventListener("dispose",d),c.get(P)!==A&&(t.update(P.instanceMatrix,e.ARRAY_BUFFER),P.instanceColor!==null&&t.update(P.instanceColor,e.ARRAY_BUFFER),c.set(P,A))),P.isSkinnedMesh){const E=P.skeleton;c.get(E)!==A&&(E.update(),c.set(E,A))}return g}function h(){c=new WeakMap}function d(P){const A=P.target;A.removeEventListener("dispose",d),t.remove(A.instanceMatrix),A.instanceColor!==null&&t.remove(A.instanceColor)}return{update:s,dispose:h}}const xr=new Ka,Vi=new or(1,1),Ar=new gr,Rr=new Ya,Cr=new Xa,ki=[],Wi=[],zi=new Float32Array(16),Xi=new Float32Array(9),Yi=new Float32Array(4);function kt(e,n,t){const i=e[0];if(i<=0||i>0)return e;const c=n*t;let s=ki[c];if(s===void 0&&(s=new Float32Array(c),ki[c]=s),n!==0){i.toArray(s,0);for(let h=1,d=0;h!==n;++h)d+=t,e[h].toArray(s,d)}return s}function rt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function at(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function mn(e,n){let t=Wi[n];t===void 0&&(t=new Int32Array(n),Wi[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Jc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function jc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2fv(this.addr,n),at(t,n)}}function el(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(rt(t,n))return;e.uniform3fv(this.addr,n),at(t,n)}}function tl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4fv(this.addr,n),at(t,n)}}function nl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),at(t,n)}else{if(rt(t,i))return;Yi.set(i),e.uniformMatrix2fv(this.addr,!1,Yi),at(t,i)}}function il(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),at(t,n)}else{if(rt(t,i))return;Xi.set(i),e.uniformMatrix3fv(this.addr,!1,Xi),at(t,i)}}function rl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),at(t,n)}else{if(rt(t,i))return;zi.set(i),e.uniformMatrix4fv(this.addr,!1,zi),at(t,i)}}function al(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function ol(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2iv(this.addr,n),at(t,n)}}function sl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(rt(t,n))return;e.uniform3iv(this.addr,n),at(t,n)}}function cl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4iv(this.addr,n),at(t,n)}}function ll(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function fl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2uiv(this.addr,n),at(t,n)}}function dl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(rt(t,n))return;e.uniform3uiv(this.addr,n),at(t,n)}}function ul(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4uiv(this.addr,n),at(t,n)}}function pl(e,n,t){const i=this.cache,c=t.allocateTextureUnit();i[0]!==c&&(e.uniform1i(this.addr,c),i[0]=c);let s;this.type===e.SAMPLER_2D_SHADOW?(Vi.compareFunction=cr,s=Vi):s=xr,t.setTexture2D(n||s,c)}function hl(e,n,t){const i=this.cache,c=t.allocateTextureUnit();i[0]!==c&&(e.uniform1i(this.addr,c),i[0]=c),t.setTexture3D(n||Rr,c)}function _l(e,n,t){const i=this.cache,c=t.allocateTextureUnit();i[0]!==c&&(e.uniform1i(this.addr,c),i[0]=c),t.setTextureCube(n||Cr,c)}function ml(e,n,t){const i=this.cache,c=t.allocateTextureUnit();i[0]!==c&&(e.uniform1i(this.addr,c),i[0]=c),t.setTexture2DArray(n||Ar,c)}function vl(e){switch(e){case 5126:return Jc;case 35664:return jc;case 35665:return el;case 35666:return tl;case 35674:return nl;case 35675:return il;case 35676:return rl;case 5124:case 35670:return al;case 35667:case 35671:return ol;case 35668:case 35672:return sl;case 35669:case 35673:return cl;case 5125:return ll;case 36294:return fl;case 36295:return dl;case 36296:return ul;case 35678:case 36198:case 36298:case 36306:case 35682:return pl;case 35679:case 36299:case 36307:return hl;case 35680:case 36300:case 36308:case 36293:return _l;case 36289:case 36303:case 36311:case 36292:return ml}}function gl(e,n){e.uniform1fv(this.addr,n)}function El(e,n){const t=kt(n,this.size,2);e.uniform2fv(this.addr,t)}function Sl(e,n){const t=kt(n,this.size,3);e.uniform3fv(this.addr,t)}function Ml(e,n){const t=kt(n,this.size,4);e.uniform4fv(this.addr,t)}function Tl(e,n){const t=kt(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function xl(e,n){const t=kt(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Al(e,n){const t=kt(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Rl(e,n){e.uniform1iv(this.addr,n)}function Cl(e,n){e.uniform2iv(this.addr,n)}function bl(e,n){e.uniform3iv(this.addr,n)}function Pl(e,n){e.uniform4iv(this.addr,n)}function Ll(e,n){e.uniform1uiv(this.addr,n)}function Ul(e,n){e.uniform2uiv(this.addr,n)}function Dl(e,n){e.uniform3uiv(this.addr,n)}function wl(e,n){e.uniform4uiv(this.addr,n)}function Il(e,n,t){const i=this.cache,c=n.length,s=mn(t,c);rt(i,s)||(e.uniform1iv(this.addr,s),at(i,s));for(let h=0;h!==c;++h)t.setTexture2D(n[h]||xr,s[h])}function Nl(e,n,t){const i=this.cache,c=n.length,s=mn(t,c);rt(i,s)||(e.uniform1iv(this.addr,s),at(i,s));for(let h=0;h!==c;++h)t.setTexture3D(n[h]||Rr,s[h])}function yl(e,n,t){const i=this.cache,c=n.length,s=mn(t,c);rt(i,s)||(e.uniform1iv(this.addr,s),at(i,s));for(let h=0;h!==c;++h)t.setTextureCube(n[h]||Cr,s[h])}function Ol(e,n,t){const i=this.cache,c=n.length,s=mn(t,c);rt(i,s)||(e.uniform1iv(this.addr,s),at(i,s));for(let h=0;h!==c;++h)t.setTexture2DArray(n[h]||Ar,s[h])}function Fl(e){switch(e){case 5126:return gl;case 35664:return El;case 35665:return Sl;case 35666:return Ml;case 35674:return Tl;case 35675:return xl;case 35676:return Al;case 5124:case 35670:return Rl;case 35667:case 35671:return Cl;case 35668:case 35672:return bl;case 35669:case 35673:return Pl;case 5125:return Ll;case 36294:return Ul;case 36295:return Dl;case 36296:return wl;case 35678:case 36198:case 36298:case 36306:case 35682:return Il;case 35679:case 36299:case 36307:return Nl;case 35680:case 36300:case 36308:case 36293:return yl;case 36289:case 36303:case 36311:case 36292:return Ol}}class Bl{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vl(t.type)}}class Gl{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fl(t.type)}}class Hl{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const c=this.seq;for(let s=0,h=c.length;s!==h;++s){const d=c[s];d.setValue(n,t[d.id],i)}}}const Un=/(\w+)(\])?(\[|\.)?/g;function Ki(e,n){e.seq.push(n),e.map[n.id]=n}function Vl(e,n,t){const i=e.name,c=i.length;for(Un.lastIndex=0;;){const s=Un.exec(i),h=Un.lastIndex;let d=s[1];const P=s[2]==="]",A=s[3];if(P&&(d=d|0),A===void 0||A==="["&&h+2===c){Ki(t,A===void 0?new Bl(d,e,n):new Gl(d,e,n));break}else{let g=t.map[d];g===void 0&&(g=new Hl(d),Ki(t,g)),t=g}}}class fn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let c=0;c<i;++c){const s=n.getActiveUniform(t,c),h=n.getUniformLocation(t,s.name);Vl(s,h,this)}}setValue(n,t,i,c){const s=this.map[t];s!==void 0&&s.setValue(n,i,c)}setOptional(n,t,i){const c=t[i];c!==void 0&&this.setValue(n,i,c)}static upload(n,t,i,c){for(let s=0,h=t.length;s!==h;++s){const d=t[s],P=i[d.id];P.needsUpdate!==!1&&d.setValue(n,P.value,c)}}static seqWithValue(n,t){const i=[];for(let c=0,s=n.length;c!==s;++c){const h=n[c];h.id in t&&i.push(h)}return i}}function qi(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const kl=37297;let Wl=0;function zl(e,n){const t=e.split(`
`),i=[],c=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let h=c;h<s;h++){const d=h+1;i.push(`${d===n?">":" "} ${d}: ${t[h]}`)}return i.join(`
`)}const $i=new Be;function Xl(e){it._getMatrix($i,it.workingColorSpace,e);const n=`mat3( ${$i.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(e)){case Mr:return[n,"LinearTransferOETF"];case Ye:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Zi(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),s=(e.getShaderInfoLog(n)||"").trim();if(i&&s==="")return"";const h=/ERROR: 0:(\d+)/.exec(s);if(h){const d=parseInt(h[1]);return t.toUpperCase()+`

`+s+`

`+zl(e.getShaderSource(n),d)}else return s}function Yl(e,n){const t=Xl(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Kl(e,n){let t;switch(n){case za:t="Linear";break;case Wa:t="Reinhard";break;case ka:t="Cineon";break;case Va:t="ACESFilmic";break;case Ha:t="AgX";break;case Ga:t="Neutral";break;case Ba:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const on=new We;function ql(){it.getLuminanceCoefficients(on);const e=on.x.toFixed(4),n=on.y.toFixed(4),t=on.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $l(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yt).join(`
`)}function Zl(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Ql(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let c=0;c<i;c++){const s=e.getActiveAttrib(n,c),h=s.name;let d=1;s.type===e.FLOAT_MAT2&&(d=2),s.type===e.FLOAT_MAT3&&(d=3),s.type===e.FLOAT_MAT4&&(d=4),t[h]={type:s.type,location:e.getAttribLocation(n,h),locationSize:d}}return t}function Yt(e){return e!==""}function Qi(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Ji(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Jl=/^[ \t]*#include +<([\w\d./]+)>/gm;function kn(e){return e.replace(Jl,ef)}const jl=new Map;function ef(e,n){let t=Ne[n];if(t===void 0){const i=jl.get(n);if(i!==void 0)t=Ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return kn(t)}const tf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ji(e){return e.replace(tf,nf)}function nf(e,n,t,i){let c="";for(let s=parseInt(n);s<parseInt(t);s++)c+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return c}function er(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function rf(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===lr?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===Fa?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===St&&(n="SHADOWMAP_TYPE_VSM"),n}function af(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Qt:case Vt:n="ENVMAP_TYPE_CUBE";break;case _n:n="ENVMAP_TYPE_CUBE_UV";break}return n}function of(e){let n="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Vt&&(n="ENVMAP_MODE_REFRACTION"),n}function sf(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Qa:n="ENVMAP_BLENDING_MULTIPLY";break;case Za:n="ENVMAP_BLENDING_MIX";break;case $a:n="ENVMAP_BLENDING_ADD";break}return n}function cf(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function lf(e,n,t,i){const c=e.getContext(),s=t.defines;let h=t.vertexShader,d=t.fragmentShader;const P=rf(t),A=af(t),U=of(t),g=sf(t),E=cf(t),M=$l(t),F=Zl(s),D=c.createProgram();let l,r,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,F].filter(Yt).join(`
`),l.length>0&&(l+=`
`),r=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,F].filter(Yt).join(`
`),r.length>0&&(r+=`
`)):(l=[er(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,F,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+U:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+P:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yt).join(`
`),r=[er(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,F,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.envMap?"#define "+U:"",t.envMap?"#define "+g:"",E?"#define CUBEUV_TEXEL_WIDTH "+E.texelWidth:"",E?"#define CUBEUV_TEXEL_HEIGHT "+E.texelHeight:"",E?"#define CUBEUV_MAX_MIP "+E.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+P:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==At?"#define TONE_MAPPING":"",t.toneMapping!==At?Ne.tonemapping_pars_fragment:"",t.toneMapping!==At?Kl("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,Yl("linearToOutputTexel",t.outputColorSpace),ql(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yt).join(`
`)),h=kn(h),h=Qi(h,t),h=Ji(h,t),d=kn(d),d=Qi(d,t),d=Ji(d,t),h=ji(h),d=ji(d),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,l=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+l,r=["#define varying in",t.glslVersion===Ii?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ii?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+r);const R=L+l+h,m=L+r+d,y=qi(c,c.VERTEX_SHADER,R),C=qi(c,c.FRAGMENT_SHADER,m);c.attachShader(D,y),c.attachShader(D,C),t.index0AttributeName!==void 0?c.bindAttribLocation(D,0,t.index0AttributeName):t.morphTargets===!0&&c.bindAttribLocation(D,0,"position"),c.linkProgram(D);function N(O){const X=performance.now();if(e.debug.checkShaderErrors){const Y=c.getProgramInfoLog(D)||"",Z=c.getShaderInfoLog(y)||"",z=c.getShaderInfoLog(C)||"",ie=Y.trim(),H=Z.trim(),ge=z.trim();let Te=!0,Ue=!0;if(c.getProgramParameter(D,c.LINK_STATUS)===!1)if(Te=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(c,D,y,C);else{const Oe=Zi(c,y,"vertex"),Ze=Zi(c,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(D,c.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+ie+`
`+Oe+`
`+Ze)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(H===""||ge==="")&&(Ue=!1);Ue&&(O.diagnostics={runnable:Te,programLog:ie,vertexShader:{log:H,prefix:l},fragmentShader:{log:ge,prefix:r}})}c.deleteShader(y),c.deleteShader(C),W=new fn(c,D),f=Ql(c,D),e.debug.firstUse?.(performance.now()-X)}let W;this.getUniforms=function(){return W===void 0&&N(this),W};let f;this.getAttributes=function(){return f===void 0&&N(this),f};let u=t.rendererExtensionParallelShaderCompile===!1,T=null;return this.isReady=function(){if(u===!1){if(!T&&(!c.getProgramParameter(D,kl)||(T=c.fenceSync(c.SYNC_GPU_COMMANDS_COMPLETE,0),T)))return!1;if(T){if(c.clientWaitSync(T,0,0)===c.TIMEOUT_EXPIRED)return!1;c.deleteSync(T),T=null}u=!c.isContextLost()}return u},this.destroy=function(){T&&c.deleteSync(T),i.releaseStatesOfProgram(this),c.deleteProgram(D),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wl++,this.cacheKey=n,this.usedTimes=1,this.program=D,this.vertexShader=y,this.fragmentShader=C,this}let ff=0;class df{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,c=this._getShaderStage(t),s=this._getShaderStage(i),h=this._getShaderCacheForMaterial(n);return h.has(c)===!1&&(h.add(c),c.usedTimes++),h.has(s)===!1&&(h.add(s),s.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new uf(n),t.set(n,i)),i}}class uf{constructor(n){this.id=ff++,this.code=n,this.usedTimes=0}}function pf(e,n,t,i,c,s,h){const d=new Oa,P=new df,A=new Set,U=[],g=c.logarithmicDepthBuffer,E=c.vertexTextures;let M=c.precision;const F={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function D(f){return A.add(f),f===0?"uv":`uv${f}`}function l(f,u,T,O,X){const Y=O.fog,Z=X.geometry,z=f.isMeshStandardMaterial?O.environment:null,ie=(f.isMeshStandardMaterial?t:n).get(f.envMap||z),H=ie&&ie.mapping===_n?ie.image.height:null,ge=F[f.type];f.precision!==null&&(M=c.getMaxPrecision(f.precision),M!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",M,"instead."));const Te=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ue=Te!==void 0?Te.length:0;let Oe=0;Z.morphAttributes.position!==void 0&&(Oe=1),Z.morphAttributes.normal!==void 0&&(Oe=2),Z.morphAttributes.color!==void 0&&(Oe=3);let Ze,je,Ve,V;if(ge){const Ge=gt[ge];Ze=Ge.vertexShader,je=Ge.fragmentShader}else Ze=f.vertexShader,je=f.fragmentShader,P.update(f),Ve=P.getVertexShaderID(f),V=P.getFragmentShaderID(f);const q=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),Ce=X.isInstancedMesh===!0,Se=X.isBatchedMesh===!0,ye=!!f.map,st=!!f.matcap,_=!!ie,Ke=!!f.aoMap,Le=!!f.lightMap,Ae=!!f.bumpMap,ue=!!f.normalMap,qe=!!f.displacementMap,pe=!!f.emissiveMap,we=!!f.metalnessMap,ot=!!f.roughnessMap,tt=f.anisotropy>0,p=f.clearcoat>0,a=f.dispersion>0,b=f.iridescence>0,G=f.sheen>0,K=f.transmission>0,B=tt&&!!f.anisotropyMap,Ee=p&&!!f.clearcoatMap,te=p&&!!f.clearcoatNormalMap,he=p&&!!f.clearcoatRoughnessMap,_e=b&&!!f.iridescenceMap,j=b&&!!f.iridescenceThicknessMap,se=G&&!!f.sheenColorMap,xe=G&&!!f.sheenRoughnessMap,me=!!f.specularMap,ae=!!f.specularColorMap,De=!!f.specularIntensityMap,v=K&&!!f.transmissionMap,ee=K&&!!f.thicknessMap,ne=!!f.gradientMap,le=!!f.alphaMap,Q=f.alphaTest>0,k=!!f.alphaHash,de=!!f.extensions;let Pe=At;f.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Pe=e.toneMapping);const ze={shaderID:ge,shaderType:f.type,shaderName:f.name,vertexShader:Ze,fragmentShader:je,defines:f.defines,customVertexShaderID:Ve,customFragmentShaderID:V,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:M,batching:Se,batchingColor:Se&&X._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&X.instanceColor!==null,instancingMorph:Ce&&X.morphTexture!==null,supportsVertexTextures:E,outputColorSpace:q===null?e.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Zt,alphaToCoverage:!!f.alphaToCoverage,map:ye,matcap:st,envMap:_,envMapMode:_&&ie.mapping,envMapCubeUVHeight:H,aoMap:Ke,lightMap:Le,bumpMap:Ae,normalMap:ue,displacementMap:E&&qe,emissiveMap:pe,normalMapObjectSpace:ue&&f.normalMapType===wa,normalMapTangentSpace:ue&&f.normalMapType===Da,metalnessMap:we,roughnessMap:ot,anisotropy:tt,anisotropyMap:B,clearcoat:p,clearcoatMap:Ee,clearcoatNormalMap:te,clearcoatRoughnessMap:he,dispersion:a,iridescence:b,iridescenceMap:_e,iridescenceThicknessMap:j,sheen:G,sheenColorMap:se,sheenRoughnessMap:xe,specularMap:me,specularColorMap:ae,specularIntensityMap:De,transmission:K,transmissionMap:v,thicknessMap:ee,gradientMap:ne,opaque:f.transparent===!1&&f.blending===ln&&f.alphaToCoverage===!1,alphaMap:le,alphaTest:Q,alphaHash:k,combine:f.combine,mapUv:ye&&D(f.map.channel),aoMapUv:Ke&&D(f.aoMap.channel),lightMapUv:Le&&D(f.lightMap.channel),bumpMapUv:Ae&&D(f.bumpMap.channel),normalMapUv:ue&&D(f.normalMap.channel),displacementMapUv:qe&&D(f.displacementMap.channel),emissiveMapUv:pe&&D(f.emissiveMap.channel),metalnessMapUv:we&&D(f.metalnessMap.channel),roughnessMapUv:ot&&D(f.roughnessMap.channel),anisotropyMapUv:B&&D(f.anisotropyMap.channel),clearcoatMapUv:Ee&&D(f.clearcoatMap.channel),clearcoatNormalMapUv:te&&D(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&D(f.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&D(f.iridescenceMap.channel),iridescenceThicknessMapUv:j&&D(f.iridescenceThicknessMap.channel),sheenColorMapUv:se&&D(f.sheenColorMap.channel),sheenRoughnessMapUv:xe&&D(f.sheenRoughnessMap.channel),specularMapUv:me&&D(f.specularMap.channel),specularColorMapUv:ae&&D(f.specularColorMap.channel),specularIntensityMapUv:De&&D(f.specularIntensityMap.channel),transmissionMapUv:v&&D(f.transmissionMap.channel),thicknessMapUv:ee&&D(f.thicknessMap.channel),alphaMapUv:le&&D(f.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(ue||tt),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!Z.attributes.uv&&(ye||le),fog:!!Y,useFog:f.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:fe,skinning:X.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:Oe,numDirLights:u.directional.length,numPointLights:u.point.length,numSpotLights:u.spot.length,numSpotLightMaps:u.spotLightMap.length,numRectAreaLights:u.rectArea.length,numHemiLights:u.hemi.length,numDirLightShadows:u.directionalShadowMap.length,numPointLightShadows:u.pointShadowMap.length,numSpotLightShadows:u.spotShadowMap.length,numSpotLightShadowsWithMaps:u.numSpotLightShadowsWithMaps,numLightProbes:u.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&T.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:ye&&f.map.isVideoTexture===!0&&it.getTransfer(f.map.colorSpace)===Ye,decodeVideoTextureEmissive:pe&&f.emissiveMap.isVideoTexture===!0&&it.getTransfer(f.emissiveMap.colorSpace)===Ye,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Mt,flipSided:f.side===mt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:de&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&f.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return ze.vertexUv1s=A.has(1),ze.vertexUv2s=A.has(2),ze.vertexUv3s=A.has(3),A.clear(),ze}function r(f){const u=[];if(f.shaderID?u.push(f.shaderID):(u.push(f.customVertexShaderID),u.push(f.customFragmentShaderID)),f.defines!==void 0)for(const T in f.defines)u.push(T),u.push(f.defines[T]);return f.isRawShaderMaterial===!1&&(L(u,f),R(u,f),u.push(e.outputColorSpace)),u.push(f.customProgramCacheKey),u.join()}function L(f,u){f.push(u.precision),f.push(u.outputColorSpace),f.push(u.envMapMode),f.push(u.envMapCubeUVHeight),f.push(u.mapUv),f.push(u.alphaMapUv),f.push(u.lightMapUv),f.push(u.aoMapUv),f.push(u.bumpMapUv),f.push(u.normalMapUv),f.push(u.displacementMapUv),f.push(u.emissiveMapUv),f.push(u.metalnessMapUv),f.push(u.roughnessMapUv),f.push(u.anisotropyMapUv),f.push(u.clearcoatMapUv),f.push(u.clearcoatNormalMapUv),f.push(u.clearcoatRoughnessMapUv),f.push(u.iridescenceMapUv),f.push(u.iridescenceThicknessMapUv),f.push(u.sheenColorMapUv),f.push(u.sheenRoughnessMapUv),f.push(u.specularMapUv),f.push(u.specularColorMapUv),f.push(u.specularIntensityMapUv),f.push(u.transmissionMapUv),f.push(u.thicknessMapUv),f.push(u.combine),f.push(u.fogExp2),f.push(u.sizeAttenuation),f.push(u.morphTargetsCount),f.push(u.morphAttributeCount),f.push(u.numDirLights),f.push(u.numPointLights),f.push(u.numSpotLights),f.push(u.numSpotLightMaps),f.push(u.numHemiLights),f.push(u.numRectAreaLights),f.push(u.numDirLightShadows),f.push(u.numPointLightShadows),f.push(u.numSpotLightShadows),f.push(u.numSpotLightShadowsWithMaps),f.push(u.numLightProbes),f.push(u.shadowMapType),f.push(u.toneMapping),f.push(u.numClippingPlanes),f.push(u.numClipIntersection),f.push(u.depthPacking)}function R(f,u){d.disableAll(),u.supportsVertexTextures&&d.enable(0),u.instancing&&d.enable(1),u.instancingColor&&d.enable(2),u.instancingMorph&&d.enable(3),u.matcap&&d.enable(4),u.envMap&&d.enable(5),u.normalMapObjectSpace&&d.enable(6),u.normalMapTangentSpace&&d.enable(7),u.clearcoat&&d.enable(8),u.iridescence&&d.enable(9),u.alphaTest&&d.enable(10),u.vertexColors&&d.enable(11),u.vertexAlphas&&d.enable(12),u.vertexUv1s&&d.enable(13),u.vertexUv2s&&d.enable(14),u.vertexUv3s&&d.enable(15),u.vertexTangents&&d.enable(16),u.anisotropy&&d.enable(17),u.alphaHash&&d.enable(18),u.batching&&d.enable(19),u.dispersion&&d.enable(20),u.batchingColor&&d.enable(21),u.gradientMap&&d.enable(22),f.push(d.mask),d.disableAll(),u.fog&&d.enable(0),u.useFog&&d.enable(1),u.flatShading&&d.enable(2),u.logarithmicDepthBuffer&&d.enable(3),u.reversedDepthBuffer&&d.enable(4),u.skinning&&d.enable(5),u.morphTargets&&d.enable(6),u.morphNormals&&d.enable(7),u.morphColors&&d.enable(8),u.premultipliedAlpha&&d.enable(9),u.shadowMapEnabled&&d.enable(10),u.doubleSided&&d.enable(11),u.flipSided&&d.enable(12),u.useDepthPacking&&d.enable(13),u.dithering&&d.enable(14),u.transmission&&d.enable(15),u.sheen&&d.enable(16),u.opaque&&d.enable(17),u.pointsUvs&&d.enable(18),u.decodeVideoTexture&&d.enable(19),u.decodeVideoTextureEmissive&&d.enable(20),u.alphaToCoverage&&d.enable(21),f.push(d.mask)}function m(f){const u=F[f.type];let T;if(u){const O=gt[u];T=Ua.clone(O.uniforms)}else T=f.uniforms;return T}function y(f,u){let T;for(let O=0,X=U.length;O<X;O++){const Y=U[O];if(Y.cacheKey===u){T=Y,++T.usedTimes;break}}return T===void 0&&(T=new lf(e,u,f,s),T.variant={family:f.shaderID||f.shaderName,lights:[f.numDirLights,f.numPointLights,f.numSpotLights,f.numHemiLights],shadows:[f.shadowMapEnabled,f.numDirLightShadows,f.numSpotLightShadows],fog:[f.fog,f.useFog,f.fogExp2],colors:[f.vertexColors,f.vertexAlphas],defines:Object.keys(f.defines||{}).sort().map(O=>[O,f.defines[O]]),output:f.outputColorSpace,instancing:f.instancing},U.push(T)),T}function C(f){if(--f.usedTimes===0){const u=U.indexOf(f);U[u]=U[U.length-1],U.pop(),f.destroy()}}function N(f){P.remove(f)}function W(){P.dispose()}return{getParameters:l,getProgramCacheKey:r,getUniforms:m,acquireProgram:y,releaseProgram:C,releaseShaderCache:N,programs:U,dispose:W}}function hf(){let e=new WeakMap;function n(h){return e.has(h)}function t(h){let d=e.get(h);return d===void 0&&(d={},e.set(h,d)),d}function i(h){e.delete(h)}function c(h,d,P){e.get(h)[d]=P}function s(){e=new WeakMap}return{has:n,get:t,remove:i,update:c,dispose:s}}function _f(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function tr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function nr(){const e=[];let n=0;const t=[],i=[],c=[];function s(){n=0,t.length=0,i.length=0,c.length=0}function h(g,E,M,F,D,l){let r=e[n];return r===void 0?(r={id:g.id,object:g,geometry:E,material:M,groupOrder:F,renderOrder:g.renderOrder,z:D,group:l},e[n]=r):(r.id=g.id,r.object=g,r.geometry=E,r.material=M,r.groupOrder=F,r.renderOrder=g.renderOrder,r.z=D,r.group=l),n++,r}function d(g,E,M,F,D,l){const r=h(g,E,M,F,D,l);M.transmission>0?i.push(r):M.transparent===!0?c.push(r):t.push(r)}function P(g,E,M,F,D,l){const r=h(g,E,M,F,D,l);M.transmission>0?i.unshift(r):M.transparent===!0?c.unshift(r):t.unshift(r)}function A(g,E){t.length>1&&t.sort(g||_f),i.length>1&&i.sort(E||tr),c.length>1&&c.sort(E||tr)}function U(){for(let g=n,E=e.length;g<E;g++){const M=e[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:c,init:s,push:d,unshift:P,finish:U,sort:A}}function mf(){let e=new WeakMap;function n(i,c){const s=e.get(i);let h;return s===void 0?(h=new nr,e.set(i,[h])):c>=s.length?(h=new nr,s.push(h)):h=s[c],h}function t(){e=new WeakMap}return{get:n,dispose:t}}function vf(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new We,color:new $e};break;case"SpotLight":t={position:new We,direction:new We,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new We,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new We,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new We,halfWidth:new We,halfHeight:new We};break}return e[n.id]=t,t}}}function gf(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Ef=0;function Sf(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Mf(e){const n=new vf,t=gf(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let A=0;A<9;A++)i.probe.push(new We);const c=new We,s=new qt,h=new qt;function d(A){let U=0,g=0,E=0;for(let f=0;f<9;f++)i.probe[f].set(0,0,0);let M=0,F=0,D=0,l=0,r=0,L=0,R=0,m=0,y=0,C=0,N=0;A.sort(Sf);for(let f=0,u=A.length;f<u;f++){const T=A[f],O=T.color,X=T.intensity,Y=T.distance,Z=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)U+=O.r*X,g+=O.g*X,E+=O.b*X;else if(T.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(T.sh.coefficients[z],X);N++}else if(T.isDirectionalLight){const z=n.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const ie=T.shadow,H=t.get(T);H.shadowIntensity=ie.intensity,H.shadowBias=ie.bias,H.shadowNormalBias=ie.normalBias,H.shadowRadius=ie.radius,H.shadowMapSize=ie.mapSize,i.directionalShadow[M]=H,i.directionalShadowMap[M]=Z,i.directionalShadowMatrix[M]=T.shadow.matrix,L++}i.directional[M]=z,M++}else if(T.isSpotLight){const z=n.get(T);z.position.setFromMatrixPosition(T.matrixWorld),z.color.copy(O).multiplyScalar(X),z.distance=Y,z.coneCos=Math.cos(T.angle),z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),z.decay=T.decay,i.spot[D]=z;const ie=T.shadow;if(T.map&&(i.spotLightMap[y]=T.map,y++,ie.updateMatrices(T),T.castShadow&&C++),i.spotLightMatrix[D]=ie.matrix,T.castShadow){const H=t.get(T);H.shadowIntensity=ie.intensity,H.shadowBias=ie.bias,H.shadowNormalBias=ie.normalBias,H.shadowRadius=ie.radius,H.shadowMapSize=ie.mapSize,i.spotShadow[D]=H,i.spotShadowMap[D]=Z,m++}D++}else if(T.isRectAreaLight){const z=n.get(T);z.color.copy(O).multiplyScalar(X),z.halfWidth.set(T.width*.5,0,0),z.halfHeight.set(0,T.height*.5,0),i.rectArea[l]=z,l++}else if(T.isPointLight){const z=n.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),z.distance=T.distance,z.decay=T.decay,T.castShadow){const ie=T.shadow,H=t.get(T);H.shadowIntensity=ie.intensity,H.shadowBias=ie.bias,H.shadowNormalBias=ie.normalBias,H.shadowRadius=ie.radius,H.shadowMapSize=ie.mapSize,H.shadowCameraNear=ie.camera.near,H.shadowCameraFar=ie.camera.far,i.pointShadow[F]=H,i.pointShadowMap[F]=Z,i.pointShadowMatrix[F]=T.shadow.matrix,R++}i.point[F]=z,F++}else if(T.isHemisphereLight){const z=n.get(T);z.skyColor.copy(T.color).multiplyScalar(X),z.groundColor.copy(T.groundColor).multiplyScalar(X),i.hemi[r]=z,r++}}l>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=re.LTC_FLOAT_1,i.rectAreaLTC2=re.LTC_FLOAT_2):(i.rectAreaLTC1=re.LTC_HALF_1,i.rectAreaLTC2=re.LTC_HALF_2)),i.ambient[0]=U,i.ambient[1]=g,i.ambient[2]=E;const W=i.hash;(W.directionalLength!==M||W.pointLength!==F||W.spotLength!==D||W.rectAreaLength!==l||W.hemiLength!==r||W.numDirectionalShadows!==L||W.numPointShadows!==R||W.numSpotShadows!==m||W.numSpotMaps!==y||W.numLightProbes!==N)&&(i.directional.length=M,i.spot.length=D,i.rectArea.length=l,i.point.length=F,i.hemi.length=r,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=m,i.spotShadowMap.length=m,i.directionalShadowMatrix.length=L,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=m+y-C,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=N,W.directionalLength=M,W.pointLength=F,W.spotLength=D,W.rectAreaLength=l,W.hemiLength=r,W.numDirectionalShadows=L,W.numPointShadows=R,W.numSpotShadows=m,W.numSpotMaps=y,W.numLightProbes=N,i.version=Ef++)}function P(A,U){let g=0,E=0,M=0,F=0,D=0;const l=U.matrixWorldInverse;for(let r=0,L=A.length;r<L;r++){const R=A[r];if(R.isDirectionalLight){const m=i.directional[g];m.direction.setFromMatrixPosition(R.matrixWorld),c.setFromMatrixPosition(R.target.matrixWorld),m.direction.sub(c),m.direction.transformDirection(l),g++}else if(R.isSpotLight){const m=i.spot[M];m.position.setFromMatrixPosition(R.matrixWorld),m.position.applyMatrix4(l),m.direction.setFromMatrixPosition(R.matrixWorld),c.setFromMatrixPosition(R.target.matrixWorld),m.direction.sub(c),m.direction.transformDirection(l),M++}else if(R.isRectAreaLight){const m=i.rectArea[F];m.position.setFromMatrixPosition(R.matrixWorld),m.position.applyMatrix4(l),h.identity(),s.copy(R.matrixWorld),s.premultiply(l),h.extractRotation(s),m.halfWidth.set(R.width*.5,0,0),m.halfHeight.set(0,R.height*.5,0),m.halfWidth.applyMatrix4(h),m.halfHeight.applyMatrix4(h),F++}else if(R.isPointLight){const m=i.point[E];m.position.setFromMatrixPosition(R.matrixWorld),m.position.applyMatrix4(l),E++}else if(R.isHemisphereLight){const m=i.hemi[D];m.direction.setFromMatrixPosition(R.matrixWorld),m.direction.transformDirection(l),D++}}}return{setup:d,setupView:P,state:i}}function ir(e){const n=new Mf(e),t=[],i=[];function c(U){A.camera=U,t.length=0,i.length=0}function s(U){t.push(U)}function h(U){i.push(U)}function d(){n.setup(t)}function P(U){n.setupView(t,U)}const A={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:c,state:A,setupLights:d,setupLightsView:P,pushLight:s,pushShadow:h}}function Tf(e){let n=new WeakMap;function t(c,s=0){const h=n.get(c);let d;return h===void 0?(d=new ir(e),n.set(c,[d])):s>=h.length?(d=new ir(e),h.push(d)):d=h[s],d}function i(){n=new WeakMap}return{get:t,dispose:i}}const xf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Af=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Rf(e,n,t){let i=new rr;const c=new ut,s=new ut,h=new dt,d=new _a({depthPacking:ma}),P=new va,A={},U=t.maxTextureSize,g={[$t]:mt,[mt]:$t,[Mt]:Mt},E=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:xf,fragmentShader:Af}),M=E.clone();M.defines.HORIZONTAL_PASS=1;const F=new sr;F.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new xt(F,E),l=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let r=this.type;this.render=function(C,N,W){if(l.enabled===!1||l.autoUpdate===!1&&l.needsUpdate===!1||C.length===0)return;const f=e.getRenderTarget(),u=e.getActiveCubeFace(),T=e.getActiveMipmapLevel(),O=e.state;O.setBlending(wt),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const X=r!==St&&this.type===St,Y=r===St&&this.type!==St;for(let Z=0,z=C.length;Z<z;Z++){const ie=C[Z],H=ie.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;c.copy(H.mapSize);const ge=H.getFrameExtents();if(c.multiply(ge),s.copy(H.mapSize),(c.x>U||c.y>U)&&(c.x>U&&(s.x=Math.floor(U/ge.x),c.x=s.x*ge.x,H.mapSize.x=s.x),c.y>U&&(s.y=Math.floor(U/ge.y),c.y=s.y*ge.y,H.mapSize.y=s.y)),H.map===null||X===!0||Y===!0){const Ue=this.type!==St?{minFilter:Kt,magFilter:Kt}:{};H.map!==null&&H.map.dispose(),H.map=new Ht(c.x,c.y,Ue),H.map.texture.name=ie.name+".shadowMap",H.camera.updateProjectionMatrix()}e.setRenderTarget(H.map),e.clear();const Te=H.getViewportCount();for(let Ue=0;Ue<Te;Ue++){const Oe=H.getViewport(Ue);h.set(s.x*Oe.x,s.y*Oe.y,s.x*Oe.z,s.y*Oe.w),O.viewport(h),H.updateMatrices(ie,Ue),i=H.getFrustum(),m(N,W,H.camera,ie,this.type)}H.isPointLightShadow!==!0&&this.type===St&&L(H,W),H.needsUpdate=!1}r=this.type,l.needsUpdate=!1,e.setRenderTarget(f,u,T)};function L(C,N){const W=n.update(D);E.defines.VSM_SAMPLES!==C.blurSamples&&(E.defines.VSM_SAMPLES=C.blurSamples,M.defines.VSM_SAMPLES=C.blurSamples,E.needsUpdate=!0,M.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ht(c.x,c.y)),E.uniforms.shadow_pass.value=C.map.texture,E.uniforms.resolution.value=C.mapSize,E.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(N,null,W,E,D,null),M.uniforms.shadow_pass.value=C.mapPass.texture,M.uniforms.resolution.value=C.mapSize,M.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(N,null,W,M,D,null)}function R(C,N,W,f){let u=null;const T=W.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(T!==void 0)u=T;else if(u=W.isPointLight===!0?P:d,e.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const O=u.uuid,X=N.uuid;let Y=A[O];Y===void 0&&(Y={},A[O]=Y);let Z=Y[X];Z===void 0&&(Z=u.clone(),Y[X]=Z,N.addEventListener("dispose",y)),u=Z}if(u.visible=N.visible,u.wireframe=N.wireframe,f===St?u.side=N.shadowSide!==null?N.shadowSide:N.side:u.side=N.shadowSide!==null?N.shadowSide:g[N.side],u.alphaMap=N.alphaMap,u.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,u.map=N.map,u.clipShadows=N.clipShadows,u.clippingPlanes=N.clippingPlanes,u.clipIntersection=N.clipIntersection,u.displacementMap=N.displacementMap,u.displacementScale=N.displacementScale,u.displacementBias=N.displacementBias,u.wireframeLinewidth=N.wireframeLinewidth,u.linewidth=N.linewidth,W.isPointLight===!0&&u.isMeshDistanceMaterial===!0){const O=e.properties.get(u);O.light=W}return u}function m(C,N,W,f,u){if(C.visible===!1)return;if(C.layers.test(N.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&u===St)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld);const X=n.update(C),Y=C.material;if(Array.isArray(Y)){const Z=X.groups;for(let z=0,ie=Z.length;z<ie;z++){const H=Z[z],ge=Y[H.materialIndex];if(ge&&ge.visible){const Te=R(C,ge,f,u);C.onBeforeShadow(e,C,N,W,X,Te,H),e.renderBufferDirect(W,null,X,Te,C,H),C.onAfterShadow(e,C,N,W,X,Te,H)}}}else if(Y.visible){const Z=R(C,Y,f,u);C.onBeforeShadow(e,C,N,W,X,Z,null),e.renderBufferDirect(W,null,X,Z,C,null),C.onAfterShadow(e,C,N,W,X,Z,null)}}const O=C.children;for(let X=0,Y=O.length;X<Y;X++)m(O[X],N,W,f,u)}function y(C){C.target.removeEventListener("dispose",y);for(const W in A){const f=A[W],u=C.target.uuid;u in f&&(f[u].dispose(),delete f[u])}}}const Cf={[Gn]:Bn,[Fn]:Nn,[On]:In,[un]:yn,[Bn]:Gn,[Nn]:Fn,[In]:On,[yn]:un};function bf(e,n){function t(){let v=!1;const ee=new dt;let ne=null;const le=new dt(0,0,0,0);return{setMask:function(Q){ne!==Q&&!v&&(e.colorMask(Q,Q,Q,Q),ne=Q)},setLocked:function(Q){v=Q},setClear:function(Q,k,de,Pe,ze){ze===!0&&(Q*=Pe,k*=Pe,de*=Pe),ee.set(Q,k,de,Pe),le.equals(ee)===!1&&(e.clearColor(Q,k,de,Pe),le.copy(ee))},reset:function(){v=!1,ne=null,le.set(-1,0,0,0)}}}function i(){let v=!1,ee=!1,ne=null,le=null,Q=null;return{setReversed:function(k){if(ee!==k){const de=n.get("EXT_clip_control");k?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),ee=k;const Pe=Q;Q=null,this.setClear(Pe)}},getReversed:function(){return ee},setTest:function(k){k?q(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(k){ne!==k&&!v&&(e.depthMask(k),ne=k)},setFunc:function(k){if(ee&&(k=Cf[k]),le!==k){switch(k){case Gn:e.depthFunc(e.NEVER);break;case Bn:e.depthFunc(e.ALWAYS);break;case Fn:e.depthFunc(e.LESS);break;case un:e.depthFunc(e.LEQUAL);break;case On:e.depthFunc(e.EQUAL);break;case yn:e.depthFunc(e.GEQUAL);break;case Nn:e.depthFunc(e.GREATER);break;case In:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=k}},setLocked:function(k){v=k},setClear:function(k){Q!==k&&(ee&&(k=1-k),e.clearDepth(k),Q=k)},reset:function(){v=!1,ne=null,le=null,Q=null,ee=!1}}}function c(){let v=!1,ee=null,ne=null,le=null,Q=null,k=null,de=null,Pe=null,ze=null;return{setTest:function(Ge){v||(Ge?q(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(Ge){ee!==Ge&&!v&&(e.stencilMask(Ge),ee=Ge)},setFunc:function(Ge,Et,vt){(ne!==Ge||le!==Et||Q!==vt)&&(e.stencilFunc(Ge,Et,vt),ne=Ge,le=Et,Q=vt)},setOp:function(Ge,Et,vt){(k!==Ge||de!==Et||Pe!==vt)&&(e.stencilOp(Ge,Et,vt),k=Ge,de=Et,Pe=vt)},setLocked:function(Ge){v=Ge},setClear:function(Ge){ze!==Ge&&(e.clearStencil(Ge),ze=Ge)},reset:function(){v=!1,ee=null,ne=null,le=null,Q=null,k=null,de=null,Pe=null,ze=null}}}const s=new t,h=new i,d=new c,P=new WeakMap,A=new WeakMap;let U={},g={},E=new WeakMap,M=[],F=null,D=!1,l=null,r=null,L=null,R=null,m=null,y=null,C=null,N=new $e(0,0,0),W=0,f=!1,u=null,T=null,O=null,X=null,Y=null;const Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,ie=0;const H=e.getParameter(e.VERSION);H.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=ie>=1):H.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=ie>=2);let ge=null,Te={};const Ue=e.getParameter(e.SCISSOR_BOX),Oe=e.getParameter(e.VIEWPORT),Ze=new dt().fromArray(Ue),je=new dt().fromArray(Oe);function Ve(v,ee,ne,le){const Q=new Uint8Array(4),k=e.createTexture();e.bindTexture(v,k),e.texParameteri(v,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(v,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let de=0;de<ne;de++)v===e.TEXTURE_3D||v===e.TEXTURE_2D_ARRAY?e.texImage3D(ee,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,Q):e.texImage2D(ee+de,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Q);return k}const V={};V[e.TEXTURE_2D]=Ve(e.TEXTURE_2D,e.TEXTURE_2D,1),V[e.TEXTURE_CUBE_MAP]=Ve(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[e.TEXTURE_2D_ARRAY]=Ve(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),V[e.TEXTURE_3D]=Ve(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),h.setClear(1),d.setClear(0),q(e.DEPTH_TEST),h.setFunc(un),Ae(!1),ue(bi),q(e.CULL_FACE),Ke(wt);function q(v){U[v]!==!0&&(e.enable(v),U[v]=!0)}function fe(v){U[v]!==!1&&(e.disable(v),U[v]=!1)}function Ce(v,ee){return g[v]!==ee?(e.bindFramebuffer(v,ee),g[v]=ee,v===e.DRAW_FRAMEBUFFER&&(g[e.FRAMEBUFFER]=ee),v===e.FRAMEBUFFER&&(g[e.DRAW_FRAMEBUFFER]=ee),!0):!1}function Se(v,ee){let ne=M,le=!1;if(v){ne=E.get(ee),ne===void 0&&(ne=[],E.set(ee,ne));const Q=v.textures;if(ne.length!==Q.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let k=0,de=Q.length;k<de;k++)ne[k]=e.COLOR_ATTACHMENT0+k;ne.length=Q.length,le=!0}}else ne[0]!==e.BACK&&(ne[0]=e.BACK,le=!0);le&&e.drawBuffers(ne)}function ye(v){return F!==v?(e.useProgram(v),F=v,!0):!1}const st={[zt]:e.FUNC_ADD,[Vr]:e.FUNC_SUBTRACT,[Hr]:e.FUNC_REVERSE_SUBTRACT};st[Ja]=e.MIN,st[ja]=e.MAX;const _={[na]:e.ZERO,[ta]:e.ONE,[ea]:e.SRC_COLOR,[jr]:e.SRC_ALPHA,[Jr]:e.SRC_ALPHA_SATURATE,[Qr]:e.DST_COLOR,[Zr]:e.DST_ALPHA,[$r]:e.ONE_MINUS_SRC_COLOR,[qr]:e.ONE_MINUS_SRC_ALPHA,[Kr]:e.ONE_MINUS_DST_COLOR,[Yr]:e.ONE_MINUS_DST_ALPHA,[Xr]:e.CONSTANT_COLOR,[zr]:e.ONE_MINUS_CONSTANT_COLOR,[Wr]:e.CONSTANT_ALPHA,[kr]:e.ONE_MINUS_CONSTANT_ALPHA};function Ke(v,ee,ne,le,Q,k,de,Pe,ze,Ge){if(v===wt){D===!0&&(fe(e.BLEND),D=!1);return}if(D===!1&&(q(e.BLEND),D=!0),v!==Pa){if(v!==l||Ge!==f){if((r!==zt||m!==zt)&&(e.blendEquation(e.FUNC_ADD),r=zt,m=zt),Ge)switch(v){case ln:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ui:e.blendFunc(e.ONE,e.ONE);break;case Li:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Pi:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}else switch(v){case ln:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ui:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Li:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pi:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}L=null,R=null,y=null,C=null,N.set(0,0,0),W=0,l=v,f=Ge}return}Q=Q||ee,k=k||ne,de=de||le,(ee!==r||Q!==m)&&(e.blendEquationSeparate(st[ee],st[Q]),r=ee,m=Q),(ne!==L||le!==R||k!==y||de!==C)&&(e.blendFuncSeparate(_[ne],_[le],_[k],_[de]),L=ne,R=le,y=k,C=de),(Pe.equals(N)===!1||ze!==W)&&(e.blendColor(Pe.r,Pe.g,Pe.b,ze),N.copy(Pe),W=ze),l=v,f=!1}function Le(v,ee){v.side===Mt?fe(e.CULL_FACE):q(e.CULL_FACE);let ne=v.side===mt;ee&&(ne=!ne),Ae(ne),v.blending===ln&&v.transparent===!1?Ke(wt):Ke(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),h.setFunc(v.depthFunc),h.setTest(v.depthTest),h.setMask(v.depthWrite),s.setMask(v.colorWrite);const le=v.stencilWrite;d.setTest(le),le&&(d.setMask(v.stencilWriteMask),d.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),d.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass)),pe(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?q(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(v){u!==v&&(v?e.frontFace(e.CW):e.frontFace(e.CCW),u=v)}function ue(v){v!==Ca?(q(e.CULL_FACE),v!==T&&(v===bi?e.cullFace(e.BACK):v===ba?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):fe(e.CULL_FACE),T=v}function qe(v){v!==O&&(z&&e.lineWidth(v),O=v)}function pe(v,ee,ne){v?(q(e.POLYGON_OFFSET_FILL),(X!==ee||Y!==ne)&&(e.polygonOffset(ee,ne),X=ee,Y=ne)):fe(e.POLYGON_OFFSET_FILL)}function we(v){v?q(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function ot(v){v===void 0&&(v=e.TEXTURE0+Z-1),ge!==v&&(e.activeTexture(v),ge=v)}function tt(v,ee,ne){ne===void 0&&(ge===null?ne=e.TEXTURE0+Z-1:ne=ge);let le=Te[ne];le===void 0&&(le={type:void 0,texture:void 0},Te[ne]=le),(le.type!==v||le.texture!==ee)&&(ge!==ne&&(e.activeTexture(ne),ge=ne),e.bindTexture(v,ee||V[v]),le.type=v,le.texture=ee)}function p(){const v=Te[ge];v!==void 0&&v.type!==void 0&&(e.bindTexture(v.type,null),v.type=void 0,v.texture=void 0)}function a(){try{e.compressedTexImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function b(){try{e.compressedTexImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function G(){try{e.texSubImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function K(){try{e.texSubImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function B(){try{e.compressedTexSubImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function te(){try{e.texStorage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function he(){try{e.texStorage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function _e(){try{e.texImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function j(){try{e.texImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function se(v){Ze.equals(v)===!1&&(e.scissor(v.x,v.y,v.z,v.w),Ze.copy(v))}function xe(v){je.equals(v)===!1&&(e.viewport(v.x,v.y,v.z,v.w),je.copy(v))}function me(v,ee){let ne=A.get(ee);ne===void 0&&(ne=new WeakMap,A.set(ee,ne));let le=ne.get(v);le===void 0&&(le=e.getUniformBlockIndex(ee,v.name),ne.set(v,le))}function ae(v,ee){const le=A.get(ee).get(v);P.get(ee)!==le&&(e.uniformBlockBinding(ee,le,v.__bindingPointIndex),P.set(ee,le))}function De(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),h.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),U={},ge=null,Te={},g={},E=new WeakMap,M=[],F=null,D=!1,l=null,r=null,L=null,R=null,m=null,y=null,C=null,N=new $e(0,0,0),W=0,f=!1,u=null,T=null,O=null,X=null,Y=null,Ze.set(0,0,e.canvas.width,e.canvas.height),je.set(0,0,e.canvas.width,e.canvas.height),s.reset(),h.reset(),d.reset()}return{buffers:{color:s,depth:h,stencil:d},enable:q,disable:fe,bindFramebuffer:Ce,drawBuffers:Se,useProgram:ye,setBlending:Ke,setMaterial:Le,setFlipSided:Ae,setCullFace:ue,setLineWidth:qe,setPolygonOffset:pe,setScissorTest:we,activeTexture:ot,bindTexture:tt,unbindTexture:p,compressedTexImage2D:a,compressedTexImage3D:b,texImage2D:_e,texImage3D:j,updateUBOMapping:me,uniformBlockBinding:ae,texStorage2D:te,texStorage3D:he,texSubImage2D:G,texSubImage3D:K,compressedTexSubImage2D:B,compressedTexSubImage3D:Ee,scissor:se,viewport:xe,reset:De}}function Pf(e,n,t,i,c,s,h){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,P=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new ut,U=new WeakMap;let g;const E=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function F(p,a){return M?new OffscreenCanvas(p,a):qa("canvas")}function D(p,a,b){let G=1;const K=tt(p);if((K.width>b||K.height>b)&&(G=b/Math.max(K.width,K.height)),G<1)if(typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&p instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&p instanceof ImageBitmap||typeof VideoFrame<"u"&&p instanceof VideoFrame){const B=Math.floor(G*K.width),Ee=Math.floor(G*K.height);g===void 0&&(g=F(B,Ee));const te=a?F(B,Ee):g;return te.width=B,te.height=Ee,te.getContext("2d").drawImage(p,0,0,B,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+B+"x"+Ee+")."),te}else return"data"in p&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),p;return p}function l(p){return p.generateMipmaps}function r(p){e.generateMipmap(p)}function L(p){return p.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:p.isWebGL3DRenderTarget?e.TEXTURE_3D:p.isWebGLArrayRenderTarget||p.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function R(p,a,b,G,K=!1){if(p!==null){if(e[p]!==void 0)return e[p];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+p+"'")}let B=a;if(a===e.RED&&(b===e.FLOAT&&(B=e.R32F),b===e.HALF_FLOAT&&(B=e.R16F),b===e.UNSIGNED_BYTE&&(B=e.R8)),a===e.RED_INTEGER&&(b===e.UNSIGNED_BYTE&&(B=e.R8UI),b===e.UNSIGNED_SHORT&&(B=e.R16UI),b===e.UNSIGNED_INT&&(B=e.R32UI),b===e.BYTE&&(B=e.R8I),b===e.SHORT&&(B=e.R16I),b===e.INT&&(B=e.R32I)),a===e.RG&&(b===e.FLOAT&&(B=e.RG32F),b===e.HALF_FLOAT&&(B=e.RG16F),b===e.UNSIGNED_BYTE&&(B=e.RG8)),a===e.RG_INTEGER&&(b===e.UNSIGNED_BYTE&&(B=e.RG8UI),b===e.UNSIGNED_SHORT&&(B=e.RG16UI),b===e.UNSIGNED_INT&&(B=e.RG32UI),b===e.BYTE&&(B=e.RG8I),b===e.SHORT&&(B=e.RG16I),b===e.INT&&(B=e.RG32I)),a===e.RGB_INTEGER&&(b===e.UNSIGNED_BYTE&&(B=e.RGB8UI),b===e.UNSIGNED_SHORT&&(B=e.RGB16UI),b===e.UNSIGNED_INT&&(B=e.RGB32UI),b===e.BYTE&&(B=e.RGB8I),b===e.SHORT&&(B=e.RGB16I),b===e.INT&&(B=e.RGB32I)),a===e.RGBA_INTEGER&&(b===e.UNSIGNED_BYTE&&(B=e.RGBA8UI),b===e.UNSIGNED_SHORT&&(B=e.RGBA16UI),b===e.UNSIGNED_INT&&(B=e.RGBA32UI),b===e.BYTE&&(B=e.RGBA8I),b===e.SHORT&&(B=e.RGBA16I),b===e.INT&&(B=e.RGBA32I)),a===e.RGB&&(b===e.UNSIGNED_INT_5_9_9_9_REV&&(B=e.RGB9_E5),b===e.UNSIGNED_INT_10F_11F_11F_REV&&(B=e.R11F_G11F_B10F)),a===e.RGBA){const Ee=K?Mr:it.getTransfer(G);b===e.FLOAT&&(B=e.RGBA32F),b===e.HALF_FLOAT&&(B=e.RGBA16F),b===e.UNSIGNED_BYTE&&(B=Ee===Ye?e.SRGB8_ALPHA8:e.RGBA8),b===e.UNSIGNED_SHORT_4_4_4_4&&(B=e.RGBA4),b===e.UNSIGNED_SHORT_5_5_5_1&&(B=e.RGB5_A1)}return(B===e.R16F||B===e.R32F||B===e.RG16F||B===e.RG32F||B===e.RGBA16F||B===e.RGBA32F)&&n.get("EXT_color_buffer_float"),B}function m(p,a){let b;return p?a===null||a===jt||a===Jt?b=e.DEPTH24_STENCIL8:a===Dt?b=e.DEPTH32F_STENCIL8:a===pn&&(b=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):a===null||a===jt||a===Jt?b=e.DEPTH_COMPONENT24:a===Dt?b=e.DEPTH_COMPONENT32F:a===pn&&(b=e.DEPTH_COMPONENT16),b}function y(p,a){return l(p)===!0||p.isFramebufferTexture&&p.minFilter!==Kt&&p.minFilter!==Bt?Math.log2(Math.max(a.width,a.height))+1:p.mipmaps!==void 0&&p.mipmaps.length>0?p.mipmaps.length:p.isCompressedTexture&&Array.isArray(p.image)?a.mipmaps.length:1}function C(p){const a=p.target;a.removeEventListener("dispose",C),W(a),a.isVideoTexture&&U.delete(a)}function N(p){const a=p.target;a.removeEventListener("dispose",N),u(a)}function W(p){const a=i.get(p);if(a.__webglInit===void 0)return;const b=p.source,G=E.get(b);if(G){const K=G[a.__cacheKey];K.usedTimes--,K.usedTimes===0&&f(p),Object.keys(G).length===0&&E.delete(b)}i.remove(p)}function f(p){const a=i.get(p);e.deleteTexture(a.__webglTexture);const b=p.source,G=E.get(b);delete G[a.__cacheKey],h.memory.textures--}function u(p){const a=i.get(p);if(p.depthTexture&&(p.depthTexture.dispose(),i.remove(p.depthTexture)),p.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(a.__webglFramebuffer[G]))for(let K=0;K<a.__webglFramebuffer[G].length;K++)e.deleteFramebuffer(a.__webglFramebuffer[G][K]);else e.deleteFramebuffer(a.__webglFramebuffer[G]);a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer[G])}else{if(Array.isArray(a.__webglFramebuffer))for(let G=0;G<a.__webglFramebuffer.length;G++)e.deleteFramebuffer(a.__webglFramebuffer[G]);else e.deleteFramebuffer(a.__webglFramebuffer);if(a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer),a.__webglMultisampledFramebuffer&&e.deleteFramebuffer(a.__webglMultisampledFramebuffer),a.__webglColorRenderbuffer)for(let G=0;G<a.__webglColorRenderbuffer.length;G++)a.__webglColorRenderbuffer[G]&&e.deleteRenderbuffer(a.__webglColorRenderbuffer[G]);a.__webglDepthRenderbuffer&&e.deleteRenderbuffer(a.__webglDepthRenderbuffer)}const b=p.textures;for(let G=0,K=b.length;G<K;G++){const B=i.get(b[G]);B.__webglTexture&&(e.deleteTexture(B.__webglTexture),h.memory.textures--),i.remove(b[G])}i.remove(p)}let T=0;function O(){T=0}function X(){const p=T;return p>=c.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+p+" texture units while this GPU supports only "+c.maxTextures),T+=1,p}function Y(p){const a=[];return a.push(p.wrapS),a.push(p.wrapT),a.push(p.wrapR||0),a.push(p.magFilter),a.push(p.minFilter),a.push(p.anisotropy),a.push(p.internalFormat),a.push(p.format),a.push(p.type),a.push(p.generateMipmaps),a.push(p.premultiplyAlpha),a.push(p.flipY),a.push(p.unpackAlignment),a.push(p.colorSpace),a.join()}function Z(p,a){const b=i.get(p);if(p.isVideoTexture&&we(p),p.isRenderTargetTexture===!1&&p.isExternalTexture!==!0&&p.version>0&&b.__version!==p.version){const G=p.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(b,p,a);return}}else p.isExternalTexture&&(b.__webglTexture=p.sourceTexture?p.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,b.__webglTexture,e.TEXTURE0+a)}function z(p,a){const b=i.get(p);if(p.isRenderTargetTexture===!1&&p.version>0&&b.__version!==p.version){V(b,p,a);return}t.bindTexture(e.TEXTURE_2D_ARRAY,b.__webglTexture,e.TEXTURE0+a)}function ie(p,a){const b=i.get(p);if(p.isRenderTargetTexture===!1&&p.version>0&&b.__version!==p.version){V(b,p,a);return}t.bindTexture(e.TEXTURE_3D,b.__webglTexture,e.TEXTURE0+a)}function H(p,a){const b=i.get(p);if(p.version>0&&b.__version!==p.version){q(b,p,a);return}t.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+a)}const ge={[aa]:e.REPEAT,[ra]:e.CLAMP_TO_EDGE,[ia]:e.MIRRORED_REPEAT},Te={[Kt]:e.NEAREST,[oa]:e.NEAREST_MIPMAP_NEAREST,[nn]:e.NEAREST_MIPMAP_LINEAR,[Bt]:e.LINEAR,[Sn]:e.LINEAR_MIPMAP_NEAREST,[Xt]:e.LINEAR_MIPMAP_LINEAR},Ue={[pa]:e.NEVER,[ua]:e.ALWAYS,[da]:e.LESS,[cr]:e.LEQUAL,[fa]:e.EQUAL,[la]:e.GEQUAL,[ca]:e.GREATER,[sa]:e.NOTEQUAL};function Oe(p,a){if(a.type===Dt&&n.has("OES_texture_float_linear")===!1&&(a.magFilter===Bt||a.magFilter===Sn||a.magFilter===nn||a.magFilter===Xt||a.minFilter===Bt||a.minFilter===Sn||a.minFilter===nn||a.minFilter===Xt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(p,e.TEXTURE_WRAP_S,ge[a.wrapS]),e.texParameteri(p,e.TEXTURE_WRAP_T,ge[a.wrapT]),(p===e.TEXTURE_3D||p===e.TEXTURE_2D_ARRAY)&&e.texParameteri(p,e.TEXTURE_WRAP_R,ge[a.wrapR]),e.texParameteri(p,e.TEXTURE_MAG_FILTER,Te[a.magFilter]),e.texParameteri(p,e.TEXTURE_MIN_FILTER,Te[a.minFilter]),a.compareFunction&&(e.texParameteri(p,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(p,e.TEXTURE_COMPARE_FUNC,Ue[a.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(a.magFilter===Kt||a.minFilter!==nn&&a.minFilter!==Xt||a.type===Dt&&n.has("OES_texture_float_linear")===!1)return;if(a.anisotropy>1||i.get(a).__currentAnisotropy){const b=n.get("EXT_texture_filter_anisotropic");e.texParameterf(p,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,c.getMaxAnisotropy())),i.get(a).__currentAnisotropy=a.anisotropy}}}function Ze(p,a){let b=!1;p.__webglInit===void 0&&(p.__webglInit=!0,a.addEventListener("dispose",C));const G=a.source;let K=E.get(G);K===void 0&&(K={},E.set(G,K));const B=Y(a);if(B!==p.__cacheKey){K[B]===void 0&&(K[B]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,b=!0),K[B].usedTimes++;const Ee=K[p.__cacheKey];Ee!==void 0&&(K[p.__cacheKey].usedTimes--,Ee.usedTimes===0&&f(a)),p.__cacheKey=B,p.__webglTexture=K[B].texture}return b}function je(p,a,b){return Math.floor(Math.floor(p/b)/a)}function Ve(p,a,b,G){const B=p.updateRanges;if(B.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,a.width,a.height,b,G,a.data);else{B.sort((j,se)=>j.start-se.start);let Ee=0;for(let j=1;j<B.length;j++){const se=B[Ee],xe=B[j],me=se.start+se.count,ae=je(xe.start,a.width,4),De=je(se.start,a.width,4);xe.start<=me+1&&ae===De&&je(xe.start+xe.count-1,a.width,4)===ae?se.count=Math.max(se.count,xe.start+xe.count-se.start):(++Ee,B[Ee]=xe)}B.length=Ee+1;const te=e.getParameter(e.UNPACK_ROW_LENGTH),he=e.getParameter(e.UNPACK_SKIP_PIXELS),_e=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,a.width);for(let j=0,se=B.length;j<se;j++){const xe=B[j],me=Math.floor(xe.start/4),ae=Math.ceil(xe.count/4),De=me%a.width,v=Math.floor(me/a.width),ee=ae,ne=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,De),e.pixelStorei(e.UNPACK_SKIP_ROWS,v),t.texSubImage2D(e.TEXTURE_2D,0,De,v,ee,ne,b,G,a.data)}p.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,te),e.pixelStorei(e.UNPACK_SKIP_PIXELS,he),e.pixelStorei(e.UNPACK_SKIP_ROWS,_e)}}function V(p,a,b){let G=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(G=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(G=e.TEXTURE_3D);const K=Ze(p,a),B=a.source;t.bindTexture(G,p.__webglTexture,e.TEXTURE0+b);const Ee=i.get(B);if(B.version!==Ee.__version||K===!0){t.activeTexture(e.TEXTURE0+b);const te=it.getPrimaries(it.workingColorSpace),he=a.colorSpace===Ft?null:it.getPrimaries(a.colorSpace),_e=a.colorSpace===Ft||te===he?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let j=D(a.image,!1,c.maxTextureSize);j=ot(a,j);const se=s.convert(a.format,a.colorSpace),xe=s.convert(a.type);let me=R(a.internalFormat,se,xe,a.colorSpace,a.isVideoTexture);Oe(G,a);let ae;const De=a.mipmaps,v=a.isVideoTexture!==!0,ee=Ee.__version===void 0||K===!0,ne=B.dataReady,le=y(a,j);if(a.isDepthTexture)me=m(a.format===dn,a.type),ee&&(v?t.texStorage2D(e.TEXTURE_2D,1,me,j.width,j.height):t.texImage2D(e.TEXTURE_2D,0,me,j.width,j.height,0,se,xe,null));else if(a.isDataTexture)if(De.length>0){v&&ee&&t.texStorage2D(e.TEXTURE_2D,le,me,De[0].width,De[0].height);for(let Q=0,k=De.length;Q<k;Q++)ae=De[Q],v?ne&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,ae.width,ae.height,se,xe,ae.data):t.texImage2D(e.TEXTURE_2D,Q,me,ae.width,ae.height,0,se,xe,ae.data);a.generateMipmaps=!1}else v?(ee&&t.texStorage2D(e.TEXTURE_2D,le,me,j.width,j.height),ne&&Ve(a,j,se,xe)):t.texImage2D(e.TEXTURE_2D,0,me,j.width,j.height,0,se,xe,j.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){v&&ee&&t.texStorage3D(e.TEXTURE_2D_ARRAY,le,me,De[0].width,De[0].height,j.depth);for(let Q=0,k=De.length;Q<k;Q++)if(ae=De[Q],a.format!==Tt)if(se!==null)if(v){if(ne)if(a.layerUpdates.size>0){const de=wi(ae.width,ae.height,a.format,a.type);for(const Pe of a.layerUpdates){const ze=ae.data.subarray(Pe*de/ae.data.BYTES_PER_ELEMENT,(Pe+1)*de/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,Pe,ae.width,ae.height,1,se,ze)}a.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,ae.width,ae.height,j.depth,se,ae.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Q,me,ae.width,ae.height,j.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else v?ne&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,ae.width,ae.height,j.depth,se,xe,ae.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Q,me,ae.width,ae.height,j.depth,0,se,xe,ae.data)}else{v&&ee&&t.texStorage2D(e.TEXTURE_2D,le,me,De[0].width,De[0].height);for(let Q=0,k=De.length;Q<k;Q++)ae=De[Q],a.format!==Tt?se!==null?v?ne&&t.compressedTexSubImage2D(e.TEXTURE_2D,Q,0,0,ae.width,ae.height,se,ae.data):t.compressedTexImage2D(e.TEXTURE_2D,Q,me,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):v?ne&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,ae.width,ae.height,se,xe,ae.data):t.texImage2D(e.TEXTURE_2D,Q,me,ae.width,ae.height,0,se,xe,ae.data)}else if(a.isDataArrayTexture)if(v){if(ee&&t.texStorage3D(e.TEXTURE_2D_ARRAY,le,me,j.width,j.height,j.depth),ne)if(a.layerUpdates.size>0){const Q=wi(j.width,j.height,a.format,a.type);for(const k of a.layerUpdates){const de=j.data.subarray(k*Q/j.data.BYTES_PER_ELEMENT,(k+1)*Q/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,k,j.width,j.height,1,se,xe,de)}a.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,se,xe,j.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,me,j.width,j.height,j.depth,0,se,xe,j.data);else if(a.isData3DTexture)v?(ee&&t.texStorage3D(e.TEXTURE_3D,le,me,j.width,j.height,j.depth),ne&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,se,xe,j.data)):t.texImage3D(e.TEXTURE_3D,0,me,j.width,j.height,j.depth,0,se,xe,j.data);else if(a.isFramebufferTexture){if(ee)if(v)t.texStorage2D(e.TEXTURE_2D,le,me,j.width,j.height);else{let Q=j.width,k=j.height;for(let de=0;de<le;de++)t.texImage2D(e.TEXTURE_2D,de,me,Q,k,0,se,xe,null),Q>>=1,k>>=1}}else if(De.length>0){if(v&&ee){const Q=tt(De[0]);t.texStorage2D(e.TEXTURE_2D,le,me,Q.width,Q.height)}for(let Q=0,k=De.length;Q<k;Q++)ae=De[Q],v?ne&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,se,xe,ae):t.texImage2D(e.TEXTURE_2D,Q,me,se,xe,ae);a.generateMipmaps=!1}else if(v){if(ee){const Q=tt(j);t.texStorage2D(e.TEXTURE_2D,le,me,Q.width,Q.height)}ne&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,se,xe,j)}else t.texImage2D(e.TEXTURE_2D,0,me,se,xe,j);l(a)&&r(G),Ee.__version=B.version,a.onUpdate&&a.onUpdate(a)}p.__version=a.version}function q(p,a,b){if(a.image.length!==6)return;const G=Ze(p,a),K=a.source;t.bindTexture(e.TEXTURE_CUBE_MAP,p.__webglTexture,e.TEXTURE0+b);const B=i.get(K);if(K.version!==B.__version||G===!0){t.activeTexture(e.TEXTURE0+b);const Ee=it.getPrimaries(it.workingColorSpace),te=a.colorSpace===Ft?null:it.getPrimaries(a.colorSpace),he=a.colorSpace===Ft||Ee===te?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const _e=a.isCompressedTexture||a.image[0].isCompressedTexture,j=a.image[0]&&a.image[0].isDataTexture,se=[];for(let k=0;k<6;k++)!_e&&!j?se[k]=D(a.image[k],!0,c.maxCubemapSize):se[k]=j?a.image[k].image:a.image[k],se[k]=ot(a,se[k]);const xe=se[0],me=s.convert(a.format,a.colorSpace),ae=s.convert(a.type),De=R(a.internalFormat,me,ae,a.colorSpace),v=a.isVideoTexture!==!0,ee=B.__version===void 0||G===!0,ne=K.dataReady;let le=y(a,xe);Oe(e.TEXTURE_CUBE_MAP,a);let Q;if(_e){v&&ee&&t.texStorage2D(e.TEXTURE_CUBE_MAP,le,De,xe.width,xe.height);for(let k=0;k<6;k++){Q=se[k].mipmaps;for(let de=0;de<Q.length;de++){const Pe=Q[de];a.format!==Tt?me!==null?v?ne&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,de,0,0,Pe.width,Pe.height,me,Pe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,de,De,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):v?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,de,0,0,Pe.width,Pe.height,me,ae,Pe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,de,De,Pe.width,Pe.height,0,me,ae,Pe.data)}}}else{if(Q=a.mipmaps,v&&ee){Q.length>0&&le++;const k=tt(se[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,le,De,k.width,k.height)}for(let k=0;k<6;k++)if(j){v?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,se[k].width,se[k].height,me,ae,se[k].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,De,se[k].width,se[k].height,0,me,ae,se[k].data);for(let de=0;de<Q.length;de++){const ze=Q[de].image[k].image;v?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,de+1,0,0,ze.width,ze.height,me,ae,ze.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,de+1,De,ze.width,ze.height,0,me,ae,ze.data)}}else{v?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,me,ae,se[k]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,De,me,ae,se[k]);for(let de=0;de<Q.length;de++){const Pe=Q[de];v?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,de+1,0,0,me,ae,Pe.image[k]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,de+1,De,me,ae,Pe.image[k])}}}l(a)&&r(e.TEXTURE_CUBE_MAP),B.__version=K.version,a.onUpdate&&a.onUpdate(a)}p.__version=a.version}function fe(p,a,b,G,K,B){const Ee=s.convert(b.format,b.colorSpace),te=s.convert(b.type),he=R(b.internalFormat,Ee,te,b.colorSpace),_e=i.get(a),j=i.get(b);if(j.__renderTarget=a,!_e.__hasExternalTextures){const se=Math.max(1,a.width>>B),xe=Math.max(1,a.height>>B);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?t.texImage3D(K,B,he,se,xe,a.depth,0,Ee,te,null):t.texImage2D(K,B,he,se,xe,0,Ee,te,null)}t.bindFramebuffer(e.FRAMEBUFFER,p),pe(a)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,G,K,j.__webglTexture,0,qe(a)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,G,K,j.__webglTexture,B),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(p,a,b){if(e.bindRenderbuffer(e.RENDERBUFFER,p),a.depthBuffer){const G=a.depthTexture,K=G&&G.isDepthTexture?G.type:null,B=m(a.stencilBuffer,K),Ee=a.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=qe(a);pe(a)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,te,B,a.width,a.height):b?e.renderbufferStorageMultisample(e.RENDERBUFFER,te,B,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,B,a.width,a.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ee,e.RENDERBUFFER,p)}else{const G=a.textures;for(let K=0;K<G.length;K++){const B=G[K],Ee=s.convert(B.format,B.colorSpace),te=s.convert(B.type),he=R(B.internalFormat,Ee,te,B.colorSpace),_e=qe(a);b&&pe(a)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e,he,a.width,a.height):pe(a)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e,he,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,he,a.width,a.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(p,a){if(a&&a.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,p),!(a.depthTexture&&a.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=i.get(a.depthTexture);G.__renderTarget=a,(!G.__webglTexture||a.depthTexture.image.width!==a.width||a.depthTexture.image.height!==a.height)&&(a.depthTexture.image.width=a.width,a.depthTexture.image.height=a.height,a.depthTexture.needsUpdate=!0),Z(a.depthTexture,0);const K=G.__webglTexture,B=qe(a);if(a.depthTexture.format===Wn)pe(a)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0,B):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0);else if(a.depthTexture.format===dn)pe(a)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0,B):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function ye(p){const a=i.get(p),b=p.isWebGLCubeRenderTarget===!0;if(a.__boundDepthTexture!==p.depthTexture){const G=p.depthTexture;if(a.__depthDisposeCallback&&a.__depthDisposeCallback(),G){const K=()=>{delete a.__boundDepthTexture,delete a.__depthDisposeCallback,G.removeEventListener("dispose",K)};G.addEventListener("dispose",K),a.__depthDisposeCallback=K}a.__boundDepthTexture=G}if(p.depthTexture&&!a.__autoAllocateDepthBuffer){if(b)throw new Error("target.depthTexture not supported in Cube render targets");const G=p.texture.mipmaps;G&&G.length>0?Se(a.__webglFramebuffer[0],p):Se(a.__webglFramebuffer,p)}else if(b){a.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[G]),a.__webglDepthbuffer[G]===void 0)a.__webglDepthbuffer[G]=e.createRenderbuffer(),Ce(a.__webglDepthbuffer[G],p,!1);else{const K=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,B=a.__webglDepthbuffer[G];e.bindRenderbuffer(e.RENDERBUFFER,B),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,B)}}else{const G=p.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer),a.__webglDepthbuffer===void 0)a.__webglDepthbuffer=e.createRenderbuffer(),Ce(a.__webglDepthbuffer,p,!1);else{const K=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,B=a.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,B),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,B)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function st(p,a,b){const G=i.get(p);a!==void 0&&fe(G.__webglFramebuffer,p,p.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),b!==void 0&&ye(p)}function _(p){const a=p.texture,b=i.get(p),G=i.get(a);p.addEventListener("dispose",N);const K=p.textures,B=p.isWebGLCubeRenderTarget===!0,Ee=K.length>1;if(Ee||(G.__webglTexture===void 0&&(G.__webglTexture=e.createTexture()),G.__version=a.version,h.memory.textures++),B){b.__webglFramebuffer=[];for(let te=0;te<6;te++)if(a.mipmaps&&a.mipmaps.length>0){b.__webglFramebuffer[te]=[];for(let he=0;he<a.mipmaps.length;he++)b.__webglFramebuffer[te][he]=e.createFramebuffer()}else b.__webglFramebuffer[te]=e.createFramebuffer()}else{if(a.mipmaps&&a.mipmaps.length>0){b.__webglFramebuffer=[];for(let te=0;te<a.mipmaps.length;te++)b.__webglFramebuffer[te]=e.createFramebuffer()}else b.__webglFramebuffer=e.createFramebuffer();if(Ee)for(let te=0,he=K.length;te<he;te++){const _e=i.get(K[te]);_e.__webglTexture===void 0&&(_e.__webglTexture=e.createTexture(),h.memory.textures++)}if(p.samples>0&&pe(p)===!1){b.__webglMultisampledFramebuffer=e.createFramebuffer(),b.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let te=0;te<K.length;te++){const he=K[te];b.__webglColorRenderbuffer[te]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,b.__webglColorRenderbuffer[te]);const _e=s.convert(he.format,he.colorSpace),j=s.convert(he.type),se=R(he.internalFormat,_e,j,he.colorSpace,p.isXRRenderTarget===!0),xe=qe(p);e.renderbufferStorageMultisample(e.RENDERBUFFER,xe,se,p.width,p.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.RENDERBUFFER,b.__webglColorRenderbuffer[te])}e.bindRenderbuffer(e.RENDERBUFFER,null),p.depthBuffer&&(b.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(b.__webglDepthRenderbuffer,p,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(B){t.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture),Oe(e.TEXTURE_CUBE_MAP,a);for(let te=0;te<6;te++)if(a.mipmaps&&a.mipmaps.length>0)for(let he=0;he<a.mipmaps.length;he++)fe(b.__webglFramebuffer[te][he],p,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,he);else fe(b.__webglFramebuffer[te],p,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);l(a)&&r(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let te=0,he=K.length;te<he;te++){const _e=K[te],j=i.get(_e);let se=e.TEXTURE_2D;(p.isWebGL3DRenderTarget||p.isWebGLArrayRenderTarget)&&(se=p.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(se,j.__webglTexture),Oe(se,_e),fe(b.__webglFramebuffer,p,_e,e.COLOR_ATTACHMENT0+te,se,0),l(_e)&&r(se)}t.unbindTexture()}else{let te=e.TEXTURE_2D;if((p.isWebGL3DRenderTarget||p.isWebGLArrayRenderTarget)&&(te=p.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(te,G.__webglTexture),Oe(te,a),a.mipmaps&&a.mipmaps.length>0)for(let he=0;he<a.mipmaps.length;he++)fe(b.__webglFramebuffer[he],p,a,e.COLOR_ATTACHMENT0,te,he);else fe(b.__webglFramebuffer,p,a,e.COLOR_ATTACHMENT0,te,0);l(a)&&r(te),t.unbindTexture()}p.depthBuffer&&ye(p)}function Ke(p){const a=p.textures;for(let b=0,G=a.length;b<G;b++){const K=a[b];if(l(K)){const B=L(p),Ee=i.get(K).__webglTexture;t.bindTexture(B,Ee),r(B),t.unbindTexture()}}}const Le=[],Ae=[];function ue(p){if(p.samples>0){if(pe(p)===!1){const a=p.textures,b=p.width,G=p.height;let K=e.COLOR_BUFFER_BIT;const B=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=i.get(p),te=a.length>1;if(te)for(let _e=0;_e<a.length;_e++)t.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);const he=p.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let _e=0;_e<a.length;_e++){if(p.resolveDepthBuffer&&(p.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),p.stencilBuffer&&p.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),te){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);const j=i.get(a[_e]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,j,0)}e.blitFramebuffer(0,0,b,G,0,0,b,G,K,e.NEAREST),P===!0&&(Le.length=0,Ae.length=0,Le.push(e.COLOR_ATTACHMENT0+_e),p.depthBuffer&&p.resolveDepthBuffer===!1&&(Le.push(B),Ae.push(B),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ae)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),te)for(let _e=0;_e<a.length;_e++){t.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);const j=i.get(a[_e]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,j,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(p.depthBuffer&&p.resolveDepthBuffer===!1&&P){const a=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[a])}}}function qe(p){return Math.min(c.maxSamples,p.samples)}function pe(p){const a=i.get(p);return p.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&a.__useRenderToTexture!==!1}function we(p){const a=h.render.frame;U.get(p)!==a&&(U.set(p,a),p.update())}function ot(p,a){const b=p.colorSpace,G=p.format,K=p.type;return p.isCompressedTexture===!0||p.isVideoTexture===!0||b!==Zt&&b!==Ft&&(it.getTransfer(b)===Ye?(G!==Tt||K!==It)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",b)),a}function tt(p){return typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement?(A.width=p.naturalWidth||p.width,A.height=p.naturalHeight||p.height):typeof VideoFrame<"u"&&p instanceof VideoFrame?(A.width=p.displayWidth,A.height=p.displayHeight):(A.width=p.width,A.height=p.height),A}this.allocateTextureUnit=X,this.resetTextureUnits=O,this.setTexture2D=Z,this.setTexture2DArray=z,this.setTexture3D=ie,this.setTextureCube=H,this.rebindTextures=st,this.setupRenderTarget=_,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=pe}function Lf(e,n){function t(i,c=Ft){let s;const h=it.getTransfer(c);if(i===It)return e.UNSIGNED_BYTE;if(i===fr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===dr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ga)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ea)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sa)return e.BYTE;if(i===Ma)return e.SHORT;if(i===pn)return e.UNSIGNED_SHORT;if(i===hr)return e.INT;if(i===jt)return e.UNSIGNED_INT;if(i===Dt)return e.FLOAT;if(i===hn)return e.HALF_FLOAT;if(i===Ta)return e.ALPHA;if(i===xa)return e.RGB;if(i===Tt)return e.RGBA;if(i===Wn)return e.DEPTH_COMPONENT;if(i===dn)return e.DEPTH_STENCIL;if(i===Aa)return e.RED;if(i===_r)return e.RED_INTEGER;if(i===Ra)return e.RG;if(i===mr)return e.RG_INTEGER;if(i===vr)return e.RGBA_INTEGER;if(i===Mn||i===Tn||i===xn||i===An)if(h===Ye)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Mn)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Tn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===An)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Mn)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Tn)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xn)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===An)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jn||i===ei||i===ti||i===ni)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===jn)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ei)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ti)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ni)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ii||i===ri||i===ai)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ii||i===ri)return h===Ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ai)return h===Ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===oi||i===si||i===ci||i===li||i===fi||i===di||i===ui||i===pi||i===hi||i===_i||i===mi||i===vi||i===gi||i===Ei)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===oi)return h===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===si)return h===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ci)return h===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===li)return h===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fi)return h===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===di)return h===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ui)return h===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pi)return h===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hi)return h===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_i)return h===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mi)return h===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vi)return h===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gi)return h===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ei)return h===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Si||i===Mi||i===Ti)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===Si)return h===Ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mi)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ti)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xi||i===Ai||i===Ri||i===Ci)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===xi)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ai)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ri)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ci)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jt?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Uf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Df=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class wf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new ur(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Nt({vertexShader:Uf,fragmentShader:Df,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class If extends Fr{constructor(n,t){super();const i=this;let c=null,s=1,h=null,d="local-floor",P=1,A=null,U=null,g=null,E=null,M=null,F=null;const D=typeof XRWebGLBinding<"u",l=new wf,r={},L=t.getContextAttributes();let R=null,m=null;const y=[],C=[],N=new ut;let W=null;const f=new sn;f.viewport=new dt;const u=new sn;u.viewport=new dt;const T=[f,u],O=new Br;let X=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let q=y[V];return q===void 0&&(q=new En,y[V]=q),q.getTargetRaySpace()},this.getControllerGrip=function(V){let q=y[V];return q===void 0&&(q=new En,y[V]=q),q.getGripSpace()},this.getHand=function(V){let q=y[V];return q===void 0&&(q=new En,y[V]=q),q.getHandSpace()};function Z(V){const q=C.indexOf(V.inputSource);if(q===-1)return;const fe=y[q];fe!==void 0&&(fe.update(V.inputSource,V.frame,A||h),fe.dispatchEvent({type:V.type,data:V.inputSource}))}function z(){c.removeEventListener("select",Z),c.removeEventListener("selectstart",Z),c.removeEventListener("selectend",Z),c.removeEventListener("squeeze",Z),c.removeEventListener("squeezestart",Z),c.removeEventListener("squeezeend",Z),c.removeEventListener("end",z),c.removeEventListener("inputsourceschange",ie);for(let V=0;V<y.length;V++){const q=C[V];q!==null&&(C[V]=null,y[V].disconnect(q))}X=null,Y=null,l.reset();for(const V in r)delete r[V];n.setRenderTarget(R),M=null,E=null,g=null,c=null,m=null,Ve.stop(),i.isPresenting=!1,n.setPixelRatio(W),n.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){d=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||h},this.setReferenceSpace=function(V){A=V},this.getBaseLayer=function(){return E!==null?E:M},this.getBinding=function(){return g===null&&D&&(g=new XRWebGLBinding(c,t)),g},this.getFrame=function(){return F},this.getSession=function(){return c},this.setSession=async function(V){if(c=V,c!==null){if(R=n.getRenderTarget(),c.addEventListener("select",Z),c.addEventListener("selectstart",Z),c.addEventListener("selectend",Z),c.addEventListener("squeeze",Z),c.addEventListener("squeezestart",Z),c.addEventListener("squeezeend",Z),c.addEventListener("end",z),c.addEventListener("inputsourceschange",ie),L.xrCompatible!==!0&&await t.makeXRCompatible(),W=n.getPixelRatio(),n.getSize(N),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Ce=null,Se=null;L.depth&&(Se=L.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=L.stencil?dn:Wn,Ce=L.stencil?Jt:jt);const ye={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};g=this.getBinding(),E=g.createProjectionLayer(ye),c.updateRenderState({layers:[E]}),n.setPixelRatio(1),n.setSize(E.textureWidth,E.textureHeight,!1),m=new Ht(E.textureWidth,E.textureHeight,{format:Tt,type:It,depthTexture:new or(E.textureWidth,E.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:L.stencil,colorSpace:n.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}else{const fe={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:s};M=new XRWebGLLayer(c,t,fe),c.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),m=new Ht(M.framebufferWidth,M.framebufferHeight,{format:Tt,type:It,colorSpace:n.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(P),A=null,h=await c.requestReferenceSpace(d),Ve.setContext(c),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return l.getDepthTexture()};function ie(V){for(let q=0;q<V.removed.length;q++){const fe=V.removed[q],Ce=C.indexOf(fe);Ce>=0&&(C[Ce]=null,y[Ce].disconnect(fe))}for(let q=0;q<V.added.length;q++){const fe=V.added[q];let Ce=C.indexOf(fe);if(Ce===-1){for(let ye=0;ye<y.length;ye++)if(ye>=C.length){C.push(fe),Ce=ye;break}else if(C[ye]===null){C[ye]=fe,Ce=ye;break}if(Ce===-1)break}const Se=y[Ce];Se&&Se.connect(fe)}}const H=new We,ge=new We;function Te(V,q,fe){H.setFromMatrixPosition(q.matrixWorld),ge.setFromMatrixPosition(fe.matrixWorld);const Ce=H.distanceTo(ge),Se=q.projectionMatrix.elements,ye=fe.projectionMatrix.elements,st=Se[14]/(Se[10]-1),_=Se[14]/(Se[10]+1),Ke=(Se[9]+1)/Se[5],Le=(Se[9]-1)/Se[5],Ae=(Se[8]-1)/Se[0],ue=(ye[8]+1)/ye[0],qe=st*Ae,pe=st*ue,we=Ce/(-Ae+ue),ot=we*-Ae;if(q.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ot),V.translateZ(we),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Se[10]===-1)V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const tt=st+we,p=_+we,a=qe-ot,b=pe+(Ce-ot),G=Ke*_/p*tt,K=Le*_/p*tt;V.projectionMatrix.makePerspective(a,b,G,K,tt,p),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function Ue(V,q){q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(c===null)return;let q=V.near,fe=V.far;l.texture!==null&&(l.depthNear>0&&(q=l.depthNear),l.depthFar>0&&(fe=l.depthFar)),O.near=u.near=f.near=q,O.far=u.far=f.far=fe,(X!==O.near||Y!==O.far)&&(c.updateRenderState({depthNear:O.near,depthFar:O.far}),X=O.near,Y=O.far),O.layers.mask=V.layers.mask|6,f.layers.mask=O.layers.mask&3,u.layers.mask=O.layers.mask&5;const Ce=V.parent,Se=O.cameras;Ue(O,Ce);for(let ye=0;ye<Se.length;ye++)Ue(Se[ye],Ce);Se.length===2?Te(O,f,u):O.projectionMatrix.copy(f.projectionMatrix),Oe(V,O,Ce)};function Oe(V,q,fe){fe===null?V.matrix.copy(q.matrixWorld):(V.matrix.copy(fe.matrixWorld),V.matrix.invert(),V.matrix.multiply(q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Gr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(E===null&&M===null))return P},this.setFoveation=function(V){P=V,E!==null&&(E.fixedFoveation=V),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=V)},this.hasDepthSensing=function(){return l.texture!==null},this.getDepthSensingMesh=function(){return l.getMesh(O)},this.getCameraTexture=function(V){return r[V]};let Ze=null;function je(V,q){if(U=q.getViewerPose(A||h),F=q,U!==null){const fe=U.views;M!==null&&(n.setRenderTargetFramebuffer(m,M.framebuffer),n.setRenderTarget(m));let Ce=!1;fe.length!==O.cameras.length&&(O.cameras.length=0,Ce=!0);for(let _=0;_<fe.length;_++){const Ke=fe[_];let Le=null;if(M!==null)Le=M.getViewport(Ke);else{const ue=g.getViewSubImage(E,Ke);Le=ue.viewport,_===0&&(n.setRenderTargetTextures(m,ue.colorTexture,ue.depthStencilTexture),n.setRenderTarget(m))}let Ae=T[_];Ae===void 0&&(Ae=new sn,Ae.layers.enable(_),Ae.viewport=new dt,T[_]=Ae),Ae.matrix.fromArray(Ke.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Ke.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Le.x,Le.y,Le.width,Le.height),_===0&&(O.matrix.copy(Ae.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ce===!0&&O.cameras.push(Ae)}const Se=c.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&D){g=i.getBinding();const _=g.getDepthInformation(fe[0]);_&&_.isValid&&_.texture&&l.init(_,c.renderState)}if(Se&&Se.includes("camera-access")&&D){n.state.unbindTexture(),g=i.getBinding();for(let _=0;_<fe.length;_++){const Ke=fe[_].camera;if(Ke){let Le=r[Ke];Le||(Le=new ur,r[Ke]=Le);const Ae=g.getCameraImage(Ke);Le.sourceTexture=Ae}}}}for(let fe=0;fe<y.length;fe++){const Ce=C[fe],Se=y[fe];Ce!==null&&Se!==void 0&&Se.update(Ce,q,A||h)}Ze&&Ze(V,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),F=null}const Ve=new Tr;Ve.setAnimationLoop(je),this.setAnimationLoop=function(V){Ze=V},this.dispose=function(){}}}const Pt=new Sr,Nf=new qt;function yf(e,n){function t(l,r){l.matrixAutoUpdate===!0&&l.updateMatrix(),r.value.copy(l.matrix)}function i(l,r){r.color.getRGB(l.fogColor.value,Er(e)),r.isFog?(l.fogNear.value=r.near,l.fogFar.value=r.far):r.isFogExp2&&(l.fogDensity.value=r.density)}function c(l,r,L,R,m){r.isMeshBasicMaterial||r.isMeshLambertMaterial?s(l,r):r.isMeshToonMaterial?(s(l,r),g(l,r)):r.isMeshPhongMaterial?(s(l,r),U(l,r)):r.isMeshStandardMaterial?(s(l,r),E(l,r),r.isMeshPhysicalMaterial&&M(l,r,m)):r.isMeshMatcapMaterial?(s(l,r),F(l,r)):r.isMeshDepthMaterial?s(l,r):r.isMeshDistanceMaterial?(s(l,r),D(l,r)):r.isMeshNormalMaterial?s(l,r):r.isLineBasicMaterial?(h(l,r),r.isLineDashedMaterial&&d(l,r)):r.isPointsMaterial?P(l,r,L,R):r.isSpriteMaterial?A(l,r):r.isShadowMaterial?(l.color.value.copy(r.color),l.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}function s(l,r){l.opacity.value=r.opacity,r.color&&l.diffuse.value.copy(r.color),r.emissive&&l.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(l.map.value=r.map,t(r.map,l.mapTransform)),r.alphaMap&&(l.alphaMap.value=r.alphaMap,t(r.alphaMap,l.alphaMapTransform)),r.bumpMap&&(l.bumpMap.value=r.bumpMap,t(r.bumpMap,l.bumpMapTransform),l.bumpScale.value=r.bumpScale,r.side===mt&&(l.bumpScale.value*=-1)),r.normalMap&&(l.normalMap.value=r.normalMap,t(r.normalMap,l.normalMapTransform),l.normalScale.value.copy(r.normalScale),r.side===mt&&l.normalScale.value.negate()),r.displacementMap&&(l.displacementMap.value=r.displacementMap,t(r.displacementMap,l.displacementMapTransform),l.displacementScale.value=r.displacementScale,l.displacementBias.value=r.displacementBias),r.emissiveMap&&(l.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,l.emissiveMapTransform)),r.specularMap&&(l.specularMap.value=r.specularMap,t(r.specularMap,l.specularMapTransform)),r.alphaTest>0&&(l.alphaTest.value=r.alphaTest);const L=n.get(r),R=L.envMap,m=L.envMapRotation;R&&(l.envMap.value=R,Pt.copy(m),Pt.x*=-1,Pt.y*=-1,Pt.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Pt.y*=-1,Pt.z*=-1),l.envMapRotation.value.setFromMatrix4(Nf.makeRotationFromEuler(Pt)),l.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,l.reflectivity.value=r.reflectivity,l.ior.value=r.ior,l.refractionRatio.value=r.refractionRatio),r.lightMap&&(l.lightMap.value=r.lightMap,l.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,l.lightMapTransform)),r.aoMap&&(l.aoMap.value=r.aoMap,l.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,l.aoMapTransform))}function h(l,r){l.diffuse.value.copy(r.color),l.opacity.value=r.opacity,r.map&&(l.map.value=r.map,t(r.map,l.mapTransform))}function d(l,r){l.dashSize.value=r.dashSize,l.totalSize.value=r.dashSize+r.gapSize,l.scale.value=r.scale}function P(l,r,L,R){l.diffuse.value.copy(r.color),l.opacity.value=r.opacity,l.size.value=r.size*L,l.scale.value=R*.5,r.map&&(l.map.value=r.map,t(r.map,l.uvTransform)),r.alphaMap&&(l.alphaMap.value=r.alphaMap,t(r.alphaMap,l.alphaMapTransform)),r.alphaTest>0&&(l.alphaTest.value=r.alphaTest)}function A(l,r){l.diffuse.value.copy(r.color),l.opacity.value=r.opacity,l.rotation.value=r.rotation,r.map&&(l.map.value=r.map,t(r.map,l.mapTransform)),r.alphaMap&&(l.alphaMap.value=r.alphaMap,t(r.alphaMap,l.alphaMapTransform)),r.alphaTest>0&&(l.alphaTest.value=r.alphaTest)}function U(l,r){l.specular.value.copy(r.specular),l.shininess.value=Math.max(r.shininess,1e-4)}function g(l,r){r.gradientMap&&(l.gradientMap.value=r.gradientMap)}function E(l,r){l.metalness.value=r.metalness,r.metalnessMap&&(l.metalnessMap.value=r.metalnessMap,t(r.metalnessMap,l.metalnessMapTransform)),l.roughness.value=r.roughness,r.roughnessMap&&(l.roughnessMap.value=r.roughnessMap,t(r.roughnessMap,l.roughnessMapTransform)),r.envMap&&(l.envMapIntensity.value=r.envMapIntensity)}function M(l,r,L){l.ior.value=r.ior,r.sheen>0&&(l.sheenColor.value.copy(r.sheenColor).multiplyScalar(r.sheen),l.sheenRoughness.value=r.sheenRoughness,r.sheenColorMap&&(l.sheenColorMap.value=r.sheenColorMap,t(r.sheenColorMap,l.sheenColorMapTransform)),r.sheenRoughnessMap&&(l.sheenRoughnessMap.value=r.sheenRoughnessMap,t(r.sheenRoughnessMap,l.sheenRoughnessMapTransform))),r.clearcoat>0&&(l.clearcoat.value=r.clearcoat,l.clearcoatRoughness.value=r.clearcoatRoughness,r.clearcoatMap&&(l.clearcoatMap.value=r.clearcoatMap,t(r.clearcoatMap,l.clearcoatMapTransform)),r.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=r.clearcoatRoughnessMap,t(r.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),r.clearcoatNormalMap&&(l.clearcoatNormalMap.value=r.clearcoatNormalMap,t(r.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(r.clearcoatNormalScale),r.side===mt&&l.clearcoatNormalScale.value.negate())),r.dispersion>0&&(l.dispersion.value=r.dispersion),r.iridescence>0&&(l.iridescence.value=r.iridescence,l.iridescenceIOR.value=r.iridescenceIOR,l.iridescenceThicknessMinimum.value=r.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=r.iridescenceThicknessRange[1],r.iridescenceMap&&(l.iridescenceMap.value=r.iridescenceMap,t(r.iridescenceMap,l.iridescenceMapTransform)),r.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=r.iridescenceThicknessMap,t(r.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),r.transmission>0&&(l.transmission.value=r.transmission,l.transmissionSamplerMap.value=L.texture,l.transmissionSamplerSize.value.set(L.width,L.height),r.transmissionMap&&(l.transmissionMap.value=r.transmissionMap,t(r.transmissionMap,l.transmissionMapTransform)),l.thickness.value=r.thickness,r.thicknessMap&&(l.thicknessMap.value=r.thicknessMap,t(r.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=r.attenuationDistance,l.attenuationColor.value.copy(r.attenuationColor)),r.anisotropy>0&&(l.anisotropyVector.value.set(r.anisotropy*Math.cos(r.anisotropyRotation),r.anisotropy*Math.sin(r.anisotropyRotation)),r.anisotropyMap&&(l.anisotropyMap.value=r.anisotropyMap,t(r.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=r.specularIntensity,l.specularColor.value.copy(r.specularColor),r.specularColorMap&&(l.specularColorMap.value=r.specularColorMap,t(r.specularColorMap,l.specularColorMapTransform)),r.specularIntensityMap&&(l.specularIntensityMap.value=r.specularIntensityMap,t(r.specularIntensityMap,l.specularIntensityMapTransform))}function F(l,r){r.matcap&&(l.matcap.value=r.matcap)}function D(l,r){const L=n.get(r).light;l.referencePosition.value.setFromMatrixPosition(L.matrixWorld),l.nearDistance.value=L.shadow.camera.near,l.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:c}}function Of(e,n,t,i){let c={},s={},h=[];const d=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function P(L,R){const m=R.program;i.uniformBlockBinding(L,m)}function A(L,R){let m=c[L.id];m===void 0&&(F(L),m=U(L),c[L.id]=m,L.addEventListener("dispose",l));const y=R.program;i.updateUBOMapping(L,y);const C=n.render.frame;s[L.id]!==C&&(E(L),s[L.id]=C)}function U(L){const R=g();L.__bindingPointIndex=R;const m=e.createBuffer(),y=L.__size,C=L.usage;return e.bindBuffer(e.UNIFORM_BUFFER,m),e.bufferData(e.UNIFORM_BUFFER,y,C),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,R,m),m}function g(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function E(L){const R=c[L.id],m=L.uniforms,y=L.__cache;e.bindBuffer(e.UNIFORM_BUFFER,R);for(let C=0,N=m.length;C<N;C++){const W=Array.isArray(m[C])?m[C]:[m[C]];for(let f=0,u=W.length;f<u;f++){const T=W[f];if(M(T,C,f,y)===!0){const O=T.__offset,X=Array.isArray(T.value)?T.value:[T.value];let Y=0;for(let Z=0;Z<X.length;Z++){const z=X[Z],ie=D(z);typeof z=="number"||typeof z=="boolean"?(T.__data[0]=z,e.bufferSubData(e.UNIFORM_BUFFER,O+Y,T.__data)):z.isMatrix3?(T.__data[0]=z.elements[0],T.__data[1]=z.elements[1],T.__data[2]=z.elements[2],T.__data[3]=0,T.__data[4]=z.elements[3],T.__data[5]=z.elements[4],T.__data[6]=z.elements[5],T.__data[7]=0,T.__data[8]=z.elements[6],T.__data[9]=z.elements[7],T.__data[10]=z.elements[8],T.__data[11]=0):(z.toArray(T.__data,Y),Y+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,T.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function M(L,R,m,y){const C=L.value,N=R+"_"+m;if(y[N]===void 0)return typeof C=="number"||typeof C=="boolean"?y[N]=C:y[N]=C.clone(),!0;{const W=y[N];if(typeof C=="number"||typeof C=="boolean"){if(W!==C)return y[N]=C,!0}else if(W.equals(C)===!1)return W.copy(C),!0}return!1}function F(L){const R=L.uniforms;let m=0;const y=16;for(let N=0,W=R.length;N<W;N++){const f=Array.isArray(R[N])?R[N]:[R[N]];for(let u=0,T=f.length;u<T;u++){const O=f[u],X=Array.isArray(O.value)?O.value:[O.value];for(let Y=0,Z=X.length;Y<Z;Y++){const z=X[Y],ie=D(z),H=m%y,ge=H%ie.boundary,Te=H+ge;m+=ge,Te!==0&&y-Te<ie.storage&&(m+=y-Te),O.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=m,m+=ie.storage}}}const C=m%y;return C>0&&(m+=y-C),L.__size=m,L.__cache={},this}function D(L){const R={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(R.boundary=4,R.storage=4):L.isVector2?(R.boundary=8,R.storage=8):L.isVector3||L.isColor?(R.boundary=16,R.storage=12):L.isVector4?(R.boundary=16,R.storage=16):L.isMatrix3?(R.boundary=48,R.storage=48):L.isMatrix4?(R.boundary=64,R.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),R}function l(L){const R=L.target;R.removeEventListener("dispose",l);const m=h.indexOf(R.__bindingPointIndex);h.splice(m,1),e.deleteBuffer(c[R.id]),delete c[R.id],delete s[R.id]}function r(){for(const L in c)e.deleteBuffer(c[L]);h=[],c={},s={}}return{bind:P,update:A,dispose:r}}class Bf{constructor(n={}){const{canvas:t=wr(),context:i=null,depth:c=!0,stencil:s=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:P=!0,preserveDrawingBuffer:A=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:E=!1}=n;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=h;const F=new Uint32Array(4),D=new Int32Array(4);let l=null,r=null;const L=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=At,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const m=this;let y=!1;this._outputColorSpace=Ir;let C=0,N=0,W=null,f=-1,u=null;const T=new dt,O=new dt;let X=null;const Y=new $e(0);let Z=0,z=t.width,ie=t.height,H=1,ge=null,Te=null;const Ue=new dt(0,0,z,ie),Oe=new dt(0,0,z,ie);let Ze=!1;const je=new rr;let Ve=!1,V=!1;const q=new qt,fe=new We,Ce=new dt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ye=!1;function st(){return W===null?H:1}let _=i;function Ke(o,S){return t.getContext(o,S)}try{const o={alpha:!0,depth:c,stencil:s,antialias:d,premultipliedAlpha:P,preserveDrawingBuffer:A,powerPreference:U,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Nr}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",Q,!1),_===null){const S="webgl2";if(_=Ke(S,o),_===null)throw Ke(S)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(o){throw console.error("THREE.WebGLRenderer: "+o.message),o}let Le,Ae,ue,qe,pe,we,ot,tt,p,a,b,G,K,B,Ee,te,he,_e,j,se,xe,me,ae,De;function v(){Le=new Yc(_),Le.init(),me=new Lf(_,Le),Ae=new Gc(_,Le,n,me),ue=new bf(_,Le),Ae.reversedDepthBuffer&&E&&ue.buffers.depth.setReversed(!0),qe=new $c(_),pe=new hf,we=new Pf(_,Le,ue,pe,Ae,me,qe),ot=new Vc(m),tt=new Xc(m),p=new eo(_),ae=new Fc(_,p),a=new Kc(_,p,qe,ae),b=new Qc(_,a,p,qe),j=new Zc(_,Ae,we),te=new Hc(pe),G=new pf(m,ot,tt,Le,Ae,ae,te),K=new yf(m,pe),B=new mf,Ee=new Tf(Le),_e=new Oc(m,ot,tt,ue,b,M,P),he=new Rf(m,b,Ae),De=new Of(_,qe,Ae,ue),se=new Bc(_,Le,qe),xe=new qc(_,Le,qe),qe.programs=G.programs,m.capabilities=Ae,m.extensions=Le,m.properties=pe,m.renderLists=B,m.shadowMap=he,m.state=ue,m.info=qe}v();const ee=new If(m,_);this.xr=ee,this.getContext=function(){return _},this.getContextAttributes=function(){return _.getContextAttributes()},this.forceContextLoss=function(){const o=Le.get("WEBGL_lose_context");o&&o.loseContext()},this.forceContextRestore=function(){const o=Le.get("WEBGL_lose_context");o&&o.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(o){o!==void 0&&(H=o,this.setSize(z,ie,!1))},this.getSize=function(o){return o.set(z,ie)},this.setSize=function(o,S,w=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=o,ie=S,t.width=Math.floor(o*H),t.height=Math.floor(S*H),w===!0&&(t.style.width=o+"px",t.style.height=S+"px"),this.setViewport(0,0,o,S)},this.getDrawingBufferSize=function(o){return o.set(z*H,ie*H).floor()},this.setDrawingBufferSize=function(o,S,w){z=o,ie=S,H=w,t.width=Math.floor(o*w),t.height=Math.floor(S*w),this.setViewport(0,0,o,S)},this.getCurrentViewport=function(o){return o.copy(T)},this.getViewport=function(o){return o.copy(Ue)},this.setViewport=function(o,S,w,I){o.isVector4?Ue.set(o.x,o.y,o.z,o.w):Ue.set(o,S,w,I),ue.viewport(T.copy(Ue).multiplyScalar(H).round())},this.getScissor=function(o){return o.copy(Oe)},this.setScissor=function(o,S,w,I){o.isVector4?Oe.set(o.x,o.y,o.z,o.w):Oe.set(o,S,w,I),ue.scissor(O.copy(Oe).multiplyScalar(H).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(o){ue.setScissorTest(Ze=o)},this.setOpaqueSort=function(o){ge=o},this.setTransparentSort=function(o){Te=o},this.getClearColor=function(o){return o.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(o=!0,S=!0,w=!0){let I=0;if(o){let x=!1;if(W!==null){const J=W.texture.format;x=J===vr||J===mr||J===_r}if(x){const J=W.texture.type,oe=J===It||J===jt||J===pn||J===Jt||J===fr||J===dr,$=_e.getClearColor(),ce=_e.getClearAlpha(),Re=$.r,be=$.g,Ie=$.b;oe?(F[0]=Re,F[1]=be,F[2]=Ie,F[3]=ce,_.clearBufferuiv(_.COLOR,0,F)):(D[0]=Re,D[1]=be,D[2]=Ie,D[3]=ce,_.clearBufferiv(_.COLOR,0,D))}else I|=_.COLOR_BUFFER_BIT}S&&(I|=_.DEPTH_BUFFER_BIT),w&&(I|=_.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),_e.dispose(),B.dispose(),Ee.dispose(),pe.dispose(),ot.dispose(),tt.dispose(),b.dispose(),ae.dispose(),De.dispose(),G.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",vt),ee.removeEventListener("sessionend",Xn),Rt.stop()};function ne(o){o.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const o=qe.autoReset,S=he.enabled,w=he.autoUpdate,I=he.needsUpdate,x=he.type;v(),qe.autoReset=o,he.enabled=S,he.autoUpdate=w,he.needsUpdate=I,he.type=x}function Q(o){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",o.statusMessage)}function k(o){const S=o.target;S.removeEventListener("dispose",k),de(S)}function de(o){Pe(o),pe.remove(o)}function Pe(o){const S=pe.get(o).programs;S!==void 0&&(S.forEach(function(w){G.releaseProgram(w)}),o.isShaderMaterial&&G.releaseShaderCache(o))}this.renderBufferDirect=function(o,S,w,I,x,J){S===null&&(S=Se);const oe=x.isMesh&&x.matrixWorld.determinant()<0,$=br(o,S,w,I,x);if($===null)return;ue.setMaterial(I,oe);let ce=w.index,Re=1;if(I.wireframe===!0){if(ce=a.getWireframeAttribute(w),ce===void 0)return;Re=2}const be=w.drawRange,Ie=w.attributes.position;let ve=be.start*Re,He=(be.start+be.count)*Re;J!==null&&(ve=Math.max(ve,J.start*Re),He=Math.min(He,(J.start+J.count)*Re)),ce!==null?(ve=Math.max(ve,0),He=Math.min(He,ce.count)):Ie!=null&&(ve=Math.max(ve,0),He=Math.min(He,Ie.count));const et=He-ve;if(et<0||et===1/0)return;ae.setup(x,I,$,w,ce);let Xe,ke=se;if(ce!==null&&(Xe=p.get(ce),ke=xe,ke.setIndex(Xe)),x.isMesh)I.wireframe===!0?(ue.setLineWidth(I.wireframeLinewidth*st()),ke.setMode(_.LINES)):ke.setMode(_.TRIANGLES);else if(x.isLine){let Me=I.linewidth;Me===void 0&&(Me=1),ue.setLineWidth(Me*st()),x.isLineSegments?ke.setMode(_.LINES):x.isLineLoop?ke.setMode(_.LINE_LOOP):ke.setMode(_.LINE_STRIP)}else x.isPoints?ke.setMode(_.POINTS):x.isSprite&&ke.setMode(_.TRIANGLES);if(x.isBatchedMesh)if(x._multiDrawInstances!==null)Dn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ke.renderMultiDrawInstances(x._multiDrawStarts,x._multiDrawCounts,x._multiDrawCount,x._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))ke.renderMultiDraw(x._multiDrawStarts,x._multiDrawCounts,x._multiDrawCount);else{const Me=x._multiDrawStarts,Qe=x._multiDrawCounts,Fe=x._multiDrawCount,nt=ce?p.get(ce).bytesPerElement:1,yt=pe.get(I).currentProgram.getUniforms();for(let pt=0;pt<Fe;pt++)yt.setValue(_,"_gl_DrawID",pt),ke.render(Me[pt]/nt,Qe[pt])}else if(x.isInstancedMesh)ke.renderInstances(ve,et,x.count);else if(w.isInstancedBufferGeometry){const Me=w._maxInstanceCount!==void 0?w._maxInstanceCount:1/0,Qe=Math.min(w.instanceCount,Me);ke.renderInstances(ve,et,Qe)}else ke.render(ve,et)};function ze(o,S,w){o.transparent===!0&&o.side===Mt&&o.forceSinglePass===!1?(o.side=mt,o.needsUpdate=!0,tn(o,S,w),o.side=$t,o.needsUpdate=!0,tn(o,S,w),o.side=Mt):tn(o,S,w)}this.compile=function(o,S,w=null){w===null&&(w=o),r=Ee.get(w),r.init(S),R.push(r),w.traverseVisible(function(x){x.isLight&&x.layers.test(S.layers)&&(r.pushLight(x),x.castShadow&&r.pushShadow(x))}),o!==w&&o.traverseVisible(function(x){x.isLight&&x.layers.test(S.layers)&&(r.pushLight(x),x.castShadow&&r.pushShadow(x))}),r.setupLights();const I=new Set;return o.traverse(function(x){if(!(x.isMesh||x.isPoints||x.isLine||x.isSprite))return;const J=x.material;if(J)if(Array.isArray(J))for(let oe=0;oe<J.length;oe++){const $=J[oe];ze($,w,x),I.add($)}else ze(J,w,x),I.add(J)}),r=R.pop(),I},this.compileAsync=function(o,S,w=null){const I=this.compile(o,S,w);return new Promise(x=>{function J(){if(I.forEach(function(oe){pe.get(oe).currentProgram.isReady()&&I.delete(oe)}),I.size===0){x(o);return}setTimeout(J,10)}Le.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let Ge=null;function Et(o){Ge&&Ge(o)}function vt(){Rt.stop()}function Xn(){Rt.start()}const Rt=new Tr;Rt.setAnimationLoop(Et),typeof self<"u"&&Rt.setContext(self),this.setAnimationLoop=function(o){Ge=o,ee.setAnimationLoop(o),o===null?Rt.stop():Rt.start()},ee.addEventListener("sessionstart",vt),ee.addEventListener("sessionend",Xn),this.render=function(o,S){if(S!==void 0&&S.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(o.matrixWorldAutoUpdate===!0&&o.updateMatrixWorld(),S.parent===null&&S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(S),S=ee.getCamera()),o.isScene===!0&&o.onBeforeRender(m,o,S,W),r=Ee.get(o,R.length),r.init(S),R.push(r),q.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),je.setFromProjectionMatrix(q,Jn,S.reversedDepth),V=this.localClippingEnabled,Ve=te.init(this.clippingPlanes,V),l=B.get(o,L.length),l.init(),L.push(l),ee.enabled===!0&&ee.isPresenting===!0){const J=m.xr.getDepthSensingMesh();J!==null&&vn(J,S,-1/0,m.sortObjects)}vn(o,S,0,m.sortObjects),l.finish(),m.sortObjects===!0&&l.sort(ge,Te),ye=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,ye&&_e.addToRenderList(l,o),this.info.render.frame++,Ve===!0&&te.beginShadows();const w=r.state.shadowsArray;he.render(w,o,S),Ve===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const I=l.opaque,x=l.transmissive;if(r.setupLights(),S.isArrayCamera){const J=S.cameras;if(x.length>0)for(let oe=0,$=J.length;oe<$;oe++){const ce=J[oe];Kn(I,x,o,ce)}ye&&_e.render(o);for(let oe=0,$=J.length;oe<$;oe++){const ce=J[oe];Yn(l,o,ce,ce.viewport)}}else x.length>0&&Kn(I,x,o,S),ye&&_e.render(o),Yn(l,o,S);W!==null&&N===0&&(we.updateMultisampleRenderTarget(W),we.updateRenderTargetMipmap(W)),o.isScene===!0&&o.onAfterRender(m,o,S),ae.resetDefaultState(),f=-1,u=null,R.pop(),R.length>0?(r=R[R.length-1],Ve===!0&&te.setGlobalState(m.clippingPlanes,r.state.camera)):r=null,L.pop(),L.length>0?l=L[L.length-1]:l=null};function vn(o,S,w,I){if(o.visible===!1)return;if(o.layers.test(S.layers)){if(o.isGroup)w=o.renderOrder;else if(o.isLOD)o.autoUpdate===!0&&o.update(S);else if(o.isLight)r.pushLight(o),o.castShadow&&r.pushShadow(o);else if(o.isSprite){if(!o.frustumCulled||je.intersectsSprite(o)){I&&Ce.setFromMatrixPosition(o.matrixWorld).applyMatrix4(q);const oe=b.update(o),$=o.material;$.visible&&l.push(o,oe,$,w,Ce.z,null)}}else if((o.isMesh||o.isLine||o.isPoints)&&(!o.frustumCulled||je.intersectsObject(o))){const oe=b.update(o),$=o.material;if(I&&(o.boundingSphere!==void 0?(o.boundingSphere===null&&o.computeBoundingSphere(),Ce.copy(o.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),Ce.copy(oe.boundingSphere.center)),Ce.applyMatrix4(o.matrixWorld).applyMatrix4(q)),Array.isArray($)){const ce=oe.groups;for(let Re=0,be=ce.length;Re<be;Re++){const Ie=ce[Re],ve=$[Ie.materialIndex];ve&&ve.visible&&l.push(o,oe,ve,w,Ce.z,Ie)}}else $.visible&&l.push(o,oe,$,w,Ce.z,null)}}const J=o.children;for(let oe=0,$=J.length;oe<$;oe++)vn(J[oe],S,w,I)}function Yn(o,S,w,I){const x=o.opaque,J=o.transmissive,oe=o.transparent;r.setupLightsView(w),Ve===!0&&te.setGlobalState(m.clippingPlanes,w),I&&ue.viewport(T.copy(I)),x.length>0&&en(x,S,w),J.length>0&&en(J,S,w),oe.length>0&&en(oe,S,w),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Kn(o,S,w,I){if((w.isScene===!0?w.overrideMaterial:null)!==null)return;r.state.transmissionRenderTarget[I.id]===void 0&&(r.state.transmissionRenderTarget[I.id]=new Ht(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?hn:It,minFilter:Xt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const J=r.state.transmissionRenderTarget[I.id],oe=I.viewport||T;J.setSize(oe.z*m.transmissionResolutionScale,oe.w*m.transmissionResolutionScale);const $=m.getRenderTarget(),ce=m.getActiveCubeFace(),Re=m.getActiveMipmapLevel();m.setRenderTarget(J),m.getClearColor(Y),Z=m.getClearAlpha(),Z<1&&m.setClearColor(16777215,.5),m.clear(),ye&&_e.render(w);const be=m.toneMapping;m.toneMapping=At;const Ie=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),r.setupLightsView(I),Ve===!0&&te.setGlobalState(m.clippingPlanes,I),en(o,w,I),we.updateMultisampleRenderTarget(J),we.updateRenderTargetMipmap(J),Le.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let He=0,et=S.length;He<et;He++){const Xe=S[He],ke=Xe.object,Me=Xe.geometry,Qe=Xe.material,Fe=Xe.group;if(Qe.side===Mt&&ke.layers.test(I.layers)){const nt=Qe.side;Qe.side=mt,Qe.needsUpdate=!0,qn(ke,w,I,Me,Qe,Fe),Qe.side=nt,Qe.needsUpdate=!0,ve=!0}}ve===!0&&(we.updateMultisampleRenderTarget(J),we.updateRenderTargetMipmap(J))}m.setRenderTarget($,ce,Re),m.setClearColor(Y,Z),Ie!==void 0&&(I.viewport=Ie),m.toneMapping=be}function en(o,S,w){const I=S.isScene===!0?S.overrideMaterial:null;for(let x=0,J=o.length;x<J;x++){const oe=o[x],$=oe.object,ce=oe.geometry,Re=oe.group;let be=oe.material;be.allowOverride===!0&&I!==null&&(be=I),$.layers.test(w.layers)&&qn($,S,w,ce,be,Re)}}function qn(o,S,w,I,x,J){o.onBeforeRender(m,S,w,I,x,J),o.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,o.matrixWorld),o.normalMatrix.getNormalMatrix(o.modelViewMatrix),x.onBeforeRender(m,S,w,I,o,J),x.transparent===!0&&x.side===Mt&&x.forceSinglePass===!1?(x.side=mt,x.needsUpdate=!0,m.renderBufferDirect(w,S,I,x,o,J),x.side=$t,x.needsUpdate=!0,m.renderBufferDirect(w,S,I,x,o,J),x.side=Mt):m.renderBufferDirect(w,S,I,x,o,J),o.onAfterRender(m,S,w,I,x,J)}function tn(o,S,w){S.isScene!==!0&&(S=Se);const I=pe.get(o),x=r.state.lights,J=r.state.shadowsArray,oe=x.state.version,$=G.getParameters(o,x.state,J,S,w);(!$.useFog||!$.fog)&&($.useFog=$.fog=$.fogExp2=!1),$.shaderID==="physical"&&!$.flipSided&&($.doubleSided=!0);const ce=o.isShaderMaterial&&!o.isRawShaderMaterial&&!o.lights&&o.onBeforeCompile===wn.prototype.onBeforeCompile&&!/#include|NUM_|SHADOW|LIGHT_PROBE/.test($.vertexShader)&&!/#include|NUM_|SHADOW|LIGHT_PROBE/.test($.fragmentShader);ce&&!/linearToOutputTexel|OUTPUT_COLOR_SPACE/.test($.fragmentShader)&&($.outputColorSpace=Zt),!Qn(o)&&($.shaderID||ce)&&o.onBeforeCompile===wn.prototype.onBeforeCompile&&($.numDirLights=$.numPointLights=$.numSpotLights=0,$.numRectAreaLights=$.numHemiLights=$.numLightProbes=0,$.numDirLightShadows=$.numPointLightShadows=$.numSpotLightShadows=0,$.numSpotLightMaps=$.numSpotLightShadowsWithMaps=0,$.shadowMapEnabled=!1,$.shadowMapType=0,!$.envMap&&!$.displacementMap&&($.shaderID==="depth"||$.shaderID==="distanceRGBA"||$.shaderID==="basic")&&($.flipSided=$.doubleSided=!1));const Re=G.getProgramCacheKey($);let be=I.programs;I.environment=o.isMeshStandardMaterial?S.environment:null,I.fog=S.fog,I.envMap=(o.isMeshStandardMaterial?tt:ot).get(o.envMap||I.environment),I.envMapRotation=I.environment!==null&&o.envMap===null?S.environmentRotation:o.envMapRotation,be===void 0&&(o.addEventListener("dispose",k),be=new Map,I.programs=be);let Ie=be.get(Re);if(Ie!==void 0){if(I.currentProgram===Ie&&I.lightsStateVersion===oe)return Zn(o,$),Ie}else $.uniforms=G.getUniforms(o),o.onBeforeCompile($,m),Ie=G.acquireProgram($,Re),be.set(Re,Ie),I.uniforms=$.uniforms;const ve=I.uniforms;return(!o.isShaderMaterial&&!o.isRawShaderMaterial||o.clipping===!0)&&(ve.clippingPlanes=te.uniform),Zn(o,$),I.needsLights=Qn(o),I.lightsStateVersion=oe,I.needsLights&&(ve.ambientLightColor.value=x.state.ambient,ve.lightProbe.value=x.state.probe,ve.directionalLights.value=x.state.directional,ve.directionalLightShadows.value=x.state.directionalShadow,ve.spotLights.value=x.state.spot,ve.spotLightShadows.value=x.state.spotShadow,ve.rectAreaLights.value=x.state.rectArea,ve.ltc_1.value=x.state.rectAreaLTC1,ve.ltc_2.value=x.state.rectAreaLTC2,ve.pointLights.value=x.state.point,ve.pointLightShadows.value=x.state.pointShadow,ve.hemisphereLights.value=x.state.hemi,ve.directionalShadowMap.value=x.state.directionalShadowMap,ve.directionalShadowMatrix.value=x.state.directionalShadowMatrix,ve.spotShadowMap.value=x.state.spotShadowMap,ve.spotLightMatrix.value=x.state.spotLightMatrix,ve.spotLightMap.value=x.state.spotLightMap,ve.pointShadowMap.value=x.state.pointShadowMap,ve.pointShadowMatrix.value=x.state.pointShadowMatrix),I.currentProgram=Ie,I.uniformsList=null,Ie}function $n(o){if(o.uniformsList===null){const S=o.currentProgram.getUniforms();o.uniformsList=fn.seqWithValue(S.seq,o.uniforms)}return o.uniformsList}function Zn(o,S){const w=pe.get(o);w.outputColorSpace=S.outputColorSpace,w.batching=S.batching,w.batchingColor=S.batchingColor,w.instancing=S.instancing,w.instancingColor=S.instancingColor,w.instancingMorph=S.instancingMorph,w.skinning=S.skinning,w.morphTargets=S.morphTargets,w.morphNormals=S.morphNormals,w.morphColors=S.morphColors,w.morphTargetsCount=S.morphTargetsCount,w.numClippingPlanes=S.numClippingPlanes,w.numIntersection=S.numClipIntersection,w.vertexAlphas=S.vertexAlphas,w.vertexTangents=S.vertexTangents,w.toneMapping=S.toneMapping}function br(o,S,w,I,x){S.isScene!==!0&&(S=Se),we.resetTextureUnits();const J=S.fog,oe=I.isMeshStandardMaterial?S.environment:null,$=W===null?m.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Zt,ce=(I.isMeshStandardMaterial?tt:ot).get(I.envMap||oe),Re=I.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,be=!!w.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),Ie=!!w.morphAttributes.position,ve=!!w.morphAttributes.normal,He=!!w.morphAttributes.color;let et=At;I.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(et=m.toneMapping);const Xe=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,ke=Xe!==void 0?Xe.length:0,Me=pe.get(I),Qe=r.state.lights;if(Ve===!0&&(V===!0||o!==u)){const ct=o===u&&I.id===f;te.setState(I,o,ct)}let Fe=!1;I.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==Qe.state.version||Me.outputColorSpace!==$||x.isBatchedMesh&&Me.batching===!1||!x.isBatchedMesh&&Me.batching===!0||x.isBatchedMesh&&Me.batchingColor===!0&&x.colorTexture===null||x.isBatchedMesh&&Me.batchingColor===!1&&x.colorTexture!==null||x.isInstancedMesh&&Me.instancing===!1||!x.isInstancedMesh&&Me.instancing===!0||x.isSkinnedMesh&&Me.skinning===!1||!x.isSkinnedMesh&&Me.skinning===!0||x.isInstancedMesh&&Me.instancingColor===!0&&x.instanceColor===null||x.isInstancedMesh&&Me.instancingColor===!1&&x.instanceColor!==null||x.isInstancedMesh&&Me.instancingMorph===!0&&x.morphTexture===null||x.isInstancedMesh&&Me.instancingMorph===!1&&x.morphTexture!==null||Me.envMap!==ce||I.fog===!0&&Me.fog!==J||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==te.numPlanes||Me.numIntersection!==te.numIntersection)||Me.vertexAlphas!==Re||Me.vertexTangents!==be||Me.morphTargets!==Ie||Me.morphNormals!==ve||Me.morphColors!==He||Me.toneMapping!==et||Me.morphTargetsCount!==ke)&&(Fe=!0):(Fe=!0,Me.__version=I.version);let nt=Me.currentProgram;Fe===!0&&(nt=tn(I,S,x));let yt=!1,pt=!1,Wt=!1;if((nt.waitingForFrame||!nt.isReady())&&(m.debug.skippedDraws=(m.debug.skippedDraws??0)+1),nt.waitingForFrame)return null;if(!nt.isReady())return m.debug.deferred?.(nt),nt.waitingForFrame=!0,requestAnimationFrame(()=>{nt.waitingForFrame=!1,nt.program&&m.debug.retryDraw?.()}),null;const Je=nt.getUniforms(),ht=Me.uniforms;if(ue.useProgram(nt.program)&&(yt=!0,pt=!0,Wt=!0),I.id!==f&&(f=I.id,pt=!0),yt||u!==o){ue.buffers.depth.getReversed()&&o.reversedDepth!==!0&&(o._reversedDepth=!0,o.updateProjectionMatrix()),Je.setValue(_,"projectionMatrix",o.projectionMatrix),Je.setValue(_,"viewMatrix",o.matrixWorldInverse);const lt=Je.map.cameraPosition;lt!==void 0&&lt.setValue(_,fe.setFromMatrixPosition(o.matrixWorld)),Ae.logarithmicDepthBuffer&&Je.setValue(_,"logDepthBufFC",2/(Math.log(o.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&Je.setValue(_,"isOrthographic",o.isOrthographicCamera===!0),u!==o&&(u=o,pt=!0,Wt=!0)}if(x.isSkinnedMesh){Je.setOptional(_,x,"bindMatrix"),Je.setOptional(_,x,"bindMatrixInverse");const ct=x.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),Je.setValue(_,"boneTexture",ct.boneTexture,we))}x.isBatchedMesh&&(Je.setOptional(_,x,"batchingTexture"),Je.setValue(_,"batchingTexture",x._matricesTexture,we),Je.setOptional(_,x,"batchingIdTexture"),Je.setValue(_,"batchingIdTexture",x._indirectTexture,we),Je.setOptional(_,x,"batchingColorTexture"),x._colorsTexture!==null&&Je.setValue(_,"batchingColorTexture",x._colorsTexture,we));const _t=w.morphAttributes;if((_t.position!==void 0||_t.normal!==void 0||_t.color!==void 0)&&j.update(x,w,nt),(pt||Me.receiveShadow!==x.receiveShadow)&&(Me.receiveShadow=x.receiveShadow,Je.setValue(_,"receiveShadow",x.receiveShadow)),I.isMeshGouraudMaterial&&I.envMap!==null&&(ht.envMap.value=ce,ht.flipEnvMap.value=ce.isCubeTexture&&ce.isRenderTargetTexture===!1?-1:1),I.isMeshStandardMaterial&&I.envMap===null&&S.environment!==null&&(ht.envMapIntensity.value=S.environmentIntensity),pt&&(Je.setValue(_,"toneMappingExposure",m.toneMappingExposure),Me.needsLights&&Pr(ht,Wt),J&&I.fog===!0&&K.refreshFogUniforms(ht,J),K.refreshMaterialUniforms(ht,I,H,ie,r.state.transmissionRenderTarget[o.id]),fn.upload(_,$n(Me),ht,we)),I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(fn.upload(_,$n(Me),ht,we),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&Je.setValue(_,"center",x.center),Je.setValue(_,"modelViewMatrix",x.modelViewMatrix),Je.setValue(_,"normalMatrix",x.normalMatrix),Je.setValue(_,"modelMatrix",x.matrixWorld),I.isShaderMaterial||I.isRawShaderMaterial){const ct=I.uniformsGroups;for(let lt=0,gn=ct.length;lt<gn;lt++){const Ct=ct[lt];De.update(Ct,nt),De.bind(Ct,nt)}}return nt}function Pr(o,S){o.ambientLightColor.needsUpdate=S,o.lightProbe.needsUpdate=S,o.directionalLights.needsUpdate=S,o.directionalLightShadows.needsUpdate=S,o.pointLights.needsUpdate=S,o.pointLightShadows.needsUpdate=S,o.spotLights.needsUpdate=S,o.spotLightShadows.needsUpdate=S,o.rectAreaLights.needsUpdate=S,o.hemisphereLights.needsUpdate=S}function Qn(o){return o.isMeshLambertMaterial||o.isMeshToonMaterial||o.isMeshPhongMaterial||o.isMeshStandardMaterial||o.isShadowMaterial||o.isShaderMaterial&&o.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(o,S,w){const I=pe.get(o);I.__autoAllocateDepthBuffer=o.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),pe.get(o.texture).__webglTexture=S,pe.get(o.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:w,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(o,S){const w=pe.get(o);w.__webglFramebuffer=S,w.__useDefaultFramebuffer=S===void 0};const Lr=_.createFramebuffer();this.setRenderTarget=function(o,S=0,w=0){W=o,C=S,N=w;let I=!0,x=null,J=!1,oe=!1;if(o){const ce=pe.get(o);if(ce.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(_.FRAMEBUFFER,null),I=!1;else if(ce.__webglFramebuffer===void 0)we.setupRenderTarget(o);else if(ce.__hasExternalTextures)we.rebindTextures(o,pe.get(o.texture).__webglTexture,pe.get(o.depthTexture).__webglTexture);else if(o.depthBuffer){const Ie=o.depthTexture;if(ce.__boundDepthTexture!==Ie){if(Ie!==null&&pe.has(Ie)&&(o.width!==Ie.image.width||o.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(o)}}const Re=o.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(oe=!0);const be=pe.get(o).__webglFramebuffer;o.isWebGLCubeRenderTarget?(Array.isArray(be[S])?x=be[S][w]:x=be[S],J=!0):o.samples>0&&we.useMultisampledRTT(o)===!1?x=pe.get(o).__webglMultisampledFramebuffer:Array.isArray(be)?x=be[w]:x=be,T.copy(o.viewport),O.copy(o.scissor),X=o.scissorTest}else T.copy(Ue).multiplyScalar(H).floor(),O.copy(Oe).multiplyScalar(H).floor(),X=Ze;if(w!==0&&(x=Lr),ue.bindFramebuffer(_.FRAMEBUFFER,x)&&I&&ue.drawBuffers(o,x),ue.viewport(T),ue.scissor(O),ue.setScissorTest(X),J){const ce=pe.get(o.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_CUBE_MAP_POSITIVE_X+S,ce.__webglTexture,w)}else if(oe){const ce=S;for(let Re=0;Re<o.textures.length;Re++){const be=pe.get(o.textures[Re]);_.framebufferTextureLayer(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0+Re,be.__webglTexture,w,ce)}}else if(o!==null&&w!==0){const ce=pe.get(o.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,ce.__webglTexture,w)}f=-1},this.readRenderTargetPixels=function(o,S,w,I,x,J,oe,$=0){if(!(o&&o.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ce=pe.get(o).__webglFramebuffer;if(o.isWebGLCubeRenderTarget&&oe!==void 0&&(ce=ce[oe]),ce){ue.bindFramebuffer(_.FRAMEBUFFER,ce);try{const Re=o.textures[$],be=Re.format,Ie=Re.type;if(!Ae.textureFormatReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}S>=0&&S<=o.width-I&&w>=0&&w<=o.height-x&&(o.textures.length>1&&_.readBuffer(_.COLOR_ATTACHMENT0+$),_.readPixels(S,w,I,x,me.convert(be),me.convert(Ie),J))}finally{const Re=W!==null?pe.get(W).__webglFramebuffer:null;ue.bindFramebuffer(_.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(o,S,w,I,x,J,oe,$=0){if(!(o&&o.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ce=pe.get(o).__webglFramebuffer;if(o.isWebGLCubeRenderTarget&&oe!==void 0&&(ce=ce[oe]),ce)if(S>=0&&S<=o.width-I&&w>=0&&w<=o.height-x){ue.bindFramebuffer(_.FRAMEBUFFER,ce);const Re=o.textures[$],be=Re.format,Ie=Re.type;if(!Ae.textureFormatReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ve=_.createBuffer();_.bindBuffer(_.PIXEL_PACK_BUFFER,ve),_.bufferData(_.PIXEL_PACK_BUFFER,J.byteLength,_.STREAM_READ),o.textures.length>1&&_.readBuffer(_.COLOR_ATTACHMENT0+$),_.readPixels(S,w,I,x,me.convert(be),me.convert(Ie),0);const He=W!==null?pe.get(W).__webglFramebuffer:null;ue.bindFramebuffer(_.FRAMEBUFFER,He);const et=_.fenceSync(_.SYNC_GPU_COMMANDS_COMPLETE,0);return _.flush(),await yr(_,et,4),_.bindBuffer(_.PIXEL_PACK_BUFFER,ve),_.getBufferSubData(_.PIXEL_PACK_BUFFER,0,J),_.deleteBuffer(ve),_.deleteSync(et),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(o,S=null,w=0){const I=Math.pow(2,-w),x=Math.floor(o.image.width*I),J=Math.floor(o.image.height*I),oe=S!==null?S.x:0,$=S!==null?S.y:0;we.setTexture2D(o,0),_.copyTexSubImage2D(_.TEXTURE_2D,w,0,0,oe,$,x,J),ue.unbindTexture()};const Ur=_.createFramebuffer(),Dr=_.createFramebuffer();this.copyTextureToTexture=function(o,S,w=null,I=null,x=0,J=null){J===null&&(x!==0?(Dn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=x,x=0):J=0);let oe,$,ce,Re,be,Ie,ve,He,et;const Xe=o.isCompressedTexture?o.mipmaps[J]:o.image;if(w!==null)oe=w.max.x-w.min.x,$=w.max.y-w.min.y,ce=w.isBox3?w.max.z-w.min.z:1,Re=w.min.x,be=w.min.y,Ie=w.isBox3?w.min.z:0;else{const _t=Math.pow(2,-x);oe=Math.floor(Xe.width*_t),$=Math.floor(Xe.height*_t),o.isDataArrayTexture?ce=Xe.depth:o.isData3DTexture?ce=Math.floor(Xe.depth*_t):ce=1,Re=0,be=0,Ie=0}I!==null?(ve=I.x,He=I.y,et=I.z):(ve=0,He=0,et=0);const ke=me.convert(S.format),Me=me.convert(S.type);let Qe;S.isData3DTexture?(we.setTexture3D(S,0),Qe=_.TEXTURE_3D):S.isDataArrayTexture||S.isCompressedArrayTexture?(we.setTexture2DArray(S,0),Qe=_.TEXTURE_2D_ARRAY):(we.setTexture2D(S,0),Qe=_.TEXTURE_2D),_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,S.flipY),_.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),_.pixelStorei(_.UNPACK_ALIGNMENT,S.unpackAlignment);const Fe=_.getParameter(_.UNPACK_ROW_LENGTH),nt=_.getParameter(_.UNPACK_IMAGE_HEIGHT),yt=_.getParameter(_.UNPACK_SKIP_PIXELS),pt=_.getParameter(_.UNPACK_SKIP_ROWS),Wt=_.getParameter(_.UNPACK_SKIP_IMAGES);_.pixelStorei(_.UNPACK_ROW_LENGTH,Xe.width),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,Xe.height),_.pixelStorei(_.UNPACK_SKIP_PIXELS,Re),_.pixelStorei(_.UNPACK_SKIP_ROWS,be),_.pixelStorei(_.UNPACK_SKIP_IMAGES,Ie);const Je=o.isDataArrayTexture||o.isData3DTexture,ht=S.isDataArrayTexture||S.isData3DTexture;if(o.isDepthTexture){const _t=pe.get(o),ct=pe.get(S),lt=pe.get(_t.__renderTarget),gn=pe.get(ct.__renderTarget);ue.bindFramebuffer(_.READ_FRAMEBUFFER,lt.__webglFramebuffer),ue.bindFramebuffer(_.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let Ct=0;Ct<ce;Ct++)Je&&(_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,pe.get(o).__webglTexture,x,Ie+Ct),_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,pe.get(S).__webglTexture,J,et+Ct)),_.blitFramebuffer(Re,be,oe,$,ve,He,oe,$,_.DEPTH_BUFFER_BIT,_.NEAREST);ue.bindFramebuffer(_.READ_FRAMEBUFFER,null),ue.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else if(x!==0||o.isRenderTargetTexture||pe.has(o)){const _t=pe.get(o),ct=pe.get(S);ue.bindFramebuffer(_.READ_FRAMEBUFFER,Ur),ue.bindFramebuffer(_.DRAW_FRAMEBUFFER,Dr);for(let lt=0;lt<ce;lt++)Je?_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_t.__webglTexture,x,Ie+lt):_.framebufferTexture2D(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,_t.__webglTexture,x),ht?_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,ct.__webglTexture,J,et+lt):_.framebufferTexture2D(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,ct.__webglTexture,J),x!==0?_.blitFramebuffer(Re,be,oe,$,ve,He,oe,$,_.COLOR_BUFFER_BIT,_.NEAREST):ht?_.copyTexSubImage3D(Qe,J,ve,He,et+lt,Re,be,oe,$):_.copyTexSubImage2D(Qe,J,ve,He,Re,be,oe,$);ue.bindFramebuffer(_.READ_FRAMEBUFFER,null),ue.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else ht?o.isDataTexture||o.isData3DTexture?_.texSubImage3D(Qe,J,ve,He,et,oe,$,ce,ke,Me,Xe.data):S.isCompressedArrayTexture?_.compressedTexSubImage3D(Qe,J,ve,He,et,oe,$,ce,ke,Xe.data):_.texSubImage3D(Qe,J,ve,He,et,oe,$,ce,ke,Me,Xe):o.isDataTexture?_.texSubImage2D(_.TEXTURE_2D,J,ve,He,oe,$,ke,Me,Xe.data):o.isCompressedTexture?_.compressedTexSubImage2D(_.TEXTURE_2D,J,ve,He,Xe.width,Xe.height,ke,Xe.data):_.texSubImage2D(_.TEXTURE_2D,J,ve,He,oe,$,ke,Me,Xe);_.pixelStorei(_.UNPACK_ROW_LENGTH,Fe),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,nt),_.pixelStorei(_.UNPACK_SKIP_PIXELS,yt),_.pixelStorei(_.UNPACK_SKIP_ROWS,pt),_.pixelStorei(_.UNPACK_SKIP_IMAGES,Wt),J===0&&S.generateMipmaps&&_.generateMipmap(Qe),ue.unbindTexture()},this.initRenderTarget=function(o){pe.get(o).__webglFramebuffer===void 0&&we.setupRenderTarget(o)},this.initTexture=function(o){o.isCubeTexture?we.setTextureCube(o,0):o.isData3DTexture?we.setTexture3D(o,0):o.isDataArrayTexture||o.isCompressedArrayTexture?we.setTexture2DArray(o,0):we.setTexture2D(o,0),ue.unbindTexture()},this.resetState=function(){C=0,N=0,W=null,ue.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(n),t.unpackColorSpace=it._getUnpackColorSpace()}}export{Fi as P,Ne as S,Bf as W,gt as a};
