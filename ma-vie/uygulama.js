/* MA VIE. Sahneler Blender'da çizildi; burada yerleşir, kaydırmaya ve dokunmaya cevap verir. */
import { zambak } from "./zambak.js?v=5";
import { gramofon, sesNotu } from "./ses.js?v=6";
import { bahce } from "./bahce.js?v=5";
const M = window.MAVIE, $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const sakin = matchMedia("(prefers-reduced-motion: reduce)").matches, dikMi = () => innerWidth <= innerHeight;
document.documentElement.classList.toggle("sakin", sakin);
const el = (ad, oz = {}, ...cocuk) => { const e = document.createElement(ad); if (oz.loading) e.loading = oz.loading; for (const k in oz) if (oz[k] != null) k in e && k !== "width" && k !== "height" && k !== "style" ? (e[k] = oz[k]) : e.setAttribute(k, oz[k]); e.append(...cocuk.flat().filter(c => c != null && c !== false)); return e; };
const bekle = ms => new Promise(t => setTimeout(t, ms)), sik = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, yum = x => (x = sik(x), x * x * (3 - 2 * x));
const YAY = getComputedStyle(document.documentElement).getPropertyValue("--yay").trim() || "ease-out";
const F = Object.fromEntries(M.fotolar.map(f => [f.id, f])), V = Object.fromEntries(M.filmler.map(f => [f.id, f]));
const resim = (f, boyut, oz = {}) => el("img", { src: `medya/foto/${f.id}-960.webp`, srcset: `medya/foto/${f.id}-960.webp 960w, medya/foto/${f.id}.webp ${f.en}w`, sizes: boyut, width: f.en, height: f.boy, alt: f.not || "Emir ve Zehra, fotoğraf", loading: "lazy", decoding: "async", style: M.onizleme?.[f.id] && `background-image:url(${M.onizleme[f.id]})`, onerror() { const n = this.deneme = (this.deneme || 0) + 1; if (n < 5) setTimeout(() => { this.loading = "eager"; this.removeAttribute("srcset"); this.src = `medya/foto/${f.id}${n % 2 ? "-960" : ""}.webp?d=${n}`; }, n * 900); }, ...oz });
const oku = (a) => { try { return JSON.parse(localStorage.getItem("mavie-" + a)) || []; } catch { return []; } }, yazDepo = (a, v) => { try { localStorage.setItem("mavie-" + a, JSON.stringify(v)); } catch {} };
const gorunce = (e, is, pay = "60%") => { const o = new IntersectionObserver(([x]) => { if (x.isIntersecting) { o.disconnect(); is(); } }, { rootMargin: pay }); o.observe(e); };

for (const p of $$("picture")) if ($("[data-src]", p)) gorunce(p.parentElement, () => { for (const s of $$("source", p)) s.srcset = s.dataset.srcset; const i = $("img", p); i.src = i.dataset.src; }, "160%");
/* ---------- pencereler: açılış, kapanış, dışına dokununca kapanma ---------- */
for (const d of $$("dialog")) if (!d.showModal) { d.classList.add("yedek"); Object.defineProperty(d, "open", { get: () => d.hasAttribute("open") }); d.showModal = () => d.setAttribute("open", ""); d.close = () => { d.removeAttribute("open"); d.dispatchEvent(new Event("close")); }; }
const kapat = d => { if (!d.open || d.kapaniyor) return; d.kapaniyor = true; const bit = () => { d.kapaniyor = false; d.close(); }; if (sakin) return bit(); const a = d.animate({ opacity: [1, 0] }, { duration: 220, easing: "ease-out", fill: "forwards" }); d.kapanis = a; a.onfinish = () => { bit(); a.cancel(); }; };
for (const d of $$("dialog")) { $(".kapat", d).addEventListener("click", () => kapat(d)); d.addEventListener("cancel", e => { e.preventDefault(); kapat(d); }); d.addEventListener("click", e => { if (e.target === d || e.target.classList.contains("okuma-ic") || e.target.classList.contains("not-alan")) kapat(d); }); }
const ac = d => { if (d.open) { if (d.kapanis) { d.kapanis.onfinish = null; d.kapanis.cancel(); } d.kapaniyor = false; } else d.showModal(); if (!sakin) d.animate({ opacity: [0, 1] }, { duration: 260, easing: "ease-out" }); };

/* ---------- kare dizileri (Blender'dan saydam kareler) ---------- */
const kareler = {};
// bir dizi tek dosyada gelir: kare sayısı, boyları, ardından kareler
const diziYukle = yol => kareler[yol] ??= (async () => {
  const c = await fetch(`medya/mektup/${yol}.bin`); if (!c.ok) throw Error(yol); const b = await c.arrayBuffer(), v = new DataView(b), n = v.getUint32(0, true); let o = 4 + n * 4;
  return Promise.all(Array.from({ length: n }, (_, i) => { const u = v.getUint32(4 + i * 4, true), r = new Image(); r.src = URL.createObjectURL(new Blob([new Uint8Array(b, o, u)], { type: "image/webp" })); o += u; return new Promise((t, h) => { r.onload = () => t(r); r.onerror = h; }); }));
})().catch(e => { delete kareler[yol]; throw e; });
const oynat = async (tuval, yol, n, { hiz = 22, ters = false, iptal = () => false } = {}) => {
  const k = await diziYukle(yol, n), x = tuval.getContext("2d"); tuval.width = k[0].naturalWidth; tuval.height = k[0].naturalHeight;
  const ciz = i => { x.clearRect(0, 0, tuval.width, tuval.height); x.drawImage(k[i], 0, 0); };
  if (sakin) return ciz(ters ? 0 : n - 1); ciz(ters ? n - 1 : 0);
  await new Promise(t => { const t0 = performance.now(), ad = z => { if (iptal()) return t(); const i = sik(Math.floor((z - t0) / 1000 * hiz), 0, n - 1); ciz(ters ? n - 1 - i : i); i < n - 1 ? requestAnimationFrame(ad) : t(); }; requestAnimationFrame(ad); });
};

/* ---------- küçük notlar ve sürpriz zarflar ---------- */
const notD = $("#not"), notT = $("canvas", notD), notK = $(".not-kagit", notD), notA = $(".not-alan", notD); let notSira = 0;
async function notAc(satirlar, { zarf = null, kaynak = null, ses = false } = {}) {
  notT.getAnimations?.().forEach(a => a.cancel()); const ben = ++notSira, iptal = () => ben !== notSira; satirlar = [satirlar].flat();
  notK.classList.remove("acik"); notK.style.cssText = ""; notK.replaceChildren(...satirlar.map(s => el("p", {}, s)), ...[ses && sesNotu()].filter(Boolean), el("p", { className: "imza" }, "Emir"));
  notD.classList.toggle("sesli", ses); notD.classList.toggle("zarfli", zarf != null); notD.classList.toggle("kisa", satirlar.join("").length > 78);
  const yol = zarf != null ? "mini-zarf" + zarf : "kat-not", n = zarf != null ? 20 : 16;
  notT.width = zarf != null ? 420 : 520; notT.height = zarf != null ? 420 : 400; notT.style.opacity = 1;
  if (zarf == null) notK.style.cssText = "left:14%;top:22%;width:72%;height:66%";
  ac(notD); notK.setAttribute("tabindex", "-1");
  const r = kaynak?.getBoundingClientRect();
  if (r && !sakin) { const h = notA.getBoundingClientRect(); notA.animate([{ transform: `translate(${r.left + r.width / 2 - h.left - h.width / 2}px,${r.top + r.height / 2 - h.top - h.height / 2}px) scale(${Math.max(.16, r.width / h.width)}) rotate(-8deg)` }, { transform: "none" }], { duration: 720, easing: YAY }); await bekle(260); }
  try { await oynat(notT, yol, n, { hiz: zarf != null ? 19 : 21, iptal }); } catch {}
  if (iptal()) return; if (zarf != null) { await bekle(120); if (!iptal()) notT.animate?.([{ transform: "none", opacity: 1 }, { transform: "none", opacity: 1, offset: .45 }, { transform: "translateY(46%) scale(.9)", opacity: 0 }], { duration: 1250, easing: "ease-in-out", fill: "forwards" });
    if (!sakin) { const a = notA.getBoundingClientRect(), o = a.width * .6 / notK.offsetWidth, y = a.top + a.height * .165 + notK.offsetHeight * o / 2 - innerHeight / 2; notK.animate([{ opacity: 1, translate: `-50% calc(-50% + ${y}px)`, scale: o, clipPath: "polygon(0 0,100% 0,100% 24%,50% 62%,0 24%)" }, { opacity: 1, translate: `-50% calc(-50% + ${y - a.height * .3}px)`, scale: o, clipPath: "polygon(0 0,100% 0,100% 78%,50% 100%,0 78%)", offset: .45 }, { opacity: 1, translate: "-50% -50%", scale: 1, clipPath: "polygon(0 0,100% 0,100% 100%,50% 100%,0 100%)" }], { duration: 1250, easing: "ease-in-out" }); } } notK.classList.add("acik");
}
notD.addEventListener("close", () => { if (notD.open) return; notSira++; notT.getAnimations?.().forEach(a => a.cancel()); notK.classList.remove("acik"); $(".ses-oynatici", notK)?.birak(); });
const gizliDugme = (no, ad = "Küçük, katlanmış bir not") => el("button", { type: "button", className: "sakli", "aria-label": ad, onclick(e) { e.stopPropagation(); notAc(M.gizliNotlar[no], { kaynak: this }); } }, el("img", { src: "medya/mektup/kat-not/000.webp", alt: "", width: 520, height: 400, loading: "lazy" }), el("span", { "aria-hidden": "true" }, "zehra’m"));
const olanlar = new Set(oku("olay"));
function olay(ad) { const yer = $(`[data-olay="${ad}"]`), no = M.yerler[ad]; if (!yer || !no || yer.childElementCount) return; yer.append(gizliDugme(no)); yer.append(el("span", { className: "el", "aria-hidden": "true", onclick: () => yer.firstChild.click() }, "bunu da aç, bir tanem")); olanlar.add(ad); yazDepo("olay", [...olanlar]); }
const zarfDugme = ad => { const z = M.zarflar[ad]; if (!z) return ""; return el("button", { type: "button", className: "mini", onclick() { notAc(z.yazi, { zarf: z.renk, kaynak: $("i", this), ses: z.ses }); } }, el("i", {}, el("img", { src: `medya/mektup/mini-zarf${z.renk}/000.webp`, alt: "", width: 420, height: 420, loading: "lazy" })), el("b", {}, z.ad)); };
for (const y of $$("[data-zarf]")) y.append(zarfDugme(y.dataset.zarf));

gramofon($("#sesim"));

/* ---------- gül bahçesi ---------- */
const bahD = $("#bahce-film"), bahR = $(".bahce-ruya", bahD), bahY = $(".bahce-yuru", bahD); let bah = null;
$(".bahce-ad", bahD).textContent = M.bahce.ad; bahR.append(...M.bahce.ruya.map(s => el("p", {}, s))); bahY.onclick = () => bah?.dugme();
function bahceAc() { ac(bahD); bah?.yokEt(); const k = $(".bahce-ic", bahD); bah = bahce(k, { sakin, yer(h) { k.classList.toggle("yolda", h !== "ad" && h !== "bekle"); k.classList.toggle("bankta", h === "son"); bahY.textContent = { son: "yeniden izle", bekle: "izle" }[h] || "geç"; } }); bahY.focus({ preventScroll: true }); }
{ const b = $("#bahce"); $("h2", b).textContent = M.bahce.ad; $(".ruya-yazi p", b).textContent = M.bahce.yazi.replace(". ", ".\n"); $(".ruya-resim", b).onclick = $(".ruya-ac", b).onclick = bahceAc; gorunce(b, () => b.classList.add("geldi"), "-28%"); }
bahD.addEventListener("close", () => { if (!bahD.open) { bah?.yokEt(); bah = null; } });

/* ---------- karşılama ---------- */
const adin = $("#adin"), bas = $("#bas"); adin.replaceChildren(el("span", {}, "Zehra’m")); adin.onclick = () => notAc(M.gizliNotlar[M.yerler.ad], { kaynak: adin });
const telefon = Math.min(screen.width, screen.height) < 600;
/* Her çiçeğin altında hazır görüntüsü durur. Canlı çizim ancak ekranda gerçekten göründüğü ölçülünce yerini alır; telefon çizimi bırakırsa görüntü geri gelir. Uzakta kalan çiçek belleği boşaltır. */
function canliCicek(tuval, ayar) {
  const r = Object.assign(new Image(1200, 1500), { alt: "", className: "zambak-resim", decoding: "async", fetchPriority: "high", src: ayar.kok + (telefon ? "acik-k.webp" : "acik.webp") }); tuval.after(r);
  const yerles = () => { const w = tuval.clientWidth, h = tuval.clientHeight, y = ayar.yer(w, h); Object.assign(r.style, { width: y.genis + "px", left: tuval.offsetLeft + y.x - y.genis / 2 + "px", top: tuval.offsetTop + h - y.genis * 1.25 + (y.alt || 0) + "px" }); }; yerles(); addEventListener("resize", yerles); r.addEventListener("load", yerles);
  let z = null, istendi = false, oynadi = false, uyku = false, tur = 0;
  const resimli = e => { if (e) yerles(); r.classList.toggle("var", e); };
  const bak = async (n = 14) => { const t = ++tur; for (let i = 0; i < n && t === tur; i++) { if (!uyku && z?.gorundu()) return resimli(false); await bekle(350); } if (t === tur && istendi) resimli(true); };
  const kur = (async () => { z = await zambak(tuval, { ...ayar, ek: telefon ? "-k" : "", kayip() { if (istendi) resimli(true); setTimeout(() => { if (!uyku) bak(); }, 400); } }); if (istendi && !oynadi) { oynadi = true; z.hazir(); bak(); } return z; })(); kur.catch(h => { console.info("çiçek çizilemedi:", h.message); tuval.style.visibility = "hidden"; if (istendi) resimli(true); });
  new IntersectionObserver(([e]) => { if (!z || !istendi) return; if (!e.isIntersecting && !uyku) { uyku = true; z.uyut(); } else if (e.isIntersecting && uyku) { uyku = false; z.uyandir(); z.hazir(); bak(); } }, { rootMargin: "170%" }).observe(tuval.parentElement);
  return { kur, resim: new Promise(t => { if (r.complete && r.naturalWidth) t(); r.addEventListener("load", t); r.addEventListener("error", t); }), get z() { return uyku ? null : z; }, ac() { istendi = true; if (!z || uyku) return resimli(true); oynadi = true; resimli(false); z.yaz(); const t = ++tur; setTimeout(() => { if (t === tur) bak(4); }, 4200); } };
}
const BUKET = { kok: "medya/buket/", kelBoy: .27, dallar: [[.285, .375, -.10, 1], [.475, .115, .06, 1], [.70, .345, .08, -1], [.50, .575, .02, -1]] };   // karşılamada ve "Sana bir buket"te aynı buket
const basYer = (w, h) => w > h ? { x: w * .772, genis: Math.min(h * .77, w * .49), alt: -h * .012 } : { x: w * .49, genis: Math.min(w * 1.1, (h - 62) * .55), alt: -62 };
const basC = canliCicek($(".zambak", bas), { ...BUKET, ...(innerHeight > innerWidth && { dallar: [BUKET.dallar[0], ...BUKET.dallar.slice(2)] }), sakin, yer: basYer, hucre: innerWidth < 600 ? 3 : 3.5 });
const karsila = () => { basC.ac(); requestAnimationFrame(() => bas.classList.add("yazildi")); $("#menu-ac").hidden = false; };

/* ---------- açılış zarfı ---------- */
const acilis = $("#acilis"); let film = null, acildi = false;
const filmYap = () => { const v = el("video", { muted: true, playsInline: true, preload: "auto", src: `medya/sahne/zarf-${matchMedia("(min-aspect-ratio: 1/1)").matches ? "yatay" : "dik"}.mp4` }); for (const a of ["muted", "playsinline"]) v.setAttribute(a, ""); v.setAttribute("aria-hidden", "true"); return v; };
const hazirla = () => { if (film || sakin) return; film = filmYap(); $("#acilis-poster").after(film); };
const KOK = document.documentElement, gerisi = () => { if (!KOK.classList.contains("basta")) return; KOK.classList.remove("basta"); dispatchEvent(new Event("resize")); };   // açılışta yalnız zarf ve buket iner, öbür bölümler sonra
const bitir = hizli => { if (acildi) return; acildi = true; gerisi(); document.body.classList.remove("kapali"); acilis.classList.add("bitti"); karsila(); try { sessionStorage.setItem("mavie", "1"); } catch {} setTimeout(() => { acilis.hidden = true; film?.pause(); film?.remove(); film = null; }, hizli ? 0 : 1050); };
$("#ac").onclick = () => {
  if (acilis.classList.contains("oynuyor")) return; hazirla(); if (!film) return bitir();
  const vazgec = setTimeout(() => { if (film && film.currentTime < .05) bitir(); }, 4000);
  film.addEventListener("playing", () => acilis.classList.add("oynuyor"), { once: true }); film.addEventListener("ended", () => { clearTimeout(vazgec); bitir(); }, { once: true }); film.addEventListener("error", () => bitir(), { once: true });
  film.play().catch(() => bitir());
};
$("#gec").onclick = () => bitir();
$("#bastan").onclick = () => { acildi = false; acilis.hidden = false; acilis.classList.remove("bitti", "oynuyor"); document.body.classList.add("kapali"); bas.classList.remove("yazildi"); scrollTo({ top: 0, behavior: "instant" }); hazirla(); $("#ac").focus({ preventScroll: true }); };

/* ---------- hikâye: kaydırdıkça derinlikten gelen çerçeveler ---------- */
const derin = $(".derin"), anlar = [];
{ const k = el("div", { className: "an kapak" }, el("div", { className: "an-yazi" }, el("h2", {}, "Bizim hikâyemiz"), el("p", { className: "el" }, "bir tanem, hatırlıyor musun"))); derin.append(k); anlar.push({ k, yazi: k.firstChild });
  M.hikaye.forEach((h, i) => { const f = F[h.foto]; if (!f) return;
    const foto = el("div", { className: "an-foto cerceve " + h.cerceve, style: `--oran:${f.en / f.boy}` }, el("button", { type: "button", "aria-label": "Fotoğrafı büyüt", onclick() { eserAc("f" + f.id, this); } }, resim(f, "(max-aspect-ratio:1/1) 74vw, 44vw")), h.gizli && gizliDugme(h.gizli));
    const yazi = el("div", { className: "an-yazi" }, el("h2", {}, h.ad), el("p", {}, h.yazi), h.zarf && zarfDugme(h.zarf));
    const a = el("div", { className: `an ${i % 2 ? "sag" : "sol"}${f.en > f.boy ? " genis" : ""}${h.zarf ? " zarfli-an" : ""}` }, foto, yazi); derin.append(a); anlar.push({ k: a, foto, yazi, yon: i % 2 ? 1 : -1 }); });
  $("#hikaye").style.setProperty("--n", anlar.length + .6);
}
// dik ekranda fotoğraf, yazının üstünde kalan yere göre boylanır; başlık hiç çerçevenin altında kalmaz
const anYer = () => { const dik = dikMi(); for (const { foto, yazi } of anlar) { if (!foto) continue; foto.style.removeProperty("--w"); foto.style.removeProperty("top"); if (!dik) continue; const r = $("button img", foto), w = r.offsetWidth; if (!w) continue;
  const oran = +foto.style.getPropertyValue("--oran"), c = foto.offsetHeight - w / oran, yerB = yazi.offsetTop - 22 - 16; foto.style.setProperty("--w", Math.min(innerWidth * .7, Math.max(90, (yerB - c) * oran)).toFixed(1) + "px"); foto.style.top = 16 + Math.min(yerB, innerHeight * .62) / 2 + Math.max(0, yerB - innerHeight * .62) * .45 + "px"; } };
addEventListener("resize", anYer); document.fonts?.ready.then(anYer);
const hikayeCiz = p => { const u = p * (anlar.length - 1), dik = dikMi();
  anlar.forEach(({ k, foto, yazi, yon }, i) => { let d = u - i; const yakin = Math.abs(d) < .24 ? 0 : d - Math.sign(d) * .24; d = yakin / .76;                 // her anıda kısa bir durak
    const gor = d > -2.1 && d < .95; k.style.visibility = gor ? "visible" : "hidden"; k.classList.toggle("aktif", Math.abs(d) < .35); if (acildi && d > -3.2 && d < 1.5) for (const r of k.getElementsByTagName("img")) if (r.loading === "lazy") r.loading = "eager"; if (!gor) return;
    if (foto) { const c = d > 0 ? d ** 1.35 : 0, z = d < 0 ? d * 1250 : c * 260, x = d < 0 ? yon * d * (dik ? 5 : 13) : yon * c * (dik ? 150 : 125); foto.style.transform = `translate3d(${x.toFixed(2)}vw,calc(${(d < 0 ? d * -3 : d * 5).toFixed(2)} * var(--bh)),${z.toFixed(1)}px) rotateY(${(yon * sik(-d, -1, 1) * (d > 0 ? 26 : 15)).toFixed(2)}deg) rotateZ(${(yon * .9).toFixed(1)}deg)`; foto.style.opacity = (d < 0 ? sik((d + .60) * 2.9, 0, 1) : 1).toFixed(3); foto.style.zIndex = 50 - i; }
    yazi.style.transform = `translate3d(0,calc(${(-d * 16).toFixed(2)} * var(--bh)),0)`; yazi.style.opacity = sik(1.15 - Math.abs(d) * 4.4).toFixed(3); }); };

/* ---------- eser penceresi: çerçevede gerçek boy, arkası çevrilebilir ---------- */
const eserD = $("#eser"), eserA = $(".eser-alan"), eserS = $(":scope > .el", eserD), cevirB = $(".cevir", eserD); let eserBitti = () => {};
const CER = { f01: "ceviz", f02: "ceviz", f03: "sampanya", f07: "fildisi", f09: "sampanya", f11: "ceviz", f13: "fildisi", f16: "ceviz", f17: "fildisi" };
function eserAc(id, kaynak, dikdortgen) {
  const filmMi = id[0] === "v", o = filmMi ? V[id.slice(1)] : F[id.slice(1)]; if (!o) return; const r = dikdortgen || kaynak?.getBoundingClientRect();
  const ic = filmMi ? el("video", { src: `medya/film/${o.id}.mp4`, poster: `medya/poster/${o.id}.webp`, controls: true, playsInline: true, preload: "metadata", width: o.en, height: o.boy, style: `aspect-ratio:${o.en}/${o.boy}` }) : resim(o, "90vw", { loading: "eager" });
  const kart = el("div", { className: "eser-kart " + (CER[id] || "ceviz"), style: `--oran:${o.en / o.boy}` }, el("div", { className: "cerceve " + (CER[id] || "ceviz") }, ic));
  eserA.replaceChildren(kart); eserS.textContent = o.not || o.ad || ""; cevirB.hidden = !o.arka; $(".kapat", eserD).textContent = kaynak ? "geri dön" : "odaya dön";
  if (o.arka) { kart.append(el("div", { className: "arka", "aria-hidden": "true" }, el("p", { className: "el" }, M.gizliNotlar[o.arka]), el("p", { className: "el imza" }, "Emir"))); let t = 0; cevirB.textContent = "arkasını çevir"; cevirB.onclick = () => { const a = t; t += 180; kart.animate([{ transform: `rotateY(${a}deg)` }, { transform: `rotateY(${t}deg)` }], { duration: sakin ? 1 : 900, easing: "cubic-bezier(.5,.05,.2,1)", fill: "forwards" }); const arkada = t % 360 === 180; $(".arka", kart).setAttribute("aria-hidden", !arkada); cevirB.textContent = arkada ? "önünü çevir" : "arkasını çevir"; }; }
  if (filmMi) { ic.addEventListener("error", () => { eserS.textContent = "Bu film şu an açılamadı, birazdan bir daha dene bir tanem."; }); ic.addEventListener("ended", () => { const no = o.bitince; if (no && !document.fullscreenElement && !ic.webkitDisplayingFullscreen) notAc(M.gizliNotlar[no], { kaynak: ic }); }); ic.play().catch(() => {}); }
  ac(eserD);
  if (r && !sakin) { const h = (filmMi ? ic : $("img", kart)).getBoundingClientRect(); if (h.width) kart.animate([{ transform: `translate(${r.left + r.width / 2 - h.left - h.width / 2}px,${r.top + r.height / 2 - h.top - h.height / 2}px) scale(${r.width / h.width})` }, { transform: "none" }], { duration: 620, easing: YAY }); }
}
eserD.addEventListener("close", () => { if (eserD.open) return; const v = $("video", eserA); if (v) { v.pause(); v.removeAttribute("src"); v.load(); } eserA.replaceChildren(); eserBitti(); });

/* ---------- 3B oda ---------- */
const takas = { f05: "f12", f12: "f05" }; const oda = $("#oda"), odaKap = $(".oda-kap"), eserler = [...M.fotolar.map(f => ({ id: "f" + f.id, tur: "foto", src: `foto/${f.id}-960.webp`, en: f.en, boy: f.boy })), ...M.filmler.map(f => ({ id: "v" + f.id, tur: "film", src: `poster/${f.id}.webp`, en: f.en, boy: f.boy }))];
let galeri = null; oda.style.height = `calc(${(dikMi() ? 16 : 9) * 72} * var(--bh))`;
$(".oda-liste").append(...eserler.map((e, i) => { const o = e.tur === "foto" ? F[e.id.slice(1)] : V[e.id.slice(1)]; return el("li", {}, el("button", { type: "button", className: "cerceve " + ["ceviz", "fildisi", "sampanya"][i % 3], style: `--oran:${e.en / e.boy}`, "aria-label": e.tur === "foto" ? `Fotoğraf ${i + 1}. ${o.not}` : `Film ${i + 1 - M.fotolar.length}`, onclick() { eserAc(e.id, oda.classList.contains("sade-oda") ? this : null, { left: innerWidth / 2 - 60, top: innerHeight / 2 - 60, width: 120, height: 120 }); } }, oda.classList.contains("sade-oda") || true ? el("img", { "data-src": "medya/" + e.src, alt: "", width: e.en, height: e.boy, loading: "lazy" }) : null)); }));
odaKap.addEventListener("webglcontextlost", () => setTimeout(() => { const t = $("canvas", odaKap), g = t?.getContext("webgl2"); if (g?.isContextLost() && !oda.classList.contains("sade-oda")) { galeri?.yokEt(); galeri = null; odaKap.parentElement.classList.remove("hazir"); sadeOda(); } }, 1500), true);
const sadeOda = () => { oda.classList.add("sade-oda"); oda.style.height = "auto"; for (const r of $$(".oda-liste img")) r.src = r.dataset.src; $(".oda-bekle").textContent = ""; };
gorunce(oda, async () => {
  const b = $(".oda-bekle"); try { b.textContent = "oda hazırlanıyor"; const { kur } = await import("./galeri3b.js?v=5");
    galeri = await kur(odaKap, { eserler: eserler.map(e => ({ ...e, ...(takas[e.id] ? { src: eserler.find(x => x.id === takas[e.id]).src } : e.tur === "film" ? { src: e.src.replace(".webp", "-oda.webp") } : {}) })), kok: "medya/", sakin, yukleme: p => { b.textContent = p < 1 ? "mumlar yanıyor" : ""; }, ac: (id, r) => { eserBitti = () => { eserBitti = () => {}; galeri.devam(); }; eserAc(takas[id] || id, null, r); } });
    b.textContent = ""; oda.style.height = `calc(${galeri.durakSayisi * 72} * var(--bh))`; $(".oda-kap").parentElement.classList.add("hazir"); kaydir();
  } catch (h) { console.info("3B oda yerine sade duvar:", h.message); sadeOda(); }
}, "120%");

/* ---------- mektuplar ---------- */
const MASA = { yatay: [[5.3, 40, 25.05, 63.77, -2.5], [28.5, 57.24, 49.47, 81.64, 3], [54.09, 45.23, 74.7, 68.54, -2.2], [77.22, 61.36, 97.6, 86.9, 3]], dik: [[6.17, 21.73, 48.27, 35.6, -2.5], [51.5, 36.59, 94.14, 50.8, 3], [4.06, 55.53, 47.94, 70.6, -2.2], [51.49, 72.23, 97.23, 88.63, 3]] };
const zarfAlan = $(".zarf-alan"), okuma = $("#okuma"), okunan = new Set(oku("okunan")), masaYer = () => { const y = MASA[matchMedia("(max-aspect-ratio: 4/5)").matches ? "dik" : "yatay"]; [...zarfAlan.children].forEach((b, i) => { const [a, u, s, t] = y[i]; const P = 1.2, w = s - a, h = t - u; b.style.cssText = `left:${a}%;top:${u}%;width:${w}%;height:${h}%`; const o = $(".bos", b), A = a - w * .1, U = u - h * .1 + h * .03, W = w * P, H = h * 1.34; o.style.cssText = `left:-10%;top:-7%;width:120%;height:134%;background-size:${1e4 / W}% ${1e4 / H}%;background-position:${A / (100 - W) * 100}% ${U / (100 - H) * 100}%`; }); };
zarfAlan.append(...M.mektuplar.map((m, i) => el("button", { type: "button", className: "z-" + m.id, "aria-label": m.ad + " mektubunu aç", onclick() { mektupAc(m, i, this); } }, el("i", { className: "bos" }), el("b", {}, m.ad)))); masaYer(); addEventListener("resize", masaYer);
let mesgul = false;
async function mektupAc(m, i, dugme) {
  if (mesgul) return; mesgul = true; const t = el("canvas", { className: "ucan", "aria-hidden": "true" });
  try {
    if (!sakin) {
      const yol = "zarf-" + m.id, yukle = diziYukle(yol, 36); dugme.style.transform = "scale(1.03)"; await yukle; dugme.style.transform = "";
      const r = dugme.getBoundingClientRect(), s0 = r.width * .97 / .70, b = Math.min(innerWidth * 1.15, innerHeight * .98, 900), don = MASA[dikMi() ? "dik" : "yatay"][i][4];
      t.style.width = t.style.height = b + "px"; document.body.append(t); const orta = `translate(${(innerWidth - b) / 2}px,${(innerHeight - b) / 2 - b * .02}px)`, k = s0 / b;
      const perde = el("div", { className: "ucan", style: "inset:0;background:#170a08" }); t.before(perde); perde.animate({ opacity: [0, .72] }, { duration: 700, fill: "both" });
      t.animate([{ transform: `translate(${r.left + r.width / 2 - s0 / 2}px,${r.top + r.height / 2 - s0 * .56}px) rotate(${don}deg) scale(${k})` }, { transform: orta }], { duration: 900, easing: "cubic-bezier(.3,.7,.2,1)", fill: "both" });
      setTimeout(() => { t.perde = perde; }, 0); const oy = (async () => { const x = t.getContext("2d"), ks = await yukle; t.width = t.height = 900; x.drawImage(ks[0], 0, 0); dugme.classList.add('kalkti'); await bekle(560); await oynat(t, yol, 36, { hiz: 20 }); })(); await oy; await bekle(160);
      okumaKur(m); ac(okuma); const kg = $(".kagit", okuma), h = kg.getBoundingClientRect(), q = { l: (innerWidth - b) / 2 + b * .222, u: (innerHeight - b) / 2 + b * .136, w: b * .556 };
      kg.animate([{ transform: `translate(${q.l + q.w / 2 - h.left - h.width / 2}px,${q.u - h.top}px) scale(${q.w / h.width})`, transformOrigin: "50% 0", opacity: .9 }, { transform: "none", transformOrigin: "50% 0", opacity: 1 }], { duration: 820, easing: YAY });
      $$(".notlar button", okuma).forEach((n, j) => n.animate([{ transform: `translate(${-120 - j * 12}px,60px) rotate(-20deg)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 760, delay: 260 + j * 70, easing: YAY, fill: "backwards" }));
      perde.remove(); delete kareler[yol];
    } else { okumaKur(m); ac(okuma); }
  } catch { if (!okuma.open) { okumaKur(m); ac(okuma); } } finally { t.perde?.remove(); t.remove(); mesgul = false; dugme.classList.remove('kalkti'); }
  okuma.scrollTop = 0; okunan.add(m.id); yazDepo("okunan", [...okunan]);
}
const okumaKur = m => {
  $(".okuma-ic").replaceChildren(
    el("article", { className: "kagit", tabIndex: -1 }, el("h2", {}, m.baslik), ...m.yazi.map(p => el("p", {}, p)), el("p", { className: "el imza" }, "Emir")),
    el("div", { className: "notlar" }, el("p", { className: "el" }, "zarfın içinden bunlar da çıktı"), el("div", {}, m.notlar.map((n, j) => el("button", { type: "button", "aria-label": `${j + 1}. katlanmış not`, className: ["", "gul", "samp"][j % 3], onclick() { this.classList.add("okundu"); notAc(n, { kaynak: this }); } }, el("img", { src: "medya/mektup/kat-not/000.webp", alt: "", width: 520, height: 400 }), el("span", { "aria-hidden": "true" }, ["zehra’m", "güzelim", "bir tanem"][j % 3])))))); };
okuma.addEventListener("close", () => { if (M.mektuplar.every(m => okunan.has(m.id))) olay("dortMektup"); });

/* ---------- harita ---------- */
const HAR = {"yatay":{"boy":[2000,1086],"g":15.7,"iplik":[[44.1,34.3],[45.0,35.4],[45.9,36.6],[46.8,37.7],[47.7,38.9],[48.7,40.1],[49.6,41.2],[50.5,42.3],[51.5,43.3],[52.5,44.4],[53.5,45.4],[54.4,46.3],[55.4,47.2],[56.5,48.1],[57.5,49.0],[58.5,49.7],[59.5,50.5],[60.5,51.2],[61.7,52.1],[62.7,52.8],[63.7,53.5],[64.7,54.2],[65.9,55.0],[66.9,55.8],[67.9,56.5],[69.0,57.2],[70.1,57.9],[71.2,58.6],[72.3,59.2],[73.3,59.8],[74.4,60.4],[75.6,60.9],[76.8,61.4],[77.9,61.8],[79.1,62.2],[80.3,62.6],[81.5,63.0],[82.7,63.3],[83.9,63.6],[85.2,64.0]],"creil":[44.5,37.5],"istanbul":[86.017,61.014]},"dik":{"boy":[1080,1900],"g":26.3,"iplik":[[20.5,30.6],[21.6,31.6],[22.7,32.6],[23.8,33.6],[25.0,34.6],[26.2,35.7],[27.4,36.7],[28.6,37.7],[29.8,38.7],[31.2,39.7],[32.5,40.6],[33.9,41.5],[35.2,42.4],[36.8,43.4],[38.2,44.2],[39.7,45.1],[41.2,45.9],[42.7,46.8],[44.3,47.7],[45.8,48.5],[47.3,49.4],[48.8,50.2],[50.4,51.1],[51.9,51.9],[53.4,52.8],[54.9,53.6],[56.6,54.5],[58.1,55.4],[59.7,56.2],[61.3,57.0],[62.9,57.8],[64.8,58.6],[66.5,59.4],[68.3,60.1],[70.2,60.8],[72.2,61.6],[74.1,62.3],[76.1,63.0],[78.0,63.7],[80.2,64.5]],"creil":[21.5,32.5],"istanbul":[81.033,63.329]}}; const harita = $(".harita"); let iplik = null, sonKip = "";
const haritaKur = () => { const k = matchMedia("(max-aspect-ratio: 4/5)").matches ? "dik" : "yatay"; if (k === sonKip) return; sonKip = k; const d = HAR[k], [W, H] = d.boy, yol = "M" + d.iplik.map(([x, y]) => `${(x * W / 100).toFixed(0)} ${(y * H / 100).toFixed(0)}`).join("L");
  harita.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><mask id="ipm" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><path d="${yol}" pathLength="1" fill="none" stroke="#fff" stroke-width="${(d.g * W / 100).toFixed(0)}" stroke-dasharray="0 2"/></mask></defs><image href="medya/harita/harita-${k}.webp" width="${W}" height="${H}"/><image href="medya/harita/harita-${k}-iplik.webp" width="${W}" height="${H}" mask="url(#ipm)"/></svg>`;
  iplik = $("path", harita); const yaz = (ad, c, [x, y], is) => el("button", { type: "button", className: c, style: `left:${x}%;top:${y}%`, onclick: is }, ad);
  harita.append(yaz("Creil", "creil", d.creil, function () { notAc(M.gizliNotlar[M.yerler.creil], { kaynak: this }); }), yaz("İstanbul", "istanbul", d.istanbul, () => $("#iki-sehir .mini")?.focus())); haritaCiz(); };
const haritaCiz = () => { if (!iplik) return; const r = harita.getBoundingClientRect(), p = sakin ? 1 : yum((innerHeight * .78 - r.top) / (r.height * .72)); iplik.setAttribute("stroke-dasharray", p >= .995 ? "1.3 1" : `${p.toFixed(3)} 2`); };
gorunce(harita, haritaKur, "80%"); addEventListener("resize", () => { if (sonKip) haritaKur(); });

/* ---------- çiçek ---------- */
const cicek = $("#cicek"), cT = $(".zambak", cicek), kod = $("#zambak-kod code"), KOD = 'zambak.aç("bir tanem")'; let cC = null, aci = 0;
kod.textContent = sakin ? KOD : "";
const kodYaz = async () => { cC.ac(); setTimeout(() => cC.z?.turYukle(), 5200); if (!sakin) for (let i = 1; i <= KOD.length; i++) { kod.textContent = KOD.slice(0, i); await bekle(58); } };
gorunce(cicek, () => { cC = canliCicek(cT, { ...BUKET, sakin, don: true, hucre: innerWidth < 600 ? 3 : 3.5, tamTur: () => olay("zambakTur"), yer: (w, h) => w > h ? { x: w * .32, genis: Math.min(h * .77, w * .58), alt: -10 } : { x: w * .5, genis: Math.min(w * 1.02, h * .8), alt: 4 } }); gorunce(cT, kodYaz, "-14%"); }, "60%");
$("#zambak-kod").onclick = () => { cC?.ac(); };
cT.addEventListener("keydown", e => { const d = { ArrowLeft: 12, ArrowRight: -12 }[e.key]; if (!d) return; e.preventDefault(); cC?.z?.cevir(d); aci = (aci + d + 360) % 360; cT.setAttribute("aria-valuenow", aci); });

/* ---------- gelecek, hayal, kedi ---------- */
{ const f = F[M.yuzuk.foto], k = $(".gelecek-foto"); k.append(el("figure", { className: "cerceve sampanya" }, el("button", { type: "button", "aria-label": "Fotoğrafı büyüt", onclick() { eserAc("f" + f.id, this); } }, resim(f, "(max-aspect-ratio:1/1) 88vw, 42vw")))); const p = $$(".gelecek-yazi > p"); p[0].textContent = M.yuzuk.ad; p[1].textContent = M.yuzuk.yazi;
  const h = $$("#hayal > p"); h[0].textContent = M.hayal[0]; h[1].textContent = M.hayal[1]; }
$("#kedi").onclick = () => { $("#kedi-soz").textContent = M.kedi; };

/* ---------- kalp ---------- */
const alan = $(".kalp-alan"), kalpY = $(".kalp-sahne p"), kalp = $("#kalp"), taslar = []; kalpY.textContent = M.kalp;
{ const yer = [[1, 2, 4, 5], [0, 1, 2, 3, 4, 5, 6], [0, 1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5], [2, 3, 4], [3]].flatMap((s, y) => s.map(x => [x, y])), N = M.fotolar.length;
  const f = M.fotolar.map((x, s) => ({ s, id: "f" + x.id, ad: x.not || "Fotoğraf" })), v = M.filmler.map((x, i) => ({ s: N + i, id: "v" + x.id, ad: "Film" })), ks = []; f.push(...f.splice(3, 1)); while (f.length || v.length) { ks.push(...f.splice(0, 2), ...v.splice(0, 1)); }
  const orta = yer.findIndex(([x, y]) => x === 3 && y === 2); ks.splice(orta, 0, { s: N + M.filmler.length, not: true, ad: "Kalbin ortasındaki beyaz zambak" }); for (let i = 1; ks.length < yer.length; i++) ks.push({ s: N + M.filmler.length + i, ad: "Beyaz zambak" });
  let t = 7; const r = () => (t = t * 16807 % 2147483647) / 2147483647;
  yer.forEach(([x, y], i) => { const k = ks[i]; if (!k) return; const b = el("button", { type: "button", "aria-label": k.ad, style: `left:${x / 7 * 100}%;top:${y / 6 * 100}%`, onclick() { k.id ? eserAc(k.id, this) : notAc(M.gizliNotlar[M.yerler.kalp], { kaynak: this }); } }, el("i", { style: `background-position:${k.s % 6 * 20}% ${Math.floor(k.s / 6) * 25}%` }));
    const a = Math.atan2(y - 2.4, x - 3) + (r() - .5) * .9, u = .75 + r() * .7; taslar.push({ b, dx: Math.cos(a) * u, dy: Math.sin(a) * u, d: (r() - .5) * 46, son: (r() - .5) * 3.2, g: r() * .28 }); alan.append(b); }); }
const kalpCiz = () => { const k = kalp.getBoundingClientRect(), h = innerHeight; if (k.top > h || k.bottom < 0) return; const p = sakin ? 1 : (h * .35 - k.top) / (k.height - h * .95), W = innerWidth * .4, H = h * .4; kalpY.style.opacity = sik((p - .72) / .2).toFixed(2);
  for (const { b, dx, dy, d, son, g } of taslar) { const q = 1 - (1 - sik((p - g) / .62)) ** 3, t = 1 - q; b.style.transform = `translate3d(${(dx * W * t).toFixed(1)}px,${(dy * H * t).toFixed(1)}px,0) rotate(${(d * t + son).toFixed(2)}deg) scale(${(1 + t * .9).toFixed(3)})`; b.style.opacity = sik(q * 2.2 + .15).toFixed(2); } };

/* ---------- son zarf ---------- */
const sonS = $(".son-sahne"), sonM = $("#son-mektup"); sonM.append(...[Object.assign(new Image(755, 1006), { loading: "lazy", src: "medya/sahne/son-zambak.webp", alt: "", className: "son-zambak", loading: "lazy" }), el("p", { className: "cumle" }, M.son.cumle), el("p", { className: "kapanis" }, M.son.kapanis), el("p", { className: "imza" }, M.son.imza)]);
$("#son-ac").onclick = () => { if (sonS.classList.contains("son-oynuyor")) return; const goster = () => { sonM.hidden = false; sonM.focus({ preventScroll: true }); v?.remove(); }; let v = null; if (sakin) return goster(); sonS.scrollIntoView({ behavior: "smooth" }); v = filmYap(); $("picture", sonS).after(v); const vaz = setTimeout(goster, 7000); v.onplaying = () => sonS.classList.add("son-oynuyor"); v.onended = () => { clearTimeout(vaz); goster(); }; v.onerror = goster; v.play().catch(goster); };

/* ---------- yıldız mektubu ---------- */
const ymD = $("#yildiz-mektubu"), ymK = $(".ym-kagit"), ymA = $("#yildiz-ac");
if (M.yildiz) {
  ymK.append(Object.assign(new Image(436, 476), { loading: "lazy", src: "medya/sahne/yildiz.webp", alt: "" }), el("p", { className: "hitap" }, M.yildiz.hitap), ...M.yildiz.yazi.map(x => el("p", {}, x)), el("p", { className: "imza" }, M.yildiz.imza));
  ymA.onclick = () => { const r = $("img", ymA).getBoundingClientRect(); ac(ymD); ymK.focus({ preventScroll: true }); ymD.scrollTop = 0; requestAnimationFrame(() => { ymD.scrollTop = 0; }); if (sakin) return;
    const y = $("img", ymK), h = y.getBoundingClientRect();                                                    // yıldız yerinden kalkar, kâğıdın başına konar; kâğıt altından açılır
    y.animate([{ transform: `translate(${r.left + r.width / 2 - h.left - h.width / 2}px,${r.top + r.height / 2 - h.top - h.height / 2}px) scale(${r.width / h.width})` }, { transform: "none" }], { duration: 900, easing: YAY });
    ymK.animate([{ clipPath: "inset(-60px -60px 100% -60px)", transform: "translateY(26px)" }, { clipPath: `inset(-60px -60px ${Math.max(0, ymK.offsetHeight - innerHeight)}px -60px)`, transform: "none" }], { duration: 1100, delay: 260, easing: YAY, fill: "backwards" }); };
} else ymA.remove();

/* ---------- içindekiler ---------- */
const menu = $("#menu"), kutu = $(".menu-kutu"), menuB = $("#menu-ac"), bolumler = $$("main > section[data-ad]");
$("nav", menu).append(...bolumler.map(b => el("a", { href: "#" + b.id, onclick(e) { e.preventDefault(); menuKapat(() => { b.scrollIntoView({ behavior: "instant" }); history.replaceState(null, "", "#" + b.id); }); } }, el("img", { src: `medya/menu/${b.id}.webp`, alt: "", width: 320, height: 200, loading: "lazy" }), el("span", {}, b.dataset.ad))));
$("nav", menu).append(el("a", { href: $(".galeri-kapi").href, target: window.top !== window ? "_blank" : "" }, el("img", { src: "medya/menu/galeri.webp", alt: "", width: 320, height: 200, loading: "lazy" }), el("span", {}, "Çiçek galerisi")));
let simdi = null; const menuAc = () => { for (const a of $$("nav a", menu)) a.toggleAttribute("aria-current", a.hash === "#" + simdi?.id); menu.showModal(); if (!sakin) { menu.animate({ opacity: [0, 1] }, { duration: 200 }); kutu.animate({ transform: ["translateY(100%)", "none"] }, { duration: 620, easing: YAY }); } };
const menuKapat = (sonra = () => {}) => { const y = new DOMMatrix(getComputedStyle(kutu).transform).m42; if (sakin) { menu.close(); return sonra(); } const a = kutu.animate({ transform: [`translateY(${y}px)`, "translateY(104%)"] }, { duration: 260, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" }); a.onfinish = () => { kutu.style.transform = ""; menu.close(); a.cancel(); sonra(); }; };
menuB.onclick = menuAc;
{ $(".kapat", menu).addEventListener("click", e => { e.stopImmediatePropagation(); menuKapat(); }, true);                                                   // sayfayı aşağı çekerek de kapanır
  let y0 = 0, t0 = 0, tut = false; kutu.addEventListener("pointerdown", e => { if (kutu.scrollTop > 0 || e.clientY - kutu.getBoundingClientRect().top > 70) return; tut = true; y0 = e.clientY; t0 = e.timeStamp; kutu.setPointerCapture(e.pointerId); });
  kutu.addEventListener("pointermove", e => { if (tut) { const d = e.clientY - y0; kutu.style.transform = `translateY(${d > 0 ? d : d * .18}px)`; } });
  const b = e => { if (!tut) return; tut = false; const d = e.clientY - y0, v = d / Math.max(1, e.timeStamp - t0); if (d > 130 || v > .6) menuKapat(); else { const a = kutu.style.transform; kutu.style.transform = ""; kutu.animate({ transform: [a || "none", "none"] }, { duration: 480, easing: YAY }); } }; kutu.addEventListener("pointerup", b); kutu.addEventListener("pointercancel", b); }

/* ---------- kaydırma ---------- */
let sonY = 0, istek = false; const yildizS = $("#yildiz"); const hik = $("#hikaye");
function kaydir() {
  istek = false; const h = innerHeight, oran = s => { const r = s.getBoundingClientRect(); return sik(-r.top / Math.max(1, r.height - h)); };
  if (!sakin) { const r = hik.getBoundingClientRect(); if (r.top < h && r.bottom > 0) hikayeCiz(sik(oran(hik) * 1.02)); }
  const o = oda.getBoundingClientRect(); if (o.top < h * 1.2 && o.bottom > -h * .2 && galeri) { galeri.ilerleme(oran(oda)); $(".oda-baslik").style.opacity = sik(1 - (-o.top / h - .12) * 2.4).toFixed(2); }
  haritaCiz(); kalpCiz();
  simdi = bolumler.filter(b => b.getBoundingClientRect().top < h * .5).pop() || bolumler[0]; $("span", menuB).textContent = simdi.id === "bas" ? "içindekiler" : simdi.dataset.ad;
  const y = scrollY; if (Math.abs(y - sonY) > 6) { menuB.classList.toggle("gizle", (y > sonY && y > h * .6 && simdi.id !== "oda") || yildizS.getBoundingClientRect().top < h * .6); sonY = y; }
}
const iste = () => { if (!istek) { istek = true; requestAnimationFrame(kaydir); } };
addEventListener("scroll", iste, { passive: true }); addEventListener("resize", iste);
for (const o of olanlar) olay(o);

let gorulmus = false; try { gorulmus = sessionStorage.getItem("mavie") === "1"; } catch {}
if (gorulmus || (location.hash && $(location.hash.replace(/[^#\w-]/g, "") || "#yok"))) bitir(true); else { const b = bekle(2500); Promise.race([b, basC.resim]).then(() => { if (acildi) return; hazirla(); if (film) film.addEventListener("canplaythrough", gerisi, { once: true }); setTimeout(gerisi, 9000); }); }
anYer(); kaydir(); window.mavieHazir = true;
// çiçek galerisinden dönünce kaldığı yere gelir
addEventListener("pagehide", () => { try { const b = simdi || bolumler[0]; sessionStorage.setItem("mavie-yer", JSON.stringify([b.id, Math.round(-b.getBoundingClientRect().top)])); } catch {} });
{ let git = null; try { const [id, d] = JSON.parse(sessionStorage.getItem("mavie-yer")) || []; if (gorulmus && performance.getEntriesByType("navigation")[0]?.type === "back_forward" && id) { const b = document.getElementById(id); git = () => scrollTo({ top: b.getBoundingClientRect().top + scrollY + d, behavior: "instant" }); } } catch {}
  if (!git && location.hash === "#galeri-kapi") git = () => scrollTo({ top: $("#galeri-kapi").getBoundingClientRect().top + scrollY - 30, behavior: "instant" });
  if (git) { history.scrollRestoration = "manual"; git(); addEventListener("load", () => { git(); setTimeout(git, 250); setTimeout(() => { history.scrollRestoration = "auto"; }, 800); }); } }

if (window.top !== window) $(".galeri-kapi").target = "_blank";                       // çerçeve içinde açıldıysa galeri yeni sekmede açılsın
