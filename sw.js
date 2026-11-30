// Değer Kaşifleri – çevrim dışı çalışma
// Yeni içerik eklediğinizde VERSION değerini artırın ve dosyaları listelere ekleyin.
const VERSION = "dk-v2-1";

const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/app.css",
  "./js/app.js",
  "./js/data.js",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/img/logo.png",
  "./assets/img/tegm.png",
  "./assets/img/findik.jpg",
  "./assets/img/lokum.jpg",
  "./assets/img/orman-yol.jpg",
  "./assets/img/rozet-1.png",
  "./assets/img/rozet-1-gri.png",
  "./assets/img/rozet-2.png",
  "./assets/img/rozet-2-gri.png",
  "./assets/img/rozet-final.png",
  "./assets/img/rozet-final-gri.png",
  "./assets/video/tegm-intro.mp4",
];

// Günlerin videoları (hazır oldukça eklenir)
const DAY_ASSETS = [
  "./assets/video/sevgi-1.mp4",
  "./assets/video/sevgi-1-poster.jpg",
  "./assets/video/sevgi-1-son.jpg",
  "./assets/video/sevgi-1.2.mp4",
  "./assets/video/sevgi-1.2-poster.jpg",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(VERSION).then(async (c) => {
      await c.addAll(CORE);
      // Videolar tek tek; biri eksikse uygulama yine kurulur.
      await Promise.all(DAY_ASSETS.map((u) => c.add(u).catch(() => {})));
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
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

  // Önce önbellek, yoksa ağ (ve önbelleğe ekle)
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) =>
      hit || fetch(req).then((res) => {
        if (res.ok && res.status === 200) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => (req.mode === "navigate" ? caches.match("./index.html") : Response.error()))
    )
  );
});
