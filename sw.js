/* Service worker da área administrativa ZER01.
   Guarda só a "casca" do app (página, ícones). Dados, login e respostas
   do banco vêm sempre da internet e nunca ficam guardados aqui. */
const CACHE = "zer01-admin-v1";
const CASCA = ["./", "index.html", "manifest.webmanifest", "logo.png",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CASCA)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return; // Supabase, fontes e bibliotecas: direto da rede

  if (req.mode === "navigate") {
    // página: rede primeiro (pega atualizações); cache só se estiver sem internet
    e.respondWith(
      fetch(req).then(r => {
        const copia = r.clone();
        caches.open(CACHE).then(c => c.put("index.html", copia));
        return r;
      }).catch(() => caches.match("index.html"))
    );
    return;
  }

  // ícones e demais arquivos: cache primeiro
  e.respondWith(caches.match(req).then(h => h || fetch(req)));
});
