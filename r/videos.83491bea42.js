/* Vidéos (sa demande du 29/12) : #/videos, une seule vidéo « à voir maintenant », puis la liste dans l'ordre des examens.
   Le lecteur note ce qui est vraiment lu ({k:"vid", v, vu, w, p}), activite.js en compte 75 %. Rien ne vient de son historique YouTube.
   Vidéos choisies en lisant leurs sous-titres à côté de ses cours : deb et fin (en secondes) enlèvent ce qui est hors programme.
   b : en bas de la matière, jamais proposée d'office (sa demande du 29/12 au soir : le niveau de l'examen d'abord). 1 : les bases ; 2 : au cas où.
   q : des questions du quiz ou des leçons, par leur empreinte (hq d'app.js), ou écrites ici, avec leurs réponses refaites par tools/verif-videos.js. Contrôle : tools/verif-videos.js. */
(function(){
"use strict";
const EXT=window.EXT;if(!EXT)return;
const L=[
{s:"lin",id:"9Fk3rWP6NsU",t:"Inverser une matrice avec une relation",qui:"jaicompris Maths",dur:651,q:[
  {q:"A² = 3A + 4I. Que vaut A⁻¹ ? (janvier 2024, ex. 4)",o:["¼(A − 3I)","¼(3I − A)","A − 3I","¼(A + 3I)"],a:0,e:"A² − 3A = 4I, donc A(A − 3I) = 4I, et A × ¼(A − 3I) = I.",link:"lin-inv-relation"},
  {q:"A² − 5A = −6I. Quelle écriture est correcte ?",o:["A(A − 5I) = −6I","A(A − 5) = −6I","A(A − 5I) = −6","(A − 5)² = −6I"],a:0,e:"On ne peut pas enlever un nombre à une matrice : en mettant A en facteur, 5A devient A × 5I.",link:"lin-inv-relation"},
  "cn2stm"],
 n:"L'exercice 4 de janvier 2024 sur une matrice 2 × 2. Le geste à savoir faire seul : mettre A en facteur, avec 3I et pas 3."},
{s:"lin",id:"WxP8QCq2hTQ",t:"La matrice d'une projection orthogonale sur un plan",qui:"Hans Amble",dur:415,q:[
  {q:"P est le plan x + y + z = 0. Quel est le projeté orthogonal de v = (3, 0, 0) sur P ?",o:["(2, −1, −1)","(1, 1, 1)","(1, −2, −2)","(3, −3, 0)"],a:0,e:"n = (1, 1, 1) et λ = (v · n)/(n · n) = 3/3 = 1. Le projeté est v − λn = (2, −1, −1). (1, −2, −2) est le symétrique.",link:"lin-projection"},
  "wfn9x4","x3my5k"],
 n:"L'exercice 5 du TD 5, en 7 min : le vecteur normal n, puis v − λn, puis la matrice. La seule formule à retenir est λ = (v · n)/(n · n)."},
{s:"lin",id:"QEMHpanH1bA",t:"Une projection puis une symétrie, en cinq questions",qui:"Algèbre Prépa",dur:1088,q:[
  {q:"f est linéaire et f ∘ f = f. On écrit v = f(v) + (v − f(v)). Où est v − f(v) ?",o:["dans Ker(f)","dans Im(f)","dans les deux","dans aucun des deux"],a:0,e:"f(v − f(v)) = f(v) − f(f(v)) = f(v) − f(v) = 0.",link:"lin-projection"},
  {q:"p est la projection sur F parallèlement à G, s la symétrie par rapport à F parallèlement à G. Que vaut s(v) ? (TD 5, ex. 3)",o:["2p(v) − v","v − 2p(v)","v − p(v)","p(v) − v"],a:0,e:"Avec v = a + b, a dans F et b dans G : p(v) = a et s(v) = a − b = 2a − v. Dans la vidéo, la symétrie est par rapport au noyau : le signe change.",link:"lin-projection"},
  {q:"f(x, y, z) = (x, y + z, 0). Quel est l'ensemble des u tels que f(u) = u ? (TD 5, ex. 6)",o:["le plan z = 0","le plan y + z = 0","la droite Vect((0, 1, −1))","la droite Vect((1, 0, 0))"],a:0,e:"(x, y + z, 0) = (x, y, z) donne z = 0, et rien d'autre. La droite Vect((0, 1, −1)) est le noyau.",link:"lin-projection"}],
 n:"Le TD 5 et l'exercice 7 de janvier 2026. De 10:24 à 13:05, il compte avec des dimensions, absentes de ton cours : saute ce passage. À la place, montre que tout vecteur s'écrit d'une seule façon w + w′, comme dans le TD."},
{s:"lin",id:"1b9FtX4sCmQ",t:"La distance d'un point à un plan",qui:"Yvan Monka",dur:813,q:[
  {q:"P est le plan x − y + z = 0 et M = (1, 2, 4). Quel est le projeté orthogonal H de M sur P ?",o:["(0, 3, 3)","(2, 1, 5)","(1, −1, 1)","(0, 1, 3)"],a:0,e:"n = (1, −1, 1), n · M = 3 et n · n = 3, donc H = M − n = (0, 3, 3). Vérification : 0 − 3 + 3 = 0.",link:"lin-ortho"},
  "tm0gzl"],
 n:"Le chapitre 7 : la distance de M à P est la longueur MH, avec H le projeté. Il cherche H avec trois produits scalaires. Ton cours va plus vite quand le plan passe par l'origine : H = M − λn, et tu trouves λ en écrivant que H est dans P."},
{s:"lin",id:"M6dyV7sUU-k",b:2,t:"Noyau et image, trois exercices",qui:"Méthode Maths",dur:1306,q:[
  {q:"f(x, y, z) = (x − y, y − z, z − x). Que vaut Ker(f) ?",o:["Vect((1, 1, 1))","{(0, 0, 0)}","Vect((1, −1, 0))","Vect((1, 1, 0), (0, 1, 1))"],a:0,e:"f(x, y, z) = 0 donne x = y, y = z et z = x. Les solutions sont les (x, x, x), donc Vect((1, 1, 1)).",link:"lin-ker-im"},
  {q:"Même f : (x, y, z) ↦ (x − y, y − z, z − x). Quand est-ce que (a, b, c) est dans Im(f) ?",o:["a + b + c = 0","a = b = c","a − b + c = 0","toujours : f est surjective"],a:0,e:"(x − y) + (y − z) + (z − x) = 0, donc il faut a + b + c = 0. Et ça suffit : avec z = 0, y = b et x = a + b, on retrouve (a, b, c).",link:"lin-ker-im"},
  {q:"f : ℝ³ → ℝ³ est linéaire, de matrice A. Que suffit-il de montrer pour que f − Id soit bijective ? (janvier 2024, ex. 6)",o:["A − I₃ est inversible","A est inversible","Ker(f) = {0}","A est différente de I₃"],a:0,e:"La matrice de f − Id est A − I₃. Une application linéaire de ℝ³ dans ℝ³ est bijective quand sa matrice est inversible.",link:"lin-ker-im"}],
 n:"Au cas où : le noyau n'a été vu ni en cours magistral ni dans le poly, seulement au TD 5 (exercices 10 et 11) et dans les examens de janvier 2024 et 2026. Il parle de « dimension » et de « théorème du rang », absents de ton cours. Garde sa deuxième méthode, sans eux : les images de (1, 0, 0), (0, 1, 0) et (0, 0, 1) engendrent Im(f). Une erreur à 19 min : h va de ℝ² dans ℝ⁴, elle n'est pas surjective."},

{s:"lin",id:"QpwkRmrMWgc",b:1,t:"La matrice d'une application linéaire",qui:"Exo7Math",dur:1351,deb:340,fin:516,q:["gxcs2","1fg4rdt","360x"],
 n:"Un seul exemple, de ℝ³ dans ℝ². Chaque colonne est l'image d'un vecteur de la base canonique. Le reste de la vidéo change de base : ce n'est pas dans ton cours."},
{s:"lin",id:"D3sb178BSqw",b:2,t:"Trouver le noyau, et dire si f est injective",qui:"jaicompris Maths",dur:582,fin:476,q:["1ry4w5d","5z61kq","7joojl"],
 n:"Au cas où, plus simple que l'autre : on résout f(u) = 0, puis on écrit la réponse avec Vect. Coupée avant le théorème du rang, absent de ton cours : pour l'image, garde la méthode de ta leçon, avec les équations."},
{s:"lin",id:"DalK5o-DHB4",b:1,t:"L'inverse d'une matrice",qui:"Exo7Math",dur:542,q:["ymps1x","1wq6rhe","8dulo1"],
 n:"La formule pour une matrice 2 × 2, puis le pivot sur (A | I₃), la double matrice de ton cours."},
{s:"lin",id:"oxTywIAVJZY",b:1,t:"Famille libre ou liée",qui:"Exo7Math",dur:565,q:["w7t71e","1n5d4ip","f1cej"],
 n:"On écrit une combinaison égale à 0, et on résout. Là où il dit « K-espace vectoriel E », lis ℝⁿ. L'exemple avec des polynômes n'est pas à savoir."},
{s:"lin",id:"yjRUTRc35yQ",b:1,t:"Trouver une base d'un sous-espace",qui:"Bibmath",dur:559,q:["1vodlrj","11r23vf","1eol5la"],
 n:"Quatre exemples complets : deux avec des équations, deux avec des vecteurs. Il parle de « dimension » : c'est le nombre de vecteurs de la base, un mot que ton cours n'emploie pas."},

{s:"ana",id:"ex-wrUJNpPE",t:"Suites adjacentes, deux exercices",qui:"Le Chemin de la Prépa",dur:703,fin:655,q:["1sm0vul","mxyigk"],
 n:"Deux suites adjacentes valaient 8 points en janvier 2026. Le deuxième exercice (dès 4 min) est presque celui du CC1 de 2025 : les mêmes formules, uₙ + vₙ constante, puis la limite commune. Écris chaque différence toi-même avant lui."},
{s:"ana",id:"QbiDbn9nbjc",t:"Étudier une suite récurrente",qui:"Bibmath",dur:1034,q:[
  {q:"f est croissante sur I, f(I) ⊂ I, u₀ est dans I et u₁ ≤ u₀. Que peut-on dire de la suite uₙ₊₁ = f(uₙ) ?",o:["Elle est décroissante","Elle est croissante","Elle tend vers −∞","Rien, il faut calculer u₂"],a:0,e:"Par récurrence : si uₙ₊₁ ≤ uₙ, alors f(uₙ₊₁) ≤ f(uₙ) car f est croissante, donc uₙ₊₂ ≤ uₙ₊₁.",link:"ana-monotone"},
  {q:"u₀ = 0 et uₙ₊₁ = √(uₙ + 2). Quelle est la limite de (uₙ) ?",o:["2","−1","√2","+∞"],a:0,e:"(uₙ) est croissante et majorée par 2, donc elle converge vers ℓ ≥ 0 avec ℓ = √(ℓ + 2), soit ℓ² − ℓ − 2 = 0 : ℓ = 2 ou ℓ = −1. Seul 2 est positif.",link:"ana-monotone"},
  "158jrkw"],
 n:"L'exercice qui tombe : trouver un intervalle stable, le sens de variation, puis la limite. Fais le premier exemple (jusqu'à 7 min 30) sur papier avant lui. À la toute fin, il échange les deux limites : u₂ₙ tend vers 1, u₂ₙ₊₁ vers 0."},
{s:"ana",id:"K3mrsi5kK5Q",t:"Bijection et réciproque, de la dérivée à la formule",qui:"Hans Amble",dur:452,q:["394w8y","1clutku"],
 n:"Une étude complète en 7 min : dérivée, limites, théorème de la bijection, puis la formule de la réciproque. C'est la rédaction de l'exercice sur l'étude de fonction."},
{s:"ana",id:"qhmX9KlFYrQ",t:"L'inégalité des accroissements finis, deux exercices",qui:"grandprof.org",dur:1054,deb:76,fin:1010,q:["1qfxay0","9yt1xn",
  {q:"Pour x > 0, que donnent les accroissements finis appliqués à ln sur [1 ; 1 + x] ?",o:["x/(1 + x) ≤ ln(1 + x) ≤ x","x ≤ ln(1 + x) ≤ 2x","1 ≤ ln(1 + x) ≤ 1 + x","ln(1 + x) ≤ x/(1 + x)"],a:0,e:"Sur [1 ; 1 + x], la dérivée 1/t est entre 1/(1 + x) et 1. On multiplie par la longueur de l'intervalle, x."}],
 n:"Encadrer la dérivée, puis en déduire l'inégalité. Il répète beaucoup : la vitesse 1,5 va bien, et c'est le contenu vu qui compte."},
{s:"ana",id:"JIhx_hXVg1w",t:"Borne supérieure et borne inférieure, avec ε",qui:"SupMath",dur:664,fin:655,q:["1elx8kn","1n8cbbe","1oxqqri"],
 n:"L'ensemble des 1/n + 1/p : borné, sup, inf avec la caractérisation, puis « y a-t-il un minimum ? ». Ton TD a le même avec un moins."},

{s:"ana",id:"253AEiNBvGw",b:1,t:"La limite d'une suite, avec ε",qui:"Exo7Math",dur:1137,q:["cmm4mn","vuq5x9","1ecbl31"],
 n:"La définition avec un dessin, les opérations, les gendarmes. Les deux preuves du milieu sont plus dures : l'idée suffit."},
{s:"ana",id:"0W5KVpj769E",b:1,t:"Suites monotones, adjacentes, extraites",qui:"Exo7Math",dur:1016,fin:934,q:["6dbr5x","mxyigk","p4sul5"],
 n:"Croissante et majorée, donc convergente : la phrase à savoir écrire. Coupée avant Bolzano-Weierstrass, absent de ton cours."},
{s:"ana",id:"t1uRmjrMnp8",b:1,t:"Extremum local et théorème de Rolle",qui:"Exo7Math",dur:919,q:["113jtkd","xpznbj"],
 n:"Les trois conditions de Rolle, puis sa preuve. « Point critique » veut dire f′(x) = 0."},
{s:"ana",id:"VdsiZNpZs2A",b:1,t:"Les accroissements finis",qui:"Exo7Math",dur:815,fin:576,q:["19indc0","183j7vg","1qfxay0"],
 n:"L'énoncé, la preuve avec Rolle, puis |sin x − sin y| ≤ |x − y|, l'exercice du CC2 de 2025. Coupée avant la règle de L'Hôpital, absente de ton cours."},

{s:"algo",id:"EbPJjKYqXr8",t:"La recherche dichotomique",qui:"Clément Latek",dur:163,q:["wo45m5","1iulg9l","1l4v0bi"],
 n:"L'idée est la même que dans ton cours. Une différence : ici la boucle s'arrête dès que la valeur est trouvée. La tienne continue, pour rendre le plus petit indice."},
{s:"algo",id:"rbd727P20l8",t:"Le tri par insertion",qui:"Informatique Théorique",dur:225,q:["bc5z8","ps92n5"],
 n:"Avec des cartes, puis sur un tableau. À la fin, d'où vient le θ(n²)."},
{s:"algo",id:"ADcIf8iBdng",t:"Le tri fusion",qui:"Quantale",dur:239,q:["1hqc2xy","14h6bra","80nsgb"],
 n:"Couper en deux, trier chaque moitié, fusionner. Le code est en Python : suis l'idée, pas la syntaxe."},
{s:"algo",id:"AtR-RlsBeQw",t:"Prouver une boucle avec un invariant",qui:"Jean-Julien Fleck",dur:218,q:["8jsays","35b0cj","1umhf0m"],
 n:"Les quatre étapes sur la factorielle : départ, passage, arrêt, conclusion. Le plan à recopier à chaque preuve."},
{s:"algo",id:"YOOCFGDgAFk",t:"Le master theorem, sur des exemples",qui:"Informatique Théorique",dur:480,fin:438,q:["xm2ojj","1zs41","bjjqxx"],
 n:"Le sens du théorème, puis la recherche dichotomique et un découpage en deux. Il compare f(n) à une puissance de n. Ton cours fait pareil avec O(nᵈ) : il compare bᵈ et a. Coupée avant le dernier exemple, dont la conclusion est fausse."},

{s:"pf",id:"DZACrNYu9sQ",t:"Les listes en OCaml",qui:"AlgoLab MA",dur:245,q:["of61","1j6krdy","1gmh5gw"],
 n:"La tête, la queue, et la différence entre :: et @."},
{s:"pf",id:"_vg461piF4s",t:"Parcourir une liste avec match",qui:"AlgoLab MA",dur:237,q:["18aifq8","rffrg0","12k7wph"],
 n:"Deux cas, liste vide ou x :: q, et l'appel sur la queue. Écris longueur et somme en même temps que lui."},
{s:"pf",id:"R8bCNAK0b0I",t:"Trois fonctions récursives sur les listes",qui:"AlgoLab MA",dur:254,fin:238,q:["6b79et","1f1xnee","1b6ovf0"],
 n:"Appartient, maximum, et inverse avec un accumulateur. Coupée avant l'annonce de map et fold, hors programme cette année."},
{s:"pf",id:"Bgwpi8ZT4v8",t:"Les types somme",qui:"AlgoLab MA",dur:248,q:["1beemcu","esbxez"],
 n:"Un constructeur par forme, puis un cas par constructeur : l'exercice qui rapporte le plus à l'examen."},
{s:"pf",id:"3riOExgcGik",t:"Les types récursifs : une liste, un arbre",qui:"AlgoLab MA",dur:232,q:["wzk9rt","1yxcnqp"],
 n:"Refaire une liste à la main, comme les chaînes maison des anciens sujets, puis la taille et la hauteur d'un arbre."},

{s:"aut",id:"H3muCuQ_YiU",t:"Les quotients d'un langage",qui:"Informatique Théorique",dur:313,fin:169,q:["1s5yz1m","uoj9on","1sug7yv"],
 n:"9 points sur 20 en janvier 2026. Il écrit u⁻¹L ce que ton cours écrit L avec u en indice. Coupée avant les quotients à droite."},
{s:"aut",id:"-2BJJQ_seqM",t:"Déterminiser un automate",qui:"Infotéo",dur:291,q:["1990ibt","mmx9g0","1u7vo1n"],
 n:"Chaque ensemble d'états devient un état. Il s'arrête sans l'état ∅ et ne marque pas tous les états acceptants : au contrôle, donne sa ligne à ∅, et entoure chaque ensemble qui contient 2."},
{s:"aut",id:"-pohX7TLpZs",t:"Deux conditions à la fois : l'automate produit",qui:"Automates, UCP Info L2",dur:719,fin:472,q:["9z6lx6","8yhsou","1e3fegk"],
 n:"Deux automates déterministes et complets avancent ensemble. À la fin, les états acceptants changent selon la question : « et », « ou », « sauf ». Ton cours dit « automate combiné »."},

{s:"calc",id:"GPrKfvNxQCk",t:"Ordre 1 : variation de la constante",qui:"ATS Maths",dur:398,q:[
  {q:"x y′ + y = 1 sur ]0 ; +∞[, avec y(1) = 3. Que vaut y(x) ?",o:["1 + 2/x","3/x","1 + 2x","x + 2/x"],a:0,e:"L'équation homogène donne C/x, et la constante 1 est une solution particulière. y = 1 + C/x et y(1) = 3 donnent C = 2.",link:"c-ed1"},
  "dkdk6c","1hth1yx"],
 n:"Un exercice entier : l'équation homogène, la constante qui varie, puis y(1) = 0. Il va vite : arrête la vidéo à chaque étape et fais-la avant lui."},
{s:"calc",id:"PxZmh1M9WCs",t:"Équation d'ordre 2 avec second membre",qui:"Yvan Monka",dur:634,q:["ap7czu","x8gw8k","6rwkch"],
 n:"Un exercice entier : l'équation caractéristique, une solution particulière, puis la somme des deux."},
{s:"calc",id:"kXNB83Un_YI",t:"Le changement de variable, avec les bornes",qui:"jaicompris Maths",dur:1101,fin:1065,q:[
  {q:"Avec u = 1 + x², que vaut l'intégrale de 0 à 1 de 2x/(1 + x²)² dx ?",o:["1/2","1","ln 2","1/4"],a:0,e:"du = 2x dx et les bornes deviennent 1 et 2 : ∫ du/u² = [−1/u] de 1 à 2 = 1 − 1/2.",link:"c-chgt-var"},
  "1ao8h5z","185ws7m"],
 n:"Deux intégrales calculées jusqu'au bout. Regarde surtout comment les bornes changent, l'oubli le plus courant."},
{s:"calc",id:"cIpSH3wsgQQ",t:"Trouver cos(π/12) avec deux complexes",qui:"Maths Bachelard Sorton",dur:1337,deb:115,fin:1220,q:[
  {q:"Avec z₁ = 1 + i√3 et z₂ = 1 + i, on calcule z₁z₂ de deux façons. Que vaut cos(7π/12) ?",o:["(√2 − √6)/4","(√6 − √2)/4","(√2 + √6)/4","−(√2 + √6)/4"],a:0,e:"z₁z₂ a pour partie réelle 1 − √3, pour module 2√2 et pour argument π/3 + π/4 = 7π/12. Donc cos(7π/12) = (1 − √3)/(2√2) = (√2 − √6)/4.",link:"c-complexes"},
  "144366j"],
 n:"Le même nombre sous forme algébrique et sous forme exponentielle, puis on compare. L'exercice du CC final de 2026, avec un quotient au lieu d'un produit."},
{s:"calc",id:"exREWaZdAfQ",b:1,t:"L'intégration par parties",qui:"Galilee ac",dur:385,q:["1p851jy","lm1thg"],
 n:"Un seul exemple simple, ∫ x eˣ dx, pour revoir quelle fonction on dérive."},

{s:"geo",id:"NjLZfbqRFB0",t:"Les complexes en géométrie",qui:"Yvan Monka",dur:485,q:["in5w3i","owmy0x"],
 n:"Une distance est un module, un angle est un argument. Un triangle étudié en entier avec ces deux idées."},
{s:"geo",id:"buDa-fhQdss",t:"La formule complexe d'une rotation, démontrée",qui:"club des maths pour tous",dur:390,fin:360,q:[
  {q:"Quelle est l'image du point d'affixe 3 par la rotation de centre d'affixe 1 et d'angle π/2 ?",o:["1 + 2i","3i","1 − 2i","−1 + 2i"],a:0,e:"z′ = 1 + i(3 − 1) = 1 + 2i.",link:"g-rotation"},
  "156vy6u"],
 n:"z′ − ω = e^iθ (z − ω), avec le module et l'argument du quotient. La question demande de la démontrer, puis de s'en servir."},
{s:"geo",id:"A1TM-vbjrGc",t:"L'angle au centre, la démonstration",qui:"Eric Chollet",dur:364,fin:345,q:["wuktoz","lb0i1x","16yu9tu"],
 n:"La démonstration du CC2 de 2025, avec les deux triangles isocèles. Il traite un seul cas, celui où O est dans l'angle. Il compte en degrés, ton cours en radians : 180° = π."},
{s:"geo",id:"CuXY9PsqnvU",b:1,t:"L'angle au centre",qui:"Yvan Monka",dur:303,q:["wuktoz","kj2hgj","lb0i1x"],
 n:"L'angle au centre vaut le double de l'angle inscrit. Il compte en degrés, ton cours en radians : 180° = π."},
{s:"geo",id:"_ECyBuYlB0M",b:1,t:"L'angle inscrit",qui:"Yvan Monka",dur:230,q:["271ut","16yu9tu"],
 n:"Deux angles inscrits qui regardent le même arc sont égaux."},

{s:"usi",id:"XRnSfI5gbnQ",t:"Les dictionnaires en Python",qui:"Nouvelle Classe",dur:405,q:["k9cfdx"],
 n:"Lire, ajouter, modifier, parcourir : la base du script Python demandé chaque année."},
{s:"usi",id:"6PcJWfLadbI",t:"Les droits d'un fichier et chmod",qui:"Savoir Pour Tous",dur:532,fin:372,q:["9tuglz","1me0548","10yk8u2"],
 n:"Lire rwxr-xr--, puis changer les droits avec des lettres ou des chiffres. Coupée avant chown et chgrp, absents de ton cours."},
{s:"usi",id:"JjCNl8ufsLs",t:"Un premier script Bash",qui:"Marie Développe",dur:783,q:["xcbom4","1b490m8","8ricx7"],
 n:"Variable, if, for, while, écrits un par un. Elle oublie l'espace avant ] : regarde l'erreur que ça donne."}
];
const PAR={};L.forEach(v=>{v.d=(v.fin||v.dur)-(v.deb||0);PAR[v.id]=v;});
const CAS={lin:"Au cas où : le noyau n'est ni dans les cours magistraux ni dans le poly, seulement au TD 5 et dans les examens de janvier 2024 et 2026"};
const TAUX=.75,HOTE="https://www.youtube.com",EN_LIGNE="https://glime32.github.io/revisions-s1/";
const CSS=`<style>
.vi-cadre{position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#000;border:2px solid var(--trait)}
.vi-cadre iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.vi-cadre .vi-non{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:12px;padding:16px;text-align:center}
.vi-page h2{margin:0;font:400 1.6rem/1.15 var(--f-serif);color:var(--head)}
.vi-inf{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;margin:0;color:var(--graphite);font-size:.92rem}
.vi-l{list-style:none;margin:0!important;padding:0 14px 14px!important;display:grid;gap:8px!important}
.vi-l a{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;padding:10px 12px;border:2px solid var(--trait);border-radius:12px;color:var(--encre);text-decoration:none}
.vi-l a[aria-current]{border-color:var(--sc)}.vi-l a.vue b{color:var(--graphite)}
.vi-l span{color:var(--graphite);font-size:.88rem;white-space:nowrap}
</style>`;
let A=null,Q=null,LU=null;

const min=s=>Math.max(1,Math.round(s/60)),compte=s=>Math.round(s*TAUX/60);
const duree=s=>{s=Math.round(s);return s<60?s+" s":Math.floor(s/60)+" min"+(s%60?" "+String(s%60).padStart(2,"0"):"");};
/* ce que le journal sait d'une vidéo : secondes lues ici, dernière position, « déjà vue » */
function etats(){const R={};A.journal().filter(e=>e.k==="vid"&&PAR[e.v]).sort((x,y)=>x.t-y.t).forEach(e=>{const r=R[e.v]||(R[e.v]={vu:0,p:0,deja:false});
    if(e.deja!=null)r.deja=!!e.deja;else{r.vu+=(e.vu||0)/1000;r.p=e.p||0;}});
  L.forEach(v=>{const r=R[v.id]||(R[v.id]={vu:0,p:0,deja:false});r.fait=r.deja||r.vu>=.85*v.d;});return R;}
const venir=()=>A.SIDS.filter(s=>A.examStart(A.SUBJ[s])>A.NOW()&&L.some(v=>v.s===s)).sort((a,b)=>A.examStart(A.SUBJ[a])-A.examStart(A.SUBJ[b]));
function suivante(R,sauf){for(const s of venir()){const v=L.find(v=>v.s===s&&!v.b&&!R[v.id].fait&&v.id!==sauf);if(v)return v;}return null;}

/* le lecteur : YouTube envoie la position, l'état et la vitesse par messages ; aucun script de YouTube n'entre dans la page */
function lecteur(v,r,cadre,dit){
  const deb=v.deb||0,p=!r.fait&&r.p>deb+10&&r.p<(v.fin||v.dur)-20?Math.floor(r.p):deb,f=document.createElement("iframe");
  f.src=`${HOTE}/embed/${v.id}?enablejsapi=1&origin=${encodeURIComponent(location.origin)}&rel=0&playsinline=1&hl=fr${p?"&start="+p:""}${v.fin?"&end="+v.fin:""}`;
  f.title=v.t;f.allow="autoplay; encrypted-media; fullscreen; picture-in-picture";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";
  const X={v,vu:0,w:0,pos:p,etat:-1,vit:1,av:null};
  const envoie=o=>{if(f.contentWindow)f.contentWindow.postMessage(JSON.stringify(Object.assign({id:1,channel:"widget"},o)),HOTE);};
  let pret=false,n=0;const appel=setInterval(()=>{if(pret||++n>120||!f.isConnected){clearInterval(appel);return;}envoie({event:"listening"});},500);
  X.note=()=>{if(X.vu>=2){r.vu+=X.vu;A.emit({k:"vid",s:v.s,v:v.id,vu:Math.round(X.vu*1000),w:Math.round(X.w*1000),p:Math.round(X.pos)});X.vu=X.w=0;}};
  X.recoit=e=>{if(e.source!==f.contentWindow||e.origin!==HOTE)return;let m;try{m=JSON.parse(e.data);}catch(x){return;}
    if(!pret){pret=true;["onError"].forEach(x=>envoie({event:"command",func:"addEventListener",args:[x]}));}
    if(m.event==="onError"){dit.erreur();return;}
    const i=m.info;if(!i||typeof i!=="object")return;
    if(i.playbackRate>0)X.vit=i.playbackRate;
    if(typeof i.playerState==="number"&&i.playerState!==X.etat){X.etat=i.playerState;X.av=null;if(X.etat!==1&&X.etat!==3){X.note();dit.temps();}if(X.etat===0)dit.fini();}
    if(typeof i.currentTime!=="number")return;
    const t=performance.now(),c=i.currentTime;
    if(document.hidden)X.av=null;/* onglet caché : ça ne compte pas (sa règle du 3/12) */
    else if(X.etat===1){
      /* un saut en avant ou en arrière n'est pas du temps lu */
      if(X.av){const dc=c-X.av.c,dw=(t-X.av.t)/1000;if(dc>0&&dc<=dw*X.vit+1){X.vu+=dc;X.w+=dc/X.vit;}}
      X.av={c,t};X.pos=c;if(X.vu>=120)X.note();dit.temps();}
  };
  X.fin=()=>{X.note();clearInterval(appel);removeEventListener("message",X.recoit);};
  addEventListener("message",X.recoit);cadre.append(f);return X;}
const ferme=()=>{if(LU){const x=LU;LU=null;x.fin();}};
addEventListener("hashchange",ferme,true);addEventListener("pagehide",()=>{if(LU)LU.note();});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&LU)LU.note();},true);

function questions(v){
  if(!Q){Q={};A.SIDS.forEach(s=>{(A.LES[s]||[]).forEach(l=>l.steps.forEach(x=>{if(x.k==="qcm"&&!x.ctx)Q[s+A.hq(x)]=x;}));A.SUBJ[s].quiz.forEach(x=>{Q[s+A.hq(x)]=x;});});}
  return (v.q||[]).map(k=>typeof k==="string"?Q[v.s+k]:k).filter(Boolean);}
function poseQuestions(hote,v){const S=A.SUBJ[v.s],T=questions(v);
  T.forEach((q,k)=>{const b=document.createElement("div");b.className="qbox";let t0=0;
    const ordre=q.o.map((_,i)=>i).sort(()=>Math.random()-.5);
    b.innerHTML=`<p class="muted">Question ${k+1} sur ${T.length}</p><p class="qtxt">${q.q}</p>${q.code?W.code(q.code,q.lang||S.lang):""}<div class="opts">${ordre.map(i=>`<button type="button" data-o="${i}">${q.o[i]}</button>`).join("")}</div>`;
    hote.append(b);
    b.addEventListener("click",e=>{const o=e.target.closest("[data-o]");if(!o||o.disabled)return;const c=+o.dataset.o,ok=c===q.a?1:0,n=Date.now(),ms=Math.min(180000,n-Math.max(hote.t0||n,hote.der||0));hote.der=n;
      b.querySelectorAll("[data-o]").forEach(x=>{x.disabled=true;const i=+x.dataset.o;if(i===q.a)x.className="good";else if(i===c)x.className="bad";});
      b.insertAdjacentHTML("beforeend",`<div class="expl${ok?"":" no"}"><b>${ok?"Exact.":"Non."}</b> ${q.e||""}${q.link&&S.BY[q.link]?` <a href="#/${v.s}/c/${q.link}">Voir la fiche</a>`:""}</div>`);
      A.logRep(Object.assign({o:"après une vidéo",s:v.s,fiche:q.link||null,ok},repQ(q,c)));
      A.emit({k:"vq",s:v.s,v:v.id,ok,ms});
      if(q.link)A.emit({k:"qr",s:v.s,c:q.link,ok});
      if(!Q[v.s+A.hq(q)])return;/* écrite pour cette page : pas de carte à revoir */
      if(ok)A.sue(v.s,"q:"+A.hq(q));else A.emit({k:"qm",s:v.s,q:A.hq(q),c:q.link||null,o:"quiz"});});});
  return T.length;}
const repQ=(q,c)=>A.repQ(q,c);

function page(parts){ferme();
  const R=etats(),v=PAR[parts&&parts[0]]||suivante(R)||L[0],r=R[v.id],S=A.SUBJ[v.s],local=!/^https?:$/.test(location.protocol),M=venir(),main=A.$("#main");
  main.innerHTML=CSS+W.tx(`<div class="page vi-page"><a class="back" href="#/">‹ Aujourd'hui</a><div class="title-row"><h1>Vidéos</h1></div>
   <p class="muted">Une heure de vidéo lue ici compte 45 min de révision. En vitesse 1,5, c'est le contenu vu qui compte, pas l'horloge. L'avance rapide et l'onglet caché ne comptent pas.</p>
   <section class="s-${v.s}" style="display:grid;gap:12px"><p class="prekick nf">${r.fait?"Déjà vue":suivante(R)===v?"À voir maintenant":"Ton choix"} · ${S.name}</p><h2>${v.t}</h2>
    <p class="vi-inf"><span class="chip">${duree(v.d)}</span><span>${v.qui}${v.deb||v.fin?", un passage de la vidéo":""}</span></p>
    <p style="margin:0">${v.n}</p>
    <div class="vi-cadre" id="vi-cadre"></div>
    <p class="vi-inf" id="vi-tps" aria-live="off"></p>
    <div class="acts" id="vi-acts"></div>
    <p class="muted" style="margin:0">La vidéo ne démarre pas ? <a href="${HOTE}/watch?v=${v.id}${v.deb?"&amp;t="+v.deb+"s":""}" target="_blank" rel="noopener">Regarde-la sur YouTube</a>, puis touche « Je l'ai déjà vue ».</p>
    <details class="day" id="vi-q"><summary><b>Les questions de cette vidéo</b><span>si tu veux, leur temps compte en plus</span></summary><div id="vi-qs" style="display:grid;gap:14px;padding:0 14px 14px"></div></details></section>
   <h2>Toute la liste</h2>
   ${M.map(s=>{const V=L.filter(x=>x.s===s&&!x.b),bas=[[2,CAS[s]||"Au cas où"],[1,"Bases, si besoin"]].map(([k,t])=>[t,L.filter(x=>x.s===s&&x.b===k)]).filter(x=>x[1].length),li=x=>`<li><a href="#/videos/${x.id}"${x===v?' aria-current="true"':""}${R[x.id].fait?' class="vue"':""}><b>${x.t}</b><span>${R[x.id].fait?"vue · ":""}${duree(x.d)}</span></a></li>`,f=V.filter(x=>R[x.id].fait).length;return `<details class="day s-${s}"${s===v.s?" open":""}><summary><b>${A.SUBJ[s].name}</b><span>${A.dayName(A.exam(A.SUBJ[s]).day,false,true)} · ${f} sur ${V.length} ${f>1?"vues":"vue"} · ${min(V.reduce((n,x)=>n+x.d,0))} min</span></summary>
    <ul class="vi-l">${V.map(li).join("")}</ul>${bas.map(([t,B])=>`<p class="muted" style="margin:0;padding:0 16px 8px">${t}</p><ul class="vi-l">${B.map(li).join("")}</ul>`).join("")}</details>`;}).join("")||"<p>Tous les examens sont passés.</p>"}
   <p class="muted">Vidéos choisies en lisant leurs sous-titres à côté de ton cours. Quand un passage est hors programme, le lecteur s'arrête avant.</p></div>`);
  const $=x=>main.querySelector(x);
  const temps=()=>{const e=$("#vi-tps");if(!e)return;const n=r.vu+(LU?LU.vu:0);
    const x=r.deja?`Comptée : ${compte(Math.max(v.d,r.vu))} min de révision.`:n<1?`Vue en entier : ${compte(v.d)} min de révision.`:`Vu ici : ${duree(n)}, soit ${compte(n)} min de révision.`;if(e.textContent!==x)e.textContent=x;};
  const boutons=()=>{const h=$("#vi-acts");if(!h)return;const s=suivante(etats(),v.id);
    h.innerHTML=`<button type="button" class="btn" id="vi-deja">${r.deja?"Annuler « déjà vue »":"Je l'ai déjà vue"}</button>${s?`<a class="btn pri" href="#/videos/${s.id}">Vidéo suivante · ${duree(s.d)}</a>`:""}`;
    $("#vi-deja").addEventListener("click",()=>{if(LU)LU.note();A.emit({k:"vid",s:v.s,v:v.id,d:v.d*1000,deja:r.deja?0:1});r.deja=!r.deja;boutons();temps();});};
  boutons();
  if(local)$("#vi-cadre").innerHTML=`<div class="vi-non"><p style="margin:0">Ici, le site est ouvert depuis un fichier : YouTube refuse d'y jouer.</p><a class="btn pri" href="${EN_LIGNE}#/videos/${v.id}">Ouvrir cette vidéo sur le site en ligne</a></div>`;
  else LU=lecteur(v,r,$("#vi-cadre"),{temps,fini:()=>{boutons();const d=$("#vi-q");if(d)d.open=true;},
    erreur:()=>{const c=$("#vi-cadre");if(c&&!c.querySelector(".vi-non"))c.insertAdjacentHTML("beforeend",`<div class="vi-non" style="background:#000"><p style="margin:0">YouTube refuse de lire cette vidéo ici.</p><a class="btn pri" href="${HOTE}/watch?v=${v.id}" target="_blank" rel="noopener">La regarder sur YouTube</a></div>`);}});
  temps();
  const qs=$("#vi-qs");$("#vi-q").addEventListener("toggle",e=>{if(e.target.open&&!qs.t0){qs.t0=Date.now();poseQuestions(qs,v);}});
  if(!questions(v).length)$("#vi-q").remove();}

const init0=EXT.init;
EXT.init=function(A0){const ext=init0.call(EXT,A0);A=A0;ext.routes=ext.routes||{};ext.routes.videos=page;return ext;};
window.VIDEOS={L,questions,lien(){const v=A&&suivante(etats());return v?`<a href="#/videos">Regarder une vidéo qui compte : ${v.t} (${duree(v.d)})</a>`:"";}};
})();
