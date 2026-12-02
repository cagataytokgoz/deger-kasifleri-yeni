// Değer Kâşifleri – çevrim dışı çalışma
// Sayfa, kod ve veri dosyaları (html, css, js, json) her açılışta önce internetten alınır;
// internet yoksa önbellekteki kopya kullanılır. Görseller ve videolar önbellekten gelir.
// Görsel ya da video eklediğinizde/değiştirdiğinizde VERSION değerini artırın.
const VERSION = "dk-v2-5";
// Günlerin videoları ve rozetler uygulama tarafından bulunup "dk-media-2" önbelleğine alınır.
const MEDIA = "dk-media-2";

const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/app.css",
  "./js/app.js",
  "./js/data.js",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/img/ana_sayfa/logo.png",
  "./assets/img/ana_sayfa/meb.png",
  "./assets/img/intro/logo.png",
  "./assets/img/karakterler/findik.jpg",
  "./assets/img/harita/harita_arka.png",
  "./assets/img/harita/harita_icon.png",
  "./assets/img/rozet/dolap%20arka%20plan.png",
  "./assets/img/rozet/raf%20tahtas%C4%B1.png",
  "./assets/video/tegm-intro.mp4",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(VERSION).then((c) =>
      // Dosyalar tek tek; biri eksikse uygulama yine kurulur.
      Promise.all(CORE.map((u) => c.add(new Request(u, { cache: "reload" })).catch(() => {})))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== MEDIA).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Video için Range (206) yanıtı: iPhone/Safari önbellekten video oynatırken bunu ister.
async function rangeResponse(request, cached) {
  const range = request.headers.get("range");
  const buf = await cached.arrayBuffer();
  const size = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(range || "");
  let start = m && m[1] ? Number(m[1]) : 0;
  let end = m && m[2] ? Number(m[2]) : size - 1;
  if (m && !m[1] && m[2]) { start = size - Number(m[2]); end = size - 1; }
  end = Math.min(end, size - 1);
  if (start > end || start >= size) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  }
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": cached.headers.get("Content-Type") || "video/mp4",
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
    },
  });
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  if (req.headers.get("range")) {
    e.respondWith(
      caches.match(req.url, { ignoreSearch: true }).then((hit) => hit ? rangeResponse(req, hit) : fetch(req))
    );
    return;
  }

  const url = new URL(req.url);
  const isCode = req.mode === "navigate" || /\.(html|css|js|json|webmanifest)$/.test(url.pathname) || url.pathname.endsWith("/");

  if (isCode) {
    // Önce ağ: yeni sürüm hemen görünür. Ağ yoksa önbellek.
    e.respondWith(
      fetch(req, { cache: "no-store" }).then((res) => {
        if (res.ok && res.status === 200) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() =>
        caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === "navigate" ? caches.match("./index.html") : Response.error()))
      )
    );
    return;
  }

  // Görsel ve video: önce önbellek, yoksa ağ (ve önbelleğe ekle)
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) =>
      hit || fetch(req).then((res) => {
        if (res.ok && res.status === 200) {
          const copy = res.clone();
          const isDayVideo = /\/assets\/video\//.test(url.pathname) && !/tegm-intro/.test(url.pathname);
          caches.open(isDayVideo ? MEDIA : VERSION).then((c) => c.put(req, copy));
        }
        return res;
      })
    )
  );
});
