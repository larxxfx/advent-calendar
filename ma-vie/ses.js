/* Emir'in kendi kaydı, altında bu kayda özel yazılmış kısık bir piyano (FluidR3 piyano sesi, MIT lisansı, Frank Wen). Tek bir ses öğesi var; gramofon ve "beni özlediğinde aç" zarfı onun iki yüzü.
   Dosya ancak dokununca yüklenir. <audio> kullanılıyor, çünkü Web Audio iPhone'da sessize alma tuşuna takılır. */
import { SURE, YUKSEKLIK } from "./ses-veri.js?v=6";
const YOL = window.MAVIE.sesKaydi, sakin = matchMedia("(prefers-reduced-motion: reduce)").matches, ANAHTAR = "mavie-ses-m";
const sik = (a, b, c) => Math.min(c, Math.max(b, a)), el = (t, o = {}, ...k) => { const e = document.createElement(t); for (const [a, v] of Object.entries(o)) a in e && !a.includes("-") ? e[a] = v : e.setAttribute(a, v); e.append(...k); return e; };
const saat = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}.${String(s % 60).padStart(2, "0")}`; }, sozle = s => { s = Math.round(s); return `${Math.floor(s / 60)} dakika ${s % 60} saniye`; };
const yukseklik = t => YUKSEKLIK[sik(Math.floor(t * 8), 0, YUKSEKLIK.length - 1)] / 255;
const ciz = d => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;
const IK = { cal: ciz('<path d="M17.5 11.6c0-1.6 1.7-2.5 3-1.7l17.2 11.4c1.9 1.3 1.9 4.1 0 5.4L20.500 38.100c-1.300.8-3-.1-3-1.700z" fill="currentColor"/>'), dur: ciz('<path d="M17.500 11v26M30.500 11v26" stroke="currentColor" stroke-width="6.400" stroke-linecap="round"/>'), geri: ciz('<path d="M13 15.500A15 15 0 1 1 9 25" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/><path d="M13.500 7.500v8.500H22" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/><text x="24" y="29.500" text-anchor="middle">15</text>') };
IK.ileri = IK.geri.replace("<path", '<g transform="matrix(-1 0 0 1 48 0)"><path').replace("<text", "</g><text");

const ses = new Audio(); ses.preload = "none";
let yer = 0, blob = false, blobIs = null, durum = "dur", baslatan = null, acildi = false, not = ""; try { yer = sik(+localStorage.getItem(ANAHTAR) || 0, 0, SURE); } catch {} if (yer > SURE - 3) yer = 0;
const dinle = new Set(), duyur = () => dinle.forEach(f => f());
const simdi = () => ses.readyState && !bekleyen ? ses.currentTime : yer, yaz = () => { try { localStorage.setItem(ANAHTAR, yer.toFixed(1)); } catch {} };
let bekleyen = false;
const ayarla = t => { yer = sik(t, 0, SURE - .2); yaz(); if (!ses.readyState) { bekleyen = acildi; return duyur(); }
  const s = ses.seekable, son = s.length ? s.end(s.length - 1) : 0;
  if (son + 1 < yer && !blob) { bekleyen = true; indir(); } else { bekleyen = false; ses.currentTime = yer; } duyur(); };
// Sunucu parça parça vermiyorsa (sarma çalışmaz, Safari hiç açmaz) dosya bir kerede iner
const indir = () => blobIs ??= (async () => { const c = !ses.paused || durum === "yukle"; durum = "yukle"; duyur(); try { const r = await fetch(YOL); if (!r.ok) throw Error(r.status); const b = new Blob([await r.arrayBuffer()], { type: "audio/mp4" }); blob = true; bekleyen = true; ses.src = URL.createObjectURL(b); ses.load(); if (c) await baslat(); else durum = "dur"; } catch { blobIs = null; durum = "dur"; not = "Ses şu an açılamadı, birazdan bir daha dene bir tanem."; } duyur(); })();
const baslat = async () => { try { await ses.play(); } catch (h) { if (h.name === "NotAllowedError") { durum = "dur"; not = "Hazır, bir kez daha dokun."; duyur(); } } };
export const sesDur = () => { if (durum !== "dur" || !ses.paused) { durum = "dur"; ses.pause(); duyur(); } };
const cal = kim => { if (durum !== "dur") return sesDur(); baslatan = kim; not = ""; durum = "yukle"; document.querySelectorAll("video").forEach(v => { if (!v.muted) v.pause(); }); if (!acildi) { acildi = true; bekleyen = true; ses.src = YOL; } duyur(); baslat(); };
ses.addEventListener("loadedmetadata", () => { if (bekleyen || yer) ayarla(yer); });
ses.addEventListener("playing", () => { durum = "cal"; duyur(); }); ses.addEventListener("waiting", () => { if (durum === "cal") { durum = "yukle"; duyur(); } });
ses.addEventListener("pause", () => { if (ses.ended || blobIs && durum === "yukle") return; durum = "dur"; yaz(); duyur(); });
ses.addEventListener("timeupdate", () => { if (bekleyen || ses.seeking) return; yer = ses.currentTime; yaz(); duyur(); });
ses.addEventListener("ended", () => { durum = "dur"; yer = 0; yaz(); ses.currentTime = 0; duyur(); });
ses.addEventListener("error", () => { if (!blob && acildi) indir(); });
addEventListener("pagehide", yaz);
document.addEventListener("play", e => { if (e.target.tagName === "VIDEO" && !e.target.muted) sesDur(); }, true); document.addEventListener("volumechange", e => { if (e.target.tagName === "VIDEO" && !e.target.muted && !e.target.paused) sesDur(); }, true);
if (navigator.mediaSession) try { navigator.mediaSession.metadata = new MediaMetadata({ title: "Zehra’m", artist: "Emir" }); navigator.mediaSession.setActionHandler("seekbackward", () => ayarla(simdi() - 15)); navigator.mediaSession.setActionHandler("seekforward", () => ayarla(simdi() + 15)); } catch {}

const kelebek = new Image();
/** Sarma çubuğu yerine bir dal: her yaprak kaydın o anındaki ses yüksekliği, kelebek kaldığı yer. */
function oynatici(kim, koyu = false) {
  const t = el("canvas", { className: "ses-dal", tabIndex: 0, role: "slider", "aria-label": "Kayıtta ileri ya da geri git", "aria-valuemin": 0, "aria-valuemax": Math.round(SURE) }), x = t.getContext("2d");
  const c = el("button", { type: "button", className: "ses-cal" }), g = el("button", { type: "button", "aria-label": "15 saniye geri", innerHTML: IK.geri }), i = el("button", { type: "button", "aria-label": "15 saniye ileri", innerHTML: IK.ileri }), gec = el("span"), kal = el("span"), n = el("p", { className: "ses-not", role: "status" });
  const k = el("div", { className: "ses-oynatici" + (koyu ? " koyu" : "") }, t, el("div", { className: "ses-sure" }, gec, kal), el("div", { className: "ses-dugme" }, g, c, i), n);
  c.onclick = () => cal(kim); g.onclick = () => ayarla(simdi() - 15); i.onclick = () => ayarla(simdi() + 15);
  let W = 0, H = 0, tut = null, canat = 0, cerceve = 0, onceki = "";
  const boy = () => { const d = Math.min(devicePixelRatio || 1, 2); W = t.clientWidth; H = t.clientHeight; if (!W) return; t.width = W * d; t.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); goster(); };
  const egri = u => H * .60 + Math.sin(u * 5.4 + .4) * H * .075;
  const resim = () => { if (!W) return; const o = (tut ?? simdi()) / SURE, N = Math.round(W / 8.6), pay = 14, G = W - 2 * pay; x.clearRect(0, 0, W, H);
    const acik = koyu ? "#7a2338" : "#F2EADF", kapali = koyu ? "#40121f4d" : "#e3bfb659", sap = koyu ? "#40121f66" : "#d8bc92a6";
    x.lineWidth = 1.3; x.strokeStyle = sap; x.beginPath(); for (let a = 0; a <= 60; a++) x.lineTo(pay + a / 60 * G, egri(a / 60)); x.stroke();
    for (let a = 0; a < N; a++) { const u = (a + .5) / N, s0 = Math.floor(a / N * YUKSEKLIK.length), s1 = Math.floor((a + 1) / N * YUKSEKLIK.length); let s = 0; for (let q = s0; q < s1; q++) s += YUKSEKLIK[q]; s = s / (s1 - s0) / 255;
      const ust = a % 2 === 0, L = (9 + Math.max(0, s - .4) * 62) * H / 92, X = pay + u * G; x.save(); x.translate(X, egri(u)); x.rotate(ust ? .42 : Math.PI - .42); x.fillStyle = u <= o ? acik : kapali; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-4.6, -L * .35, -3.4, -L * .8, 0, -L); x.bezierCurveTo(3.8, -L * .78, 4.2, -L * .3, 0, 0); x.fill(); x.restore(); }
    const X = pay + o * G, Y = egri(o); if (kelebek.naturalWidth) { const kw = kelebek.naturalWidth / 4, kh = kelebek.naturalHeight / 3, kb = H * .62, f = Math.floor(canat) % 12; x.drawImage(kelebek, f % 4 * kw, Math.floor(f / 4) * kh, kw, kh, X - kb / 2, Y - kb * .74, kb, kb * kh / kw); } else { x.fillStyle = "#D8BC92"; x.beginPath(); x.arc(X, Y, 6, 0, 7); x.fill(); } };
  const don = () => { cerceve = 0; if (!k.isConnected) return; if (durum === "cal" || tut != null) { canat += .22; resim(); if (!sakin) cerceve = requestAnimationFrame(don); } };
  const goster = () => { if (!k.isConnected) return; const s = tut ?? simdi(); gec.textContent = saat(s); kal.textContent = `${saat(SURE - s)} kaldı`; t.setAttribute("aria-valuenow", Math.round(s)); t.setAttribute("aria-valuetext", sozle(s)); n.textContent = not;
    if (onceki !== durum) { onceki = durum; c.innerHTML = durum === "dur" ? IK.cal : IK.dur; c.setAttribute("aria-label", durum === "dur" ? "Emir’in sesini dinle" : "Durdur"); k.classList.toggle("bekliyor", durum === "yukle"); } resim(); if (!cerceve && durum === "cal" && !sakin) cerceve = requestAnimationFrame(don); };
  const nerde = e => { const r = t.getBoundingClientRect(); return sik((e.clientX - r.left - 14) / (r.width - 28), 0, 1) * SURE; };
  t.addEventListener("pointerdown", e => { if (e.button) return; t.setPointerCapture(e.pointerId); tut = nerde(e); goster(); }); t.addEventListener("pointermove", e => { if (tut != null) { tut = nerde(e); goster(); } });
  t.addEventListener("pointerup", () => { if (tut != null) { const s = tut; tut = null; ayarla(s); } }); t.addEventListener("pointercancel", () => { tut = null; goster(); });
  t.addEventListener("keydown", e => { const a = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -30, PageUp: 30 }[e.key]; if (a) ayarla(simdi() + a); else if (e.key === "Home") ayarla(0); else if (e.key === "End") ayarla(SURE - 1); else if (e.key === " " || e.key === "Enter") cal(kim); else return; e.preventDefault(); });
  new ResizeObserver(boy).observe(t); dinle.add(goster); if (!kelebek.src) { kelebek.src = "medya/zambak/kelebek.webp"; } if (!kelebek.complete) kelebek.addEventListener("load", resim, { once: true }); queueMicrotask(goster);
  k.birak = () => { dinle.delete(goster); if (baslatan === kim && kim !== "gramofon") sesDur(); }; return k;
}
export const sesNotu = () => YOL ? oynatici("zarf", true) : null;

/** Borusu beyaz zambak olan gramofon. */
export function gramofon(bol) {
  if (!YOL) return bol.remove();
  const d = bol.querySelector(".gramofon"), t = d.querySelector("canvas"), x = t.getContext("2d"), isik = d.querySelector(".ses-isik"), atlas = new Image(), yuz = oynatici("gramofon"), KN = 48, SU = 6; bol.querySelector(".ses-yazi").append(yuz); d.onclick = () => cal("gramofon");
  let hiz = 0, aci = 0, son = 0, harfZ = 0, harf = 0, kare = 0, gorunur = false, parlak = 0;
  const mini = el("button", { type: "button", className: "ses-mini", hidden: true, innerHTML: '<i></i>' }); document.body.append(mini); mini.onclick = () => cal("gramofon");
  const miniBak = () => { mini.hidden = gorunur || baslatan !== "gramofon" || (durum === "dur" && !mini.dataset.kal); if (durum !== "dur") mini.dataset.kal = 1; if (gorunur) delete mini.dataset.kal; mini.classList.toggle("doner", durum === "cal"); mini.setAttribute("aria-label", durum === "dur" ? "Emir’in sesine devam et" : "Emir’in sesini durdur"); };
  const don = z => { kare = 0; const s = Math.min(.1, (z - son) / 1000 || 0); son = z; hiz += ((durum === "cal" ? 1 : 0) - hiz) * Math.min(1, s * 2.4); aci += hiz * s * KN / 3.3;
    if (atlas.naturalWidth) { const w = atlas.naturalWidth / SU, h = atlas.naturalHeight / (KN / SU), f = Math.floor(aci) % KN; if (t.width !== w) { t.width = w; t.height = h; } x.drawImage(atlas, f % SU * w, Math.floor(f / SU) * h, w, h, 0, 0, w, h); }
    const y = durum === "cal" ? yukseklik(simdi()) : 0; parlak += (y - parlak) * Math.min(1, s * 9); isik.style.opacity = (.16 + parlak * .7).toFixed(3); isik.style.scale = (.9 + parlak * .22).toFixed(3);
    if (durum === "cal" && y > .3 && z > harfZ) { harfZ = z + 380 + Math.random() * 340; const h = el("span", { className: "ses-harf", "aria-hidden": "true" }, "birtanem"[harf++ % 8]); d.append(h); const a = -3.3 + Math.random() * 3.1, u = d.clientWidth * (.44 + Math.random() * .22); h.animate([{ transform: "translate(-50%,-50%) scale(.3)", opacity: 0 }, { opacity: 1, offset: .3 }, { opacity: .9, offset: .7 }, { transform: `translate(calc(-50% + ${Math.cos(a) * u}px),calc(-50% + ${Math.sin(a) * u * .8}px)) rotate(${(Math.random() - .5) * 50}deg) scale(1)`, opacity: 0 }], { duration: 4200, easing: "cubic-bezier(.2,.6,.4,1)" }).onfinish = () => h.remove(); }
    if (gorunur && (durum === "cal" || hiz > .01)) kare = requestAnimationFrame(don); };
  const uyan = () => { miniBak(); d.setAttribute("aria-label", durum === "dur" ? "Gramofon: Emir’in sesini dinle" : "Gramofon: durdur"); if (!sakin && gorunur && !kare && (durum === "cal" || hiz > .01)) { son = performance.now(); kare = requestAnimationFrame(don); } };
  new IntersectionObserver(([e]) => { gorunur = e.isIntersecting; if (gorunur && !atlas.src) atlas.src = "medya/sahne/plak.webp"; uyan(); }, { threshold: .12 }).observe(bol); dinle.add(uyan);
}
