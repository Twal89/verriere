/* Fait marcher l’appli sans connexion.
   Elle cherche toujours la version la plus récente en ligne, et ne se sert de la copie
   gardée sur l’appareil que si le réseau ne répond pas. Rien à changer à chaque mise à jour. */
const COPIE = 'copie-3';
const FICHIERS = ['./', 'index.html', 'donnees.xlsx', 'manifest.json', 'police-texte.woff2', 'police-titre.woff2', 'police-italique.woff2', 'icone-180.png', 'icone-192.png', 'icone-512.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(COPIE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(l => Promise.all(l.filter(n => n.startsWith('copie-') && n !== COPIE).map(n => caches.delete(n)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const copie = await caches.open(COPIE);
    const enLigne = fetch(r.url, { cache: 'no-cache' }).then(rep => { if (rep.ok) copie.put(r.url.split('#')[0], rep.clone()); return rep; });
    const gardee = () => copie.match(r.url.split('#')[0], { ignoreSearch: true });
    try {
      /* réseau très lent : au bout de 4 secondes, on montre la copie si elle existe */
      return await Promise.race([enLigne, new Promise((_, non) => setTimeout(async () => (await gardee()) && non(), 4000))]);
    } catch {
      return (await gardee()) || (r.mode === 'navigate' ? copie.match('index.html') : null) || Response.error();
    }
  })());
});
