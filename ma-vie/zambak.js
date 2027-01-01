/* Kodla yazılan beyaz zambak.
   Blender'da çizilen zambağın her noktası, ekran kartında tek tek harfe çevrilir: yaprakları "birtanem" yazar. */
const V = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const P = `precision highp float;
uniform vec2 boy,hucre,yer;uniform float kare,t,yaz,tur,sec,sus,dur;uniform vec2 parmak;uniform vec3 dalga;
uniform vec4 kel;uniform vec3 kelA;                                             // kelebek: yer, boy, görünürlük; açı, kare, ayna
uniform sampler2D aR,aA,tR,tA,harf,hT,kT;
const vec3 Y=vec3(.3,.59,.11);
float r(vec2 c){return fract(sin(dot(c,vec2(127.1,311.7)))*43758.5453);}
bool dis(vec2 u){return u.x<.002||u.x>.998||u.y<.002||u.y>.998;}
vec4 bir(float k,vec2 u){vec2 s=vec2(mod(k,8.),floor(k/8.));
  if(tur<.5){vec2 q=(s+u)/vec2(8.,5.);return vec4(texture2D(aR,q).rgb,texture2D(aA,q).r);}vec2 q=(s+u)/8.;return vec4(texture2D(tR,q).rgb,texture2D(tA,q).r);}
vec4 al(vec2 u){if(dis(u))return vec4(0.);if(dur>.995)return texture2D(hT,u);
  float a=floor(kare),b=tur<.5?min(a+1.,39.):mod(a+1.,60.);vec4 s=mix(bir(tur<.5?a:mod(a,60.),u),bir(b,u),smoothstep(.15,.85,kare-a));return dur>.01?mix(s,texture2D(hT,u),dur):s;}
vec2 sal(vec2 u){float h=1.-u.y;u.x+=sus*(sin(t*.55+u.y*2.2)*.009+sin(t*.31+1.7)*.005)*h*h;u.y+=sus*sin(t*.43)*.002*h;return u;}
vec4 kele(vec2 f){vec2 q=(f-kel.xy)/kel.z;float c=cos(kelA.x),s=sin(kelA.x);q=vec2(c*q.x+s*q.y,-s*q.x+c*q.y);q.x*=kelA.z;q+=.5;if(dis(q))return vec4(0.);return texture2D(kT,(vec2(mod(kelA.y,4.),floor(kelA.y/4.))+q)/vec2(4.,3.))*kel.w;}
vec3 ton(vec3 c,float a){c/=max(a,.05);float w=smoothstep(.30,.62,min(c.r,min(c.g,c.b)));vec3 b=clamp((c-.14)*1.50,0.,1.25);b=mix(b*b*(1.5-.5*b),b,.35)*vec3(1.02,.995,.965);return mix(pow(c,vec3(.9))*1.22,b,w);}
void main(){
  vec2 f=vec2(gl_FragCoord.x,boy.y-gl_FragCoord.y),c=floor(f/hucre),o=(c+.5)*hucre,ic=fract(f/hucre);
  vec2 u=(o-yer)/sec;u.y/=1.25;vec2 us=(f-yer)/sec;us.y/=1.25;
  float n=r(c),satir=mod(c.y,2.),i=mod(c.x+satir*4.,8.);                       // b i r t a n e m
  vec4 s=vec4(0.),ince=vec4(0.);float ke=0.,var=0.,yeni=0.,uz=length((f-parmak)/boy.y),dok=smoothstep(.10,0.,uz);
  float hal=length(f-dalga.xy)/boy.y-dalga.z;dok=max(dok,smoothstep(.035,0.,abs(hal))*step(.001,dalga.z)*(1.-smoothstep(.25,.62,dalga.z))*.8);
  if(u.x>-.03&&u.x<1.03&&u.y>-.03&&u.y<1.03){
    u=sal(u);us=sal(us);s=al(u);ince=al(us);vec2 e=vec2(hucre.x/sec,hucre.y/sec/1.25)*1.2;
    ke=max(0.,s.a-min(min(al(u+vec2(e.x,0.)).a,al(u-vec2(e.x,0.)).a),min(al(u+vec2(0.,e.y)).a,al(u-vec2(0.,e.y)).a)));
    float bas=(1.-u.y)+.16*(n-.5)+.10*abs(u.x-.5),on=yaz*1.35-.12-bas;var=smoothstep(0.,.05,on);yeni=smoothstep(.17,.0,on)*var;
  }
  float kod=8.+floor(r(c+floor(t*(yeni>.02?14.:5.)))*12.);
  if(yeni>.25||dok*r(c+3.)>.35)i=kod;else if(ke>.5&&n>.80)i=8.+floor(r(c+5.)*12.);
  i=clamp(i,0.,19.);
  float g=texture2D(harf,vec2((i+ic.x)/20.,ic.y)).r;
  ince.a=smoothstep(.08,.92,ince.a)*var;vec3 pt=ton(ince.rgb,max(ince.a,.05));                 // gerçek çizim: damarlar, kıvrımlar
  float w=smoothstep(.30,.62,min(pt.r,min(pt.g,pt.b))),L=dot(pt,Y);
  vec3 cik=pt*mix(mix(.50,1.50,g),mix(mix(.66,.86,smoothstep(.3,1.,L)),1.14,g),w)*ince.a;      // harfler aynı yüzeyi aydınlatır
  float ca=ince.a;
  float ta=s.a*var*g*(1.-ince.a);vec3 tr=ton(s.rgb,s.a);cik+=tr*ta*.75;ca+=ta*.75;              // kenardan taşan harfler
  cik=mix(cik,vec3(1.,.86,.62)*(.18+.95*g)*s.a*var,clamp(yeni*.8+dok*.38*s.a,0.,1.));
  // çevrede, çok silik bekleyen harfler
  float d=length((o-yer)/sec-vec2(.5,.62)),arka=smoothstep(.85,.25,d)*step(.82,r(c+9.))*(1.-ca)*smoothstep(0.,.5,yaz)*(.55+.45*sin(t*.7+n*40.));
  if(arka>.01){float g2=texture2D(harf,vec2((8.+floor(n*12.)+ic.x)/20.,ic.y)).r;cik+=vec3(.78,.60,.52)*g2*arka*.15;ca=max(ca,g2*arka*.15);}
  if(kel.w>.01&&length(f-kel.xy)<kel.z*.95){
    float go=kele(f-vec2(.05,.10)*kel.z*kelA.z*vec2(kelA.z,1.)).a*.34*ince.a;cik*=1.-go;         // taç yaprağa düşen gölge
    vec4 k=kele(f);float kh=kele(o).a;vec3 kr=k.rgb/max(k.a,.05);kr=clamp((kr-.08)*1.32,0.,1.15)*vec3(1.,.96,.90);
    float ka=smoothstep(.1,.9,k.a),ks=kh*g*(1.-ka)*.5;cik=cik*(1.-ka)+kr*mix(.80,1.14,g)*ka+vec3(.93,.72,.64)*ks;ca=max(ca,max(ka,ks));
  }
  gl_FragColor=vec4(cik,ca);
}`;
const resim = (s) => new Promise((t, h) => { const i = new Image(); i.onload = () => t(i); i.onerror = h; i.src = s; });
const yumusak = (x) => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);

export async function zambak(tuval, { kok = "medya/zambak/", hucre = 3.6, dallar = [[.305, .325, -.12, 1], [.66, .105, .10, 1], [.885, .44, .05, -1]], sakin = false, don = false, kelBoy = .42, yer = () => ({ x: .5, genis: 1 }), tamTur = () => {}, ek = "", kayip = () => {} } = {}) {
  const gl = tuval.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) throw Error("webgl yok");
  const [aR, aA, hT, kT] = await Promise.all(["acilis", "acilis-a", "acik", "kelebek"].map(a => resim(a === "kelebek" ? "medya/zambak/kelebek.webp" : kok + a + ek + ".webp")));
  let U, tR = null, doku = [], dpr = 1, olu = false;
  const harfler = (w, h) => {                                                 // harf tablosu, hücreyle aynı boyda çizilir ki küçükken de keskin kalsın
    const c = document.createElement("canvas"); c.width = 20 * w; c.height = h; const x = c.getContext("2d");
    x.fillStyle = "#000"; x.fillRect(0, 0, c.width, c.height); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `700 ${w * 1.5}px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace`;
    [..."birtanem{}();<>/=+*#"].forEach((a, i) => { x.save(); x.beginPath(); x.rect(i * w, 0, w, h); x.clip(); x.fillText(a, (i + .5) * w, h * .53); x.restore(); }); return c;
  };
  let hw = 0, hh = 0;
  const yukle = (n, k, saydam) => { const d = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, d); const b = saydam ? gl.RGBA : gl.RGB; gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!saydam); gl.texImage2D(gl.TEXTURE_2D, 0, b, b, gl.UNSIGNED_BYTE, k); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); doku.push(d); };
  const hazirla = () => {
    const g = (t, k) => { const s = gl.createShader(t); gl.shaderSource(s, k); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(s)); return s; };
    const p = gl.createProgram(); gl.attachShader(p, g(gl.VERTEX_SHADER, V)); gl.attachShader(p, g(gl.FRAGMENT_SHADER, P)); gl.linkProgram(p); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(p, "p"), 2, gl.FLOAT, false, 0, 0);
    U = {}; for (const n of ["boy", "hucre", "yer", "kare", "t", "yaz", "tur", "sec", "sus", "parmak", "dur", "dalga", "kel", "kelA", "aR", "aA", "tR", "tA", "harf", "hT", "kT"]) U[n] = gl.getUniformLocation(p, n);
    yukle(0, aR); yukle(1, aA); hw = 0; yukle(5, hT, true); yukle(6, kT, true); if (tR) { yukle(2, tR[0]); yukle(3, tR[1]); } else { yukle(2, aR); yukle(3, aA); }
    ["aR", "aA", "tR", "tA", "harf", "hT", "kT"].forEach((n, i) => gl.uniform1i(U[n], i));
  };
  hazirla();
  const boyut = () => { if (uykuda) return; dpr = Math.min(2, devicePixelRatio || 1); const w = Math.round(tuval.clientWidth * dpr), h = Math.round(tuval.clientHeight * dpr); if (w && (tuval.width !== w || tuval.height !== h)) { tuval.width = w; tuval.height = h; gl.viewport(0, 0, w, h); ciz(); } };
  let yaz = 0, ac = 0, aci = 0, hiz = 0, top = 0, bastan = 0, gorunur = false, rid = 0, son = 0, tutuyor = false, parmak = [-9999, -9999], ps = 0, turVar = false, oynuyor = false, dinlen = 0, dalgaT = 0, dalgaY = [0, 0];
  const ciz = (z = performance.now()) => {
    if (gl.isContextLost() || !tuval.width) return;
    const w = tuval.width, h = tuval.height, y = yer(w / dpr, h / dpr), s = y.genis * dpr;
    gl.uniform2f(U.boy, w, h); const cw = Math.round(hucre * dpr), ch = Math.round(hucre * 1.4 * dpr); if (cw !== hw || ch !== hh) { hw = cw; hh = ch; yukle(4, harfler(cw, ch)); } gl.uniform2f(U.hucre, cw, ch); gl.uniform1f(U.sec, s); gl.uniform2f(U.yer, y.x * dpr - s / 2, h - s * 1.25 + (y.alt || 0) * dpr);
    const turda = turVar && ac >= 1 ? 1 : 0; gl.uniform1f(U.tur, turda); gl.uniform1f(U.kare, turda ? ((aci / 6) % 60 + 60) % 60 : Math.min(38.999, yumusak(ac) * 39));
    const on = Math.abs(aci - Math.round(aci / 360) * 360); gl.uniform1f(U.dur, ac < 1 ? yumusak((ac - .965) / .035) : yumusak(1 - on / 5));
    gl.uniform3f(U.dalga, dalgaY[0] * dpr, dalgaY[1] * dpr, dalgaT ? (z - dalgaT) / 1700 : 0); kelebekYaz(z, y, s, on);
    gl.uniform1f(U.t, sakin ? 0 : (z / 1000) % 1000); gl.uniform1f(U.yaz, yaz); gl.uniform1f(U.sus, sakin || tutuyor ? 0 : 1); gl.uniform2f(U.parmak, ps > .01 ? parmak[0] * dpr : -9999, parmak[1] * dpr);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  /* kelebek: çiçek açınca gelir, bir taç yaprağa konar, kanatlarını yavaşça açıp kapar; dokununca kalkıp dokunulan çiçeğe uçar */
  const kb = { hal: 0, x: 1.35, y: -.12, vx: 0, vy: 0, dal: 1, k: 8, aci: 0, ayna: -1, sure: 0, t0: 0 };
  const sapma = (x, y, t) => sakin || tutuyor ? [0, 0] : [(Math.sin(t * .55 + y * 2.2) * .009 + Math.sin(t * .31 + 1.7) * .005) * (1 - y) ** 2, Math.sin(t * .43) * .002 * (1 - y)];
  const kelebekAdim = (dt, t) => {
    if (!kb.hal) return; const D = dallar[kb.dal], on = Math.abs(aci - Math.round(aci / 360) * 360) < 6 && !tutuyor; kb.sure += dt;
    if (kb.hal === 2) {                                                       // konmuş
      const q = (Math.sin(t * 1.25) + Math.sin(t * .47 + 1)) * .25 + .5; kb.k = 1 + q * 9.6; kb.x = D[0]; kb.y = D[1]; kb.aci += (D[2] - kb.aci) * Math.min(1, dt * 6);
      if (!on || kb.sure > 13) { kb.hal = 1; kb.sure = 0; kb.vy = -.5; kb.vx = (Math.random() - .5) * .5; if (on) kb.dal = (kb.dal + 1 + (Math.random() * (dallar.length - 1) | 0)) % dallar.length; } return;
    }
    const hx = on ? D[0] : .5 + Math.cos(t * .7) * .42, hy = (on ? D[1] : .16 + Math.sin(t * 1.1) * .10) - (on ? Math.max(0, Math.min(.10, Math.hypot(D[0] - kb.x, D[1] - kb.y) * .35)) : 0), dx = hx - kb.x, dy = hy - kb.y, u = Math.hypot(dx, dy);
    const git = on && u < .05 ? 9 : 3.1; kb.vx += (dx * git - kb.vx * 2.6 + Math.sin(t * 5.3) * .55 * Math.min(1, u * 4)) * dt; kb.vy += (dy * git - kb.vy * 2.6 + Math.sin(t * 7.9 + 1) * 1.1 * Math.min(1, u * 4)) * dt; kb.x += kb.vx * dt; kb.y += kb.vy * dt;
    if (Math.abs(kb.vx) > .05 && u > .08) kb.ayna = kb.vx > 0 ? 1 : -1; else if (on && u < .08) kb.ayna = D[3];
    kb.aci += (Math.max(-.5, Math.min(.5, kb.vy * .8 * kb.ayna)) - kb.aci) * Math.min(1, dt * 4); kb.k = 5.5 - 5.4 * Math.cos(t * 25);
    if (on && u < .012 && Math.hypot(kb.vx, kb.vy) < .16) { kb.hal = 2; kb.sure = 0; kb.ayna = D[3]; }
  };
  const kelebekYaz = (z, y, s) => {
    if (sakin) { const D = dallar[1]; Object.assign(kb, { x: D[0], y: D[1], k: 8, aci: D[2], ayna: D[3] }); }
    const [ox, oy] = kb.hal === 2 || sakin ? sapma(kb.x, kb.y, z / 1000) : [0, 0];
    gl.uniform4f(U.kel, y.x * dpr - s / 2 + (kb.x - ox) * s, tuval.height - s * 1.25 + (y.alt || 0) * dpr + (kb.y - oy) * s * 1.25, s * kelBoy, sakin || kb.hal ? 1 : 0);
    gl.uniform3f(U.kelA, kb.aci, Math.max(0, Math.min(11, Math.round(kb.k))), kb.ayna);
  };
  const dokun = (px, py) => {                                                  // dokunulan yer, tuval pikseli
    dalgaT = performance.now(); dalgaY = [px, py]; if (!kb.hal || sakin) return; const y = yer(tuval.width / dpr, tuval.height / dpr), ux = (px - y.x) / y.genis + .5, uy = (py - (tuval.height / dpr - y.genis * 1.25 + (y.alt || 0))) / (y.genis * 1.25);
    const sira = dallar.map((d, i) => [Math.hypot(d[0] - ux, d[1] - uy), i]).sort((a, b) => a[0] - b[0]); kb.dal = sira[0][1] === kb.dal && kb.hal === 2 ? sira[1][1] : sira[0][1]; if (kb.hal === 2) { kb.vy = -.55; kb.hal = 1; } kb.sure = 0;
  };
  const adim = (z) => {
    rid = 0; if (olu || !gorunur) return; rid = requestAnimationFrame(adim); if (z - son < 30) return;              // 30 kare/sn yeter, pil dostu
    const dt = Math.min(.1, (z - son) / 1000); son = z;
    if (oynuyor) { if (yaz < 1) yaz = Math.min(1, yaz + dt / 2.6); if (yaz > .62) ac = Math.min(1, ac + dt / 5.6); if (ac >= 1 && !kb.hal) kb.hal = 1; }
    if (!tutuyor && Math.abs(hiz) > .5) { aci += hiz * dt; top += hiz * dt; hiz *= Math.exp(-dt * 2.4); dinlen = 0; tam(); }
    else if (!tutuyor && (dinlen += dt) > 1.6) { const h = Math.round(aci / 360) * 360 - aci; if (Math.abs(h) > .05) aci += h * Math.min(1, dt * 2.2); else aci += h; }   // çiçek yüzünü yine ona döner
    if (dalgaT && z - dalgaT > 1700) dalgaT = 0; kelebekAdim(dt, z / 1000);
    ps = tutuyor ? 1 : Math.max(0, ps - dt * 2); ciz(z);
  };
  const tam = () => { if (Math.abs(top) >= 350) { top = 0; tamTur(); } };
  const baslat = () => { if (!rid && !olu) { son = performance.now() - 40; rid = requestAnimationFrame(adim); } };
  const io = new IntersectionObserver(([e]) => { gorunur = e.isIntersecting; if (gorunur) { boyut(); if (sakin) { yaz = ac = 1; ciz(); } else baslat(); } }); io.observe(tuval);
  const ro = new ResizeObserver(boyut); ro.observe(tuval);
  const sal_ = gl.getExtension("WEBGL_lose_context"); let uykuda = false;
  tuval.addEventListener("webglcontextlost", e => { e.preventDefault(); kayip(); }); tuval.addEventListener("webglcontextrestored", () => { doku = []; try { hazirla(); } catch { return; } boyut(); gl.viewport(0, 0, tuval.width, tuval.height); ciz(); });
  const turYukle = async () => { if (tR) return; try { tR = await Promise.all([resim(kok + "tur" + ek + ".webp"), resim(kok + "tur-a" + ek + ".webp")]); yukle(2, tR[0]); yukle(3, tR[1]); turVar = true; ciz(); } catch { tR = null; } };
  if (don) {
    let x0 = 0, a0 = 0, iz = [];
    tuval.style.touchAction = "pan-y";
    tuval.addEventListener("pointerdown", e => { tuval.setPointerCapture(e.pointerId); turYukle(); tutuyor = true; x0 = e.clientX; a0 = aci; hiz = 0; iz = [[e.timeStamp, e.clientX]]; const r = tuval.getBoundingClientRect(); parmak = [e.clientX - r.left, e.clientY - r.top]; });
    tuval.addEventListener("pointermove", e => { if (!tutuyor) return; const y = a0 - (e.clientX - x0) * .55; top += y - aci; aci = y; iz.push([e.timeStamp, e.clientX]); if (iz.length > 5) iz.shift(); const r = tuval.getBoundingClientRect(); parmak = [e.clientX - r.left, e.clientY - r.top]; tam(); if (sakin) ciz(); });
    const birak = e => { if (!tutuyor) return; tutuyor = false; dinlen = 0; if (e.type === "pointerup" && Math.abs(e.clientX - x0) < 8) { const r = tuval.getBoundingClientRect(); dokun(e.clientX - r.left, e.clientY - r.top); } const a = iz[0], b = iz[iz.length - 1]; hiz = sakin || b[0] - a[0] < 8 ? 0 : Math.max(-420, Math.min(420, -(b[1] - a[1]) / (b[0] - a[0]) * 550)); };
    tuval.addEventListener("pointerup", birak); tuval.addEventListener("pointercancel", birak);
  } else tuval.style.pointerEvents = "none";
  boyut();
  return {
    // çiçek gerçekten ekranda mı: çizip ortasındaki noktalara bakar
    gorundu() { if (olu || gl.isContextLost() || !tuval.width) return false; ciz(); const y = yer(tuval.width / dpr, tuval.height / dpr), b = new Uint8Array(64 * 64 * 4); gl.readPixels(Math.round(y.x * dpr) - 32, Math.round((y.genis * .8 - (y.alt || 0)) * dpr) - 32, 64, 64, gl.RGBA, gl.UNSIGNED_BYTE, b); let n = 0; for (let i = 3; i < b.length; i += 4) n += b[i] > 60; return n > 1200; },
    uyut() { if (uykuda || !sal_ || gl.isContextLost()) return; uykuda = true; sal_.loseContext(); tuval.width = tuval.height = 1; }, uyandir() { if (!uykuda) return; uykuda = false; sal_.restoreContext(); },
    yaz() { yaz = ac = 0; aci = 0; oynuyor = true; Object.assign(kb, { hal: 0, x: 1.35, y: -.12, vx: 0, vy: 0, sure: 0, dal: 1 }); if (sakin) { yaz = ac = 1; ciz(); } else baslat(); }, hazir() { yaz = ac = 1; oynuyor = true; ciz(); baslat(); }, dokun, cevir(d) { turYukle().then(() => { dinlen = -2; aci += d; top += d; tam(); ciz(); }); }, turYukle,
    durum: () => ({ yaz, ac, aci, turVar }), ayarla(y, a, k = 0) { yaz = y; ac = a; aci = k; oynuyor = false; if (a >= 1) Object.assign(kb, { hal: 2, x: dallar[1][0], y: dallar[1][1], aci: dallar[1][2], ayna: dallar[1][3], k: 8 }); ciz(5000); }, yokEt() { olu = true; io.disconnect(); ro.disconnect(); }
  };
}
