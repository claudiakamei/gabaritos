// Guarda o aplicativo no aparelho para abrir sem internet. Ao mudar algo, aumente VERSAO (e o número no rodapé do index.html).
const VERSAO = "gabaritos-v11";
const ARQUIVOS = ["./", "index.html", "pdf.min.js", "pdf.worker.min.js", "supabase.min.js", "manifest.webmanifest", "icone.svg"];

self.addEventListener("install", e => e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Com internet, sempre a versão mais nova (e atualiza a cópia guardada); sem internet, a cópia guardada.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" }).then(r => {
      if (r.ok) { const copia = r.clone(); caches.open(VERSAO).then(c => c.put(e.request, copia)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});
