import { DAYS, WEEKS, TOTAL_WEEKS, FINAL_BADGE, FINAL_BADGE_AUDIO, INFO, INFO_INTRO, COPYRIGHT, dayVideos, weekBadgeImg, signAudio, badgeAudio } from "./data.js";

const IMG = {
  logo: "assets/img/ana_sayfa/logo.png",
  meb: "assets/img/ana_sayfa/meb.png",
  findik: "assets/img/karakterler/findik.jpg",
  mapIcon: "assets/img/harita/harita_icon.png",
};

/* ---------- Kayıt (cihazda kalır) ---------- */
const KEY = "degerKasifleri.v2";
const blank = () => ({ done: {}, observe: {}, last: 1, week: 1 });
function load() {
  try { return Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); }
  catch { return blank(); }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* gizli sekme vb. */ }
}
let state = load();

/* ---------- Yardımcılar ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const dayOf = (n) => DAYS.find((d) => d.day === n);
const weekOf = (n) => WEEKS.find((w) => w.id === n);
const weekDays = (w) => DAYS.filter((d) => d.week === w);
const doneCount = () => DAYS.filter((d) => state.done[d.day]).length;
const nextDay = () => DAYS.find((d) => !state.done[d.day]) || DAYS[DAYS.length - 1];
const weekLabel = (w) => `${w.id}. Hafta • ${w.value}`;
const weekDone = (w) => weekDays(w).length > 0 && weekDays(w).every((d) => state.done[d.day]);
const allDone = () => DAYS.every((d) => state.done[d.day]);
// Seçili hafta bitmişse uygulama sıradaki haftayla açılır.
if (weekDone(state.week) && !allDone()) state.week = nextDay().week;

/* ---------- Klasördeki videoları ve rozetleri bul ---------- */
// Dosya klasöre eklendiğinde uygulama onu kendiliğinden görür; kod değişikliği gerekmez.
const MEDIA_CACHE = "dk-media-2";
const avail = {};
const has = (url) => !!avail[url];
const isReady = (d) => { const v = dayVideos(d); return has(v.story) && has(v.closing); };

async function exists(url) {
  try {
    const r = await fetch(url, { method: "HEAD", cache: "no-store" });
    return r.ok ? r : false;
  } catch {
    try { return !!(await caches.match(url, { ignoreSearch: true })); } catch { return false; }
  }
}

async function scanMedia() {
  const urls = [];
  DAYS.forEach((d) => { const v = dayVideos(d); urls.push(v.story, v.closing, signAudio(d)); });
  for (let n = 1; n <= TOTAL_WEEKS; n++) { const b = weekBadgeImg(n); urls.push(b.img, b.imgOff, badgeAudio(n)); }
  urls.push(FINAL_BADGE.img, FINAL_BADGE.imgOff, FINAL_BADGE_AUDIO);
  const found = await Promise.all(urls.map(async (u) => [u, await exists(u)]));
  found.forEach(([u, r]) => { avail[u] = !!r; });
  if (!$("#app").hidden && !flow) route();
  // Videoları çevrim dışı izlemek için cihaza kaydet (değişen video yeniden indirilir).
  if (!("caches" in window)) return;
  try {
    const c = await caches.open(MEDIA_CACHE);
    for (const [u, r] of found) {
      if (!(r instanceof Response) || !/\.(mp4|mp3)$/.test(u)) continue;
      const hit = await c.match(u);
      const len = r.headers.get("content-length");
      if (!hit || (len && hit.headers.get("content-length") !== len)) await c.add(new Request(u, { cache: "reload" })).catch(() => {});
    }
  } catch { /* depolama kapalı olabilir */ }
}
const tone = (w) => (w === 1 ? "love" : "respect");

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (t.hidden = true), 2600);
}

function weekSelect(id) {
  return `
    <label class="wsel">
      <span class="sr">Haftayı seçelim</span>
      <select id="${id}" data-act="week">
        ${WEEKS.map((w) => `<option value="${w.id}" ${state.week === w.id ? "selected" : ""}>${esc(weekLabel(w))}</option>`).join("")}
      </select>
    </label>`;
}

/* ---------- Açılış ---------- */
function runIntro() {
  const intro = $("#intro");
  const video = $("#introVideo");
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    intro.classList.add("is-leaving");
    setTimeout(() => {
      intro.hidden = true;
      $("#app").hidden = false;
      route();
    }, 450);
  };
  video.addEventListener("ended", () => setTimeout(finish, 600));
  video.addEventListener("error", () => setTimeout(finish, 2500));
  const p = video.play();
  if (p && p.catch) p.catch(() => setTimeout(finish, 2500));
  setTimeout(finish, 12000); // video hiç bitmezse güvenlik
}

/* ---------- Sekmeler ---------- */
let tab = "today";
function setTab(t) {
  tab = t;
  route();
  window.scrollTo(0, 0);
}
function route() {
  const v = $("#view");
  v.className = "view view--" + tab;
  if (tab === "today") v.innerHTML = viewToday();
  if (tab === "map") v.innerHTML = viewMap();
  if (tab === "badges") v.innerHTML = viewBadges();
  if (tab === "info") v.innerHTML = viewInfo();
  document.querySelectorAll(".nav__btn").forEach((b) => b.setAttribute("aria-current", b.dataset.tab === tab ? "page" : "false"));
  if (tab === "map") layoutMap();
}

/* ---------- Bugün ---------- */
function viewToday() {
  const d = nextDay();
  const w = weekOf(d.week);
  const finished = allDone();
  const total = TOTAL_WEEKS * 7;
  const pct = Math.round((doneCount() / total) * 100);
  return `
  <section class="today">
    <div class="hero card">
      <div class="hero__art"><img src="${IMG.findik}" alt="Fındık"></div>
      <div class="hero__body">
        <span class="chip chip--${tone(w.id)}">${esc(weekLabel(w))}</span>
        <h1 class="hero__title">${finished ? "Yolculuk tamamlandı!" : `${d.day}. Gün: ${esc(d.title)}`}</h1>
        <p class="hero__text">${finished ? "Dilediğimiz günü haritadan yeniden açabiliriz." : esc(d.summary)}</p>
        <div class="hero__actions">
          ${finished
            ? `<button class="btn btn--primary" data-act="tab" data-tab="map">Haritayı açalım</button>`
            : `<button class="btn btn--primary" data-act="open" data-day="${d.day}">${isReady(d) ? "Güne başlayalım" : "Göz at"}</button>
               <span class="hero__meta">${isReady(d) ? "Yaklaşık 15 dakika" : "Hazırlanıyor"}</span>`}
        </div>
      </div>
    </div>

    <div class="progress card">
      <div class="progress__row"><strong>Yolculuk</strong><span>${doneCount()} / ${total} gün</span></div>
      <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>
    </div>

    <div class="week card">
      ${weekSelect("todayWeek")}
      <ol class="daylist">
        ${weekDays(state.week).map((x) => `
          <li>
            <button class="daylist__item ${state.done[x.day] ? "is-done" : ""} ${isReady(x) ? "" : "is-soon"}" data-act="open" data-day="${x.day}">
              <span class="daylist__num">${state.done[x.day] ? "✓" : x.day}</span>
              <span class="daylist__body">
                <span class="daylist__name">${esc(x.title)}</span>
                <span class="daylist__sum">${esc(x.summary)}</span>
              </span>
              <span class="daylist__tag">${state.done[x.day] ? "Tamamlandı" : isReady(x) ? "Hazır" : "Yakında"}</span>
            </button>
          </li>`).join("")}
      </ol>
    </div>
  </section>`;
}

/* ---------- Harita ---------- */
function viewMap() {
  return `
  <section class="map">
    <div class="map__head">
      <h1>Kâşif Haritası</h1>
      ${weekSelect("mapWeek")}
    </div>
    <div class="map__board" id="mapBoard"></div>
    <div class="map__legend">
      <span><i class="dot dot--done"></i>Tamamlandı</span>
      <span><i class="dot dot--now"></i>Sıradaki gün</span>
      <span><i class="dot dot--todo"></i>Henüz başlanmadı</span>
    </div>
  </section>`;
}

// Haritayı ekrana sığdırır. Yer yetmezse sayfa kayar; yazılar üst üste binmez.
function layoutMap() {
  const board = $("#mapBoard");
  if (!board) return;
  const days = weekDays(state.week);
  const cur = DAYS.find((d) => !state.done[d.day] && isReady(d)); // Fındık yalnızca içinde bulunulan (hazır ve tamamlanmamış) günde durur
  const nowDay = cur ? cur.day : 0;
  const legend = $(".map__legend");
  const nav = $(".nav");
  const navBottom = nav && getComputedStyle(nav).position === "fixed" ? nav.offsetHeight : 0;
  const top = board.getBoundingClientRect().top + window.scrollY;
  const avH = window.innerHeight - top - navBottom - (legend ? legend.offsetHeight : 0) - 28;
  const avW = board.parentElement.clientWidth;
  const w = Math.min(avW, 560);
  const h = Math.max(540, Math.min(avH, 900));
  board.style.setProperty("--bw", Math.round(w) + "px");
  board.style.setProperty("--bh", Math.round(h) + "px");
  board.style.width = Math.round(w) + "px";
  board.style.height = Math.round(h) + "px";

  const n = days.length;
  const pts = days.map((d, i) => ({ d, x: i % 2 ? 72 : 28, y: 88 - i * (76 / (n - 1)) }));
  const path = pts.map((p, i) => {
    if (!i) return `M${p.x} ${p.y}`;
    const q = pts[i - 1];
    return `C${q.x} ${(q.y + p.y) / 2} ${p.x} ${(q.y + p.y) / 2} ${p.x} ${p.y}`;
  }).join(" ");

  board.innerHTML = `
    <svg class="map__path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${path}"/></svg>
    ${pts.map((p) => {
      const st = state.done[p.d.day] ? "is-done" : p.d.day === nowDay ? "is-now" : "is-todo";
      const inner = p.d.day === nowDay
        ? `<img src="${IMG.mapIcon}" alt="Fındık burada">`
        : state.done[p.d.day] ? "✓" : p.d.day;
      return `<button class="stone ${st}" style="left:${p.x}%;top:${p.y}%" data-act="open" data-day="${p.d.day}" aria-label="${p.d.day}. Gün: ${esc(p.d.title)}">
        <span class="stone__num">${inner}</span>
        <span class="stone__label">${esc(p.d.title)}</span>
      </button>`;
    }).join("")}`;
}

/* ---------- Rozetler (her hafta tamamlanınca bir rozet) ---------- */
const SHELVES = [3, 2, 3, 2, 3];
function weekBadge(n) {
  const w = WEEKS.find((x) => x.id === n);
  return { ...weekBadgeImg(n), audio: badgeAudio(n), title: w ? w.badge.title : `${n}. Hafta`, text: w ? w.badge.text : "", earned: !!w && weekDone(n) };
}
function badgeSlot(b, key, cls = "") {
  const src = b.earned && has(b.img) ? b.img : has(b.imgOff) ? b.imgOff : has(b.img) ? b.img : "";
  if (!src) return `<span class="badge badge--empty ${cls}" aria-hidden="true"></span>`;
  return `<button class="badge ${b.earned ? "is-earned" : ""} ${cls}" data-act="badge" data-key="${key}" aria-label="${esc(b.title)}${b.earned ? "" : " (henüz kazanılmadı)"}">
    <img src="${src}" alt="" class="${b.earned || src === b.imgOff ? "" : "is-dim"}">
  </button>`;
}
function viewBadges() {
  let n = 1;
  const rows = SHELVES.map((count) => {
    const slots = [];
    for (let i = 0; i < count; i++, n++) slots.push(badgeSlot(weekBadge(n), "w" + n));
    return `<div class="shelf"><div class="shelf__items">${slots.join("")}</div><div class="shelf__plank" aria-hidden="true"></div></div>`;
  }).join("");
  const fin = { ...FINAL_BADGE, earned: allDone() };
  const finalRow = `<div class="shelf shelf--final"><div class="shelf__items">${badgeSlot(fin, "final", "badge--final")}</div><div class="shelf__plank" aria-hidden="true"></div></div>`;

  return `
  <section class="badges">
    <div class="badges__head">
      <h1>Rozetlerim</h1>
      <p>Bir haftanın bütün günlerini tamamladığınızda o haftanın rozeti parlar.</p>
    </div>
    <div class="cabinet">${rows}${finalRow}</div>

    <div class="card notebook">
      <h2>Gözlem Defteri</h2>
      <p class="muted">Gün içinde çocuğunuzda gördüğünüz davranışları işaretleyin.</p>
      ${weekSelect("obsWeek")}
      ${WEEKS.filter((w) => w.id === state.week).map((w) => `
        <ul class="obs">
          ${weekDays(w.id).map((d) => {
            const o = state.observe[d.day];
            return `<li>
              <span class="obs__text">${esc(d.observe)}</span>
              <span class="obs__btns">
                <button class="pill ${o === "yes" ? "is-yes" : ""}" data-act="observe" data-day="${d.day}" data-v="yes">Gördüm</button>
                <button class="pill ${o === "notyet" ? "is-notyet" : ""}" data-act="observe" data-day="${d.day}" data-v="notyet">Henüz değil</button>
              </span>
            </li>`;
          }).join("")}
        </ul>`).join("")}
    </div>
  </section>`;
}

function badgeByKey(key) {
  return key === "final" ? { ...FINAL_BADGE, audio: FINAL_BADGE_AUDIO, earned: allDone() } : weekBadge(Number(key.slice(1)));
}
function glowCard(b, extra = "") {
  return `
      <div class="pop__stage">
        <div class="pop__glow" aria-hidden="true"></div>
        <img class="pop__badge" src="${b.img}" alt="">
      </div>
      ${extra}
      <p class="pop__congrats">Tebrikler!</p>
      <h2 class="pop__title">Artık bir ${esc(b.title)}sin!</h2>
      <p class="pop__text">${esc(b.text)}</p>
      ${b.audio && has(b.audio) ? `<audio class="badgeAudio" src="${b.audio}" preload="auto"></audio>` : ""}`;
}
// Rozet ekrana gelince seslendirmesi (varsa) çalar.
function playBadgeAudio(root) {
  const a = root && root.querySelector(".badgeAudio");
  if (!a) return;
  setTimeout(() => { const p = a.play(); if (p && p.catch) p.catch(() => {}); }, 900);
}
function showBadge(key) {
  const b = badgeByKey(key);
  if (!b.earned) {
    toast(key === "final" ? "Bu rozet yolculuk tamamlanınca parlar." : `Bu rozet ${key.slice(1)}. hafta tamamlanınca parlar.`);
    return;
  }
  const pop = $("#pop");
  pop.innerHTML = `
    <div class="pop__card" role="dialog" aria-modal="true" aria-label="${esc(b.title)}">
      ${glowCard(b)}
      <button class="btn btn--primary" data-act="pop-close">Tamam</button>
    </div>`;
  pop.hidden = false;
  playBadgeAudio(pop);
}

/* ---------- Bilgi ---------- */
function viewInfo() {
  return `
  <section class="info">
    <div class="info__hero card">
      <img class="info__findik" src="${IMG.findik}" alt="Fındık">
      <p class="info__bubble">${esc(INFO_INTRO.bubble)}</p>
    </div>
    <div class="card info__about">
      <img class="info__logo" src="${IMG.logo}" alt="Değer Kâşifleri">
      <p>${esc(INFO_INTRO.text)}</p>
    </div>
    ${INFO.map((s) => `
      <details class="card info__item">
        <summary>${esc(s.title)}</summary>
        <div class="info__body">
          ${(s.body || []).map((p) => `<p>${esc(p)}</p>`).join("")}
          ${s.list ? `<ul>${s.list.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
        </div>
      </details>`).join("")}
    <div class="card info__reset">
      <p>İlerlemeniz ve gözlemleriniz yalnızca bu cihazda saklanır.</p>
      <button class="btn btn--ghost" data-act="reset">İlerlemeyi sıfırlayalım</button>
    </div>
    <footer class="footer">
      <img src="${IMG.meb}" alt="Millî Eğitim Bakanlığı logosu">
      ${COPYRIGHT.map((l) => `<p>${esc(l)}</p>`).join("")}
    </footer>
  </section>`;
}

/* ---------- Günün akışı ---------- */
const STEPS = ["prep", "story", "play", "closing", "sign"];
const STEP_LABEL = { prep: "Hazırlık", story: "Hikâye", play: "Oyun", closing: "Hikâyenin sonu", sign: "Kâşif işareti" };
let flow = null;

function openDay(n) {
  const d = dayOf(n);
  if (!d) return;
  state.last = n; save();
  flow = { day: n, step: 0, storyEnded: false, closingEnded: false, timer: null, left: (d.play?.minutes || 10) * 60 };
  $("#flow").hidden = false;
  document.body.classList.add("no-scroll");
  renderFlow();
}

function stopAudio() { document.querySelectorAll("#signAudio, .badgeAudio").forEach((a) => a.pause()); }
function closeFlow() {
  stopTimer();
  stopAudio();
  const el = $("#flow");
  el.querySelectorAll("video").forEach((v) => v.pause());
  el.hidden = true;
  el.innerHTML = "";
  document.body.classList.remove("no-scroll");
  flow = null;
  route();
}

function renderFlow() {
  const d = dayOf(flow.day);
  const w = weekOf(d.week);
  const el = $("#flow");
  const head = `
    <header class="flow__head">
      <button class="icon-btn" data-act="close" aria-label="Kapat">✕</button>
      <div class="flow__title">
        <span class="chip chip--${tone(w.id)}">${d.day}. Gün • ${esc(w.value)}</span>
        <h1 id="flowTitle">${esc(d.title)}</h1>
      </div>
      ${isReady(d) ? `<ol class="steps" aria-label="Adımlar">${STEPS.map((s, i) => `<li class="${i < flow.step ? "is-done" : i === flow.step ? "is-now" : ""}" title="${STEP_LABEL[s]}"><span>${STEP_LABEL[s]}</span></li>`).join("")}</ol>` : ""}
    </header>`;

  if (!isReady(d)) {
    el.className = "flow flow--text";
    el.innerHTML = head + `
      <div class="flow__body">
        <div class="panel card soon">
          <img src="${IMG.findik}" alt="" class="soon__img">
          <h2>Bu gün hazırlanıyor</h2>
          <p>${esc(d.summary)}</p>
          <p class="muted">Videolar hazır olduğunda bu gün açılacak.</p>
          <button class="btn btn--primary" data-act="close">Tamam</button>
        </div>
      </div>`;
    return;
  }

  const m = dayVideos(d);
  const step = STEPS[flow.step];
  let body = "";
  el.className = "flow flow--" + (step === "story" || step === "closing" ? "video" : "text");

  if (step === "prep") {
    body = `
      <div class="panel card prep">
        <p class="eyebrow">Ebeveyn için • Çocuğumuz yanımızda değilken okuyalım</p>
        <h2>Bugünün amacı</h2>
        <p class="lead">${esc(d.prep.goal)}</p>
        <dl class="facts">
          <div><dt>Gerekenler</dt><dd>${esc(d.prep.needs)}</dd></div>
          <div class="ok"><dt>Bunu soralım</dt><dd>${esc(d.prep.say)}</dd></div>
          <div class="no"><dt>Kaçınılması gerekenler</dt><dd>${esc(d.prep.avoid)}</dd></div>
        </dl>
        <button class="btn btn--primary btn--big" data-act="next">Hikâyeyi çocuğumuzla başlatalım</button>
      </div>`;
  }

  if (step === "story" || step === "closing") {
    const isStory = step === "story";
    const src = isStory ? m.story : m.closing;
    const ended = isStory ? flow.storyEnded : flow.closingEnded;
    body = `
      <div class="stage">
        <div class="stage__blur"></div>
        <div class="stage__frame">
          <video id="flowVideo" src="${src}#t=0.001" playsinline preload="auto"></video>
          <button class="play-btn ${ended ? "" : "is-shown"}" data-act="play" aria-label="Oynat">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
          </button>
        </div>
      </div>
      <aside class="side ${ended ? "is-shown" : ""}" id="side">
        ${isStory ? `
          <div class="card ask">
            <h2>Çocuğumuza soralım</h2>
            <ol class="qs">
              ${d.questions.map((q, i) => `
                <li>
                  <span class="qs__n">${i + 1}</span>
                  <div><p class="qs__q">${esc(q.q)}</p>${q.note ? `<p class="qs__note">${esc(q.note)}</p>` : ""}</div>
                </li>`).join("")}
            </ol>
            <div class="row">
              <button class="btn btn--ghost" data-act="replay">Tekrar izleyelim</button>
              <button class="btn btn--primary" data-act="next">Oyuna geçelim</button>
            </div>
          </div>` : `
          <div class="card ask">
            <div class="row">
              <button class="btn btn--ghost" data-act="replay">Tekrar izleyelim</button>
              <button class="btn btn--primary" data-act="next">Kâşif işaretine geçelim</button>
            </div>
          </div>`}
      </aside>`;
  }

  if (step === "play") {
    body = `
      <div class="panel card play">
        <h2>Birlikte oynayalım</h2>
        <ol class="playsteps">
          ${d.play.steps.map((s, i) => `<li><label><input type="checkbox" data-act="tick"><span class="playsteps__n">${i + 1}</span><span>${esc(s)}</span></label></li>`).join("")}
        </ol>
        <div class="timer">
          <span id="timerText" class="timer__text">${fmt(flow.left)}</span>
          <button class="btn btn--ghost" data-act="timer">${flow.timer ? "Durduralım" : "Süreyi başlatalım"}</button>
        </div>
        <button class="btn btn--primary btn--big" data-act="next">Oynadık, hikâyenin sonunu izleyelim</button>
      </div>`;
  }

  if (step === "sign") {
    body = `
      <div class="panel card sign">
        <img class="sign__img" src="${IMG.findik}" alt="">
        <p class="eyebrow">Günün kâşif işareti</p>
        <h2>${esc(d.sign.title)}</h2>
        <p class="lead">${esc(d.sign.text)}</p>
        ${has(signAudio(d)) ? `<audio id="signAudio" src="${signAudio(d)}" preload="auto"></audio>
        <button class="btn btn--ghost listen" data-act="listen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"/></svg>Dinleyelim</button>` : ""}
        <button class="btn btn--primary btn--big" data-act="finish" id="finishBtn" ${has(signAudio(d)) ? "disabled" : ""}>Günü tamamlayalım</button>
      </div>`;
  }

  el.innerHTML = head + `<div class="flow__body">${body}</div>`;
  const v = $("#flowVideo");
  if (v) wireVideo(v, step);
  const a = $("#signAudio");
  if (a) {
    // Kâşif işareti dinlenmeden gün tamamlanmaz: düğme ses bitince açılır.
    const fb = $("#finishBtn");
    const unlock = () => { if (fb) fb.disabled = false; };
    a.addEventListener("ended", unlock);
    a.addEventListener("error", unlock);
    const p = a.play();
    if (p && p.catch) p.catch(unlock); // tarayıcı sesi kendiliğinden çalmazsa beklemeden açılır
  }
}

function wireVideo(v, step) {
  const side = $("#side");
  const btn = $(".play-btn");
  v.addEventListener("play", () => btn.classList.remove("is-shown"));
  v.addEventListener("pause", () => { if (!v.ended) btn.classList.add("is-shown"); });
  v.addEventListener("ended", () => {
    if (step === "story") flow.storyEnded = true; else flow.closingEnded = true;
    side.classList.add("is-shown");
    btn.classList.remove("is-shown");
  });
  v.addEventListener("click", () => (v.paused ? v.play() : v.pause()));
  if (!(step === "story" ? flow.storyEnded : flow.closingEnded)) {
    const p = v.play();
    if (p && p.catch) p.catch(() => btn.classList.add("is-shown"));
  } else {
    v.addEventListener("loadedmetadata", () => { v.currentTime = Math.max(0, v.duration - 0.05); }, { once: true });
  }
}

function fmt(s) { return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }
function stopTimer() { if (flow && flow.timer) { clearInterval(flow.timer); flow.timer = null; } }
function toggleTimer(btn) {
  if (flow.timer) { stopTimer(); btn.textContent = "Devam edelim"; return; }
  btn.textContent = "Durduralım";
  flow.timer = setInterval(() => {
    flow.left = Math.max(0, flow.left - 1);
    const t = $("#timerText");
    if (t) t.textContent = fmt(flow.left);
    if (flow.left === 0) { stopTimer(); btn.textContent = "Süre doldu"; toast("Süre doldu. Oyunu bitirince devam edelim."); }
  }, 1000);
}

function finishDay() {
  stopAudio();
  const d = dayOf(flow.day);
  const weekBefore = weekDone(d.week);
  const allBefore = allDone();
  state.done[d.day] = true;
  state.week = nextDay().week; // harita ve gözlem defteri sıradaki haftaya geçer
  save();
  let prize = "";
  if (!allBefore && allDone()) prize = glowCard({ ...FINAL_BADGE, audio: FINAL_BADGE_AUDIO });
  else if (!weekBefore && weekDone(d.week)) prize = glowCard(weekBadge(d.week));
  const el = $("#flow");
  el.className = "flow flow--text";
  el.innerHTML = `
    <div class="flow__body">
      <div class="panel card done">
        <div class="confetti" aria-hidden="true">${"<i></i>".repeat(18)}</div>
        <h2>${d.day}. gün tamamlandı!</h2>
        ${prize || `<img class="sign__img" src="${IMG.findik}" alt="">`}
        <div class="row">
          <button class="btn btn--ghost" data-act="close-to" data-tab="badges">Rozetlerim</button>
          <button class="btn btn--primary" data-act="close-to" data-tab="map">Haritaya dönelim</button>
        </div>
      </div>
    </div>`;  playBadgeAudio(el);
}

/* ---------- Olaylar ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-act], .nav__btn");
  if (!t) {
    if (e.target.id === "pop") $("#pop").hidden = true;
    return;
  }
  if (t.classList.contains("nav__btn")) return setTab(t.dataset.tab);
  const act = t.dataset.act;
  if (act === "tab") return setTab(t.dataset.tab);
  if (act === "open") return openDay(Number(t.dataset.day));
  if (act === "badge") return showBadge(t.dataset.key);
  if (act === "pop-close") { $("#pop").hidden = true; return; }
  if (act === "listen") { const a = $("#signAudio"); if (a) { a.currentTime = 0; a.play().catch(() => {}); } return; }
  if (act === "close") return closeFlow();
  if (act === "close-to") { closeFlow(); return setTab(t.dataset.tab); }
  if (act === "next") { stopTimer(); flow.step = Math.min(flow.step + 1, STEPS.length - 1); return renderFlow(); }
  if (act === "play") { const v = $("#flowVideo"); if (v) v.play(); return; }
  if (act === "replay") {
    const v = $("#flowVideo"); if (!v) return;
    $("#side").classList.remove("is-shown");
    v.currentTime = 0; v.play(); return;
  }
  if (act === "timer") return toggleTimer(t);
  if (act === "observe") {
    const n = Number(t.dataset.day);
    if (state.observe[n] === t.dataset.v) delete state.observe[n]; else state.observe[n] = t.dataset.v;
    save();
    const y = window.scrollY;
    route();
    window.scrollTo(0, y);
    return;
  }
  if (act === "finish") return finishDay();
  if (act === "reset") {
    if (confirm("Tüm ilerleme ve gözlemler silinecek. Emin misiniz?")) { state = blank(); save(); route(); toast("İlerleme sıfırlandı."); }
  }
});
document.addEventListener("change", (e) => {
  if (e.target.matches('[data-act="tick"]')) e.target.closest("li").classList.toggle("is-ticked", e.target.checked);
  if (e.target.matches('[data-act="week"]')) { state.week = Number(e.target.value); save(); route(); }
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!$("#pop").hidden) { $("#pop").hidden = true; return; }
  if (flow) closeFlow();
});
let resizeT;
window.addEventListener("resize", () => {
  clearTimeout(resizeT);
  resizeT = setTimeout(() => { if (tab === "map" && !$("#app").hidden) layoutMap(); }, 120);
});

/* ---------- Başlat ---------- */
runIntro();
scanMedia();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  // Yeni sürüm devreye girince sayfayı bir kez yenile (ilk kurulumda yenileme yapılmaz).
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || reloaded) return;
    reloaded = true;
    location.reload();
  });
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
      .then((reg) => {
        reg.update().catch(() => {});
        // Uygulama arka plandan öne gelince güncelleme var mı bak.
        document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
      })
      .catch(() => {});
  });
}
