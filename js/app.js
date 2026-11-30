import { DAYS, WEEKS, INFO, COPYRIGHT, dayBadge } from "./data.js";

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
      <span class="sr">Hafta seçin</span>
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
  const allDone = doneCount() === DAYS.length;
  const pct = Math.round((doneCount() / DAYS.length) * 100);
  return `
  <section class="today">
    <div class="hero card">
      <div class="hero__art"><img src="assets/img/findik.jpg" alt="Fındık"></div>
      <div class="hero__body">
        <span class="chip chip--${tone(w.id)}">${esc(weekLabel(w))}</span>
        <h1 class="hero__title">${allDone ? "Yolculuk tamamlandı!" : `${d.day}. Gün: ${esc(d.title)}`}</h1>
        <p class="hero__text">${allDone ? "Dilediğiniz günü haritadan yeniden açabilirsiniz." : esc(d.summary)}</p>
        <div class="hero__actions">
          ${allDone
            ? `<button class="btn btn--primary" data-act="tab" data-tab="map">Haritayı aç</button>`
            : `<button class="btn btn--primary" data-act="open" data-day="${d.day}">${d.ready ? "Güne başla" : "Göz at"}</button>
               <span class="hero__meta">${d.ready ? "Yaklaşık 15 dakika" : "Hazırlanıyor"}</span>`}
        </div>
      </div>
    </div>

    <div class="progress card">
      <div class="progress__row"><strong>Yolculuk</strong><span>${doneCount()} / ${DAYS.length} gün</span></div>
      <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>
    </div>

    <div class="week card">
      ${weekSelect("todayWeek")}
      <ol class="daylist">
        ${weekDays(state.week).map((x) => `
          <li>
            <button class="daylist__item ${state.done[x.day] ? "is-done" : ""} ${x.ready ? "" : "is-soon"}" data-act="open" data-day="${x.day}">
              <span class="daylist__num">${state.done[x.day] ? "✓" : x.day}</span>
              <span class="daylist__body">
                <span class="daylist__name">${esc(x.title)}</span>
                <span class="daylist__sum">${esc(x.summary)}</span>
              </span>
              <span class="daylist__tag">${state.done[x.day] ? "Tamamlandı" : x.ready ? "Hazır" : "Yakında"}</span>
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

// Haritayı ekrana sığdırır: geniş alanda yatay, dar alanda dikey yol çizer.
function layoutMap() {
  const board = $("#mapBoard");
  if (!board) return;
  const days = weekDays(state.week);
  const nowDay = (days.find((d) => !state.done[d.day]) || days[days.length - 1]).day;
  const legend = $(".map__legend");
  const nav = $(".nav");
  const navBottom = nav && getComputedStyle(nav).position === "fixed" ? nav.offsetHeight : 0;
  const top = board.getBoundingClientRect().top + window.scrollY;
  const avH = Math.max(240, window.innerHeight - top - navBottom - (legend ? legend.offsetHeight : 0) - 28);
  const avW = board.parentElement.clientWidth;
  const horizontal = avW > avH * 1.25;
  let w, h;
  if (horizontal) { w = Math.min(avW, 1000); h = Math.min(avH, w * 0.62); }
  else { h = Math.min(avH, 720); w = Math.min(avW, h * 0.8); }
  board.style.width = Math.round(w) + "px";
  board.style.height = Math.round(h) + "px";
  board.className = "map__board " + (horizontal ? "is-h" : "is-v");

  const n = days.length;
  const pts = days.map((d, i) => horizontal
    ? { d, x: 8 + i * (84 / (n - 1)), y: i % 2 ? 34 : 60 }
    : { d, x: i % 2 ? 70 : 30, y: 87 - i * (72 / (n - 1)) });
  const path = pts.map((p, i) => {
    if (!i) return `M${p.x} ${p.y}`;
    const q = pts[i - 1];
    return horizontal
      ? `C${(q.x + p.x) / 2} ${q.y} ${(q.x + p.x) / 2} ${p.y} ${p.x} ${p.y}`
      : `C${q.x} ${(q.y + p.y) / 2} ${p.x} ${(q.y + p.y) / 2} ${p.x} ${p.y}`;
  }).join(" ");

  board.innerHTML = `
    <svg class="map__path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${path}"/></svg>
    ${pts.map((p) => {
      const st = state.done[p.d.day] ? "is-done" : p.d.day === nowDay ? "is-now" : "is-todo";
      return `<button class="stone ${st}" style="left:${p.x}%;top:${p.y}%" data-act="open" data-day="${p.d.day}" aria-label="${p.d.day}. Gün: ${esc(p.d.title)}">
        <span class="stone__num">${state.done[p.d.day] ? "✓" : p.d.day}</span>
        <span class="stone__label">${esc(p.d.title)}</span>
        ${p.d.day === nowDay ? `<img class="stone__pin" src="assets/img/findik-pin.png" alt="Fındık burada">` : ""}
      </button>`;
    }).join("")}`;
}

/* ---------- Rozetler ---------- */
const SHELVES = [3, 2, 3, 2, 3, 1];
function viewBadges() {
  let i = 0;
  const rows = SHELVES.map((count) => {
    const items = DAYS.slice(i, i + count);
    i += count;
    return `<div class="shelf"><div class="shelf__items">${items.map((d) => {
      const b = dayBadge(d);
      const on = !!state.done[d.day];
      return `<button class="badge ${on ? "is-earned" : ""} ${d.day === 14 ? "badge--final" : ""}" data-act="badge" data-day="${d.day}" aria-label="${esc(b.title)}${on ? "" : " (henüz kazanılmadı)"}">
        <img src="${on ? b.img : b.imgOff}" alt="">
        <span>${esc(b.title)}</span>
      </button>`;
    }).join("")}</div><div class="shelf__plank" aria-hidden="true"></div></div>`;
  }).join("");

  return `
  <section class="badges">
    <div class="badges__head">
      <h1>Rozetlerim</h1>
      <p>Her günü tamamladığınızda o günün rozeti parlar.</p>
    </div>
    <div class="cabinet">${rows}</div>

    <div class="card notebook">
      <h2>Gözlem Defteri</h2>
      <p class="muted">Gün içinde çocuğunuzda gördüğünüz davranışları işaretleyin.</p>
      ${WEEKS.map((w) => `
        <h3><span class="dot dot--${tone(w.id)}"></span>${esc(weekLabel(w))}</h3>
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

function showBadge(n) {
  const d = dayOf(n);
  const b = dayBadge(d);
  if (!state.done[n]) {
    toast(`Bu rozet ${n}. günü tamamlayınca parlar.`);
    return;
  }
  const pop = $("#pop");
  pop.innerHTML = `
    <div class="pop__card" role="dialog" aria-modal="true" aria-labelledby="popTitle">
      <div class="pop__stage">
        <div class="pop__glow" aria-hidden="true"></div>
        <img class="pop__badge" src="${b.img}" alt="">
      </div>
      <h2 id="popTitle" class="pop__title">${esc(b.title)}</h2>
      <p class="pop__text">${esc(b.text)}</p>
      <button class="btn btn--primary" data-act="pop-close">Tamam</button>
    </div>`;
  pop.hidden = false;
}

/* ---------- Bilgi ---------- */
function viewInfo() {
  return `
  <section class="info">
    <div class="info__head">
      <img src="assets/img/logo.png" alt="Değer Kâşifleri">
    </div>
    ${INFO.map((s, i) => `
      <details class="card info__item" ${i === 0 ? "open" : ""}>
        <summary>${esc(s.title)}</summary>
        <div class="info__body">
          ${(s.body || []).map((p) => `<p>${esc(p)}</p>`).join("")}
          ${s.list ? `<ol>${s.list.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>` : ""}
        </div>
      </details>`).join("")}
    <div class="card info__reset">
      <p>İlerlemeniz ve gözlemleriniz yalnızca bu cihazda saklanır.</p>
      <button class="btn btn--ghost" data-act="reset">İlerlemeyi sıfırla</button>
    </div>
    <footer class="footer">
      <img src="assets/img/meb.png" alt="Millî Eğitim Bakanlığı logosu">
      <p>${esc(COPYRIGHT)}</p>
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

function closeFlow() {
  stopTimer();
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
      ${d.ready ? `<ol class="steps" aria-label="Adımlar">${STEPS.map((s, i) => `<li class="${i < flow.step ? "is-done" : i === flow.step ? "is-now" : ""}" title="${STEP_LABEL[s]}"><span>${STEP_LABEL[s]}</span></li>`).join("")}</ol>` : ""}
    </header>`;

  if (!d.ready) {
    el.className = "flow flow--text";
    el.innerHTML = head + `
      <div class="flow__body">
        <div class="panel card soon">
          <img src="assets/img/findik.jpg" alt="" class="soon__img">
          <h2>Bu gün hazırlanıyor</h2>
          <p>${esc(d.summary)}</p>
          <p class="muted">Videolar hazır olduğunda bu gün açılacak.</p>
          <button class="btn btn--primary" data-act="close">Tamam</button>
        </div>
      </div>`;
    return;
  }

  const m = d.media;
  const step = STEPS[flow.step];
  let body = "";
  el.className = "flow flow--" + (step === "story" || step === "closing" ? "video" : "text");

  if (step === "prep") {
    body = `
      <div class="panel card prep">
        <p class="eyebrow">Ebeveyn için • Çocuğunuz yanınızda değilken okuyun</p>
        <h2>Bugünün amacı</h2>
        <p class="lead">${esc(d.prep.goal)}</p>
        <dl class="facts">
          <div><dt>Gerekenler</dt><dd>${esc(d.prep.needs)}</dd></div>
          <div class="ok"><dt>Bunu sorun</dt><dd>${esc(d.prep.say)}</dd></div>
          <div class="no"><dt>Kaçınılması gerekenler</dt><dd>${esc(d.prep.avoid)}</dd></div>
        </dl>
        <button class="btn btn--primary btn--big" data-act="next">Çocuğumla hikâyeyi başlat</button>
      </div>`;
  }

  if (step === "story" || step === "closing") {
    const isStory = step === "story";
    const src = isStory ? m.storyVideo : m.closingVideo;
    const poster = isStory ? m.storyPoster : m.closingPoster;
    const ended = isStory ? flow.storyEnded : flow.closingEnded;
    body = `
      <div class="stage">
        <div class="stage__blur" style="background-image:url('${poster}')"></div>
        <div class="stage__frame">
          <video id="flowVideo" src="${src}" poster="${poster}" playsinline preload="auto"></video>
          <button class="play-btn ${ended ? "" : "is-shown"}" data-act="play" aria-label="Oynat">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
          </button>
        </div>
      </div>
      <aside class="side ${ended ? "is-shown" : ""}" id="side">
        ${isStory ? `
          <div class="card ask">
            <h2>Çocuğunuza sorun</h2>
            <ol class="qs">
              ${d.questions.map((q, i) => `
                <li>
                  <span class="qs__n">${i + 1}</span>
                  <div><p class="qs__q">${esc(q.q)}</p>${q.note ? `<p class="qs__note">${esc(q.note)}</p>` : ""}</div>
                </li>`).join("")}
            </ol>
            <div class="row">
              <button class="btn btn--ghost" data-act="replay">Tekrar izle</button>
              <button class="btn btn--primary" data-act="next">Oyuna geç</button>
            </div>
          </div>` : `
          <div class="card ask">
            <div class="row">
              <button class="btn btn--ghost" data-act="replay">Tekrar izle</button>
              <button class="btn btn--primary" data-act="next">Kâşif işaretine geç</button>
            </div>
          </div>`}
      </aside>`;
  }

  if (step === "play") {
    body = `
      <div class="panel card play">
        <h2>${esc(d.play.title)}</h2>
        <ol class="playsteps">
          ${d.play.steps.map((s, i) => `<li><label><input type="checkbox" data-act="tick"><span class="playsteps__n">${i + 1}</span><span>${esc(s)}</span></label></li>`).join("")}
        </ol>
        <div class="timer">
          <span id="timerText" class="timer__text">${fmt(flow.left)}</span>
          <button class="btn btn--ghost" data-act="timer">${flow.timer ? "Durdur" : "Süreyi başlat"}</button>
        </div>
        <button class="btn btn--primary btn--big" data-act="next">Oynadık, hikâyenin sonunu izleyelim</button>
      </div>`;
  }

  if (step === "sign") {
    body = `
      <div class="panel card sign">
        <img class="sign__img" src="assets/img/findik.jpg" alt="">
        <p class="eyebrow">Günün kâşif işareti</p>
        <h2>${esc(d.sign.title)}</h2>
        <p class="lead">${esc(d.sign.text)}</p>
        <button class="btn btn--primary btn--big" data-act="finish">Günü tamamla</button>
      </div>`;
  }

  el.innerHTML = head + `<div class="flow__body">${body}</div>`;
  const v = $("#flowVideo");
  if (v) wireVideo(v, step);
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
  if (flow.timer) { stopTimer(); btn.textContent = "Devam ettir"; return; }
  btn.textContent = "Durdur";
  flow.timer = setInterval(() => {
    flow.left = Math.max(0, flow.left - 1);
    const t = $("#timerText");
    if (t) t.textContent = fmt(flow.left);
    if (flow.left === 0) { stopTimer(); btn.textContent = "Süre doldu"; toast("Süre doldu. Oyunu bitirince devam edin."); }
  }, 1000);
}

function finishDay() {
  const d = dayOf(flow.day);
  const isNew = !state.done[d.day];
  state.done[d.day] = true;
  save();
  const b = dayBadge(d);
  const el = $("#flow");
  el.className = "flow flow--text";
  el.innerHTML = `
    <div class="flow__body">
      <div class="panel card done">
        <div class="confetti" aria-hidden="true">${"<i></i>".repeat(18)}</div>
        <h2>${d.day}. gün tamamlandı!</h2>
        <div class="pop__stage">
          <div class="pop__glow" aria-hidden="true"></div>
          <img class="pop__badge" src="${b.img}" alt="">
        </div>
        <p class="eyebrow">${isNew ? "Yeni rozet" : "Rozetin"}</p>
        <h3 class="pop__title">${esc(b.title)}</h3>
        <p class="pop__text">${esc(b.text)}</p>
        <div class="row">
          <button class="btn btn--ghost" data-act="close-to" data-tab="badges">Rozetlerim</button>
          <button class="btn btn--primary" data-act="close-to" data-tab="map">Haritaya dön</button>
        </div>
      </div>
    </div>`;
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
  if (act === "badge") return showBadge(Number(t.dataset.day));
  if (act === "pop-close") { $("#pop").hidden = true; return; }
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
