import{o as e}from"./rolldown-runtime-CRPlNszT.js";import{Dl as t,If as n,Jo as r,U as i,Vs as a,Yd as o,Yo as s,_i as c,_l as l,_s as u,bs as d,el as f,eu as p,gl as m,hs as h,lc as g,mc as ee,ms as _,os as v,sa as y,tl as te,tt as ne,uc as b,vs as re,wp as x,xp as ie,yi as ae,z as oe}from"./index-8Ty8EYNH.js";import{M as S,b as C,c as w,d as T,j as E,l as D,u as O,x as se}from"./AddonHost-Du8d_LmG.js";var k=e(x()),A=`floodSimulation`,ce=e=>{let t=T(e).find(({kind:e})=>e===A);return(t?.kind===A?t.config?.storageKey:void 0)||`carma::floodSimulationState`},le=e=>typeof e==`object`&&!!e&&!Array.isArray(e),ue=e=>typeof e==`string`&&e.length>0,j=e=>typeof e==`number`&&Number.isFinite(e),de=e=>{if(le(e)&&ue(e.tiles))return{tiles:e.tiles,tileSize:j(e.tileSize)?e.tileSize:void 0,minzoom:j(e.minzoom)?e.minzoom:void 0,maxzoom:j(e.maxzoom)?e.maxzoom:void 0,encoding:e.encoding===`terrarium`||e.encoding===`mapbox`?e.encoding:void 0}},et=e=>Array.isArray(e)&&e.length===2&&j(e[0])&&j(e[1])&&e[0]<=e[1]?[e[0],e[1]]:null,tt=e=>{let t={...H};if(!le(e))return t;for(let n of Object.keys(U)){let r=e[n];if(j(r)){let[e,i]=U[n];t[n]=Math.min(i,Math.max(e,r))}}return t},M=e=>{try{let t=window.localStorage.getItem(e);if(!t)return;let n=JSON.parse(t);if(!le(n))return;let r=de(n.terrain);if(!r)return;let i=et(n.range);return{...W,isOn:n.isOn===!0,title:ue(n.title)?n.title:W.title,terrain:r,level:j(n.level)?n.level:null,range:i,fixedRange:n.fixedRange===!0&&i!==null,opacity:j(n.opacity)?Math.max(0,Math.min(1,n.opacity)):W.opacity,look:tt(n.look)}}catch(e){console.warn(`[ADDON STATE] the stored flood is unusable`,e)}},nt=(e,t)=>{try{let{isLoading:n,panelOpen:r,...i}=t;window.localStorage.setItem(e,JSON.stringify(i))}catch(e){console.warn(`[ADDON STATE] the flood could not be stored`,e)}},N=e(y()),P={tiles:t.url,tileSize:t.tileSize,minzoom:t.minzoom,maxzoom:t.maxzoom,encoding:t.encoding},rt=e=>({tiles:e?.tiles??P.tiles,tileSize:e?.tileSize??P.tileSize,minzoom:e?.minzoom??P.minzoom,maxzoom:e?.maxzoom??P.maxzoom,encoding:e?.encoding??P.encoding}),it=24,at=.25,F=(e,t,n)=>Math.min(n,Math.max(t,e)),I=e=>F(e,0,1),ot=(e,t)=>{let n=e.getBounds(),r=N.MercatorCoordinate.fromLngLat(n.getSouthWest()),i=N.MercatorCoordinate.fromLngLat(n.getNorthEast()),a=Math.min(r.x,i.x),o=Math.max(r.x,i.x),s=Math.min(r.y,i.y),c=Math.max(r.y,i.y),l=(o-a)*at,u=(c-s)*at,d=I(a-l),f=I(o+l),p=I(s-u),m=I(c+u),h=F(Math.round(e.getZoom()),t.minzoom,t.maxzoom);for(;;){let n=2**h,r=Math.floor(d*n),i=Math.min(n-1,Math.floor(f*n)),a=Math.floor(p*n),o=Math.min(n-1,Math.floor(m*n)),s=i-r+1,c=o-a+1;if(s*c<=it)return{zoom:h,x0:r,y0:a,cols:s,rows:c};if(h<=t.minzoom)return st(e,h,r,a,s,c);--h}},st=(e,t,n,r,i,a)=>{let o=2**t,s=N.MercatorCoordinate.fromLngLat(e.getCenter()),c=Math.min(i,6),l=Math.min(a,4),u=Math.floor(s.x*o),d=Math.floor(s.y*o);return{zoom:t,x0:F(u-Math.floor(c/2),n,n+i-c),y0:F(d-Math.floor(l/2),r,r+a-l),cols:c,rows:l}},ct=(e,t)=>e.zoom===t.zoom&&t.x0>=e.x0&&t.y0>=e.y0&&t.x0+t.cols<=e.x0+e.cols&&t.y0+t.rows<=e.y0+e.rows,lt=(e,t)=>e.zoom===t.zoom&&e.x0===t.x0&&e.y0===t.y0&&e.cols===t.cols&&e.rows===t.rows,ut=(e,t,n,r)=>e.replaceAll(`{z}`,String(t)).replaceAll(`{x}`,String(n)).replaceAll(`{y}`,String(r)),dt=48,L=new Map,R=()=>{if(L.size<=dt)return;let e=L.keys().next().value;e!==void 0&&L.delete(e)},z=e=>{let t=L.get(e);if(t)return t;let n=fetch(e).then(t=>{if(t.status===404)return null;if(!t.ok)throw Error(`DEM tile ${t.status}: ${e}`);return t.blob().then(e=>createImageBitmap(e,{premultiplyAlpha:`none`,colorSpaceConversion:`none`}))}).catch(t=>{throw L.delete(e),t});return L.set(e,n),R(),n},B=(e,t,n,r)=>r===`mapbox`?-1e4+(e*65536+t*256+n)*.1:e*256+t+n/256-32768,V=2,en=async(e,t,n)=>{let{tileSize:r,encoding:i}=e,{zoom:a,x0:o,y0:s,cols:c,rows:l}=t,u=await Promise.all(Array.from({length:c*l},(t,r)=>{let i=r%c,l=Math.floor(r/c);return z(ut(e.tiles,a,o+i,s+l)).catch(e=>(n?.(e),null))})),d=document.createElement(`canvas`);d.width=c*r,d.height=l*r;let f=d.getContext(`2d`,{willReadFrequently:!0});if(!f)throw Error(`[FLOOD] 2d canvas context is unavailable`);f.fillStyle=`#000`,f.fillRect(0,0,d.width,d.height);let p=!1;u.forEach((e,t)=>{if(!e)return;p=!0;let n=t%c,i=Math.floor(t/c);f.drawImage(e,n*r,i*r,r,r)});let m=1/0,h=-1/0;if(p){let{data:e,width:t,height:n}=f.getImageData(0,0,d.width,d.height);for(let r=0;r<n;r+=V){let n=r*t*4;for(let r=0;r<t;r+=V,n+=8){let t=B(e[n],e[n+1],e[n+2],i);t<-1e3||(t<m&&(m=t),t>h&&(h=t))}}p=Number.isFinite(m)}return{...t,tileSize:r,canvas:d,minHeight:p?m:0,maxHeight:p?h:0,hasData:p}},H={waveHeight:.4,waveLength:6,waveSpeed:1,flowDirection:0,flowSpeed:0,shoreWidth:.08,depthScale:2},U={waveHeight:[0,1],waveLength:[1,30],waveSpeed:[0,3],flowDirection:[0,360],flowSpeed:[0,3],shoreWidth:[0,2],depthScale:[1,20]},tn=e=>{let t={...H};if(!e)return t;for(let n of Object.keys(U)){let r=e[n];if(typeof r==`number`&&Number.isFinite(r)){let[e,i]=U[n];t[n]=Math.min(i,Math.max(e,r))}}return t},W={isOn:!1,title:`Hochwasser`,terrain:P,level:null,range:null,fixedRange:!1,opacity:1,look:H,isLoading:!1,panelOpen:!1},G=.1,nn=e=>Math.round(e/G)/(1/G),rn=(e,t)=>t?Math.min(t[1],Math.max(t[0],e)):e,an=e=>`${e.toLocaleString(`de-DE`,{minimumFractionDigits:1,maximumFractionDigits:1})} m`,on=(e,t)=>e.title===t.title&&e.terrain.tiles===(t.terrain?.tiles??P.tiles),sn=(e,t)=>Object.keys(U).every(n=>e[n]===t[n]),cn=()=>{let[e,t]=E(`floodSimulation`),n=S(),r=k.useMemo(()=>ce(n),[n]),i=k.useMemo(()=>M(r),[r]);return{state:e??i??W,setState:k.useCallback(e=>t(t=>{let n=e(t??M(r)??W);return nt(r,n),n}),[t,r])}},ln=()=>{let{state:e,setState:t}=cn(),n=k.useCallback(e=>t(t=>t.isOn===e?t:{...t,isOn:e}),[t]),r=k.useCallback(()=>t(e=>({...e,isOn:!e.isOn})),[t]),i=k.useCallback(e=>t(t=>{let n=nn(rn(e,t.range));return t.level===n?t:{...t,level:n}}),[t]),a=k.useCallback(e=>t(t=>{if(t.level===null)return t;let n=nn(rn(t.level+e,t.range));return t.level===n?t:{...t,level:n}}),[t]),o=k.useCallback((e,n)=>t(t=>{let r=t.fixedRange&&t.range?t.range:[Math.floor(e/G)*G,Math.ceil(n/G)*G],i=nn(rn(t.level??e+2,r));return t.range&&t.range[0]===r[0]&&t.range[1]===r[1]&&t.level===i?t:{...t,range:r,level:i}}),[t]),s=k.useCallback(e=>t(t=>{let n=Math.max(0,Math.min(1,e));return t.opacity===n?t:{...t,opacity:n}}),[t]),c=k.useCallback(e=>t(t=>{let n=tn({...t.look,...e});return sn(t.look,n)?t:{...t,look:n}}),[t]),l=k.useCallback(()=>t(e=>sn(e.look,H)?e:{...e,look:H}),[t]),u=k.useCallback(e=>t(t=>t.isLoading===e?t:{...t,isLoading:e}),[t]),d=k.useCallback(e=>t(t=>t.panelOpen===e?t:{...t,panelOpen:e}),[t]);return{...e,label:e.level===null?`…`:an(e.level),setOn:n,toggle:r,setLevel:i,stepLevel:a,setRangeFromGround:o,setOpacity:s,setLook:c,resetLook:l,setLoading:u,setPanelOpen:d}},un=()=>{let{state:e,setState:t}=cn(),n=k.useCallback((e,t)=>on(e,t)?e.isOn?e:{...e,isOn:!0}:{...W,title:t.title,terrain:t.terrain??P,level:t.level??null,range:t.range??null,fixedRange:t.range!==void 0,opacity:t.opacity??1,look:tn(t.look),isOn:!0},[]);return{startFlood:k.useCallback(e=>t(t=>n(t,e)),[t,n]),toggleFlood:k.useCallback(e=>t(t=>on(t,e)&&t.isOn?{...t,isOn:!1}:n(t,e)),[t,n]),isFloodRunning:k.useCallback(t=>e.isOn&&on(e,t),[e])}},K=12e3,dn=500,q=100,J=e=>Math.round(e*10)/10,Y=({isOn:e,title:t,level:n,range:r,opacity:i,isLoading:a})=>({enabled:e,title:t,level:n,ground:r&&{min:J(r[0]),max:J(r[1])},opacity:i,loading:a}),X=({flood:e,hasMap:t})=>[c({...w.getState,isAvailable:t,run:()=>Y(e())}),c({...w.set,isAvailable:t,run:async({enabled:t,level:n,opacity:r})=>(t!==void 0&&e().setOn(t),(t??e().isOn)&&await O(()=>{let{isOn:t,isLoading:n,range:r}=e();return t&&!n&&r!==null},{patienceMs:K,steadyMs:dn}),n!==void 0&&e().setLevel(n),r!==void 0&&e().setOpacity(r),await D(q),Y(e()))})],er=88,tr=24,nr=28,rr=32767,Z=e=>{let t=new Int32Array(e.length),n=0;for(let r=0;r<e.length;r+=1){let i=e[r];n+=i>>1^-(i&1),t[r]=n}return t},ir=(e,t,n)=>{let r=new Uint16Array(n);for(let i=0;i<n;i+=1)r[i]=e.getUint16(t+i*2,!0);return r},ar=(e,t,n,r)=>{let i=new Uint32Array(n),a=0;for(let o=0;o<n;o+=1){let n=r?e.getUint32(t+o*4,!0):e.getUint16(t+o*2,!0);i[o]=a-n,n===0&&(a+=1)}return i},or=e=>{let t=new DataView(e);if(e.byteLength<92)throw Error(`[FLOOD] quantized-mesh tile too short: ${e.byteLength} bytes`);let n=t.getFloat32(tr,!0),r=t.getFloat32(nr,!0)-n,i=er,a=t.getUint32(i,!0);i+=4;let o=Z(ir(t,i,a));i+=a*2;let s=Z(ir(t,i,a));i+=a*2;let c=Z(ir(t,i,a));i+=a*2;let l=new Float32Array(a),u=new Float32Array(a),d=new Float32Array(a);for(let e=0;e<a;e+=1)l[e]=o[e]/rr,u[e]=s[e]/rr,d[e]=n+c[e]/rr*r;let f=a>65536,p=f?4:2;i%p!==0&&(i+=p-i%p);let m=t.getUint32(i,!0);return i+=4,{u:l,v:u,height:d,indices:ar(t,i,m*3,f)}},sr=e=>e.length>2&&e[0]===31&&e[1]===139,Q=async e=>{let t=new Blob([e]).stream().pipeThrough(new DecompressionStream(`gzip`));return new Response(t).arrayBuffer()},cr=async e=>or(sr(new Uint8Array(e,0,Math.min(2,e.byteLength)))?await Q(e):e),$=.5,lr=160,ur=.25,dr=1,ei=e=>e.endsWith(`/`)?e:`${e}/`,ti=new Map,ni=e=>{let t=ei(e.url),n=ti.get(t);if(n)return n;let r=fetch(`${t}layer.json`).then(e=>{if(!e.ok)throw Error(`[FLOOD] layer.json ${e.status}: ${t}`);return e.json()}).then(e=>{if(e.scheme&&e.scheme!==`tms`)throw Error(`[FLOOD] unsupported tiling scheme ${e.scheme}: ${t}`);let n=e.available??[];return{baseUrl:t,template:e.tiles[0]??`{z}/{x}/{y}.terrain?v={version}`,version:e.version??`1.0.0`,available:n,maxLevel:Math.max(0,e.maxzoom??n.length-1)}}).catch(e=>{throw ti.delete(t),e});return ti.set(t,r),r},ri=(e,{level:t,x:n,y:r})=>(e.available[t]??[]).some(e=>n>=e.startX&&n<=e.endX&&r>=e.startY&&r<=e.endY),ii=(e,t,n)=>Math.min(n,Math.max(t,e)),ai=e=>{let t=e.getBounds(),n=t.getWest(),r=t.getEast(),i=t.getSouth(),a=t.getNorth(),o=(r-n)*ur,s=(a-i)*ur;return{west:ii(n-o,-180,180),east:ii(r+o,-180,180),south:ii(i-s,-90,90),north:ii(a+s,-90,90)}},oi=(e,t)=>{let{west:n,east:r,south:i,north:a}=ai(e),o=ii(Math.round(e.getZoom())-dr,0,t.maxLevel);for(;;){let e=180/2**o,s=Math.floor((n+180)/e),c=Math.floor((r+180)/e),l=Math.floor((i+90)/e),u=Math.floor((a+90)/e);if((c-s+1)*(u-l+1)<=lr||o===0){let e=[];for(let n=l;n<=u;n+=1)for(let r=s;r<=c;r+=1){let i={level:o,x:r,y:n};ri(t,i)&&e.push(i)}return e}--o}},si=({level:e,x:t,y:n})=>`${e}/${t}/${n}`,ci=(e,{level:t,x:n,y:r})=>e.baseUrl+e.template.replaceAll(`{z}`,String(t)).replaceAll(`{x}`,String(n)).replaceAll(`{y}`,String(r)).replaceAll(`{version}`,e.version),li=400,ui=new Map,di=()=>{for(;ui.size>li;){let e=ui.keys().next().value;if(e===void 0)return;ui.delete(e)}},ea=(e,t)=>{let n=ci(e,t),r=ui.get(n);if(r)return r;let i=fetch(n,{headers:{Accept:`application/vnd.quantized-mesh,application/octet-stream;q=0.9`}}).then(e=>{if(e.status===404)return null;if(!e.ok)throw Error(`[FLOOD] surface tile ${e.status}: ${n}`);return e.arrayBuffer().then(cr)}).catch(e=>{throw ui.delete(n),e});return ui.set(n,i),di(),i},ta=(e,t,n)=>{let r=0;for(let{tile:t}of e){let{height:e,indices:n}=t;for(let t=0;t<n.length;t+=3)(e[n[t]]>=$||e[n[t+1]]>=$||e[n[t+2]]>=$)&&(r+=1)}let i=new Float32Array(r*9),a=new Float32Array(r*3),o=new Float32Array(r*3),s=1/0,c=-1/0,l=0;for(let{key:r,tile:u}of e){let e=180/2**r.level,d=r.x*e-180,f=r.y*e-90,{u:p,v:m,height:h,indices:g}=u,ee=new Float32Array(p.length),_=new Float32Array(p.length);for(let r=0;r<p.length;r+=1){let i=N.MercatorCoordinate.fromLngLat([d+p[r]*e,f+m[r]*e],0);ee[r]=(i.x-t.x)/n,_[r]=(i.y-t.y)/n}for(let e=0;e<g.length;e+=3){let t=g[e],n=g[e+1],r=g[e+2],u=h[t],d=h[n],f=h[r],p=u>=$,m=d>=$,v=f>=$,y=Number(p)+Number(m)+Number(v);if(y===0)continue;let te=((p?u:0)+(m?d:0)+(v?f:0))/y;for(let[e,h,g]of[[t,u,p],[n,d,m],[r,f,v]]){let t=g?h:te;i[l*3]=ee[e],i[l*3+1]=0,i[l*3+2]=_[e],a[l]=t,o[l]=+!!g,t<s&&(s=t),t>c&&(c=t),l+=1}}}return{positions:i,surface:a,wet:o,minLevel:Number.isFinite(s)?s:0,maxLevel:Number.isFinite(c)?c:0}},na={color:`#0b2a4a`,luminosity:.35,roughness:.15,opacity:.8,mirror:.3,sky:`sky`,clouds:.5,sunAzimuth:312,sunElevation:53,rippleGain:8,viscosity:0,unrest:60,unrestStrength:.02,ringEvery:1.75,rain:0},ra={sky:{label:`Himmel`,zenith:[.32,.5,.78],horizon:[.8,.86,.93],clouds:[.97,.97,.98],sun:[1,.97,.9]},overcast:{label:`Bedeckt`,zenith:[.58,.61,.66],horizon:[.8,.82,.84],clouds:[.88,.89,.9],sun:[.5,.5,.48]},dawn:{label:`Morgen`,zenith:[.36,.45,.66],horizon:[.95,.8,.72],clouds:[.98,.86,.82],sun:[1,.85,.7]},sunset:{label:`Abend`,zenith:[.22,.25,.45],horizon:[1,.6,.36],clouds:[.95,.62,.5],sun:[1,.65,.35]}},ia=`#6666d9`,aa=`#3a3aa6`,oa=30,sa=new l(-.45,.8,-.4).normalize(),ca=sa.clone().add(new l(0,1,0)).normalize(),la=`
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
        float texelM = uRippleSize / ${C.toFixed(1)};
        vec2 du = vec2(1.0 / ${C.toFixed(1)}, 0.0);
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
`,da=new g().makeRotationAxis(new l(1,0,0),Math.PI/2),eo=e=>{let{map:t,terrain:n,beforeId:r,animate:o=!0,ripples:s=!1,rippleWithPointer:c=!1,waterLook:p=na,surface:y,onPatch:x,onSurface:ie,onLoadingChange:ae,onError:S}=e,C=y!==void 0,w=e.id??`carma-flood-simulation`,T=N.MercatorCoordinate.fromLngLat(t.getCenter(),0),E=T.meterInMercatorCoordinateUnits(),D=e.level,O=e.look,k=O.waveSpeed>0||O.flowSpeed>0,A=!1,ce=null,le=!1,ue=null,j=``,de=0,et=null,tt=0,M=null,nt=null,P=null,rt=0,it=0,at=performance.now(),F=0,I=0,st=new m(0,0),ut=new m(0,-1),dt=new u,L=new f,R={uTerrain:{value:null},uTexSize:{value:new m(1,1)},uPixelOrigin:{value:new m(0,0)},uPixelsPerMeter:{value:1},uEncoding:{value:+(n.encoding===`mapbox`)},uLevel:{value:D},uOpacity:{value:e.opacity},uMetersPerScreenPixel:{value:1},uShallow:{value:new d(ia).convertLinearToSRGB()},uDeep:{value:new d(aa).convertLinearToSRGB()},uWaveHeight:{value:0},uWaveLength:{value:1},uShoreWidth:{value:0},uDepthScale:{value:1},uFlowDir:{value:ut},uFlowSpeed:{value:0},uWaveTime:{value:0},uFlowTime:{value:0},uDrift:{value:st},uHeightScale:{value:0},uRipple:{value:null},uRippleOrigin:{value:new m},uRippleSize:{value:1},uEye:{value:new l},uRippleGain:{value:1},uSkyMirror:{value:0},uWaterColor:{value:new d},uLuminosity:{value:0},uRoughness:{value:0},uWaterOpacity:{value:0},uSkyZenith:{value:new d},uSkyHorizon:{value:new d},uCloudColor:{value:new d},uCloudCover:{value:0},uCloudTime:{value:0},uSunDir:{value:new l(0,1,0)},uSunColor:{value:new d}},z=s&&se?se():null;z&&(R.uRippleOrigin.value=z.origin,R.uRippleSize.value=z.sizeMeters);let B={x:0,z:0,at:-1/0,lastDrop:-1/0},V=null,H=0,U=0,tn=0,W=e=>{let t=N.MercatorCoordinate.fromLngLat(e,0);return{x:(t.x-T.x)/E,z:(t.y-T.y)/E}},G=(e,t)=>{if(!C)return D;let n=q.getAttribute(`position`),r=q.getAttribute(`aSurface`),i=q.getAttribute(`aWet`);if(!n||!r||!i)return null;let a=n.array,o=r.array,s=i.array,c=900,l=null;for(let n=0;n<o.length;n++){if(s[n]<.5)continue;let r=a[n*3]-e,i=a[n*3+2]-t,u=r*r+i*i;u<c&&(c=u,l=o[n])}return l},nn=e=>{let n=t.queryTerrainElevation(e)??0,r=W(t.transform.getCameraLngLat()),i=t.transform.getCameraAltitude(),a=W(e),o=a;for(let e=0;e<2;e++){let e=G(o.x,o.z);if(e===null||e<=n||i<=e)return null;let t=(i-e)/(i-n);o={x:r.x+(a.x-r.x)*t,z:r.z+(a.z-r.z)*t}}return o},rn=e=>{if(!z||!J.visible||e.originalEvent.buttons!==0)return;let n=performance.now();if(n-B.lastDrop<16)return;let r=nn(e.lngLat);if(!r)return;let i=B.at>n-200,a=Math.max(.016,(n-B.lastDrop)/1e3),o=i?Math.hypot(r.x-B.x,r.z-B.z):0,s=o/a,c=Math.min(.45,.22+s*.03),l=Math.min(.012,.004+s*.0015),u=c*.4,d=i?Math.max(1,Math.ceil(o/u)):1,f=i?Math.min(1,o/d/u):1;for(let e=1;e<=d;e++){let t=i?e/d:1;z.drop(B.x+(r.x-B.x)*t,B.z+(r.z-B.z)*t,c,l*f)}B.x=r.x,B.z=r.z,B.at=n,B.lastDrop=n,t.triggerRepaint()},an=()=>{if(performance.now()-B.at<3e3)return B;let e=t.getCanvas();return W(t.unproject([e.clientWidth/2,e.clientHeight*.7]))},on=e=>{if(!z)return;let t=z.sizeMeters,n=()=>({x:z.origin.x+t*(.05+.9*Math.random()),z:z.origin.y+t*(.05+.9*Math.random())}),{unrest:r,unrestStrength:i,ringEvery:a,rain:o}=cn;for(H=Math.min(r*.25+1,H+e*r);H>=1;){--H;let{x:e,z:t}=n(),r=Math.random()<.5?-1:1;z.drop(e,t,.25+Math.random()*.35,r*i*(.4+.6*Math.random()))}for(U=Math.min(o*.25+1,U+e*o);U>=1;){--U;let{x:e,z:t}=n();z.drop(e,t,.14+Math.random()*.08,-(.006+Math.random()*.008))}if(a<=0||(tn-=e)>0)return;tn=a*(.6+.8*Math.random());let{x:s,z:c}=n();z.drop(s,c,.35,.03)},sn=e=>{cn=e;let t=ra[e.sky]??ra.sky;R.uWaterColor.value.set(e.color),R.uLuminosity.value=e.luminosity,R.uRoughness.value=e.roughness,R.uWaterOpacity.value=e.opacity,R.uSkyMirror.value=e.mirror,R.uRippleGain.value=e.rippleGain,R.uSkyZenith.value.setRGB(...t.zenith),R.uSkyHorizon.value.setRGB(...t.horizon),R.uCloudColor.value.setRGB(...t.clouds),R.uSunColor.value.setRGB(...t.sun),R.uCloudCover.value=e.clouds,z?.setViscosity(e.viscosity);let n=e.sunAzimuth*Math.PI/180,r=e.sunElevation*Math.PI/180;R.uSunDir.value.set(Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r)).normalize()},cn=p;sn(p);let ln=e=>{O=e,R.uWaveHeight.value=e.waveHeight,R.uWaveLength.value=Math.max(.5,e.waveLength),R.uShoreWidth.value=Math.max(0,e.shoreWidth),R.uDepthScale.value=Math.max(.1,e.depthScale);let t=e.flowDirection*Math.PI/180;ut.set(Math.sin(t),-Math.cos(t)),R.uFlowSpeed.value=Math.max(0,e.flowSpeed),k=e.waveSpeed>0||e.flowSpeed>0};ln(O);let un=new te({defines:{...C?{MODEL_SURFACE:``}:{},...z?{RIPPLES:``}:{}},uniforms:R,vertexShader:la,fragmentShader:ua,transparent:!0,depthTest:!0,depthWrite:!1,side:2}),K=new h,dn=new Float32Array(12);K.setAttribute(`position`,new _(dn,3)),K.setIndex([0,1,2,0,2,3]);let q=new h,J=new b(C?q:K,un);J.frustumCulled=!1,J.visible=!1;let Y=new a;Y.name=w,Y.add(J),L.add(Y);let X=()=>{let e=t.getTerrain(),n=!e&&i(t),r=e?e.exaggeration??1:+!!n,a=n?oe(t):0,o=(C?0:D*r)-a;(R.uHeightScale.value!==r||J.position.y!==o)&&(R.uHeightScale.value=r,J.position.y=o,J.updateMatrixWorld())},er=()=>{J.visible=!!ce?.hasData&&(!C||le)},tr=e=>{P?.dispose(),P=new re(e.canvas),P.minFilter=ee,P.magFilter=ee,P.generateMipmaps=!1,P.flipY=!1,P.colorSpace=``,P.needsUpdate=!0,R.uTerrain.value=P;let n=2**e.zoom,r=n*e.tileSize;R.uTexSize.value.set(e.cols*e.tileSize,e.rows*e.tileSize),R.uPixelsPerMeter.value=E*r,R.uPixelOrigin.value.set(T.x*r-e.x0*e.tileSize,T.y*r-e.y0*e.tileSize);let i=(e.x0/n-T.x)/E,a=((e.x0+e.cols)/n-T.x)/E,o=(e.y0/n-T.y)/E,s=((e.y0+e.rows)/n-T.y)/E;dn.set([i,0,o,a,0,o,a,0,s,i,0,s]),K.attributes.position.needsUpdate=!0,ce=e,er(),t.triggerRepaint()},nr=e=>{let n=ta(e.flatMap(({key:e,tile:t})=>t?[{key:e,tile:t}]:[]),T,E);q.setAttribute(`position`,new _(n.positions,3)),q.setAttribute(`aSurface`,new _(n.surface,1)),q.setAttribute(`aWet`,new _(n.wet,1)),le=n.surface.length>0,er(),ie?.({minLevel:n.minLevel,maxLevel:n.maxLevel,hasWater:le}),t.triggerRepaint()},rr=async()=>{if(!A&&y)try{if(ue??=await ni(y),A)return;let e=oi(t,ue),n=e.map(si).join(`,`);if(n===j)return;j=n;let r=++de,i=ue,a=await Promise.all(e.map(e=>ea(i,e).then(t=>({key:e,tile:t})).catch(t=>(S?.(t),{key:e,tile:null}))));if(A||r!==de)return;nr(a)}catch(e){j=``,A||S?.(e)}},Z=()=>{ir(),rr()},ir=()=>{if(A)return;let e=ot(t,n);if(ce&&ct(ce,e)||et&&lt(et,e))return;et=e;let r=++tt;ae?.(!0),en(n,e,S).then(e=>{A||r!==tt||(tr(e),x?.({minHeight:e.minHeight,maxHeight:e.maxHeight,hasData:e.hasData}))}).catch(e=>{A||S?.(e)}).finally(()=>{r===tt&&(et=null,A||ae?.(!1))})},ar=e=>{X();let n=performance.now(),r=Math.min(.1,Math.max(0,(n-at)/1e3));if(at=n,F+=r*O.waveSpeed,I+=r*O.flowSpeed,st.addScaledVector(ut,r*O.flowSpeed),R.uWaveTime.value=F,R.uCloudTime.value=performance.now()/1e3,R.uFlowTime.value=I,z&&e){let n=an();z.follow(n.x,n.z,.25),on(r),z.advance(e,r),R.uRipple.value=z.texture();let i=W(t.transform.getCameraLngLat());R.uEye.value.set(i.x,t.transform.getCameraAltitude(),i.z)}R.uMetersPerScreenPixel.value=1/(512*2**t.getZoom())/E},or=T.toLngLat(),sr={id:w,originLngLat:[or.lng,or.lat],root:Y,providesTerrain:!1,receivesMapStyleTexture:!1,renderAsOverlay:!0,update:()=>{J.visible&&ar(Q?.getRenderer()??null)},dispose:()=>void 0},Q,cr=()=>{if(A)return;let e=ne(t);(e!==Q||e&&!e.hasRuntime(w))&&(Q?.hasRuntime(w)&&Q.removeRuntime(w),Q=e,e?e.addRuntime(sr):(Y.position.set(0,0,0),Y.scale.setScalar(1),Y.updateMatrixWorld(!0),L.add(Y)),t.triggerRepaint())},$={id:w,type:`custom`,renderingMode:`3d`,onAdd(e,n){M&&nt===n||(M?.dispose(),M=new v({canvas:t.getCanvas(),context:n,antialias:!0}),M.autoClear=!1,nt=n)},render(e,t){if(cr(),Q||!M||!ce||!J.visible)return;ar(M);let n=new g().fromArray(t.defaultProjectionData.mainMatrix),r=new g().makeTranslation(T.x,T.y,T.z).scale(new l(E,-E,E)).multiply(da);dt.projectionMatrix=n.multiply(r),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert();let i=e.getParameter(e.DEPTH_RANGE);M.resetState(),M.render(L,dt),e.depthRange(i[0],i[1])},onRemove(){M?.dispose(),M=null,nt=null}},lr=()=>{if(A||!t.getStyle()||!t.getLayer(w))return;let e=t.getLayersOrder(),n=e.indexOf(w),i=ne(t)?.id,a=r&&t.getLayer(r)?r:i&&t.getLayer(i)?i:void 0;a?n!==e.indexOf(a)-1&&t.moveLayer(w,a):n!==e.length-1&&t.moveLayer(w)},ur=()=>{if(!A&&t.getStyle()){if(t.getLayer(w))lr();else try{t.addLayer($,r&&t.getLayer(r)?r:void 0)}catch(e){console.warn(`[FLOOD] could not attach the water layer yet`,e)}}},dr=()=>{ur(),cr()},ei=e=>{A||(J.visible&&(k||z!==null)&&e-it>=1e3/oa&&(it=e,t.triggerRepaint()),rt=requestAnimationFrame(ei))};return X(),ur(),cr(),t.on(`styledata`,dr),t.on(`moveend`,Z),t.on(`terrain`,X),z&&c&&t.on(`mousemove`,rn),Z(),o&&(rt=requestAnimationFrame(ei)),{setLevel:e=>{A||D===e||(D=e,R.uLevel.value=e,X(),t.triggerRepaint())},setOpacity:e=>{A||(R.uOpacity.value=Math.max(0,Math.min(1,e)),t.triggerRepaint())},setLook:e=>{A||(ln(e),t.triggerRepaint())},setWaterLook:e=>{A||(sn(e),t.triggerRepaint())},setPole:e=>{if(A||!z)return;if(!e){V=null,z.clearObstacle();return}let n=W({lng:e[0],lat:e[1]}),r=!V||Math.hypot(n.x-V.x,n.z-V.z)>.5;V=n,z.setObstacle(n.x,n.z,.2),r&&(z.follow(n.x,n.z,.25),z.drop(n.x,n.z,.7,.12),t.triggerRepaint())},destroy:()=>{A||(A=!0,tt+=1,cancelAnimationFrame(rt),t.off(`styledata`,dr),t.off(`moveend`,Z),t.off(`terrain`,X),t.off(`mousemove`,rn),z?.dispose(),Q?.hasRuntime(w)&&Q.removeRuntime(w),Q=void 0,t.getStyle()&&t.getLayer(w)&&t.removeLayer(w),P?.dispose(),P=null,K.dispose(),q.dispose(),un.dispose(),M?.dispose(),M=null,t.triggerRepaint())}}},to=ie(),no=`topleft`,ro=83,io=-1e9,ao=`#1677ff`,oo=`#000000`,so=({config:e={},libreMap:t})=>{let{title:i,terrain:a,level:c,range:l,opacity:u,look:d,startEnabled:f=!1,showControl:m=!1,controlPosition:h=no,controlOrder:g=ro,beforeId:ee,animate:_=!0}=e,v=ln(),{isOn:y,toggle:te,terrain:ne,level:b,opacity:re,look:x,setOn:ie,setRangeFromGround:oe,setLoading:S}=v,{startFlood:C}=un(),w=k.useRef({flood:v,libreMap:t});w.current={flood:v,libreMap:t},k.useEffect(()=>ae(X({flood:()=>w.current.flood,hasMap:()=>w.current.libreMap!==null})),[]);let T=k.useRef(null),E=k.useRef(b);E.current=b;let D=k.useRef(re);D.current=re;let O=k.useRef(x);return O.current=x,k.useEffect(()=>{if(f)return C({title:i??`Hochwasser`,terrain:a,level:c,range:l,opacity:u,look:d}),()=>ie(!1)},[f,i,a,c,l,u,d,C,ie]),k.useEffect(()=>{if(!t||!y)return;let e=!1,n=eo({map:t,terrain:rt(ne),level:E.current??io,opacity:D.current,look:O.current,beforeId:ee,animate:_,onPatch:({minHeight:t,maxHeight:n,hasData:r})=>{!e&&r&&oe(t,n)},onLoadingChange:t=>{e||S(t)},onError:e=>{console.error(`[FLOOD] terrain tile request failed`,e)}});return T.current=n,()=>{e=!0,n.destroy(),T.current=null,S(!1)}},[t,y,ne,ee,_,oe,S]),k.useEffect(()=>{b!==null&&T.current?.setLevel(b)},[b]),k.useEffect(()=>{T.current?.setOpacity(re)},[re]),k.useEffect(()=>{T.current?.setLook(x)},[x]),!t||!m?null:to.jsx(s,{position:h,order:g,children:to.jsx(p,{title:y?`Hochwasser ausblenden`:`Hochwasser anzeigen`,placement:`right`,children:to.jsx(r,{onClick:te,dataTestId:`flood-simulation-control`,children:to.jsx(o,{icon:n,style:{color:y?ao:oo}})})})})};({open:`#1677ff`,closed:`#000000`}).closed;export{so as FloodSimulation};