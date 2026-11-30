import { DAYS, WEEKS, FINAL_BADGE, INFO } from "./data.js";

/* ---------- Kayıt (cihazda kalır) ---------- */
const KEY = "degerKasifleri.v2";
const blank = () => ({ done: {}, observe: {}, last: 1 });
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
const doneCount = () => DAYS.filter((d) => state.done[d.day]).length;
const weekDone = (w) => DAYS.filter((d) => d.week === w).every((d) => state.done[d.day]);
const nextDay = () => DAYS.find((d) => !state.done[d.day]) || DAYS[DAYS.length - 1];

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (t.hidden = true), 2600);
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
  video.addEventListener("ended", () => setTimeout(finish, 700));
  video.addEventListener("error", () => setTimeout(finish, 1800));
  $("#introSkip").addEventListener("click", finish);
  const p = video.play();
  if (p && p.catch) p.catch(() => setTimeout(finish, 2200));
  setTimeout(finish, 9000); // güvenlik
}

/* ---------- Sekmeler ---------- */
let tab = "today";
function setTab(t) {
  tab = t;
  document.querySelectorAll(".nav__btn").forEach((b) => b.setAttribute("aria-current", b.dataset.tab === t ? "page" : "false"));
  route();
  $("#view").scrollTop = 0;
}
function route() {
  const v = $("#view");
  v.className = "view view--" + tab;
  if (tab === "today") v.innerHTML = viewToday();
  if (tab === "map") v.innerHTML = viewMap();
  if (tab === "badges") v.innerHTML = viewBadges();
  if (tab === "info") v.innerHTML = viewInfo();
  document.querySelectorAll(".nav__btn").forEach((b) => b.setAttribute("aria-current", b.dataset.tab === tab ? "page" : "false"));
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
        <span class="chip chip--${w.id === 1 ? "love" : "respect"}">${esc(w.id)}. hafta · ${esc(w.value)}</span>
        <h1 class="hero__title">${allDone ? "Yolculuk tamamlandı!" : `Gün ${d.day}: ${esc(d.title)}`}</h1>
        <p class="hero__text">${allDone ? "Dilediğiniz günü haritadan yeniden açabilirsiniz." : esc(d.summary)}</p>
        <div class="hero__actions">
          ${allDone
            ? `<button class="btn btn--primary" data-act="tab" data-tab="map">Haritayı aç</button>`
            : `<button class="btn btn--primary" data-act="open" data-day="${d.day}">${d.ready ? "Güne başla" : "Göz at"}</button>
               <span class="hero__meta">${d.ready ? "Yaklaşık 15 dakika" : "İçerik hazırlanıyor"}</span>`}
        </div>
      </div>
    </div>

    <div class="progress card">
      <div class="progress__row">
        <strong>Yolculuk</strong><span>${doneCount()} / ${DAYS.length} gün</span>
      </div>
      <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>
    </div>

    ${WEEKS.map((wk) => `
      <div class="week card">
        <h2 class="week__title"><span class="dot dot--${wk.id === 1 ? "love" : "respect"}"></span>${wk.id}. Hafta · ${esc(wk.value)} <small>${esc(wk.title)}</small></h2>
        <ol class="daylist">
          ${DAYS.filter((x) => x.week === wk.id).map((x) => `
            <li>
              <button class="daylist__item ${state.done[x.day] ? "is-done" : ""} ${x.ready ? "" : "is-soon"}" data-act="open" data-day="${x.day}">
                <span class="daylist__num">${state.done[x.day] ? "✓" : x.day}</span>
                <span class="daylist__name">${esc(x.title)}</span>
                <span class="daylist__tag">${state.done[x.day] ? "Tamam" : x.ready ? "Hazır" : "Yakında"}</span>
              </button>
            </li>`).join("")}
        </ol>
      </div>`).join("")}
  </section>`;
}

/* ---------- Harita ---------- */
function viewMap() {
  const n = DAYS.length;
  const H = n * 11 + 10;
  const pts = DAYS.map((d, i) => ({ d, x: 50 + Math.sin(i * 0.95) * 30, y: H - 8 - i * 11 }));
  const path = pts.map((p, i) => (i ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1)).join(" ");
  const next = nextDay().day;
  return `
  <section class="map">
    <div class="map__head">
      <h1>Kaşif Haritası</h1>
      <p>Her taş bir gün. Günler kilitli değil; istediğiniz taşa dokunun.</p>
    </div>
    <div class="map__board" style="--ratio:${(100 / H).toFixed(4)}">
      <svg class="map__path" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true">
        <path d="${path}" />
      </svg>
      ${pts.map((p) => {
        const cls = [state.done[p.d.day] ? "is-done" : "", p.d.ready ? "" : "is-soon", p.d.day === next ? "is-next" : "", p.d.week === 1 ? "love" : "respect"].join(" ");
        return `<button class="stone ${cls}" style="left:${p.x}%;top:${(p.y / H) * 100}%" data-act="open" data-day="${p.d.day}" aria-label="Gün ${p.d.day}: ${esc(p.d.title)}">
          <span class="stone__num">${state.done[p.d.day] ? "✓" : p.d.day}</span>
          <span class="stone__label">${esc(p.d.title)}</span>
        </button>`;
      }).join("")}
      <span class="map__flag map__flag--start">Başlangıç</span>
      <span class="map__flag map__flag--end">Şenlik</span>
    </div>
    <div class="map__legend">
      <span><i class="dot dot--love"></i>Sevgi haftası</span>
      <span><i class="dot dot--respect"></i>Saygı haftası</span>
      <span><i class="dot dot--soon"></i>Yakında</span>
    </div>
  </section>`;
}

/* ---------- Rozetler ---------- */
function viewBadges() {
  const all = weekDone(1) && weekDone(2);
  const badge = (b, earned, sub, key) => `
    <button class="badge ${earned ? "is-earned" : ""}" data-act="badge" data-key="${key}">
      <img src="${earned ? b.img : b.imgOff}" alt="">
      <strong>${esc(b.title)}</strong>
      <span>${esc(sub)}</span>
    </button>`;
  return `
  <section class="badges">
    <div class="badges__head">
      <h1>Rozetlerim</h1>
      <p>Bir haftanın tüm günleri tamamlanınca rozet parlar.</p>
    </div>
    <div class="badges__grid">
      ${WEEKS.map((w) => {
        const c = DAYS.filter((d) => d.week === w.id && state.done[d.day]).length;
        return badge(w.badge, weekDone(w.id), `${c} / 7 gün`, "w" + w.id);
      }).join("")}
      ${badge(FINAL_BADGE, all, all ? "Tamamlandı" : "İki haftayı tamamla", "final")}
    </div>
    <div id="badgeDetail"></div>
  </section>`;
}

function badgeDetail(key) {
  const box = $("#badgeDetail");
  if (!box) return;
  const weeks = key === "final" ? WEEKS : [weekOf(Number(key.slice(1)))];
  const b = key === "final" ? FINAL_BADGE : weeks[0].badge;
  box.innerHTML = `
    <div class="card detail">
      <h2>${esc(b.title)}</h2>
      <p>${esc(b.text)}</p>
      <h3>Gözlem defteri</h3>
      <ul class="obs">
        ${DAYS.filter((d) => weeks.some((w) => w.id === d.week)).map((d) => {
          const o = state.observe[d.day];
          const label = o === "yes" ? "Gördüm" : o === "notyet" ? "Henüz değil" : "—";
          return `<li><span>Gün ${d.day} · ${esc(d.title)}</span><em class="obs__${o || "none"}">${label}</em></li>`;
        }).join("")}
      </ul>
    </div>`;
  box.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Bilgi ---------- */
function viewInfo() {
  return `
  <section class="info">
    <div class="info__head">
      <img src="assets/img/logo.png" alt="Değer Kaşifleri">
    </div>
    ${INFO.map((s, i) => `
      <details class="card info__item" ${i === 0 ? "open" : ""}>
        <summary>${esc(s.title)}</summary>
        <div class="info__body">
          ${s.logo ? `<img class="info__logo" src="${s.logo}" alt="">` : ""}
          ${(s.body || []).map((p) => `<p>${esc(p)}</p>`).join("")}
          ${s.list ? `<ol>${s.list.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>` : ""}
          ${s.link ? `<p><a href="${s.link.href}" target="_blank" rel="noopener">${esc(s.link.text)}</a></p>` : ""}
        </div>
      </details>`).join("")}
    <div class="card info__item info__reset">
      <p>Tüm ilerleme ve gözlemler yalnızca bu cihazda saklanır.</p>
      <button class="btn btn--ghost" data-act="reset">İlerlemeyi sıfırla</button>
    </div>
  </section>`;
}

/* ---------- Günün akışı ---------- */
const STEPS = ["prep", "story", "play", "closing", "sign"];
const STEP_LABEL = { prep: "Hazırlık", story: "Hikâye", play: "Oyun", closing: "Kapanış", sign: "Kaşif işareti" };
let flow = null; // { day, step, storyEnded, closingEnded, timer }

function openDay(n) {
  const d = dayOf(n);
  if (!d) return;
  state.last = n; save();
  flow = { day: n, step: 0, storyEnded: false, closingEnded: false, timer: null, left: (d.content?.play.minutes || 10) * 60 };
  const el = $("#flow");
  el.hidden = false;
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
        <span class="chip chip--${w.id === 1 ? "love" : "respect"}">Gün ${d.day} · ${esc(w.value)}</span>
        <h1 id="flowTitle">${esc(d.title)}</h1>
      </div>
      ${d.ready ? `<ol class="steps" aria-label="Adımlar">${STEPS.map((s, i) => `<li class="${i < flow.step ? "is-done" : i === flow.step ? "is-now" : ""}" title="${STEP_LABEL[s]}"><span>${STEP_LABEL[s]}</span></li>`).join("")}</ol>` : ""}
    </header>`;

  if (!d.ready) {
    el.className = "flow flow--text";
    el.innerHTML = head + `
      <div class="flow__body">
        <div class="panel card soon">
          <img src="assets/img/lokum.jpg" alt="" class="soon__img">
          <h2>Bu gün hazırlanıyor</h2>
          <p>${esc(d.summary)}</p>
          <p class="muted">Kazanım: ${esc(d.code)}. Videolar hazır olduğunda bu gün kendiliğinden açılacak.</p>
          <button class="btn btn--primary" data-act="close">Tamam</button>
        </div>
      </div>`;
    return;
  }

  const c = d.content;
  const step = STEPS[flow.step];
  let body = "";
  el.className = "flow flow--" + (step === "story" || step === "closing" ? "video" : "text");

  if (step === "prep") {
    body = `
      <div class="panel card prep">
        <p class="eyebrow">Ebeveyn için · çocuğunuz yanınızda değilken okuyun</p>
        <h2>Bugünün amacı</h2>
        <p class="lead">${esc(c.prep.goal)}</p>
        <dl class="facts">
          <div><dt>Maarif Modeli kazanımı</dt><dd>${esc(c.prep.outcome)}</dd></div>
          <div><dt>Gerekenler</dt><dd>${esc(c.prep.needs)}</dd></div>
          <div class="ok"><dt>Bunu sorun</dt><dd>${esc(c.prep.say)}</dd></div>
          <div class="no"><dt>Bundan kaçının</dt><dd>${esc(c.prep.avoid)}</dd></div>
        </dl>
        <button class="btn btn--primary btn--big" data-act="next">Çocuğumla hikâyeyi başlat</button>
      </div>`;
  }

  if (step === "story" || step === "closing") {
    const isStory = step === "story";
    const src = isStory ? c.storyVideo : c.closingVideo;
    const poster = isStory ? c.storyPoster : c.closingPoster;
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
            <p class="eyebrow">Konuşma anı · 1 dakika</p>
            <h2>Çocuğunuza sorun</h2>
            <p class="lead">${esc(c.question)}</p>
            <p class="muted">Doğru cevap aramayın. Her fikri dinleyin.</p>
            <div class="row">
              <button class="btn btn--ghost" data-act="replay">Tekrar izle</button>
              <button class="btn btn--primary" data-act="next">Oyuna geç</button>
            </div>
          </div>` : `
          <div class="card ask">
            <p class="eyebrow">Hikâye tamamlandı</p>
            <h2>Fındık’a yardım ettiniz!</h2>
            <div class="row">
              <button class="btn btn--ghost" data-act="replay">Tekrar izle</button>
              <button class="btn btn--primary" data-act="next">Kaşif işaretini gör</button>
            </div>
          </div>`}
      </aside>`;
  }

  if (step === "play") {
    body = `
      <div class="panel card play">
        <p class="eyebrow">Evde oyun · telefonu bırakabilirsiniz</p>
        <h2>${esc(c.play.title)}</h2>
        <ol class="playsteps">
          ${c.play.steps.map((s, i) => `<li><label><input type="checkbox" data-act="tick"><span class="playsteps__n">${i + 1}</span><span>${esc(s)}</span></label></li>`).join("")}
        </ol>
        <div class="timer">
          <span id="timerText" class="timer__text">${fmt(flow.left)}</span>
          <button class="btn btn--ghost" data-act="timer">${flow.timer ? "Durdur" : "Süreyi başlat"}</button>
        </div>
        <button class="btn btn--primary btn--big" data-act="next">Oynadık! Hikâyenin sonunu izle</button>
      </div>`;
  }

  if (step === "sign") {
    const o = state.observe[d.day];
    body = `
      <div class="panel card sign">
        <img class="sign__img" src="assets/img/findik.jpg" alt="">
        <p class="eyebrow">Günün kaşif işareti</p>
        <h2>${esc(c.sign.title)}</h2>
        <p class="lead">${esc(c.sign.text)}</p>
        <div class="observe">
          <p><strong>Akşam için:</strong> ${esc(c.observe)}</p>
          <div class="row">
            <button class="btn ${o === "yes" ? "btn--primary" : "btn--ghost"}" data-act="observe" data-v="yes">Gördüm</button>
            <button class="btn ${o === "notyet" ? "btn--primary" : "btn--ghost"}" data-act="observe" data-v="notyet">Henüz değil</button>
          </div>
          <p class="muted">Bunu şimdi ya da akşam işaretleyebilirsiniz.</p>
        </div>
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
  // Kullanıcı bir önceki adımda dokunduğu için sesli oynatma genellikle izinlidir.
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
  const wasWeekDone = weekDone(d.week);
  state.done[d.day] = true;
  save();
  const nowWeekDone = weekDone(d.week);
  const el = $("#flow");
  el.className = "flow flow--text";
  el.innerHTML = `
    <div class="flow__body">
      <div class="panel card done">
        <div class="confetti" aria-hidden="true">${"<i></i>".repeat(18)}</div>
        ${!wasWeekDone && nowWeekDone
          ? `<img class="done__badge" src="${weekOf(d.week).badge.img}" alt="">
             <h2>Yeni rozet: ${esc(weekOf(d.week).badge.title)}</h2>
             <p class="lead">${esc(weekOf(d.week).badge.text)}</p>`
          : `<img class="done__badge" src="assets/img/findik.jpg" alt="">
             <h2>Gün ${d.day} tamamlandı!</h2>
             <p class="lead">Fındık’ın hikâyesini bugün siz tamamladınız.</p>`}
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
  if (!t) return;
  if (t.classList.contains("nav__btn")) return setTab(t.dataset.tab);
  const act = t.dataset.act;
  if (act === "tab") return setTab(t.dataset.tab);
  if (act === "open") return openDay(Number(t.dataset.day));
  if (act === "badge") return badgeDetail(t.dataset.key);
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
  if (act === "observe") { state.observe[flow.day] = t.dataset.v; save(); return renderFlow(); }
  if (act === "finish") return finishDay();
  if (act === "reset") {
    if (confirm("Tüm ilerleme ve gözlemler silinecek. Emin misiniz?")) { state = blank(); save(); route(); toast("İlerleme sıfırlandı."); }
  }
});
document.addEventListener("change", (e) => {
  if (e.target.matches('[data-act="tick"]')) e.target.closest("li").classList.toggle("is-ticked", e.target.checked);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && flow) closeFlow(); });

/* ---------- Başlat ---------- */
runIntro();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
