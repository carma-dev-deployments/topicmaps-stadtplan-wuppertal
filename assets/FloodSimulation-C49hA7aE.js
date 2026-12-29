import{o as e}from"./rolldown-runtime-CRPlNszT.js";import{Fl as t,Il as n,Is as r,Kl as i,Li as a,Ls as o,Nc as s,Ns as c,Oc as l,Pi as u,Ps as d,Qp as f,Ta as p,Ts as m,U as h,Yp as g,bl as ee,kc as te,mf as _,ms as v,oc as y,ps as ne,sp as re,tt as ie,yl as ae,yu as oe,z as se,zs as b}from"./index-DsXbYNpZ.js";import{U as x,W as S,b as C,c as w,d as T,l as E,u as D,x as ce}from"./AddonHost-BEaEpBKg.js";var O=e(f()),k=`floodSimulation`,A=e=>{let t=T(e).find(({kind:e})=>e===k);return(t?.kind===k?t.config?.storageKey:void 0)||`carma::floodSimulationState`},j=e=>typeof e==`object`&&!!e&&!Array.isArray(e),le=e=>typeof e==`string`&&e.length>0,M=e=>typeof e==`number`&&Number.isFinite(e),ue=e=>{if(j(e)&&le(e.tiles))return{tiles:e.tiles,tileSize:M(e.tileSize)?e.tileSize:void 0,minzoom:M(e.minzoom)?e.minzoom:void 0,maxzoom:M(e.maxzoom)?e.maxzoom:void 0,encoding:e.encoding===`terrarium`||e.encoding===`mapbox`?e.encoding:void 0}},de=e=>Array.isArray(e)&&e.length===2&&M(e[0])&&M(e[1])&&e[0]<=e[1]?[e[0],e[1]]:null,et=e=>{let t={...U};if(!j(e))return t;for(let n of Object.keys(W)){let r=e[n];if(M(r)){let[e,i]=W[n];t[n]=Math.min(i,Math.max(e,r))}}return t},N=e=>{try{let t=window.localStorage.getItem(e);if(!t)return;let n=JSON.parse(t);if(!j(n))return;let r=ue(n.terrain);if(!r)return;let i=de(n.range);return{...G,isOn:n.isOn===!0,title:le(n.title)?n.title:G.title,terrain:r,level:M(n.level)?n.level:null,range:i,fixedRange:n.fixedRange===!0&&i!==null,opacity:M(n.opacity)?Math.max(0,Math.min(1,n.opacity)):G.opacity,look:et(n.look)}}catch(e){console.warn(`[ADDON STATE] the stored flood is unusable`,e)}},tt=(e,t)=>{try{let{isLoading:n,panelOpen:r,...i}=t;window.localStorage.setItem(e,JSON.stringify(i))}catch(e){console.warn(`[ADDON STATE] the flood could not be stored`,e)}},P=e(p()),F={tiles:i.url,tileSize:i.tileSize,minzoom:i.minzoom,maxzoom:i.maxzoom,encoding:i.encoding},nt=e=>({tiles:e?.tiles??F.tiles,tileSize:e?.tileSize??F.tileSize,minzoom:e?.minzoom??F.minzoom,maxzoom:e?.maxzoom??F.maxzoom,encoding:e?.encoding??F.encoding}),rt=24,it=.25,I=(e,t,n)=>Math.min(n,Math.max(t,e)),L=e=>I(e,0,1),at=(e,t)=>{let n=e.getBounds(),r=P.MercatorCoordinate.fromLngLat(n.getSouthWest()),i=P.MercatorCoordinate.fromLngLat(n.getNorthEast()),a=Math.min(r.x,i.x),o=Math.max(r.x,i.x),s=Math.min(r.y,i.y),c=Math.max(r.y,i.y),l=(o-a)*it,u=(c-s)*it,d=L(a-l),f=L(o+l),p=L(s-u),m=L(c+u),h=I(Math.round(e.getZoom()),t.minzoom,t.maxzoom);for(;;){let n=2**h,r=Math.floor(d*n),i=Math.min(n-1,Math.floor(f*n)),a=Math.floor(p*n),o=Math.min(n-1,Math.floor(m*n)),s=i-r+1,c=o-a+1;if(s*c<=rt)return{zoom:h,x0:r,y0:a,cols:s,rows:c};if(h<=t.minzoom)return ot(e,h,r,a,s,c);--h}},ot=(e,t,n,r,i,a)=>{let o=2**t,s=P.MercatorCoordinate.fromLngLat(e.getCenter()),c=Math.min(i,6),l=Math.min(a,4),u=Math.floor(s.x*o),d=Math.floor(s.y*o);return{zoom:t,x0:I(u-Math.floor(c/2),n,n+i-c),y0:I(d-Math.floor(l/2),r,r+a-l),cols:c,rows:l}},st=(e,t)=>e.zoom===t.zoom&&t.x0>=e.x0&&t.y0>=e.y0&&t.x0+t.cols<=e.x0+e.cols&&t.y0+t.rows<=e.y0+e.rows,ct=(e,t)=>e.zoom===t.zoom&&e.x0===t.x0&&e.y0===t.y0&&e.cols===t.cols&&e.rows===t.rows,lt=(e,t,n,r)=>e.replaceAll(`{z}`,String(t)).replaceAll(`{x}`,String(n)).replaceAll(`{y}`,String(r)),ut=48,R=new Map,z=()=>{if(R.size<=ut)return;let e=R.keys().next().value;e!==void 0&&R.delete(e)},B=e=>{let t=R.get(e);if(t)return t;let n=fetch(e).then(t=>{if(t.status===404)return null;if(!t.ok)throw Error(`DEM tile ${t.status}: ${e}`);return t.blob().then(e=>createImageBitmap(e,{premultiplyAlpha:`none`,colorSpaceConversion:`none`}))}).catch(t=>{throw R.delete(e),t});return R.set(e,n),z(),n},V=(e,t,n,r)=>r===`mapbox`?-1e4+(e*65536+t*256+n)*.1:e*256+t+n/256-32768,H=2,dt=async(e,t,n)=>{let{tileSize:r,encoding:i}=e,{zoom:a,x0:o,y0:s,cols:c,rows:l}=t,u=await Promise.all(Array.from({length:c*l},(t,r)=>{let i=r%c,l=Math.floor(r/c);return B(lt(e.tiles,a,o+i,s+l)).catch(e=>(n?.(e),null))})),d=document.createElement(`canvas`);d.width=c*r,d.height=l*r;let f=d.getContext(`2d`,{willReadFrequently:!0});if(!f)throw Error(`[FLOOD] 2d canvas context is unavailable`);f.fillStyle=`#000`,f.fillRect(0,0,d.width,d.height);let p=!1;u.forEach((e,t)=>{if(!e)return;p=!0;let n=t%c,i=Math.floor(t/c);f.drawImage(e,n*r,i*r,r,r)});let m=1/0,h=-1/0;if(p){let{data:e,width:t,height:n}=f.getImageData(0,0,d.width,d.height);for(let r=0;r<n;r+=H){let n=r*t*4;for(let r=0;r<t;r+=H,n+=8){let t=V(e[n],e[n+1],e[n+2],i);t<-1e3||(t<m&&(m=t),t>h&&(h=t))}}p=Number.isFinite(m)}return{...t,tileSize:r,canvas:d,minHeight:p?m:0,maxHeight:p?h:0,hasData:p}},U={waveHeight:.4,waveLength:6,waveSpeed:1,flowDirection:0,flowSpeed:0,shoreWidth:.08,depthScale:2},W={waveHeight:[0,1],waveLength:[1,30],waveSpeed:[0,3],flowDirection:[0,360],flowSpeed:[0,3],shoreWidth:[0,2],depthScale:[1,20]},en=e=>{let t={...U};if(!e)return t;for(let n of Object.keys(W)){let r=e[n];if(typeof r==`number`&&Number.isFinite(r)){let[e,i]=W[n];t[n]=Math.min(i,Math.max(e,r))}}return t},G={isOn:!1,title:`Hochwasser`,terrain:F,level:null,range:null,fixedRange:!1,opacity:1,look:U,isLoading:!1,panelOpen:!1},K=.1,tn=e=>Math.round(e/K)/(1/K),nn=(e,t)=>t?Math.min(t[1],Math.max(t[0],e)):e,rn=e=>`${e.toLocaleString(`de-DE`,{minimumFractionDigits:1,maximumFractionDigits:1})} m`,an=(e,t)=>e.title===t.title&&e.terrain.tiles===(t.terrain?.tiles??F.tiles),on=(e,t)=>Object.keys(W).every(n=>e[n]===t[n]),sn=()=>{let[e,t]=x(`floodSimulation`),n=S(),r=O.useMemo(()=>A(n),[n]),i=O.useMemo(()=>N(r),[r]);return{state:e??i??G,setState:O.useCallback(e=>t(t=>{let n=e(t??N(r)??G);return tt(r,n),n}),[t,r])}},cn=()=>{let{state:e,setState:t}=sn(),n=O.useCallback(e=>t(t=>t.isOn===e?t:{...t,isOn:e}),[t]),r=O.useCallback(()=>t(e=>({...e,isOn:!e.isOn})),[t]),i=O.useCallback(e=>t(t=>{let n=tn(nn(e,t.range));return t.level===n?t:{...t,level:n}}),[t]),a=O.useCallback(e=>t(t=>{if(t.level===null)return t;let n=tn(nn(t.level+e,t.range));return t.level===n?t:{...t,level:n}}),[t]),o=O.useCallback((e,n)=>t(t=>{let r=t.fixedRange&&t.range?t.range:[Math.floor(e/K)*K,Math.ceil(n/K)*K],i=tn(nn(t.level??e+2,r));return t.range&&t.range[0]===r[0]&&t.range[1]===r[1]&&t.level===i?t:{...t,range:r,level:i}}),[t]),s=O.useCallback(e=>t(t=>{let n=Math.max(0,Math.min(1,e));return t.opacity===n?t:{...t,opacity:n}}),[t]),c=O.useCallback(e=>t(t=>{let n=en({...t.look,...e});return on(t.look,n)?t:{...t,look:n}}),[t]),l=O.useCallback(()=>t(e=>on(e.look,U)?e:{...e,look:U}),[t]),u=O.useCallback(e=>t(t=>t.isLoading===e?t:{...t,isLoading:e}),[t]),d=O.useCallback(e=>t(t=>t.panelOpen===e?t:{...t,panelOpen:e}),[t]);return{...e,label:e.level===null?`…`:rn(e.level),setOn:n,toggle:r,setLevel:i,stepLevel:a,setRangeFromGround:o,setOpacity:s,setLook:c,resetLook:l,setLoading:u,setPanelOpen:d}},ln=()=>{let{state:e,setState:t}=sn(),n=O.useCallback((e,t)=>an(e,t)?e.isOn?e:{...e,isOn:!0}:{...G,title:t.title,terrain:t.terrain??F,level:t.level??null,range:t.range??null,fixedRange:t.range!==void 0,opacity:t.opacity??1,look:en(t.look),isOn:!0},[]);return{startFlood:O.useCallback(e=>t(t=>n(t,e)),[t,n]),toggleFlood:O.useCallback(e=>t(t=>an(t,e)&&t.isOn?{...t,isOn:!1}:n(t,e)),[t,n]),isFloodRunning:O.useCallback(t=>e.isOn&&an(e,t),[e])}},q=12e3,un=500,J=100,Y=e=>Math.round(e*10)/10,X=({isOn:e,title:t,level:n,range:r,opacity:i,isLoading:a})=>({enabled:e,title:t,level:n,ground:r&&{min:Y(r[0]),max:Y(r[1])},opacity:i,loading:a}),dn=({flood:e,hasMap:t})=>[u({...w.getState,isAvailable:t,run:()=>X(e())}),u({...w.set,isAvailable:t,run:async({enabled:t,level:n,opacity:r})=>(t!==void 0&&e().setOn(t),(t??e().isOn)&&await D(()=>{let{isOn:t,isLoading:n,range:r}=e();return t&&!n&&r!==null},{patienceMs:q,steadyMs:un}),n!==void 0&&e().setLevel(n),r!==void 0&&e().setOpacity(r),await E(J),X(e()))})],er=88,tr=24,nr=28,rr=32767,Z=e=>{let t=new Int32Array(e.length),n=0;for(let r=0;r<e.length;r+=1){let i=e[r];n+=i>>1^-(i&1),t[r]=n}return t},ir=(e,t,n)=>{let r=new Uint16Array(n);for(let i=0;i<n;i+=1)r[i]=e.getUint16(t+i*2,!0);return r},ar=(e,t,n,r)=>{let i=new Uint32Array(n),a=0;for(let o=0;o<n;o+=1){let n=r?e.getUint32(t+o*4,!0):e.getUint16(t+o*2,!0);i[o]=a-n,n===0&&(a+=1)}return i},or=e=>{let t=new DataView(e);if(e.byteLength<92)throw Error(`[FLOOD] quantized-mesh tile too short: ${e.byteLength} bytes`);let n=t.getFloat32(tr,!0),r=t.getFloat32(nr,!0)-n,i=er,a=t.getUint32(i,!0);i+=4;let o=Z(ir(t,i,a));i+=a*2;let s=Z(ir(t,i,a));i+=a*2;let c=Z(ir(t,i,a));i+=a*2;let l=new Float32Array(a),u=new Float32Array(a),d=new Float32Array(a);for(let e=0;e<a;e+=1)l[e]=o[e]/rr,u[e]=s[e]/rr,d[e]=n+c[e]/rr*r;let f=a>65536,p=f?4:2;i%p!==0&&(i+=p-i%p);let m=t.getUint32(i,!0);return i+=4,{u:l,v:u,height:d,indices:ar(t,i,m*3,f)}},sr=e=>e.length>2&&e[0]===31&&e[1]===139,Q=async e=>{let t=new Blob([e]).stream().pipeThrough(new DecompressionStream(`gzip`));return new Response(t).arrayBuffer()},cr=async e=>or(sr(new Uint8Array(e,0,Math.min(2,e.byteLength)))?await Q(e):e),$=.5,lr=160,ur=.25,dr=1,ei=e=>e.endsWith(`/`)?e:`${e}/`,ti=new Map,ni=e=>{let t=ei(e.url),n=ti.get(t);if(n)return n;let r=fetch(`${t}layer.json`).then(e=>{if(!e.ok)throw Error(`[FLOOD] layer.json ${e.status}: ${t}`);return e.json()}).then(e=>{if(e.scheme&&e.scheme!==`tms`)throw Error(`[FLOOD] unsupported tiling scheme ${e.scheme}: ${t}`);let n=e.available??[];return{baseUrl:t,template:e.tiles[0]??`{z}/{x}/{y}.terrain?v={version}`,version:e.version??`1.0.0`,available:n,maxLevel:Math.max(0,e.maxzoom??n.length-1)}}).catch(e=>{throw ti.delete(t),e});return ti.set(t,r),r},ri=(e,{level:t,x:n,y:r})=>(e.available[t]??[]).some(e=>n>=e.startX&&n<=e.endX&&r>=e.startY&&r<=e.endY),ii=(e,t,n)=>Math.min(n,Math.max(t,e)),ai=e=>{let t=e.getBounds(),n=t.getWest(),r=t.getEast(),i=t.getSouth(),a=t.getNorth(),o=(r-n)*ur,s=(a-i)*ur;return{west:ii(n-o,-180,180),east:ii(r+o,-180,180),south:ii(i-s,-90,90),north:ii(a+s,-90,90)}},oi=(e,t)=>{let{west:n,east:r,south:i,north:a}=ai(e),o=ii(Math.round(e.getZoom())-dr,0,t.maxLevel);for(;;){let e=180/2**o,s=Math.floor((n+180)/e),c=Math.floor((r+180)/e),l=Math.floor((i+90)/e),u=Math.floor((a+90)/e);if((c-s+1)*(u-l+1)<=lr||o===0){let e=[];for(let n=l;n<=u;n+=1)for(let r=s;r<=c;r+=1){let i={level:o,x:r,y:n};ri(t,i)&&e.push(i)}return e}--o}},si=({level:e,x:t,y:n})=>`${e}/${t}/${n}`,ci=(e,{level:t,x:n,y:r})=>e.baseUrl+e.template.replaceAll(`{z}`,String(t)).replaceAll(`{x}`,String(n)).replaceAll(`{y}`,String(r)).replaceAll(`{version}`,e.version),li=400,ui=new Map,di=()=>{for(;ui.size>li;){let e=ui.keys().next().value;if(e===void 0)return;ui.delete(e)}},ea=(e,t)=>{let n=ci(e,t),r=ui.get(n);if(r)return r;let i=fetch(n,{headers:{Accept:`application/vnd.quantized-mesh,application/octet-stream;q=0.9`}}).then(e=>{if(e.status===404)return null;if(!e.ok)throw Error(`[FLOOD] surface tile ${e.status}: ${n}`);return e.arrayBuffer().then(cr)}).catch(e=>{throw ui.delete(n),e});return ui.set(n,i),di(),i},ta=(e,t,n)=>{let r=0;for(let{tile:t}of e){let{height:e,indices:n}=t;for(let t=0;t<n.length;t+=3)(e[n[t]]>=$||e[n[t+1]]>=$||e[n[t+2]]>=$)&&(r+=1)}let i=new Float32Array(r*9),a=new Float32Array(r*3),o=new Float32Array(r*3),s=1/0,c=-1/0,l=0;for(let{key:r,tile:u}of e){let e=180/2**r.level,d=r.x*e-180,f=r.y*e-90,{u:p,v:m,height:h,indices:g}=u,ee=new Float32Array(p.length),te=new Float32Array(p.length);for(let r=0;r<p.length;r+=1){let i=P.MercatorCoordinate.fromLngLat([d+p[r]*e,f+m[r]*e],0);ee[r]=(i.x-t.x)/n,te[r]=(i.y-t.y)/n}for(let e=0;e<g.length;e+=3){let t=g[e],n=g[e+1],r=g[e+2],u=h[t],d=h[n],f=h[r],p=u>=$,m=d>=$,_=f>=$,v=Number(p)+Number(m)+Number(_);if(v===0)continue;let y=((p?u:0)+(m?d:0)+(_?f:0))/v;for(let[e,h,g]of[[t,u,p],[n,d,m],[r,f,_]]){let t=g?h:y;i[l*3]=ee[e],i[l*3+1]=0,i[l*3+2]=te[e],a[l]=t,o[l]=+!!g,t<s&&(s=t),t>c&&(c=t),l+=1}}}return{positions:i,surface:a,wet:o,minLevel:Number.isFinite(s)?s:0,maxLevel:Number.isFinite(c)?c:0}},na={color:`#0b2a4a`,luminosity:.35,roughness:.15,opacity:.8,mirror:.3,sky:`sky`,clouds:.5,sunAzimuth:312,sunElevation:53,rippleGain:8,viscosity:0,unrest:60,unrestStrength:.02,ringEvery:1.75,rain:0},ra={sky:{label:`Himmel`,zenith:[.32,.5,.78],horizon:[.8,.86,.93],clouds:[.97,.97,.98],sun:[1,.97,.9]},overcast:{label:`Bedeckt`,zenith:[.58,.61,.66],horizon:[.8,.82,.84],clouds:[.88,.89,.9],sun:[.5,.5,.48]},dawn:{label:`Morgen`,zenith:[.36,.45,.66],horizon:[.95,.8,.72],clouds:[.98,.86,.82],sun:[1,.85,.7]},sunset:{label:`Abend`,zenith:[.22,.25,.45],horizon:[1,.6,.36],clouds:[.95,.62,.5],sun:[1,.65,.35]}},ia=`#6666d9`,aa=`#3a3aa6`,oa=30,sa=new n(-.45,.8,-.4).normalize(),ca=sa.clone().add(new n(0,1,0)).normalize(),la=`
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
`,da=new l().makeRotationAxis(new n(1,0,0),Math.PI/2),eo=e=>{let{map:i,terrain:a,beforeId:u,animate:f=!0,ripples:p=!1,rippleWithPointer:g=!1,waterLook:_=na,surface:v,onPatch:ne,onSurface:re,onLoadingChange:oe,onError:x}=e,S=v!==void 0,C=e.id??`carma-flood-simulation`,w=P.MercatorCoordinate.fromLngLat(i.getCenter(),0),T=w.meterInMercatorCoordinateUnits(),E=e.level,D=e.look,O=D.waveSpeed>0||D.flowSpeed>0,k=!1,A=null,j=!1,le=null,M=``,ue=0,de=null,et=0,N=null,tt=null,F=null,nt=0,rt=0,it=performance.now(),I=0,L=0,ot=new t(0,0),lt=new t(0,-1),ut=new r,R=new ae,z={uTerrain:{value:null},uTexSize:{value:new t(1,1)},uPixelOrigin:{value:new t(0,0)},uPixelsPerMeter:{value:1},uEncoding:{value:+(a.encoding===`mapbox`)},uLevel:{value:E},uOpacity:{value:e.opacity},uMetersPerScreenPixel:{value:1},uShallow:{value:new b(ia).convertLinearToSRGB()},uDeep:{value:new b(aa).convertLinearToSRGB()},uWaveHeight:{value:0},uWaveLength:{value:1},uShoreWidth:{value:0},uDepthScale:{value:1},uFlowDir:{value:lt},uFlowSpeed:{value:0},uWaveTime:{value:0},uFlowTime:{value:0},uDrift:{value:ot},uHeightScale:{value:0},uRipple:{value:null},uRippleOrigin:{value:new t},uRippleSize:{value:1},uEye:{value:new n},uRippleGain:{value:1},uSkyMirror:{value:0},uWaterColor:{value:new b},uLuminosity:{value:0},uRoughness:{value:0},uWaterOpacity:{value:0},uSkyZenith:{value:new b},uSkyHorizon:{value:new b},uCloudColor:{value:new b},uCloudCover:{value:0},uCloudTime:{value:0},uSunDir:{value:new n(0,1,0)},uSunColor:{value:new b}},B=p&&ce?ce():null;B&&(z.uRippleOrigin.value=B.origin,z.uRippleSize.value=B.sizeMeters);let V={x:0,z:0,at:-1/0,lastDrop:-1/0},H=null,U=0,W=0,en=0,G=e=>{let t=P.MercatorCoordinate.fromLngLat(e,0);return{x:(t.x-w.x)/T,z:(t.y-w.y)/T}},K=(e,t)=>{if(!S)return E;let n=J.getAttribute(`position`),r=J.getAttribute(`aSurface`),i=J.getAttribute(`aWet`);if(!n||!r||!i)return null;let a=n.array,o=r.array,s=i.array,c=900,l=null;for(let n=0;n<o.length;n++){if(s[n]<.5)continue;let r=a[n*3]-e,i=a[n*3+2]-t,u=r*r+i*i;u<c&&(c=u,l=o[n])}return l},tn=e=>{let t=i.queryTerrainElevation(e)??0,n=G(i.transform.getCameraLngLat()),r=i.transform.getCameraAltitude(),a=G(e),o=a;for(let e=0;e<2;e++){let e=K(o.x,o.z);if(e===null||e<=t||r<=e)return null;let i=(r-e)/(r-t);o={x:n.x+(a.x-n.x)*i,z:n.z+(a.z-n.z)*i}}return o},nn=e=>{if(!B||!Y.visible||e.originalEvent.buttons!==0)return;let t=performance.now();if(t-V.lastDrop<16)return;let n=tn(e.lngLat);if(!n)return;let r=V.at>t-200,a=Math.max(.016,(t-V.lastDrop)/1e3),o=r?Math.hypot(n.x-V.x,n.z-V.z):0,s=o/a,c=Math.min(.45,.22+s*.03),l=Math.min(.012,.004+s*.0015),u=c*.4,d=r?Math.max(1,Math.ceil(o/u)):1,f=r?Math.min(1,o/d/u):1;for(let e=1;e<=d;e++){let t=r?e/d:1;B.drop(V.x+(n.x-V.x)*t,V.z+(n.z-V.z)*t,c,l*f)}V.x=n.x,V.z=n.z,V.at=t,V.lastDrop=t,i.triggerRepaint()},rn=()=>{if(performance.now()-V.at<3e3)return V;let e=i.getCanvas();return G(i.unproject([e.clientWidth/2,e.clientHeight*.7]))},an=e=>{if(!B)return;let t=B.sizeMeters,n=()=>({x:B.origin.x+t*(.05+.9*Math.random()),z:B.origin.y+t*(.05+.9*Math.random())}),{unrest:r,unrestStrength:i,ringEvery:a,rain:o}=sn;for(U=Math.min(r*.25+1,U+e*r);U>=1;){--U;let{x:e,z:t}=n(),r=Math.random()<.5?-1:1;B.drop(e,t,.25+Math.random()*.35,r*i*(.4+.6*Math.random()))}for(W=Math.min(o*.25+1,W+e*o);W>=1;){--W;let{x:e,z:t}=n();B.drop(e,t,.14+Math.random()*.08,-(.006+Math.random()*.008))}if(a<=0||(en-=e)>0)return;en=a*(.6+.8*Math.random());let{x:s,z:c}=n();B.drop(s,c,.35,.03)},on=e=>{sn=e;let t=ra[e.sky]??ra.sky;z.uWaterColor.value.set(e.color),z.uLuminosity.value=e.luminosity,z.uRoughness.value=e.roughness,z.uWaterOpacity.value=e.opacity,z.uSkyMirror.value=e.mirror,z.uRippleGain.value=e.rippleGain,z.uSkyZenith.value.setRGB(...t.zenith),z.uSkyHorizon.value.setRGB(...t.horizon),z.uCloudColor.value.setRGB(...t.clouds),z.uSunColor.value.setRGB(...t.sun),z.uCloudCover.value=e.clouds,B?.setViscosity(e.viscosity);let n=e.sunAzimuth*Math.PI/180,r=e.sunElevation*Math.PI/180;z.uSunDir.value.set(Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r)).normalize()},sn=_;on(_);let cn=e=>{D=e,z.uWaveHeight.value=e.waveHeight,z.uWaveLength.value=Math.max(.5,e.waveLength),z.uShoreWidth.value=Math.max(0,e.shoreWidth),z.uDepthScale.value=Math.max(.1,e.depthScale);let t=e.flowDirection*Math.PI/180;lt.set(Math.sin(t),-Math.cos(t)),z.uFlowSpeed.value=Math.max(0,e.flowSpeed),O=e.waveSpeed>0||e.flowSpeed>0};cn(D);let ln=new ee({defines:{...S?{MODEL_SURFACE:``}:{},...B?{RIPPLES:``}:{}},uniforms:z,vertexShader:la,fragmentShader:ua,transparent:!0,depthTest:!0,depthWrite:!1,side:2}),q=new d,un=new Float32Array(12);q.setAttribute(`position`,new c(un,3)),q.setIndex([0,1,2,0,2,3]);let J=new d,Y=new te(S?J:q,ln);Y.frustumCulled=!1,Y.visible=!1;let X=new y;X.name=C,X.add(Y),R.add(X);let dn=()=>{let e=i.getTerrain(),t=!e&&h(i),n=e?e.exaggeration??1:+!!t,r=t?se(i):0,a=(S?0:E*n)-r;(z.uHeightScale.value!==n||Y.position.y!==a)&&(z.uHeightScale.value=n,Y.position.y=a,Y.updateMatrixWorld())},er=()=>{Y.visible=!!A?.hasData&&(!S||j)},tr=e=>{F?.dispose(),F=new o(e.canvas),F.minFilter=s,F.magFilter=s,F.generateMipmaps=!1,F.flipY=!1,F.colorSpace=``,F.needsUpdate=!0,z.uTerrain.value=F;let t=2**e.zoom,n=t*e.tileSize;z.uTexSize.value.set(e.cols*e.tileSize,e.rows*e.tileSize),z.uPixelsPerMeter.value=T*n,z.uPixelOrigin.value.set(w.x*n-e.x0*e.tileSize,w.y*n-e.y0*e.tileSize);let r=(e.x0/t-w.x)/T,a=((e.x0+e.cols)/t-w.x)/T,c=(e.y0/t-w.y)/T,l=((e.y0+e.rows)/t-w.y)/T;un.set([r,0,c,a,0,c,a,0,l,r,0,l]),q.attributes.position.needsUpdate=!0,A=e,er(),i.triggerRepaint()},nr=e=>{let t=ta(e.flatMap(({key:e,tile:t})=>t?[{key:e,tile:t}]:[]),w,T);J.setAttribute(`position`,new c(t.positions,3)),J.setAttribute(`aSurface`,new c(t.surface,1)),J.setAttribute(`aWet`,new c(t.wet,1)),j=t.surface.length>0,er(),re?.({minLevel:t.minLevel,maxLevel:t.maxLevel,hasWater:j}),i.triggerRepaint()},rr=async()=>{if(!k&&v)try{if(le??=await ni(v),k)return;let e=oi(i,le),t=e.map(si).join(`,`);if(t===M)return;M=t;let n=++ue,r=le,a=await Promise.all(e.map(e=>ea(r,e).then(t=>({key:e,tile:t})).catch(t=>(x?.(t),{key:e,tile:null}))));if(k||n!==ue)return;nr(a)}catch(e){M=``,k||x?.(e)}},Z=()=>{ir(),rr()},ir=()=>{if(k)return;let e=at(i,a);if(A&&st(A,e)||de&&ct(de,e))return;de=e;let t=++et;oe?.(!0),dt(a,e,x).then(e=>{k||t!==et||(tr(e),ne?.({minHeight:e.minHeight,maxHeight:e.maxHeight,hasData:e.hasData}))}).catch(e=>{k||x?.(e)}).finally(()=>{t===et&&(de=null,k||oe?.(!1))})},ar=e=>{dn();let t=performance.now(),n=Math.min(.1,Math.max(0,(t-it)/1e3));if(it=t,I+=n*D.waveSpeed,L+=n*D.flowSpeed,ot.addScaledVector(lt,n*D.flowSpeed),z.uWaveTime.value=I,z.uCloudTime.value=performance.now()/1e3,z.uFlowTime.value=L,B&&e){let t=rn();B.follow(t.x,t.z,.25),an(n),B.advance(e,n),z.uRipple.value=B.texture();let r=G(i.transform.getCameraLngLat());z.uEye.value.set(r.x,i.transform.getCameraAltitude(),r.z)}z.uMetersPerScreenPixel.value=1/(512*2**i.getZoom())/T},or=w.toLngLat(),sr={id:C,originLngLat:[or.lng,or.lat],root:X,providesTerrain:!1,receivesMapStyleTexture:!1,renderAsOverlay:!0,update:()=>{Y.visible&&ar(Q?.getRenderer()??null)},dispose:()=>void 0},Q,cr=()=>{if(k)return;let e=ie(i);(e!==Q||e&&!e.hasRuntime(C))&&(Q?.hasRuntime(C)&&Q.removeRuntime(C),Q=e,e?e.addRuntime(sr):(X.position.set(0,0,0),X.scale.setScalar(1),X.updateMatrixWorld(!0),R.add(X)),i.triggerRepaint())},$={id:C,type:`custom`,renderingMode:`3d`,onAdd(e,t){N&&tt===t||(N?.dispose(),N=new m({canvas:i.getCanvas(),context:t,antialias:!0}),N.autoClear=!1,tt=t)},render(e,t){if(cr(),Q||!N||!A||!Y.visible)return;ar(N);let r=new l().fromArray(t.defaultProjectionData.mainMatrix),i=new l().makeTranslation(w.x,w.y,w.z).scale(new n(T,-T,T)).multiply(da);ut.projectionMatrix=r.multiply(i),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert();let a=e.getParameter(e.DEPTH_RANGE);N.resetState(),N.render(R,ut),e.depthRange(a[0],a[1])},onRemove(){N?.dispose(),N=null,tt=null}},lr=()=>{if(k||!i.getStyle()||!i.getLayer(C))return;let e=i.getLayersOrder(),t=e.indexOf(C),n=ie(i)?.id,r=u&&i.getLayer(u)?u:n&&i.getLayer(n)?n:void 0;r?t!==e.indexOf(r)-1&&i.moveLayer(C,r):t!==e.length-1&&i.moveLayer(C)},ur=()=>{if(!k&&i.getStyle()){if(i.getLayer(C))lr();else try{i.addLayer($,u&&i.getLayer(u)?u:void 0)}catch(e){console.warn(`[FLOOD] could not attach the water layer yet`,e)}}},dr=()=>{ur(),cr()},ei=e=>{k||(Y.visible&&(O||B!==null)&&e-rt>=1e3/oa&&(rt=e,i.triggerRepaint()),nt=requestAnimationFrame(ei))};return dn(),ur(),cr(),i.on(`styledata`,dr),i.on(`moveend`,Z),i.on(`terrain`,dn),B&&g&&i.on(`mousemove`,nn),Z(),f&&(nt=requestAnimationFrame(ei)),{setLevel:e=>{k||E===e||(E=e,z.uLevel.value=e,dn(),i.triggerRepaint())},setOpacity:e=>{k||(z.uOpacity.value=Math.max(0,Math.min(1,e)),i.triggerRepaint())},setLook:e=>{k||(cn(e),i.triggerRepaint())},setWaterLook:e=>{k||(on(e),i.triggerRepaint())},setPole:e=>{if(k||!B)return;if(!e){H=null,B.clearObstacle();return}let t=G({lng:e[0],lat:e[1]}),n=!H||Math.hypot(t.x-H.x,t.z-H.z)>.5;H=t,B.setObstacle(t.x,t.z,.2),n&&(B.follow(t.x,t.z,.25),B.drop(t.x,t.z,.7,.12),i.triggerRepaint())},destroy:()=>{k||(k=!0,et+=1,cancelAnimationFrame(nt),i.off(`styledata`,dr),i.off(`moveend`,Z),i.off(`terrain`,dn),i.off(`mousemove`,nn),B?.dispose(),Q?.hasRuntime(C)&&Q.removeRuntime(C),Q=void 0,i.getStyle()&&i.getLayer(C)&&i.removeLayer(C),F?.dispose(),F=null,q.dispose(),J.dispose(),ln.dispose(),N?.dispose(),N=null,i.triggerRepaint())}}},to=g(),no=`topleft`,ro=83,io=-1e9,ao=`#1677ff`,oo=`#000000`,so=({config:e={},libreMap:t})=>{let{title:n,terrain:r,level:i,range:o,opacity:s,look:c,startEnabled:l=!1,showControl:u=!1,controlPosition:d=no,controlOrder:f=ro,beforeId:p,animate:m=!0}=e,h=cn(),{isOn:g,toggle:ee,terrain:te,level:y,opacity:ie,look:ae,setOn:se,setRangeFromGround:b,setLoading:x}=h,{startFlood:S}=ln(),C=O.useRef({flood:h,libreMap:t});C.current={flood:h,libreMap:t},O.useEffect(()=>a(dn({flood:()=>C.current.flood,hasMap:()=>C.current.libreMap!==null})),[]);let w=O.useRef(null),T=O.useRef(y);T.current=y;let E=O.useRef(ie);E.current=ie;let D=O.useRef(ae);return D.current=ae,O.useEffect(()=>{if(l)return S({title:n??`Hochwasser`,terrain:r,level:i,range:o,opacity:s,look:c}),()=>se(!1)},[l,n,r,i,o,s,c,S,se]),O.useEffect(()=>{if(!t||!g)return;let e=!1,n=eo({map:t,terrain:nt(te),level:T.current??io,opacity:E.current,look:D.current,beforeId:p,animate:m,onPatch:({minHeight:t,maxHeight:n,hasData:r})=>{!e&&r&&b(t,n)},onLoadingChange:t=>{e||x(t)},onError:e=>{console.error(`[FLOOD] terrain tile request failed`,e)}});return w.current=n,()=>{e=!0,n.destroy(),w.current=null,x(!1)}},[t,g,te,p,m,b,x]),O.useEffect(()=>{y!==null&&w.current?.setLevel(y)},[y]),O.useEffect(()=>{w.current?.setOpacity(ie)},[ie]),O.useEffect(()=>{w.current?.setLook(ae)},[ae]),!t||!u?null:to.jsx(v,{position:d,order:f,children:to.jsx(oe,{title:g?`Hochwasser ausblenden`:`Hochwasser anzeigen`,placement:`right`,children:to.jsx(ne,{onClick:ee,dataTestId:`flood-simulation-control`,children:to.jsx(_,{icon:re,style:{color:g?ao:oo}})})})})};({open:`#1677ff`,closed:`#000000`}).closed;export{so as FloodSimulation};