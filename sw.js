// Guarda o aplicativo no aparelho para abrir sem internet. Ao mudar algo, aumente VERSAO.
const VERSAO = "gabaritos-v4";
const ARQUIVOS = ["./", "index.html", "pdf.min.js", "pdf.worker.min.js", "supabase.min.js", "manifest.webmanifest", "icone.svg"];

self.addEventListener("install", e => e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
