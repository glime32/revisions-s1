/* Hors ligne : une copie du site reste sur l'appareil.
   La page est demandée au réseau. Si elle n'est pas arrivée en entier au bout de 5 s (réseau lent, ou qui ne répond plus),
   on sert la copie gardée : jamais de page à moitié chargée ; la page neuve finit d'arriver en fond, pour l'ouverture suivante.
   Sans réseau, on sert la copie. Les autres fichiers viennent de la copie, mise à jour en arrière-plan.
   Quand la copie a été servie et que la page neuve, arrivée ensuite, est différente, la page affichée le sait (message « neuve ») :
   elle propose de recharger.
   Les scripts et la feuille de style (r/…) ont un nom qui change avec leur contenu : ils sont gardés à l'installation, servis
   depuis la copie sans passer par le réseau, et seuls ceux d'une version neuve sont téléchargés. */
const CACHE = "revisions-20261224-234213", PAGE = "revisions-page", DELAI = 5000;
const FICHIERS = ["manifest.webmanifest", "icone-192.png", "icone-512.png", "feuilles/feuille-a4-algo.pdf", "feuilles/feuille-a4-ocaml.pdf", "r/style.0940b44b92.css", "r/gen-lin.231d448b54.js", "r/gen-ana.8409f93598.js", "r/gen-algo.e2567fdd96.js", "r/gen-rai.1b01630a2d.js", "r/gen-geo.910568a347.js", "r/gen-calc.13321e6640.js", "r/gen-pf.9a584bd872.js", "r/gen-usi.5e3be3a01b.js", "r/lecons-debutant.3953a34c60.js", "r/gen-index.62065e7047.js", "r/geo.35678a422d.js", "r/outils.6720f89734.js", "r/geo-c1.c3623c5387.js", "r/geo-c2.91184e11c0.js", "r/geo-c3.7d97d788e8.js", "r/geo-entrainement.9f9a7f8b32.js", "r/geo-c5.6225c25b69.js", "r/geo-couleurs.2c0627ca1d.js", "r/matiere-geo.6dabc9316d.js", "r/matiere-algo.55a0695cf2.js", "r/matiere-pf.69c36aed1b.js", "r/matiere-calc.3b5ca28dfb.js", "r/matiere-lin.7f5fe1f5e2.js", "r/matiere-ana.c201495c59.js", "r/matiere-rai.1230f2c264.js", "r/matiere-usi.7912d7f91b.js", "r/matiere-aut.a84dd09ed3.js", "r/rappels.a629f1357c.js", "r/exos-cc2-api.da16c38a92.js", "r/lecons-geo.a3a4e63eb4.js", "r/lecons-algo.ae7a65bb55.js", "r/lecons-pf.7a8a0f96f3.js", "r/lecons-calc.7d98df831e.js", "r/lecons-lin.46324c8195.js", "r/lecons-ana.ef3baa841f.js", "r/lecons-rai.9b95948355.js", "r/lecons-usi.e2e1bf4ca6.js", "r/lecons-clair.0896945a02.js", "r/lexique.bae8329d6c.js", "r/generateurs.e742a0456d.js", "r/gen-aut.7da5e31049.js", "r/lecons-aut.e65f327d42.js", "r/apprendre.231732d753.js", "r/entrainement.981e35d704.js", "r/express-ana.0808308bf3.js", "r/express-algo.9a6edf07b8.js", "r/express-rai.748f57f390.js", "r/express-geo.7c64b7fe61.js", "r/express-calc.b0812ac32c.js", "r/express-pf.48dee3cef3.js", "r/express-usi.75314e39ed.js", "r/express-lin.2a7a81084d.js", "r/express-aut.24963c7382.js", "r/express-cc2-api.e63c1fe2b2.js", "r/express.e7bec414d1.js", "r/activite.d12027ee91.js", "r/journee.4f4f95f7a4.js", "r/annee.6031356959.js", "r/mois.14d4297307.js", "r/avance.e10376e5da.js", "r/mini.4f3c25bd2e.js", "r/chapitres.c1fc354ebd.js", "r/app.d81bd518b3.js"];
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
/* GitHub Pages change l'etag de tous les fichiers à chaque publication : sans ça, tout le site (3 Mo) serait retéléchargé à chaque fois */
const garde = async (c, f) => { const deja = f.startsWith("r/") && await caches.match(f); return deja ? c.put(f, deja) : c.add(f); };
self.addEventListener("install", e => { e.waitUntil(Promise.all([caches.open(CACHE).then(c => Promise.all(FICHIERS.map(f => garde(c, f)))), gardePage()]).then(() => pageDeLaVersion().catch(() => {}))); self.skipWaiting(); });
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
    /* une demande à part : fetch(r) est annulée par le navigateur dès que la copie est servie, la page neuve n'arriverait jamais */
    const neuve = page.then(c => fetch(r.url, { cache: r.cache }).then(async rep => { if (rep && rep.ok && await versionOk(rep.clone())) await c.put("index.html", rep.clone()); return rep; }));
    e.waitUntil(neuve.catch(() => {}));
    e.respondWith(page.then(c => c.match("index.html")).then(copie => !copie ? neuve : Promise.race([
      neuve.then(rep => rep && rep.ok ? rep : copie, () => copie),
      new Promise(ok => setTimeout(() => ok(copie), DELAI))]).then(rep => { if (rep === copie) prevenir(e, copie.clone(), neuve); return rep; })));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c => {
    const enCache = await c.match(r, { ignoreSearch: true });
    if (enCache && new URL(r.url).pathname.includes("/r/")) return enCache;
    const reseau = fetch(r).then(rep => { if (rep && rep.ok) c.put(r, rep.clone()); return rep; }).catch(() => enCache);
    return enCache || reseau;
  }));
});
