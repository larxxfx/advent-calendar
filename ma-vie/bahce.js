/* Emir'in rüyasındaki gül bahçesi: izlenen kısa, sessiz bir film. Bahçe Blender'da çizildi; ekranda her gül "birtanem" harfleriyle yazılır.
   Zehra yürür, Emir onu bankta görür, yanına gelir; sonra rüyanın cümleleri belirir. Dokununca başlar, geçilebilir, yeniden izlenir. */
const V = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const P = `precision highp float;uniform vec2 boy,hucre,kay,kaynak;uniform float olc,t,gir,sus;uniform sampler2D A,harf;
float r(vec2 c){return fract(sin(dot(c,vec2(127.1,311.7)))*43758.5453);}
vec3 al(vec2 f){return texture2D(A,(f-boy*.5-kay)/(kaynak*olc)+.5).rgb;}
void main(){vec2 f=vec2(gl_FragCoord.x,boy.y-gl_FragCoord.y),c=floor((f-kay)/hucre),ic=fract((f-kay)/hucre),o=(c+.5)*hucre+kay;float n=r(c);
  vec3 k=al(f),q=al(o);float L=dot(q,vec3(.3,.59,.11)),i=mod(c.x+mod(c.y,2.)*4.,8.);if(n>.985)i=8.+floor(r(c+floor(t*3.))*12.);
  float g=texture2D(harf,vec2((i+ic.x)/20.,ic.y)).r,canli=smoothstep(.035,.22,L);
  k=pow(k,vec3(.94))*1.06;k*=mix(mix(.95,1.25,g),mix(.74,1.20,g),canli);
  float sicak=smoothstep(.45,.95,q.r)*smoothstep(.12,.45,q.r-q.b);k*=1.+sus*sicak*(.10*sin(t*7.3+c.x*.01)+.07*sin(t*11.7+1.)+.05*sin(t*3.1));
  float ac=gir*1.5-.25-(1.-f.y/boy.y)*.25-n*.18;vec3 yazi=vec3(1.,.84,.62)*g*(L*1.9+.02);k=mix(yazi*smoothstep(-.1,.15,ac),k,smoothstep(.30,.75,ac));
  for(int j=0;j<9;j++){float a=float(j);vec2 y=vec2(.5+.46*sin(a*2.4+t*.07*(1.+.3*sin(a))+kay.x/boy.x*.6),.58+.24*sin(a*1.7+t*.11)+.03*sin(t*.9+a*3.));float d=length(f-y*boy)/boy.y;
    k+=vec3(1.,.80,.46)*(exp(-d*d*52000.)+.16*exp(-d*d*3200.))*smoothstep(.1,.9,.5+.5*sin(t*1.1+a*2.1))*gir*sus;}
  gl_FragColor=vec4(k,1.);}`;
const BOYLAR = { yatay: [1440, 900], dik: [608, 1080] }, SON = 4.2;                  // son cümleler film bitmeden bu kadar saniye önce başlar
const resim = async yol => { const r = new Image(); r.src = yol; await r.decode(); return r; };

/** yer(hal): "bekle" | "ad" | "oynuyor" | "son" */
export function bahce(kap, { sakin = false, yer = () => {} } = {}) {
  const kip = kap.clientWidth > kap.clientHeight ? "yatay" : "dik", [EN, BOY] = BOYLAR[kip], tuval = document.createElement("canvas"); tuval.setAttribute("role", "img"); tuval.setAttribute("aria-label", "Gece, gül bahçesi. Emir bankta oturuyor; Zehra yoldan yürüyüp yanına geliyor."); kap.prepend(tuval);
  const v = document.createElement("video"); v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.preload = "auto"; v.src = `medya/bahce/${kip}.mp4`;
  let gl = tuval.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }), x2 = null, U, D = [], harfD = 0, olu = false, rid = 0, onceki = 0, gir = 0, W = 0, H = 0, hucre = 3, hal = "", durgun = null, yeni = null;
  const soyle = h => { if (h !== hal && !olu) { hal = h; yer(h); } };
  const doku = n => { const d = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, d); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([20, 8, 14])); return d; };
  const koy = (n, k) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, D[n]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, k); };
  const kur = () => { const s = (t, k) => { const a = gl.createShader(t); gl.shaderSource(a, k); gl.compileShader(a); if (!gl.getShaderParameter(a, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(a)); return a; }, pr = gl.createProgram(); gl.attachShader(pr, s(gl.VERTEX_SHADER, V)); gl.attachShader(pr, s(gl.FRAGMENT_SHADER, P)); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    U = {}; for (const n of ["boy", "hucre", "kay", "kaynak", "olc", "t", "gir", "sus", "A", "harf"]) U[n] = gl.getUniformLocation(pr, n); D = [doku(0), doku(1)]; gl.uniform1i(U.A, 0); gl.uniform1i(U.harf, 1); harfD = 0; if (durgun) yeni = durgun; };
  try { if (gl) kur(); } catch { gl = null; } if (!gl) { tuval.hidden = true; kap.prepend(v); }
  const harfler = (w, b) => { const c = document.createElement("canvas"); c.width = 20 * w; c.height = b; const x = c.getContext("2d"); x.fillStyle = "#000"; x.fillRect(0, 0, c.width, b); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `700 ${w * 1.5}px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace`; [..."birtanem{}();<>/=+*#"].forEach((a, i) => { x.save(); x.beginPath(); x.rect(i * w, 0, w, b); x.clip(); x.fillText(a, (i + .5) * w, b * .53); x.restore(); }); return c; };
  const boyut = () => { if (!gl) return; const dpr = Math.min(1.75, devicePixelRatio || 1); W = Math.round(tuval.clientWidth * dpr); H = Math.round(tuval.clientHeight * dpr); if (!W) return; tuval.width = W; tuval.height = H; hucre = Math.round((tuval.clientWidth < 600 ? 3.2 : 3.8) * dpr); gl.viewport(0, 0, W, H); harfD = 0; ciz(performance.now()); };
  const ciz = z => { if (olu || !gl || !W || gl.isContextLost()) return; if (!harfD) { koy(1, harfler(hucre, Math.round(hucre * 1.4))); harfD = 1; } if (yeni) { koy(0, yeni); yeni = null; } else if (!durgun && v.readyState >= 2 && !v.seeking) koy(0, v);
    gl.uniform2f(U.boy, W, H); gl.uniform2f(U.hucre, hucre, Math.round(hucre * 1.4)); gl.uniform2f(U.kay, 0, 0); gl.uniform2f(U.kaynak, EN, BOY); gl.uniform1f(U.olc, Math.max(W / EN, H / BOY)); gl.uniform1f(U.t, sakin ? 1 : (z / 1000) % 1000); gl.uniform1f(U.gir, gir); gl.uniform1f(U.sus, sakin ? 0 : 1); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const adim = z => { rid = 0; if (olu) return; rid = requestAnimationFrame(adim); if (z - onceki < 30) return; const s = Math.min(.1, (z - onceki) / 1000); onceki = z; if (durgun || v.readyState >= 2) gir = Math.min(1, gir + s / 2.2); ciz(z); };
  // son kare ayrı bir görsel: sunucu sarmayı desteklemese, film açılmasa da sahne tamamlanır
  const sona = async () => { v.pause(); try { const r = await resim(`medya/bahce/son-${kip}.webp`); if (olu || hal === "ad") return; durgun = yeni = r; if (!gl) v.poster = r.src; if (sakin) { gir = 1; ciz(0); } } catch {} soyle("son"); };
  const oyna = async () => { durgun = null; gir = sakin ? 1 : 0; soyle("ad"); try { if (v.currentTime > .1) v.currentTime = 0; if (v.readyState && v.ended) v.load(); await v.play(); if (sakin && !rid) rid = requestAnimationFrame(adim); } catch { if (!olu && hal !== "son") soyle("bekle"); } };
  v.addEventListener("timeupdate", () => { if (durgun || v.paused) return; if (v.duration - v.currentTime < SON) soyle("son"); else if (v.currentTime > 4.7) soyle("oynuyor"); });
  v.addEventListener("ended", () => { if (!durgun) sona(); }); v.addEventListener("error", () => sona());
  tuval.addEventListener("webglcontextlost", e => e.preventDefault()); tuval.addEventListener("webglcontextrestored", () => { if (!olu) { kur(); boyut(); } });
  const ro = new ResizeObserver(boyut); ro.observe(tuval); boyut();
  if (sakin) sona(); else { oyna(); onceki = performance.now(); rid = requestAnimationFrame(adim); }
  return { dugme() { hal === "son" || hal === "bekle" ? oyna() : sona(); }, durum: () => ({ hal, t: v.currentTime, gir, kip }),
    yokEt() { olu = true; cancelAnimationFrame(rid); ro.disconnect(); v.pause(); v.removeAttribute("src"); v.load(); v.remove(); gl?.getExtension("WEBGL_lose_context")?.loseContext(); tuval.width = tuval.height = 1; tuval.remove(); } };
}
