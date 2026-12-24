/* Hors ligne : une copie du site reste sur l'appareil.
   La page est demandée au réseau. Si elle n'est pas arrivée en entier au bout de 5 s (réseau lent, ou qui ne répond plus),
   on sert la copie gardée : jamais de page à moitié chargée ; la page neuve finit d'arriver en fond, pour l'ouverture suivante.
   Sans réseau, on sert la copie. Les autres fichiers viennent de la copie, mise à jour en arrière-plan.
   Quand la copie a été servie et que la page neuve, arrivée ensuite, est différente, la page affichée le sait (message « neuve ») :
   elle propose de recharger.
   Les scripts et la feuille de style (r/…) ont un nom qui change avec leur contenu : ils sont gardés à l'installation, servis
   depuis la copie sans passer par le réseau, et seuls ceux d'une version neuve sont téléchargés. */
const CACHE = "revisions-20261224-042818", PAGE = "revisions-page", DELAI = 5000;
const FICHIERS = ["manifest.webmanifest", "icone-192.png", "icone-512.png", "feuilles/feuille-a4-algo.pdf", "feuilles/feuille-a4-ocaml.pdf", "r/style.d5d37ecd42.css", "r/gen-lin.e03d3b2987.js", "r/gen-ana.8409f93598.js", "r/gen-algo.e2567fdd96.js", "r/gen-rai.1b01630a2d.js", "r/gen-geo.6e3567c9f1.js", "r/gen-calc.13321e6640.js", "r/gen-pf.9a584bd872.js", "r/gen-usi.5e3be3a01b.js", "r/lecons-debutant.e4aa5c3b2d.js", "r/gen-index.62065e7047.js", "r/geo.fcd10db6b6.js", "r/outils.217c564715.js", "r/geo-c1.22b0f9c5ff.js", "r/geo-c2.4ca23ac17a.js", "r/geo-c3.53394caef9.js", "r/geo-entrainement.c362ffcda2.js", "r/geo-c5.692aea3321.js", "r/geo-couleurs.2c0627ca1d.js", "r/matiere-geo.2fa58e29b3.js", "r/matiere-algo.a69ad591a3.js", "r/matiere-pf.a4fe794982.js", "r/matiere-calc.73cf942dae.js", "r/matiere-lin.76006cbb28.js", "r/matiere-ana.ffd196588e.js", "r/matiere-rai.1230f2c264.js", "r/matiere-usi.d86e073219.js", "r/matiere-aut.0fc797f81e.js", "r/rappels.d5f399b681.js", "r/exos-cc2-api.da16c38a92.js", "r/lecons-geo.4d1f6db521.js", "r/lecons-algo.c097e1eaa4.js", "r/lecons-pf.7a8a0f96f3.js", "r/lecons-calc.ccab786bc5.js", "r/lecons-lin.4b104f9c29.js", "r/lecons-ana.92800fbad6.js", "r/lecons-rai.9b95948355.js", "r/lecons-usi.b1033d81eb.js", "r/lecons-clair.0896945a02.js", "r/lexique.bae8329d6c.js", "r/generateurs.e742a0456d.js", "r/gen-aut.c99e1eb8ee.js", "r/lecons-aut.ec64dbfdcb.js", "r/apprendre.d522afdbf5.js", "r/entrainement.981e35d704.js", "r/express-ana.0808308bf3.js", "r/express-algo.9a6edf07b8.js", "r/express-rai.748f57f390.js", "r/express-geo.ec6a3e40a8.js", "r/express-calc.b0812ac32c.js", "r/express-pf.cc46ec854b.js", "r/express-usi.e4393a7fbc.js", "r/express-lin.2a7a81084d.js", "r/express-aut.83ec006c34.js", "r/express-cc2-api.e63c1fe2b2.js", "r/express.e7bec414d1.js", "r/activite.d12027ee91.js", "r/journee.4f4f95f7a4.js", "r/annee.6031356959.js", "r/mois.14d4297307.js", "r/avance.e10376e5da.js", "r/mini.d79151fae5.js", "r/chapitres.c1fc354ebd.js", "r/app.efbb33c2f4.js"];
const prevenir = (e, copie, neuve) => e.waitUntil(neuve.then(async rep => {
  if (!rep || !rep.ok) return;
  const a = copie.headers.get("etag"), b = rep.headers.get("etag");
  if (a && b ? a === b : await copie.text() === await rep.text()) return;
  const ici = e.resultingClientId && await self.clients.get(e.resultingClientId);
  (ici ? [ici] : await self.clients.matchAll({ type: "window" })).forEach(c => c.postMessage({ k: "neuve" }));
}).catch(() => {}));
const gardePage = async () => {
  const c = await caches.open(PAGE);
  if (await c.match("index.html")) return;
  const ancienne = await caches.match("index.html");
  if (ancienne) await c.put("index.html", ancienne); else await c.add("index.html");
};
/* la copie de la page doit aller avec les fichiers gardés : à l'installation, on garde la page de cette version */
const pageDeLaVersion = async () => { const rep = await fetch("index.html", { cache: "reload" }); if (rep.ok) await (await caches.open(PAGE)).put("index.html", rep); };
self.addEventListener("install", e => { e.waitUntil(Promise.all([caches.open(CACHE).then(c => c.addAll(FICHIERS)), gardePage()]).then(() => pageDeLaVersion().catch(() => {}))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE && n !== PAGE).map(n => caches.delete(n))))); self.clients.claim(); });
/* une page neuve n'est gardée hors ligne que si tous ses fichiers r/… sont déjà dans la copie, ceux chargés à la demande compris */
const versionOk = async rep => { const t = await rep.text(), L = [...t.matchAll(/"(r\/[^"]+)"/g)].map(m => m[1]), c = await caches.open(CACHE);
  for (const f of L) if (!await c.match(f)) return false; return true; };
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  if (r.mode === "navigate") {
    const ici = new URL(r.url).pathname, base = new URL("./", location).pathname;
    if (ici !== base && ici !== base + "index.html") return;
    const page = caches.open(PAGE);
    const neuve = page.then(c => fetch(r).then(async rep => { if (rep && rep.ok && await versionOk(rep.clone())) await c.put("index.html", rep.clone()); return rep; }));
    e.waitUntil(neuve.catch(() => {}));
    e.respondWith(page.then(c => c.match("index.html")).then(copie => !copie ? neuve : Promise.race([
      neuve.then(rep => rep && rep.ok ? rep : copie, () => copie),
      new Promise(ok => setTimeout(() => ok(copie), DELAI))]).then(rep => { if (rep === copie) prevenir(e, copie.clone(), neuve); return rep; })));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c => {
    const enCache = await c.match(r, { ignoreSearch: true });
    const reseau = fetch(r).then(rep => { if (rep && rep.ok) c.put(r, rep.clone()); return rep; }).catch(() => enCache);
    return enCache || reseau;
  }));
});
