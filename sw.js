/* Hors ligne : une copie du site reste sur l'appareil.
   La page est demandée au réseau. Si elle n'est pas arrivée en entier au bout de 5 s (réseau lent, ou qui ne répond plus),
   on sert la copie gardée : jamais de page à moitié chargée ; la page neuve finit d'arriver en fond, pour l'ouverture suivante.
   Sans réseau, on sert la copie. Les autres fichiers viennent de la copie, mise à jour en arrière-plan.
   Quand la copie a été servie et que la page neuve, arrivée ensuite, est différente, la page affichée le sait (message « neuve ») :
   elle propose de recharger.
   Les scripts et la feuille de style (r/…) ont un nom qui change avec leur contenu : ils sont gardés à l'installation, servis
   depuis la copie sans passer par le réseau, et seuls ceux d'une version neuve sont téléchargés. */
const CACHE = "revisions-20261222-225121", PAGE = "revisions-page", DELAI = 5000;
const FICHIERS = ["manifest.webmanifest", "icone-192.png", "icone-512.png", "feuilles/feuille-a4-algo.pdf", "feuilles/feuille-a4-ocaml.pdf", "r/style.3f7e871ea6.css", "r/gen-lin.a73e91d7ce.js", "r/gen-ana.6f242158c2.js", "r/gen-algo.3e8bf8091e.js", "r/gen-rai.1b01630a2d.js", "r/gen-geo.0251ca686a.js", "r/gen-calc.13321e6640.js", "r/gen-pf.72cd8cb957.js", "r/gen-usi.5e3be3a01b.js", "r/lecons-debutant.2556780a81.js", "r/gen-index.8e49193559.js", "r/geo.fcd10db6b6.js", "r/outils.217c564715.js", "r/geo-c1.22b0f9c5ff.js", "r/geo-c2.4ca23ac17a.js", "r/geo-c3.53394caef9.js", "r/geo-entrainement.c362ffcda2.js", "r/geo-c5.692aea3321.js", "r/geo-couleurs.2c0627ca1d.js", "r/matiere-geo.fc95da18a9.js", "r/matiere-algo.58605f3eaf.js", "r/matiere-pf.f40c4c6a6e.js", "r/matiere-calc.7ba1bc6695.js", "r/matiere-lin.b199adffad.js", "r/matiere-ana.b40d1e5ac6.js", "r/matiere-rai.1230f2c264.js", "r/matiere-usi.1927900036.js", "r/matiere-aut.9840ccb7cc.js", "r/rappels.4b815a1378.js", "r/exos-cc2-api.da16c38a92.js", "r/lecons-geo.4d1f6db521.js", "r/lecons-algo.ec8ed4e960.js", "r/lecons-pf.18c0ab29f0.js", "r/lecons-calc.ccab786bc5.js", "r/lecons-lin.98da7980e8.js", "r/lecons-ana.7c15cdbbaa.js", "r/lecons-rai.9b95948355.js", "r/lecons-usi.04b08dd018.js", "r/lecons-clair.0896945a02.js", "r/lexique.bae8329d6c.js", "r/generateurs.7d78d3cf7d.js", "r/gen-aut.13d5294bf9.js", "r/lecons-aut.6af88ef51d.js", "r/apprendre.aa54570c60.js", "r/entrainement.7aa00f0123.js", "r/express-ana.4d3f71a05c.js", "r/express-algo.03d43754ca.js", "r/express-rai.748f57f390.js", "r/express-geo.7a2a00ce3e.js", "r/express-calc.9682632082.js", "r/express-pf.99c6bf68c7.js", "r/express-usi.7458ccc836.js", "r/express-lin.07369e7824.js", "r/express-aut.cdb4ace3d7.js", "r/express-cc2-api.e63c1fe2b2.js", "r/express.983319ffa4.js", "r/journee.03998fc54f.js", "r/annee.2b4aa16e38.js", "r/avance.5170d60f03.js", "r/app.0e7becbaa6.js"];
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
