import{o as e}from"./rolldown-runtime-CRPlNszT.js";import{$c as t,$l as n,Bs as r,Cp as i,El as a,Ff as o,Jd as s,Jo as c,U as l,_i as u,_s as d,as as f,bp as p,cc as m,el as h,gl as g,gs as ee,hl as _,lc as v,ms as te,oa as ne,pc as y,ps as b,qo as re,tt as x,yi as ie,ys as S,z as ae}from"./index-Ca07A2_U.js";import{M as C,_ as w,b as T,g as E,h as D,j as O,m as k,x as oe}from"./AddonHost-C8vkVwzS.js";var A=e(i()),j=`floodSimulation`,M=e=>{let t=w(e).find(({kind:e})=>e===j);return(t?.kind===j?t.config?.storageKey:void 0)||`carma::floodSimulationState`},N=e=>typeof e==`object`&&!!e&&!Array.isArray(e),se=e=>typeof e==`string`&&e.length>0,P=e=>typeof e==`number`&&Number.isFinite(e),ce=e=>{if(N(e)&&se(e.tiles))return{tiles:e.tiles,tileSize:P(e.tileSize)?e.tileSize:void 0,minzoom:P(e.minzoom)?e.minzoom:void 0,maxzoom:P(e.maxzoom)?e.maxzoom:void 0,encoding:e.encoding===`terrarium`||e.encoding===`mapbox`?e.encoding:void 0}},le=e=>Array.isArray(e)&&e.length===2&&P(e[0])&&P(e[1])&&e[0]<=e[1]?[e[0],e[1]]:null,ue=e=>{let t={...G};if(!N(e))return t;for(let n of Object.keys(K)){let r=e[n];if(P(r)){let[e,i]=K[n];t[n]=Math.min(i,Math.max(e,r))}}return t},F=e=>{try{let t=window.localStorage.getItem(e);if(!t)return;let n=JSON.parse(t);if(!N(n))return;let r=ce(n.terrain);if(!r)return;let i=le(n.range);return{...q,isOn:n.isOn===!0,title:se(n.title)?n.title:q.title,terrain:r,level:P(n.level)?n.level:null,range:i,fixedRange:n.fixedRange===!0&&i!==null,opacity:P(n.opacity)?Math.max(0,Math.min(1,n.opacity)):q.opacity,look:ue(n.look)}}catch(e){console.warn(`[ADDON STATE] the stored flood is unusable`,e)}},de=(e,t)=>{try{let{isLoading:n,panelOpen:r,...i}=t;window.localStorage.setItem(e,JSON.stringify(i))}catch(e){console.warn(`[ADDON STATE] the flood could not be stored`,e)}},I=e(ne()),L={tiles:a.url,tileSize:a.tileSize,minzoom:a.minzoom,maxzoom:a.maxzoom,encoding:a.encoding},et=e=>({tiles:e?.tiles??L.tiles,tileSize:e?.tileSize??L.tileSize,minzoom:e?.minzoom??L.minzoom,maxzoom:e?.maxzoom??L.maxzoom,encoding:e?.encoding??L.encoding}),tt=24,nt=.25,R=(e,t,n)=>Math.min(n,Math.max(t,e)),z=e=>R(e,0,1),rt=(e,t)=>{let n=e.getBounds(),r=I.MercatorCoordinate.fromLngLat(n.getSouthWest()),i=I.MercatorCoordinate.fromLngLat(n.getNorthEast()),a=Math.min(r.x,i.x),o=Math.max(r.x,i.x),s=Math.min(r.y,i.y),c=Math.max(r.y,i.y),l=(o-a)*nt,u=(c-s)*nt,d=z(a-l),f=z(o+l),p=z(s-u),m=z(c+u),h=R(Math.round(e.getZoom()),t.minzoom,t.maxzoom);for(;;){let n=2**h,r=Math.floor(d*n),i=Math.min(n-1,Math.floor(f*n)),a=Math.floor(p*n),o=Math.min(n-1,Math.floor(m*n)),s=i-r+1,c=o-a+1;if(s*c<=tt)return{zoom:h,x0:r,y0:a,cols:s,rows:c};if(h<=t.minzoom)return it(e,h,r,a,s,c);--h}},it=(e,t,n,r,i,a)=>{let o=2**t,s=I.MercatorCoordinate.fromLngLat(e.getCenter()),c=Math.min(i,6),l=Math.min(a,4),u=Math.floor(s.x*o),d=Math.floor(s.y*o);return{zoom:t,x0:R(u-Math.floor(c/2),n,n+i-c),y0:R(d-Math.floor(l/2),r,r+a-l),cols:c,rows:l}},at=(e,t)=>e.zoom===t.zoom&&t.x0>=e.x0&&t.y0>=e.y0&&t.x0+t.cols<=e.x0+e.cols&&t.y0+t.rows<=e.y0+e.rows,ot=(e,t)=>e.zoom===t.zoom&&e.x0===t.x0&&e.y0===t.y0&&e.cols===t.cols&&e.rows===t.rows,st=(e,t,n,r)=>e.replaceAll(`{z}`,String(t)).replaceAll(`{x}`,String(n)).replaceAll(`{y}`,String(r)),ct=48,B=new Map,V=()=>{if(B.size<=ct)return;let e=B.keys().next().value;e!==void 0&&B.delete(e)},H=e=>{let t=B.get(e);if(t)return t;let n=fetch(e).then(t=>{if(t.status===404)return null;if(!t.ok)throw Error(`DEM tile ${t.status}: ${e}`);return t.blob().then(e=>createImageBitmap(e,{premultiplyAlpha:`none`,colorSpaceConversion:`none`}))}).catch(t=>{throw B.delete(e),t});return B.set(e,n),V(),n},U=(e,t,n,r)=>r===`mapbox`?-1e4+(e*65536+t*256+n)*.1:e*256+t+n/256-32768,W=2,lt=async(e,t,n)=>{let{tileSize:r,encoding:i}=e,{zoom:a,x0:o,y0:s,cols:c,rows:l}=t,u=await Promise.all(Array.from({length:c*l},(t,r)=>{let i=r%c,l=Math.floor(r/c);return H(st(e.tiles,a,o+i,s+l)).catch(e=>(n?.(e),null))})),d=document.createElement(`canvas`);d.width=c*r,d.height=l*r;let f=d.getContext(`2d`,{willReadFrequently:!0});if(!f)throw Error(`[FLOOD] 2d canvas context is unavailable`);f.fillStyle=`#000`,f.fillRect(0,0,d.width,d.height);let p=!1;u.forEach((e,t)=>{if(!e)return;p=!0;let n=t%c,i=Math.floor(t/c);f.drawImage(e,n*r,i*r,r,r)});let m=1/0,h=-1/0;if(p){let{data:e,width:t,height:n}=f.getImageData(0,0,d.width,d.height);for(let r=0;r<n;r+=W){let n=r*t*4;for(let r=0;r<t;r+=W,n+=8){let t=U(e[n],e[n+1],e[n+2],i);t<-1e3||(t<m&&(m=t),t>h&&(h=t))}}p=Number.isFinite(m)}return{...t,tileSize:r,canvas:d,minHeight:p?m:0,maxHeight:p?h:0,hasData:p}},G={waveHeight:.4,waveLength:6,waveSpeed:1,flowDirection:0,flowSpeed:0,shoreWidth:.08,depthScale:2},K={waveHeight:[0,1],waveLength:[1,30],waveSpeed:[0,3],flowDirection:[0,360],flowSpeed:[0,3],shoreWidth:[0,2],depthScale:[1,20]},ut=e=>{let t={...G};if(!e)return t;for(let n of Object.keys(K)){let r=e[n];if(typeof r==`number`&&Number.isFinite(r)){let[e,i]=K[n];t[n]=Math.min(i,Math.max(e,r))}}return t},q={isOn:!1,title:`Hochwasser`,terrain:L,level:null,range:null,fixedRange:!1,opacity:1,look:G,isLoading:!1,panelOpen:!1},J=.1,dt=e=>Math.round(e/J)/(1/J),en=(e,t)=>t?Math.min(t[1],Math.max(t[0],e)):e,tn=e=>`${e.toLocaleString(`de-DE`,{minimumFractionDigits:1,maximumFractionDigits:1})} m`,nn=(e,t)=>e.title===t.title&&e.terrain.tiles===(t.terrain?.tiles??L.tiles),rn=(e,t)=>Object.keys(K).every(n=>e[n]===t[n]),an=()=>{let[e,t]=O(`floodSimulation`),n=C(),r=A.useMemo(()=>M(n),[n]),i=A.useMemo(()=>F(r),[r]);return{state:e??i??q,setState:A.useCallback(e=>t(t=>{let n=e(t??F(r)??q);return de(r,n),n}),[t,r])}},on=()=>{let{state:e,setState:t}=an(),n=A.useCallback(e=>t(t=>t.isOn===e?t:{...t,isOn:e}),[t]),r=A.useCallback(()=>t(e=>({...e,isOn:!e.isOn})),[t]),i=A.useCallback(e=>t(t=>{let n=dt(en(e,t.range));return t.level===n?t:{...t,level:n}}),[t]),a=A.useCallback(e=>t(t=>{if(t.level===null)return t;let n=dt(en(t.level+e,t.range));return t.level===n?t:{...t,level:n}}),[t]),o=A.useCallback((e,n)=>t(t=>{let r=t.fixedRange&&t.range?t.range:[Math.floor(e/J)*J,Math.ceil(n/J)*J],i=dt(en(t.level??e+2,r));return t.range&&t.range[0]===r[0]&&t.range[1]===r[1]&&t.level===i?t:{...t,range:r,level:i}}),[t]),s=A.useCallback(e=>t(t=>{let n=Math.max(0,Math.min(1,e));return t.opacity===n?t:{...t,opacity:n}}),[t]),c=A.useCallback(e=>t(t=>{let n=ut({...t.look,...e});return rn(t.look,n)?t:{...t,look:n}}),[t]),l=A.useCallback(()=>t(e=>rn(e.look,G)?e:{...e,look:G}),[t]),u=A.useCallback(e=>t(t=>t.isLoading===e?t:{...t,isLoading:e}),[t]),d=A.useCallback(e=>t(t=>t.panelOpen===e?t:{...t,panelOpen:e}),[t]);return{...e,label:e.level===null?`…`:tn(e.level),setOn:n,toggle:r,setLevel:i,stepLevel:a,setRangeFromGround:o,setOpacity:s,setLook:c,resetLook:l,setLoading:u,setPanelOpen:d}},sn=()=>{let{state:e,setState:t}=an(),n=A.useCallback((e,t)=>nn(e,t)?e.isOn?e:{...e,isOn:!0}:{...q,title:t.title,terrain:t.terrain??L,level:t.level??null,range:t.range??null,fixedRange:t.range!==void 0,opacity:t.opacity??1,look:ut(t.look),isOn:!0},[]);return{startFlood:A.useCallback(e=>t(t=>n(t,e)),[t,n]),toggleFlood:A.useCallback(e=>t(t=>nn(t,e)&&t.isOn?{...t,isOn:!1}:n(t,e)),[t,n]),isFloodRunning:A.useCallback(t=>e.isOn&&nn(e,t),[e])}},cn=12e3,ln=500,Y=100,X=e=>Math.round(e*10)/10,Z=({isOn:e,title:t,level:n,range:r,opacity:i,isLoading:a})=>({enabled:e,title:t,level:n,ground:r&&{min:X(r[0]),max:X(r[1])},opacity:i,loading:a}),un=({flood:e,hasMap:t})=>[u({...k.getState,isAvailable:t,run:()=>Z(e())}),u({...k.set,isAvailable:t,run:async({enabled:t,level:n,opacity:r})=>(t!==void 0&&e().setOn(t),(t??e().isOn)&&await E(()=>{let{isOn:t,isLoading:n,range:r}=e();return t&&!n&&r!==null},{patienceMs:cn,steadyMs:ln}),n!==void 0&&e().setLevel(n),r!==void 0&&e().setOpacity(r),await D(Y),Z(e()))})],dn=88,er=24,tr=28,nr=32767,rr=e=>{let t=new Int32Array(e.length),n=0;for(let r=0;r<e.length;r+=1){let i=e[r];n+=i>>1^-(i&1),t[r]=n}return t},ir=(e,t,n)=>{let r=new Uint16Array(n);for(let i=0;i<n;i+=1)r[i]=e.getUint16(t+i*2,!0);return r},ar=(e,t,n,r)=>{let i=new Uint32Array(n),a=0;for(let o=0;o<n;o+=1){let n=r?e.getUint32(t+o*4,!0):e.getUint16(t+o*2,!0);i[o]=a-n,n===0&&(a+=1)}return i},or=e=>{let t=new DataView(e);if(e.byteLength<92)throw Error(`[FLOOD] quantized-mesh tile too short: ${e.byteLength} bytes`);let n=t.getFloat32(er,!0),r=t.getFloat32(tr,!0)-n,i=dn,a=t.getUint32(i,!0);i+=4;let o=rr(ir(t,i,a));i+=a*2;let s=rr(ir(t,i,a));i+=a*2;let c=rr(ir(t,i,a));i+=a*2;let l=new Float32Array(a),u=new Float32Array(a),d=new Float32Array(a);for(let e=0;e<a;e+=1)l[e]=o[e]/nr,u[e]=s[e]/nr,d[e]=n+c[e]/nr*r;let f=a>65536,p=f?4:2;i%p!==0&&(i+=p-i%p);let m=t.getUint32(i,!0);return i+=4,{u:l,v:u,height:d,indices:ar(t,i,m*3,f)}},sr=e=>e.length>2&&e[0]===31&&e[1]===139,Q=async e=>{let t=new Blob([e]).stream().pipeThrough(new DecompressionStream(`gzip`));return new Response(t).arrayBuffer()},cr=async e=>or(sr(new Uint8Array(e,0,Math.min(2,e.byteLength)))?await Q(e):e),$=.5,lr=160,ur=.25,dr=1,ei=e=>e.endsWith(`/`)?e:`${e}/`,ti=new Map,ni=e=>{let t=ei(e.url),n=ti.get(t);if(n)return n;let r=fetch(`${t}layer.json`).then(e=>{if(!e.ok)throw Error(`[FLOOD] layer.json ${e.status}: ${t}`);return e.json()}).then(e=>{if(e.scheme&&e.scheme!==`tms`)throw Error(`[FLOOD] unsupported tiling scheme ${e.scheme}: ${t}`);let n=e.available??[];return{baseUrl:t,template:e.tiles[0]??`{z}/{x}/{y}.terrain?v={version}`,version:e.version??`1.0.0`,available:n,maxLevel:Math.max(0,e.maxzoom??n.length-1)}}).catch(e=>{throw ti.delete(t),e});return ti.set(t,r),r},ri=(e,{level:t,x:n,y:r})=>(e.available[t]??[]).some(e=>n>=e.startX&&n<=e.endX&&r>=e.startY&&r<=e.endY),ii=(e,t,n)=>Math.min(n,Math.max(t,e)),ai=e=>{let t=e.getBounds(),n=t.getWest(),r=t.getEast(),i=t.getSouth(),a=t.getNorth(),o=(r-n)*ur,s=(a-i)*ur;return{west:ii(n-o,-180,180),east:ii(r+o,-180,180),south:ii(i-s,-90,90),north:ii(a+s,-90,90)}},oi=(e,t)=>{let{west:n,east:r,south:i,north:a}=ai(e),o=ii(Math.round(e.getZoom())-dr,0,t.maxLevel);for(;;){let e=180/2**o,s=Math.floor((n+180)/e),c=Math.floor((r+180)/e),l=Math.floor((i+90)/e),u=Math.floor((a+90)/e);if((c-s+1)*(u-l+1)<=lr||o===0){let e=[];for(let n=l;n<=u;n+=1)for(let r=s;r<=c;r+=1){let i={level:o,x:r,y:n};ri(t,i)&&e.push(i)}return e}--o}},si=({level:e,x:t,y:n})=>`${e}/${t}/${n}`,ci=(e,{level:t,x:n,y:r})=>e.baseUrl+e.template.replaceAll(`{z}`,String(t)).replaceAll(`{x}`,String(n)).replaceAll(`{y}`,String(r)).replaceAll(`{version}`,e.version),li=400,ui=new Map,di=()=>{for(;ui.size>li;){let e=ui.keys().next().value;if(e===void 0)return;ui.delete(e)}},ea=(e,t)=>{let n=ci(e,t),r=ui.get(n);if(r)return r;let i=fetch(n,{headers:{Accept:`application/vnd.quantized-mesh,application/octet-stream;q=0.9`}}).then(e=>{if(e.status===404)return null;if(!e.ok)throw Error(`[FLOOD] surface tile ${e.status}: ${n}`);return e.arrayBuffer().then(cr)}).catch(e=>{throw ui.delete(n),e});return ui.set(n,i),di(),i},ta=(e,t,n)=>{let r=0;for(let{tile:t}of e){let{height:e,indices:n}=t;for(let t=0;t<n.length;t+=3)(e[n[t]]>=$||e[n[t+1]]>=$||e[n[t+2]]>=$)&&(r+=1)}let i=new Float32Array(r*9),a=new Float32Array(r*3),o=new Float32Array(r*3),s=1/0,c=-1/0,l=0;for(let{key:r,tile:u}of e){let e=180/2**r.level,d=r.x*e-180,f=r.y*e-90,{u:p,v:m,height:h,indices:g}=u,ee=new Float32Array(p.length),_=new Float32Array(p.length);for(let r=0;r<p.length;r+=1){let i=I.MercatorCoordinate.fromLngLat([d+p[r]*e,f+m[r]*e],0);ee[r]=(i.x-t.x)/n,_[r]=(i.y-t.y)/n}for(let e=0;e<g.length;e+=3){let t=g[e],n=g[e+1],r=g[e+2],u=h[t],d=h[n],f=h[r],p=u>=$,m=d>=$,v=f>=$,te=Number(p)+Number(m)+Number(v);if(te===0)continue;let ne=((p?u:0)+(m?d:0)+(v?f:0))/te;for(let[e,h,g]of[[t,u,p],[n,d,m],[r,f,v]]){let t=g?h:ne;i[l*3]=ee[e],i[l*3+1]=0,i[l*3+2]=_[e],a[l]=t,o[l]=+!!g,t<s&&(s=t),t>c&&(c=t),l+=1}}}return{positions:i,surface:a,wet:o,minLevel:Number.isFinite(s)?s:0,maxLevel:Number.isFinite(c)?c:0}},na={color:`#0b2a4a`,luminosity:.35,roughness:.15,opacity:.8,mirror:.3,sky:`sky`,clouds:.5,sunAzimuth:312,sunElevation:53,rippleGain:8,viscosity:0,unrest:60,unrestStrength:.02,ringEvery:1.75,rain:0},ra={sky:{label:`Himmel`,zenith:[.32,.5,.78],horizon:[.8,.86,.93],clouds:[.97,.97,.98],sun:[1,.97,.9]},overcast:{label:`Bedeckt`,zenith:[.58,.61,.66],horizon:[.8,.82,.84],clouds:[.88,.89,.9],sun:[.5,.5,.48]},dawn:{label:`Morgen`,zenith:[.36,.45,.66],horizon:[.95,.8,.72],clouds:[.98,.86,.82],sun:[1,.85,.7]},sunset:{label:`Abend`,zenith:[.22,.25,.45],horizon:[1,.6,.36],clouds:[.95,.62,.5],sun:[1,.65,.35]}},ia=`#6666d9`,aa=`#3a3aa6`,oa=30,sa=new g(-.45,.8,-.4).normalize(),ca=sa.clone().add(new g(0,1,0)).normalize(),la=`
  varying vec2 vLocal;
  #ifdef MODEL_SURFACE
    attribute float aSurface;
    attribute float aWet;
    uniform float uHeightScale;
    varying float vSurface;
    varying float vWet;
  #endif
  void main() {
    vec3 p = position;
    #ifdef MODEL_SURFACE
      // each vertex stands at the model's water level; 0 on a flat map
      p.y = aSurface * uHeightScale;
      vSurface = aSurface;
      vWet = aWet;
    #endif
    // scene-local metres from the layer's origin; the group above the mesh
    // only places them in whatever scene draws them
    vLocal = p.xz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,ua=`
  precision highp float;

  uniform sampler2D uTerrain;
  uniform vec2 uTexSize;
  uniform vec2 uPixelOrigin;
  uniform float uPixelsPerMeter;
  uniform float uEncoding;
  uniform float uLevel;
  uniform float uOpacity;
  uniform float uMetersPerScreenPixel;
  uniform vec3 uShallow;
  uniform vec3 uDeep;

  // the look
  uniform float uWaveHeight;
  uniform float uWaveLength;
  uniform float uShoreWidth;
  uniform float uDepthScale;
  uniform vec2 uFlowDir;   // unit, scene xz
  uniform float uFlowSpeed;
  // the clocks, advanced in JS so a changed speed never jumps the pattern
  uniform float uWaveTime; // seconds of wave travel
  uniform float uFlowTime; // seconds of current
  uniform vec2 uDrift;     // metres the pattern has drifted with the current
  #ifdef RIPPLES
    uniform sampler2D uRipple;
    uniform vec2 uRippleOrigin; // scene-local metres of the field's corner
    uniform float uRippleSize;  // metres per side
    uniform vec3 uEye;          // camera: local x, altitude, local z
    uniform float uRippleGain;  // slope multiplier for the simulated ripples
    uniform float uSkyMirror;   // sky share mirrored even when looking down
    uniform vec3 uWaterColor;
    uniform float uLuminosity;
    uniform float uRoughness;   // 0 to 0.6
    uniform float uWaterOpacity;
    uniform vec3 uSkyZenith;
    uniform vec3 uSkyHorizon;
    uniform vec3 uCloudColor;
    uniform float uCloudCover;
    uniform float uCloudTime;   // seconds, the clouds drift
    uniform vec3 uSunDir;       // unit: local x east, up, local z south
    uniform vec3 uSunColor;
  #endif

  varying vec2 vLocal;
  #ifdef MODEL_SURFACE
    varying float vSurface;
    varying float vWet;
  #endif

  const float TAU = 6.28318530718;
  const float GRAVITY = 9.81;
  const vec3 LIGHT = vec3(${sa.toArray().map(e=>e.toFixed(5)).join(`, `)});
  const vec3 HALF = vec3(${ca.toArray().map(e=>e.toFixed(5)).join(`, `)});
  const float GLINT_FLAT = ${(ca.y**60).toFixed(6)};

  // one deep-water wave train: adds its slope to \`grad\`
  void wave(vec2 p, vec2 dir, float waveLen, float steepness, float t, inout vec2 grad) {
    float k = TAU / waveLen;
    float omega = sqrt(GRAVITY * k);
    // a slow bend along the crest, so the fronts curve instead of ruling the
    // surface into a hatch of straight lines
    float bend = 0.9 * sin(0.13 * k * dot(vec2(-dir.y, dir.x), p));
    float phase = k * dot(dir, p) - omega * t + bend;
    // amplitude is steepness * wavelength, so the slope is steepness * TAU
    grad += dir * (steepness * TAU * cos(phase));
  }

  // the channel bytes back out of the normalised sample
  float decode(vec3 c) {
    vec3 b = floor(c * 255.0 + 0.5);
    if (uEncoding > 0.5) {
      return -10000.0 + (b.r * 65536.0 + b.g * 256.0 + b.b) * 0.1;
    }
    return b.r * 256.0 + b.g + b.b / 256.0 - 32768.0;
  }

  float texel(vec2 ij) {
    return decode(texture2D(uTerrain, (ij + 0.5) / uTexSize).rgb);
  }

  #ifdef RIPPLES
    // value noise for the clouds the water mirrors
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }
    float vnoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }
    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 5; i++) {
        v += a * vnoise(p);
        p = p * 2.03 + vec2(1.7, 9.2);
        a *= 0.5;
      }
      return v;
    }
  #endif

  void main() {
    #ifdef MODEL_SURFACE
      // where the model is dry, past the middle of a shoreline triangle
      if (vWet < 0.5) {
        discard;
      }
      float level = vSurface;
    #else
      float level = uLevel;
    #endif

    vec2 p = uPixelOrigin + vLocal * uPixelsPerMeter;
    if (p.x < 0.5 || p.y < 0.5 || p.x > uTexSize.x - 0.5 || p.y > uTexSize.y - 0.5) {
      discard;
    }

    // bilinear by hand: the texture is NEAREST because filtering encoded
    // bytes would mix a red step of 256 m into the answer
    vec2 pf = p - 0.5;
    vec2 i = floor(pf);
    vec2 f = pf - i;
    float h00 = texel(i);
    float h10 = texel(i + vec2(1.0, 0.0));
    float h01 = texel(i + vec2(0.0, 1.0));
    float h11 = texel(i + vec2(1.0, 1.0));
    if (min(min(h00, h10), min(h01, h11)) < ${(-1e3).toFixed(1)}) {
      discard;
    }
    float ground = mix(mix(h00, h10, f.x), mix(h01, h11, f.x), f.y);

    float depth = level - ground;
    if (depth <= 0.0) {
      discard;
    }

    float deepness = 1.0 - exp(-depth / uDepthScale);
    vec3 color = mix(uShallow, uDeep, deepness);
    #ifdef RIPPLES
      color = uWaterColor * (0.25 + 2.0 * uLuminosity) * mix(1.3, 0.8, deepness);
    #endif

    // the pattern rides on the current: sample it upstream of here
    vec2 q = vLocal - uDrift;

    // wave trains lean a little into the current, so a flow reads as fronts
    // across it without all three trains collapsing into one set of stripes.
    // The mix stays well under half, so it cannot cancel a train to zero.
    float lean = clamp(uFlowSpeed / 4.0, 0.0, 0.25);
    vec2 d0 = normalize(mix(vec2(0.80, 0.60), uFlowDir, lean));
    vec2 d1 = normalize(mix(vec2(-0.55, 0.83), uFlowDir, lean));
    vec2 d2 = normalize(mix(vec2(0.20, -0.98), uFlowDir, lean));

    // a wave shorter than two screen pixels would alias into noise, so each
    // family fades out before its length gets there
    float fineWeight = 1.0 - smoothstep(uWaveLength / 6.0, uWaveLength / 2.0, uMetersPerScreenPixel);
    float swellLength = uWaveLength * 7.0;
    float swellWeight = 1.0 - smoothstep(swellLength / 6.0, swellLength / 2.0, uMetersPerScreenPixel);

    // amplitude as a share of wavelength: 2 % at full height, a gentle chop
    float steep = uWaveHeight * 0.02;
    vec2 grad = vec2(0.0);
    if (fineWeight > 0.0) {
      vec2 g = vec2(0.0);
      wave(q, d0, uWaveLength, steep, uWaveTime, g);
      wave(q, d1, uWaveLength * 0.62, steep, uWaveTime + 1.7, g);
      wave(q, d2, uWaveLength * 0.41, steep, uWaveTime + 3.1, g);
      grad += g * fineWeight;
    }
    if (swellWeight > 0.0) {
      vec2 g = vec2(0.0);
      wave(q, vec2(0.71, 0.71), swellLength, steep * 0.3, uWaveTime * 0.6, g);
      wave(q, vec2(-0.35, 0.94), swellLength * 0.7, steep * 0.3, uWaveTime * 0.6 + 2.3, g);
      grad += g * swellWeight;
    }
    #ifdef RIPPLES
      // the simulated ripples: slope from the height field, faded out where
      // a texel gets smaller than a few screen pixels and at the field's edge
      vec2 ruv = (vLocal - uRippleOrigin) / uRippleSize;
      if (ruv.x > 0.0 && ruv.y > 0.0 && ruv.x < 1.0 && ruv.y < 1.0) {
        float texelM = uRippleSize / ${T.toFixed(1)};
        vec2 du = vec2(1.0 / ${T.toFixed(1)}, 0.0);
        float hx = texture2D(uRipple, ruv + du.xy).r - texture2D(uRipple, ruv - du.xy).r;
        float hz = texture2D(uRipple, ruv + du.yx).r - texture2D(uRipple, ruv - du.yx).r;
        vec2 rippleGrad = vec2(hx, hz) / (2.0 * texelM);
        float pixelM = length(fwidth(vLocal));
        float detail = 1.0 - smoothstep(texelM * 3.0, texelM * 12.0, pixelM);
        vec2 rim = min(ruv, 1.0 - ruv);
        float inside = smoothstep(0.0, 0.15, min(rim.x, rim.y));
        grad += rippleGrad * uRippleGain * detail * inside;
      }
    #endif
    vec3 normal = normalize(vec3(-grad.x, 1.0, -grad.y));

    // slope shading: the side facing the sun a little brighter, the other a
    // little darker, nothing on a flat surface
    float shade = dot(normal, LIGHT) - LIGHT.y;
    color *= 1.0 + shade * 0.5;

    // glints: the slope that mirrors the sun into the eye; zero when flat
    float glint = max(pow(max(dot(normal, HALF), 0.0), ${60 .toFixed(1)}) - GLINT_FLAT, 0.0);
    color += glint * 0.5;

    // how much of the sky the surface mirrors (Fresnel); 0 without ripples
    float mirror = 0.0;
    float sunGlow = 0.0;
    #ifdef RIPPLES
      vec3 toEye = normalize(uEye - vec3(vLocal.x, level, vLocal.y));
      float facing = max(dot(normal, toEye), 0.0);
      mirror = uSkyMirror + (1.0 - uSkyMirror) * pow(1.0 - facing, 5.0);
      vec3 bounce = reflect(-toEye, normal);
      float up = max(bounce.y, 0.0);
      vec3 sky = mix(uSkyHorizon, uSkyZenith, pow(up, 0.6));
      // clouds on a sheet overhead: the mirrored direction cut with it, so
      // they flatten towards the horizon and the ripples bend them
      vec2 sheet = bounce.xz / (up + 0.12) * 1.2 +
        vec2(uCloudTime * 0.02, uCloudTime * 0.008);
      float cloud = smoothstep(
        1.0 - uCloudCover - 0.1,
        1.0 - uCloudCover + 0.35,
        fbm(sheet)
      ) * smoothstep(0.0, 0.15, up);
      sky = mix(sky, uCloudColor, cloud);
      float rough = clamp(uRoughness / 0.6, 0.0, 1.0);
      sunGlow = pow(max(dot(bounce, uSunDir), 0.0), mix(900.0, 30.0, rough)) *
        mix(1.5, 0.4, rough) * (1.0 - cloud * 0.8);
      color = mix(color, sky, mirror) + uSunColor * sunGlow;
    #endif

    // faint streaks along the current, so its direction can be read
    if (uFlowSpeed > 0.0) {
      vec2 across = vec2(-uFlowDir.y, uFlowDir.x);
      float kAcross = TAU / (uWaveLength * 1.6);
      float kAlong = kAcross * 0.12;
      float along = dot(uFlowDir, q);
      float streaks =
        sin(dot(across, q) * kAcross + 2.0 * sin(along * kAlong * 2.3)) *
        sin(along * kAlong + 0.8 * sin(dot(across, q) * kAcross * 0.37));
      color += streaks * clamp(uFlowSpeed / 1.5, 0.0, 1.0) * 0.03 * fineWeight;
    }

    // a light band on the shoreline, broken up so it does not read as a
    // contour line
    float foam = 0.0;
    if (uShoreWidth > 0.0) {
      float band = 1.0 - smoothstep(0.0, uShoreWidth, depth);
      float ft = uWaveTime + uFlowTime;
      float noise = 0.5 + 0.5 *
        sin(dot(vLocal, vec2(2.1, 1.7)) + ft * 1.3) *
        sin(dot(vLocal, vec2(-1.3, 2.9)) - ft * 0.9);
      foam = band * (0.45 + 0.55 * noise);
    }
    color = mix(color, vec3(0.96, 0.98, 1.0), foam * 0.5);

    // dense enough to read as water even where it is shallow, light enough
    // that kerbs and road markings still show through;
    // the very edge is feathered so the shoreline is not a jagged texel stair
    float edge = smoothstep(0.0, 0.15, depth);
    #ifdef MODEL_SURFACE
      edge *= smoothstep(0.5, 0.6, vWet);
    #endif
    float alpha = mix(0.62, 0.78, deepness) + glint * 0.3 + foam * 0.15;
    alpha = min(alpha, 0.85);
    #ifdef RIPPLES
      alpha = clamp(mix(uWaterOpacity, 0.97, mirror) + sunGlow, 0.0, 1.0);
    #endif
    alpha *= edge * uOpacity;
    gl_FragColor = vec4(color, alpha);
  }
`,da=new m().makeRotationAxis(new g(1,0,0),Math.PI/2),eo=e=>{let{map:n,terrain:i,beforeId:a,animate:o=!0,ripples:s=!1,rippleWithPointer:c=!1,waterLook:u=na,surface:p,onPatch:ne,onSurface:re,onLoadingChange:ie,onError:C}=e,w=p!==void 0,T=e.id??`carma-flood-simulation`,E=I.MercatorCoordinate.fromLngLat(n.getCenter(),0),D=E.meterInMercatorCoordinateUnits(),O=e.level,k=e.look,A=k.waveSpeed>0||k.flowSpeed>0,j=!1,M=null,N=!1,se=null,P=``,ce=0,le=null,ue=0,F=null,de=null,L=null,et=0,tt=0,nt=performance.now(),R=0,z=0,it=new _(0,0),st=new _(0,-1),ct=new ee,B=new t,V={uTerrain:{value:null},uTexSize:{value:new _(1,1)},uPixelOrigin:{value:new _(0,0)},uPixelsPerMeter:{value:1},uEncoding:{value:+(i.encoding===`mapbox`)},uLevel:{value:O},uOpacity:{value:e.opacity},uMetersPerScreenPixel:{value:1},uShallow:{value:new S(ia).convertLinearToSRGB()},uDeep:{value:new S(aa).convertLinearToSRGB()},uWaveHeight:{value:0},uWaveLength:{value:1},uShoreWidth:{value:0},uDepthScale:{value:1},uFlowDir:{value:st},uFlowSpeed:{value:0},uWaveTime:{value:0},uFlowTime:{value:0},uDrift:{value:it},uHeightScale:{value:0},uRipple:{value:null},uRippleOrigin:{value:new _},uRippleSize:{value:1},uEye:{value:new g},uRippleGain:{value:1},uSkyMirror:{value:0},uWaterColor:{value:new S},uLuminosity:{value:0},uRoughness:{value:0},uWaterOpacity:{value:0},uSkyZenith:{value:new S},uSkyHorizon:{value:new S},uCloudColor:{value:new S},uCloudCover:{value:0},uCloudTime:{value:0},uSunDir:{value:new g(0,1,0)},uSunColor:{value:new S}},H=s&&oe?oe():null;H&&(V.uRippleOrigin.value=H.origin,V.uRippleSize.value=H.sizeMeters);let U={x:0,z:0,at:-1/0,lastDrop:-1/0},W=null,G=0,K=0,ut=0,q=e=>{let t=I.MercatorCoordinate.fromLngLat(e,0);return{x:(t.x-E.x)/D,z:(t.y-E.y)/D}},J=(e,t)=>{if(!w)return O;let n=Y.getAttribute(`position`),r=Y.getAttribute(`aSurface`),i=Y.getAttribute(`aWet`);if(!n||!r||!i)return null;let a=n.array,o=r.array,s=i.array,c=900,l=null;for(let n=0;n<o.length;n++){if(s[n]<.5)continue;let r=a[n*3]-e,i=a[n*3+2]-t,u=r*r+i*i;u<c&&(c=u,l=o[n])}return l},dt=e=>{let t=n.queryTerrainElevation(e)??0,r=q(n.transform.getCameraLngLat()),i=n.transform.getCameraAltitude(),a=q(e),o=a;for(let e=0;e<2;e++){let e=J(o.x,o.z);if(e===null||e<=t||i<=e)return null;let n=(i-e)/(i-t);o={x:r.x+(a.x-r.x)*n,z:r.z+(a.z-r.z)*n}}return o},en=e=>{if(!H||!X.visible||e.originalEvent.buttons!==0)return;let t=performance.now();if(t-U.lastDrop<16)return;let r=dt(e.lngLat);if(!r)return;let i=U.at>t-200,a=Math.max(.016,(t-U.lastDrop)/1e3),o=i?Math.hypot(r.x-U.x,r.z-U.z):0,s=o/a,c=Math.min(.45,.22+s*.03),l=Math.min(.012,.004+s*.0015),u=c*.4,d=i?Math.max(1,Math.ceil(o/u)):1,f=i?Math.min(1,o/d/u):1;for(let e=1;e<=d;e++){let t=i?e/d:1;H.drop(U.x+(r.x-U.x)*t,U.z+(r.z-U.z)*t,c,l*f)}U.x=r.x,U.z=r.z,U.at=t,U.lastDrop=t,n.triggerRepaint()},tn=()=>{if(performance.now()-U.at<3e3)return U;let e=n.getCanvas();return q(n.unproject([e.clientWidth/2,e.clientHeight*.7]))},nn=e=>{if(!H)return;let t=H.sizeMeters,n=()=>({x:H.origin.x+t*(.05+.9*Math.random()),z:H.origin.y+t*(.05+.9*Math.random())}),{unrest:r,unrestStrength:i,ringEvery:a,rain:o}=an;for(G=Math.min(r*.25+1,G+e*r);G>=1;){--G;let{x:e,z:t}=n(),r=Math.random()<.5?-1:1;H.drop(e,t,.25+Math.random()*.35,r*i*(.4+.6*Math.random()))}for(K=Math.min(o*.25+1,K+e*o);K>=1;){--K;let{x:e,z:t}=n();H.drop(e,t,.14+Math.random()*.08,-(.006+Math.random()*.008))}if(a<=0||(ut-=e)>0)return;ut=a*(.6+.8*Math.random());let{x:s,z:c}=n();H.drop(s,c,.35,.03)},rn=e=>{an=e;let t=ra[e.sky]??ra.sky;V.uWaterColor.value.set(e.color),V.uLuminosity.value=e.luminosity,V.uRoughness.value=e.roughness,V.uWaterOpacity.value=e.opacity,V.uSkyMirror.value=e.mirror,V.uRippleGain.value=e.rippleGain,V.uSkyZenith.value.setRGB(...t.zenith),V.uSkyHorizon.value.setRGB(...t.horizon),V.uCloudColor.value.setRGB(...t.clouds),V.uSunColor.value.setRGB(...t.sun),V.uCloudCover.value=e.clouds,H?.setViscosity(e.viscosity);let n=e.sunAzimuth*Math.PI/180,r=e.sunElevation*Math.PI/180;V.uSunDir.value.set(Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r)).normalize()},an=u;rn(u);let on=e=>{k=e,V.uWaveHeight.value=e.waveHeight,V.uWaveLength.value=Math.max(.5,e.waveLength),V.uShoreWidth.value=Math.max(0,e.shoreWidth),V.uDepthScale.value=Math.max(.1,e.depthScale);let t=e.flowDirection*Math.PI/180;st.set(Math.sin(t),-Math.cos(t)),V.uFlowSpeed.value=Math.max(0,e.flowSpeed),A=e.waveSpeed>0||e.flowSpeed>0};on(k);let sn=new h({defines:{...w?{MODEL_SURFACE:``}:{},...H?{RIPPLES:``}:{}},uniforms:V,vertexShader:la,fragmentShader:ua,transparent:!0,depthTest:!0,depthWrite:!1,side:2}),cn=new te,ln=new Float32Array(12);cn.setAttribute(`position`,new b(ln,3)),cn.setIndex([0,1,2,0,2,3]);let Y=new te,X=new v(w?Y:cn,sn);X.frustumCulled=!1,X.visible=!1;let Z=new r;Z.name=T,Z.add(X),B.add(Z);let un=()=>{let e=n.getTerrain(),t=!e&&l(n),r=e?e.exaggeration??1:+!!t,i=t?ae(n):0,a=(w?0:O*r)-i;(V.uHeightScale.value!==r||X.position.y!==a)&&(V.uHeightScale.value=r,X.position.y=a,X.updateMatrixWorld())},dn=()=>{X.visible=!!M?.hasData&&(!w||N)},er=e=>{L?.dispose(),L=new d(e.canvas),L.minFilter=y,L.magFilter=y,L.generateMipmaps=!1,L.flipY=!1,L.colorSpace=``,L.needsUpdate=!0,V.uTerrain.value=L;let t=2**e.zoom,r=t*e.tileSize;V.uTexSize.value.set(e.cols*e.tileSize,e.rows*e.tileSize),V.uPixelsPerMeter.value=D*r,V.uPixelOrigin.value.set(E.x*r-e.x0*e.tileSize,E.y*r-e.y0*e.tileSize);let i=(e.x0/t-E.x)/D,a=((e.x0+e.cols)/t-E.x)/D,o=(e.y0/t-E.y)/D,s=((e.y0+e.rows)/t-E.y)/D;ln.set([i,0,o,a,0,o,a,0,s,i,0,s]),cn.attributes.position.needsUpdate=!0,M=e,dn(),n.triggerRepaint()},tr=e=>{let t=ta(e.flatMap(({key:e,tile:t})=>t?[{key:e,tile:t}]:[]),E,D);Y.setAttribute(`position`,new b(t.positions,3)),Y.setAttribute(`aSurface`,new b(t.surface,1)),Y.setAttribute(`aWet`,new b(t.wet,1)),N=t.surface.length>0,dn(),re?.({minLevel:t.minLevel,maxLevel:t.maxLevel,hasWater:N}),n.triggerRepaint()},nr=async()=>{if(!j&&p)try{if(se??=await ni(p),j)return;let e=oi(n,se),t=e.map(si).join(`,`);if(t===P)return;P=t;let r=++ce,i=se,a=await Promise.all(e.map(e=>ea(i,e).then(t=>({key:e,tile:t})).catch(t=>(C?.(t),{key:e,tile:null}))));if(j||r!==ce)return;tr(a)}catch(e){P=``,j||C?.(e)}},rr=()=>{ir(),nr()},ir=()=>{if(j)return;let e=rt(n,i);if(M&&at(M,e)||le&&ot(le,e))return;le=e;let t=++ue;ie?.(!0),lt(i,e,C).then(e=>{j||t!==ue||(er(e),ne?.({minHeight:e.minHeight,maxHeight:e.maxHeight,hasData:e.hasData}))}).catch(e=>{j||C?.(e)}).finally(()=>{t===ue&&(le=null,j||ie?.(!1))})},ar=e=>{un();let t=performance.now(),r=Math.min(.1,Math.max(0,(t-nt)/1e3));if(nt=t,R+=r*k.waveSpeed,z+=r*k.flowSpeed,it.addScaledVector(st,r*k.flowSpeed),V.uWaveTime.value=R,V.uCloudTime.value=performance.now()/1e3,V.uFlowTime.value=z,H&&e){let t=tn();H.follow(t.x,t.z,.25),nn(r),H.advance(e,r),V.uRipple.value=H.texture();let i=q(n.transform.getCameraLngLat());V.uEye.value.set(i.x,n.transform.getCameraAltitude(),i.z)}V.uMetersPerScreenPixel.value=1/(512*2**n.getZoom())/D},or=E.toLngLat(),sr={id:T,originLngLat:[or.lng,or.lat],root:Z,providesTerrain:!1,receivesMapStyleTexture:!1,renderAsOverlay:!0,update:()=>{X.visible&&ar(Q?.getRenderer()??null)},dispose:()=>void 0},Q,cr=()=>{if(j)return;let e=x(n);(e!==Q||e&&!e.hasRuntime(T))&&(Q?.hasRuntime(T)&&Q.removeRuntime(T),Q=e,e?e.addRuntime(sr):(Z.position.set(0,0,0),Z.scale.setScalar(1),Z.updateMatrixWorld(!0),B.add(Z)),n.triggerRepaint())},$={id:T,type:`custom`,renderingMode:`3d`,onAdd(e,t){F&&de===t||(F?.dispose(),F=new f({canvas:n.getCanvas(),context:t,antialias:!0}),F.autoClear=!1,de=t)},render(e,t){if(cr(),Q||!F||!M||!X.visible)return;ar(F);let n=new m().fromArray(t.defaultProjectionData.mainMatrix),r=new m().makeTranslation(E.x,E.y,E.z).scale(new g(D,-D,D)).multiply(da);ct.projectionMatrix=n.multiply(r),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert();let i=e.getParameter(e.DEPTH_RANGE);F.resetState(),F.render(B,ct),e.depthRange(i[0],i[1])},onRemove(){F?.dispose(),F=null,de=null}},lr=()=>{if(j||!n.getStyle()||!n.getLayer(T))return;let e=n.getLayersOrder(),t=e.indexOf(T),r=x(n)?.id,i=a&&n.getLayer(a)?a:r&&n.getLayer(r)?r:void 0;i?t!==e.indexOf(i)-1&&n.moveLayer(T,i):t!==e.length-1&&n.moveLayer(T)},ur=()=>{if(!j&&n.getStyle()){if(n.getLayer(T))lr();else try{n.addLayer($,a&&n.getLayer(a)?a:void 0)}catch(e){console.warn(`[FLOOD] could not attach the water layer yet`,e)}}},dr=()=>{ur(),cr()},ei=e=>{j||(X.visible&&(A||H!==null)&&e-tt>=1e3/oa&&(tt=e,n.triggerRepaint()),et=requestAnimationFrame(ei))};return un(),ur(),cr(),n.on(`styledata`,dr),n.on(`moveend`,rr),n.on(`terrain`,un),H&&c&&n.on(`mousemove`,en),rr(),o&&(et=requestAnimationFrame(ei)),{setLevel:e=>{j||O===e||(O=e,V.uLevel.value=e,un(),n.triggerRepaint())},setOpacity:e=>{j||(V.uOpacity.value=Math.max(0,Math.min(1,e)),n.triggerRepaint())},setLook:e=>{j||(on(e),n.triggerRepaint())},setWaterLook:e=>{j||(rn(e),n.triggerRepaint())},setPole:e=>{if(j||!H)return;if(!e){W=null,H.clearObstacle();return}let t=q({lng:e[0],lat:e[1]}),r=!W||Math.hypot(t.x-W.x,t.z-W.z)>.5;W=t,H.setObstacle(t.x,t.z,.2),r&&(H.follow(t.x,t.z,.25),H.drop(t.x,t.z,.7,.12),n.triggerRepaint())},destroy:()=>{j||(j=!0,ue+=1,cancelAnimationFrame(et),n.off(`styledata`,dr),n.off(`moveend`,rr),n.off(`terrain`,un),n.off(`mousemove`,en),H?.dispose(),Q?.hasRuntime(T)&&Q.removeRuntime(T),Q=void 0,n.getStyle()&&n.getLayer(T)&&n.removeLayer(T),L?.dispose(),L=null,cn.dispose(),Y.dispose(),sn.dispose(),F?.dispose(),F=null,n.triggerRepaint())}}},to=p(),no=`topleft`,ro=83,io=-1e9,ao=`#1677ff`,oo=`#000000`,so=({config:e={},libreMap:t})=>{let{title:r,terrain:i,level:a,range:l,opacity:u,look:d,startEnabled:f=!1,showControl:p=!1,controlPosition:m=no,controlOrder:h=ro,beforeId:g,animate:ee=!0}=e,_=on(),{isOn:v,toggle:te,terrain:ne,level:y,opacity:b,look:x,setOn:S,setRangeFromGround:ae,setLoading:C}=_,{startFlood:w}=sn(),T=A.useRef({flood:_,libreMap:t});T.current={flood:_,libreMap:t},A.useEffect(()=>ie(un({flood:()=>T.current.flood,hasMap:()=>T.current.libreMap!==null})),[]);let E=A.useRef(null),D=A.useRef(y);D.current=y;let O=A.useRef(b);O.current=b;let k=A.useRef(x);return k.current=x,A.useEffect(()=>{if(f)return w({title:r??`Hochwasser`,terrain:i,level:a,range:l,opacity:u,look:d}),()=>S(!1)},[f,r,i,a,l,u,d,w,S]),A.useEffect(()=>{if(!t||!v)return;let e=!1,n=eo({map:t,terrain:et(ne),level:D.current??io,opacity:O.current,look:k.current,beforeId:g,animate:ee,onPatch:({minHeight:t,maxHeight:n,hasData:r})=>{!e&&r&&ae(t,n)},onLoadingChange:t=>{e||C(t)},onError:e=>{console.error(`[FLOOD] terrain tile request failed`,e)}});return E.current=n,()=>{e=!0,n.destroy(),E.current=null,C(!1)}},[t,v,ne,g,ee,ae,C]),A.useEffect(()=>{y!==null&&E.current?.setLevel(y)},[y]),A.useEffect(()=>{E.current?.setOpacity(b)},[b]),A.useEffect(()=>{E.current?.setLook(x)},[x]),!t||!p?null:to.jsx(c,{position:m,order:h,children:to.jsx(n,{title:v?`Hochwasser ausblenden`:`Hochwasser anzeigen`,placement:`right`,children:to.jsx(re,{onClick:te,dataTestId:`flood-simulation-control`,children:to.jsx(s,{icon:o,style:{color:v?ao:oo}})})})})};({open:`#1677ff`,closed:`#000000`}).closed;export{so as FloodSimulation};