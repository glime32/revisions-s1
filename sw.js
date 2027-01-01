/* Hors ligne : une copie du site reste sur l'appareil.
   À l'ouverture, on sert tout de suite la copie gardée (son choix VSR1a du 26/12) ; la page neuve arrive en fond, pour l'ouverture suivante.
   Quand elle est différente, la page affichée le sait (message « neuve ») : elle propose de recharger. Recharger attend le réseau,
   5 s au plus : sinon la ligne « Nouvelle version » redonnerait l'ancienne tant que la neuve n'est pas installée.
   Une version s'installe en entier ou pas du tout : la page gardée va toujours avec ses fichiers, et un essai coupé reprend à l'ouverture suivante.
   Les scripts et la feuille de style (r/…) ont un nom qui change avec leur contenu : ils sont gardés à l'installation, servis
   depuis la copie sans passer par le réseau, et seuls ceux d'une version neuve sont téléchargés. */
const CACHE = "revisions-20270101-212113", PAGE = "revisions-page";
const FICHIERS = ["manifest.webmanifest", "icone-192.png", "icone-512.png", "feuilles/feuille-a4-algo.pdf", "feuilles/feuille-a4-ocaml.pdf", "r/style.c2a163408a.css", "r/gen-lin.231d448b54.js", "r/gen-ana.8409f93598.js", "r/gen-algo.e2567fdd96.js", "r/gen-rai.1b01630a2d.js", "r/gen-geo.910568a347.js", "r/gen-calc.13321e6640.js", "r/gen-pf.ae899c3572.js", "r/gen-usi.5e3be3a01b.js", "r/lecons-debutant.bff7be952f.js", "r/gen-index.755954369e.js", "r/apercu.8dc0a107bf.js", "r/geo.35678a422d.js", "r/outils.5a206c1a6a.js", "r/geo-c1.c3623c5387.js", "r/geo-c2.91184e11c0.js", "r/geo-c3.7d97d788e8.js", "r/geo-entrainement.5c4ddb9050.js", "r/geo-c5.4a605015e6.js", "r/geo-couleurs.2c0627ca1d.js", "r/matiere-geo.7c3e61f536.js", "r/matiere-algo.7d5516847d.js", "r/matiere-pf.65ecb67ba4.js", "r/matiere-calc.c3982a57dc.js", "r/matiere-lin.7b05d9cff2.js", "r/matiere-ana.bbe13faab9.js", "r/matiere-rai.1230f2c264.js", "r/matiere-usi.1b660245fc.js", "r/matiere-aut.16214fb9a0.js", "r/rappels.77e4e3c020.js", "r/feuille-1h.7bcac1884f.js", "r/f1h-lin.7fdebc2271.js", "r/f1h-ana.383c4325f5.js", "r/f1h-algo.0a378015a2.js", "r/f1h-pf.beebbec6a1.js", "r/f1h-calc.a0ea4d3638.js", "r/f1h-geo.30fef24d6e.js", "r/f1h-usi.9b035b2d73.js", "r/exos-cc2-api.da16c38a92.js", "r/lecons-geo.a3a4e63eb4.js", "r/lecons-algo.ae7a65bb55.js", "r/lecons-pf.5beeeed89a.js", "r/lecons-calc.c110d18231.js", "r/lecons-lin.98269f3ba2.js", "r/lecons-ana.10d3c2c116.js", "r/lecons-rai.9b95948355.js", "r/lecons-usi.e2e1bf4ca6.js", "r/lecons-clair.7722a82698.js", "r/lexique.626146d30f.js", "r/generateurs.e742a0456d.js", "r/gen-aut.7da5e31049.js", "r/f1h-aut.f00aae605b.js", "r/lecons-aut.e65f327d42.js", "r/apprendre.0fcfb6338e.js", "r/entrainement.f5944251da.js", "r/express-ana.603f5ee515.js", "r/express-algo.e25c95177f.js", "r/express-rai.748f57f390.js", "r/express-geo.030895d70a.js", "r/express-calc.f9fc1e98fb.js", "r/express-pf.b1c548d60f.js", "r/express-usi.74d9453632.js", "r/express-lin.1638bf8282.js", "r/express-aut.9e3bdd66a7.js", "r/express-cc2-api.e63c1fe2b2.js", "r/express.ba6145e569.js", "r/eval-algo.6e8b484625.js", "r/eval-ana.a6b673d169.js", "r/eval-aut.6f6bfb6c7c.js", "r/eval-calc.998c773884.js", "r/eval-geo.6df5f89606.js", "r/eval-lin.cc3060c9c1.js", "r/eval-pf.46ff5bf3e2.js", "r/eval-usi.f47ed64d57.js", "r/evaluation.8d29401f94.js", "r/activite.e5bc94efe4.js", "r/journee.74d8a6792d.js", "r/annee.6031356959.js", "r/mois.14d4297307.js", "r/videos.83491bea42.js", "r/mes-videos-liste.b2ed2a4b51.js", "r/mes-videos.5ba48d06b4.js", "r/avance.e10376e5da.js", "r/mini.a510bc9985.js", "r/chapitres.08045a2cb7.js", "r/app.dab413f8a5.js"];
const prevenir = (e, copie, neuve) => e.waitUntil(neuve.then(async rep => {
  if (!rep || !rep.ok) return;
  const a = copie.headers.get("etag"), b = rep.headers.get("etag");
  if (a && a === b || await copie.text() === await rep.text()) return;
  const ici = e.resultingClientId && await self.clients.get(e.resultingClientId);
  (ici ? [ici] : await self.clients.matchAll({ type: "window" })).forEach(c => c.postMessage({ k: "neuve" }));
}).catch(() => {}));
const gardePage = async () => {
  const c = await caches.open(PAGE);
  if (await c.match("index.html")) return;
  const ancienne = await caches.match("index.html");
  if (ancienne) await c.put("index.html", ancienne); else await c.add("index.html");
};
/* la copie de la page doit aller avec les fichiers gardés : à l'installation, on garde la page de cette version, ou on renonce */
const pageDeLaVersion = async () => { const rep = await fetch("index.html", { cache: "reload" }); if (!rep.ok || !await versionOk(rep.clone())) throw new Error("page d'une autre version"); await (await caches.open(PAGE)).put("index.html", rep); };
/* GitHub Pages change l'etag de tous les fichiers à chaque publication : sans ça, tout le site (3 Mo) serait retéléchargé à chaque fois */
const garde = async (c, f) => { const deja = f.startsWith("r/") && await caches.match(f); return deja ? c.put(f, deja) : c.add(f); };
self.addEventListener("install", e => { e.waitUntil(Promise.all([caches.open(CACHE).then(c => Promise.all(FICHIERS.map(f => garde(c, f)))), gardePage()]).then(pageDeLaVersion)); self.skipWaiting(); });
/* les deux versions d'avant restent : une page déjà ouverte a encore besoin de ses fichiers chargés à la demande, que le serveur n'a plus */
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE && n !== PAGE).sort().slice(0, -2).map(n => caches.delete(n))))); self.clients.claim(); });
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
    /* une demande à part : fetch(r) est annulée par le navigateur dès que la copie est servie, la page neuve n'arriverait jamais.
       Arrivée en retard, elle n'écrase pas celle d'une version plus neuve en cours d'installation */
    const neuve = page.then(c => fetch(r.url, { cache: r.cache }).then(async rep => { if (rep && rep.ok && await versionOk(rep.clone()) && !self.registration.installing && !self.registration.waiting) await c.put("index.html", rep.clone()); return rep; }));
    e.waitUntil(neuve.catch(() => {}));
    const attente = /^(no-cache|reload)$/.test(r.cache) ? 5000 : 0;
    e.respondWith(page.then(c => c.match("index.html")).then(copie => !copie ? neuve : Promise.race([
      neuve.then(rep => rep && rep.ok ? rep : copie, () => copie),
      new Promise(ok => setTimeout(() => ok(copie), attente))]).then(rep => { if (rep === copie) prevenir(e, copie.clone(), neuve); return rep; })));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c => {
    const fixe = new URL(r.url).pathname.includes("/r/"), enCache = await c.match(r, { ignoreSearch: true }) || fixe && await caches.match(r, { ignoreSearch: true });
    if (enCache && fixe) return enCache;
    const reseau = fetch(r).then(rep => { if (rep && rep.ok) c.put(r, rep.clone()); return rep; }).catch(() => enCache);
    return enCache || reseau;
  }));
});
