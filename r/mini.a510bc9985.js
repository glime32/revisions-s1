/* Mini-leçons à lire sur le téléphone en 1 à 2 min (sa demande du 10/12, réponse LZ1a) : une idée par écran, un exemple, une question
   facile à la fin. #/mini/<matière>/<id>, avec un lien en haut de la matière dans « Apprendre ». Sa réponse ML1 : du texte et un exemple ;
   un écran sans exemple encadré ni matrice à regarder tient en une phrase. */
(function(){
"use strict";
const EXT=window.EXT;if(!EXT)return;
let A=null;
const mat=R=>`<span class="mat" style="--n:${R[0].length}">${R.flat().map(x=>`<span>${String(x).replace("-","−")}</span>`).join("")}</span>`;
const MINI=window.MINI={lin:[
 {id:"applin",t:"Une application linéaire, et sa matrice",E:[
  ["Une machine à vecteurs",`<p>Une application f prend un vecteur et en rend un autre.</p><div class="formula">f(x, y, z) = (x + y, y + z, x − z)</div><p>On lui donne (1, 2, 3). Elle rend (1 + 2, 2 + 3, 1 − 3), donc <b>(3, 5, −2)</b>.</p>`],
  ["Linéaire : que des multiples, additionnés",`<p>f est <b>linéaire</b> quand chaque case du résultat est faite de nombres fois x, y, z, additionnés : 2x + y − 3z oui, x² ou x + 1 non.</p>`],
  ["Le test rapide : f(0) = 0",`<p>Une application linéaire envoie toujours 0 sur 0.</p><div class="formula">g(x, y) = (x + 1, y)</div><p>g(0, 0) = (1, 0). Ce n'est pas (0, 0), donc g <b>n'est pas linéaire</b>.</p><p>Le test ne marche que dans ce sens : x² donne 0 en 0, et n'est pas linéaire.</p>`],
  ["La matrice : les nombres, bien rangés",`<p>On garde seulement les nombres devant x, y, z. <b>Une ligne par case du résultat.</b></p><div class="formula">f(x, y, z) = (2x + y − 3z,<br>−x − 2y + 5z)</div><p>La matrice de f est ${mat([[2,1,-3],[-1,-2,5]])}</p>`],
  ["Les colonnes disent où va chaque axe",`<p>La <b>première colonne</b> de la matrice, c'est f(1, 0, 0) = (2, −1).</p>`]],
  q:"f(x, y) = (3x − y, x + 2y). Quelle est sa matrice ?",o:[mat([[3,-1],[1,2]]),mat([[3,1],[-1,2]]),mat([[-1,3],[2,1]])],a:0,
  e:"Première ligne : 3x − y, donc 3 et −1. Deuxième ligne : x + 2y, donc 1 et 2."},
 {id:"ker-im",t:"Le noyau et l'image",E:[
  ["Deux questions sur la même machine",`<div class="formula">f(x, y, z) = (x + y, y + z, x − z)</div><p>Quels vecteurs f envoie-t-elle sur 0 ? C'est le <b>noyau</b>, ker f.</p><p>Quels vecteurs peut-elle rendre ? C'est l'<b>image</b>, im f.</p>`],
  ["Le noyau : ce qui donne 0",`<p>Essayons (1, −1, 1) :</p><div class="formula">(1 − 1, −1 + 1, 1 − 1) = (0, 0, 0)</div><p>Donc (1, −1, 1) est <b>dans ker f</b>.</p><p>Le vecteur 0 est toujours dans le noyau.</p>`],
  ["Le trouver en entier : f = 0",`<p>x + y = 0, y + z = 0, x − z = 0.</p><p>Donc y = −x et z = x. Les solutions sont les (x, −x, x), c'est-à-dire x fois (1, −1, 1).</p><div class="formula">ker f = Vect((1, −1, 1))</div>`],
  ["L'image : ce que f peut rendre",`<p>f(1, 0, 0) = (1, 0, 1), donc (1, 0, 1) est <b>dans l'image</b>.</p>`],
  ["La condition pour être dans l'image",`<p>On cherche x, y, z avec f(x, y, z) = (a, b, c) : x + y = a, y + z = b, x − z = c.</p><p>La première moins la deuxième donne x − z = a − b. Or x − z = c.</p><div class="formula">(a, b, c) est dans im f quand a − b = c</div><p>(1, 1, 1) n'y est pas : 1 − 1 = 0, et pas 1.</p>`]],
  q:"f(x, y) = (x − 2y, 2x − 4y). Quel vecteur est dans ker f ?",o:["(2, 1)","(1, 2)","(1, 1)"],a:0,
  e:"f(2, 1) = (2 − 2, 4 − 4) = (0, 0). Les deux autres ne donnent pas 0."}]};

/* La suite, pour les examens de janvier (24/12). VOIR : 0 = éteinte (absente d'« Apprendre », lisible par son adresse), 1 = un seul lien par
   matière, vers la première leçon, 2 = un lien par leçon. */
const VOIR=2,SUITE=window.MINI_SUITE={};
{
const F=s=>`<div class="formula">${s}</div>`,p=(...L)=>L.map(s=>s[0]==="<"&&s.startsWith("<div")?s:`<p>${s}</p>`).join(""),an=s=>`<span class="ang">${s}</span>`,ve=s=>`<span class="vec">${s}</span>`,zb=`<span style="text-decoration:overline">z</span>`;
SUITE.lin=[
 {id:"inverse-relation",t:"Inverser avec une relation",E:[
  ["Le but : A × quelque chose = I",p("Si A et B sont carrées et si AB = I, alors A est inversible et <b>A⁻¹ = B</b>.")],
  ["On regroupe les A",p("L'énoncé donne une relation :",F("A² = 2A + 3I"),"On passe tout ce qui contient A à gauche :",F("A² − 2A = 3I"))],
  ["On met A en facteur",p(F("A(A − 2I) = 3I"),"On écrit <b>2I</b>, pas 2 : on ne soustrait pas un nombre à une matrice.")],
  ["On divise par le nombre",p(F("A × ⅓(A − 2I) = I"),"Donc A est inversible, et <b>A⁻¹ = ⅓(A − 2I)</b>.")],
  ["Un contrôle",p(`Avec A = ${mat([[1,2],[2,1]])}, on a bien A² = 2A + 3I = ${mat([[5,4],[4,5]])}`,`La formule donne A⁻¹ = ⅓ ${mat([[-1,2],[2,-1]])}`,"Première ligne de A, première colonne : ⅓(1 × (−1) + 2 × 2) = 1.")]],
  q:"A² = 5A − 4I. Que vaut A⁻¹ ?",o:["¼(5I − A)","¼(A − 5I)","4(5I − A)"],a:0,
  e:"A² − 5A = −4I, donc A(A − 5I) = −4I. On divise par −4 : A × ¼(5I − A) = I."},
 {id:"ab-a-plus-b",t:"AB = A + B",E:[
  ["Ce que l'énoncé demande",p("On sait que AB = A + B, et il faut montrer que <b>AB = BA</b> : c'est tombé en janvier 2024 et en janvier 2026.")],
  ["L'astuce",p("On développe un produit bien choisi :",F("(A − I)(B − I)<br>= AB − A − B + I"),"Comme AB = A + B, il reste <b>I</b>.")],
  ["Ce que ça donne",p("A − I et B − I sont carrées et leur produit vaut I : chacune est <b>l'inverse de l'autre</b>.")],
  ["On échange l'ordre",p("Une matrice et son inverse donnent I dans les deux sens :",F("(B − I)(A − I) = I<br>BA − B − A + I = I"),"Donc BA = A + B.")],
  ["La conclusion",p("AB et BA valent toutes les deux A + B, donc <b>AB = BA</b>.")]],
  q:"Cette fois, AB = 2A + 2B. Que vaut (A − 2I)(B − 2I) ?",o:["4I","2I","0"],a:0,
  e:"On développe : AB − 2A − 2B + 4I. Comme AB = 2A + 2B, il reste 4I."},
 {id:"libre",t:"Famille libre ou liée",E:[
  ["Liée : un vecteur se fabrique avec les autres",p(F("u = (1, 0, 1), v = (0, 1, 1),<br>w = (1, 1, 2)"),"Ici w = u + v. La famille (u, v, w) est <b>liée</b>.")],
  ["Libre : la définition",p("La famille est <b>libre</b> (le poly dit : des vecteurs <b>linéairement indépendants</b>) quand au + bv + cw = 0 oblige a, b et c à valoir tous 0.")],
  ["La méthode : poser le système",p("Pour u = (1, 0, 1), v = (0, 1, 1), t = (1, 1, 0), on écrit au + bv + ct = 0, une ligne par coordonnée :",F("a + c = 0<br>b + c = 0<br>a + b = 0"))],
  ["On résout",p("Les deux premières lignes donnent a = −c et b = −c.","La troisième devient −2c = 0, donc c = 0, puis a = 0 et b = 0.","La famille (u, v, t) est <b>libre</b>.")],
  ["Le raccourci pour deux vecteurs",p("Deux vecteurs sont liés exactement quand l'un est un multiple de l'autre.",F("(2, 4, −2) = 2 × (1, 2, −1)"),"Ces deux-là sont liés.")]],
  q:"Quelle famille est liée ?",o:["(1, 2) et (3, 6)","(1, 2) et (2, 1)","(1, 2) et (3, 5)"],a:0,
  e:"(3, 6) = 3 × (1, 2). Pour les deux autres, aucun nombre ne marche pour les deux coordonnées à la fois."},
 {id:"ker-sev",t:"Prouver que ker f est un sous-espace",E:[
  ["Trois choses à vérifier",p("Un sous-espace <b>contient 0</b>, il garde les <b>sommes</b> et il garde les <b>multiples</b>.")],
  ["0 est dedans",p("f est linéaire, donc",F("f(0) = 0"),"Le vecteur 0 est envoyé sur 0 : il est dans ker f.")],
  ["La somme",p("Soit X et Y dans ker f. Cela veut dire f(X) = 0 et f(Y) = 0.",F("f(X + Y) = f(X) + f(Y)<br>= 0 + 0 = 0"),"Donc X + Y est dans ker f.")],
  ["Le multiple",p("Soit X dans ker f et λ un réel.",F("f(λX) = λf(X) = λ × 0 = 0"),"Donc λX est dans ker f.")],
  ["La phrase de fin",p("On conclut : « ker f est un sous-espace vectoriel de ℝⁿ », l'espace de <b>départ</b> de f.")]],
  q:"f est linéaire, X et Y sont dans ker f. Que vaut f(2X − Y) ?",o:["0","2X − Y","2"],a:0,
  e:"f(2X − Y) = 2f(X) − f(Y) = 2 × 0 − 0 = 0."},
 {id:"injective",t:"Injective : regarder le noyau",E:[
  ["Injective : jamais deux fois la même image",p("f est <b>injective</b> quand deux vecteurs différents ont toujours deux images différentes.")],
  ["Une qui ne l'est pas",p(F("f(x, y) = (x + y, 2x + 2y)"),"f(1, 0) = (1, 2) et f(0, 1) = (1, 2) : deux vecteurs, une seule image.")],
  ["Le résultat à prouver",p("Pour f linéaire, si <b>ker f = {0}</b>, alors f est injective.")],
  ["La preuve",p("On part de f(X) = f(Y), et on veut X = Y.",F("f(X) − f(Y) = 0<br>f(X − Y) = 0"),"La deuxième ligne vient de la linéarité.")],
  ["La fin de la preuve",p("X − Y est donc dans ker f, qui ne contient que 0 : X − Y = 0, c'est-à-dire <b>X = Y</b>.")]],
  q:"Laquelle est injective ?",o:["f(x, y) = (x + y, x − y)","f(x, y) = (x + y, 3x + 3y)","f(x, y) = (x − y, y − x)"],a:0,
  e:"x + y = 0 et x − y = 0 donnent x = y = 0 : le noyau est {0}. Les deux autres envoient (1, −1) ou (1, 1) sur 0."},
 {id:"projection",t:"Projeter un point sur un plan",E:[
  ["Le vecteur normal se lit dans l'équation",p(F("P : x + 2y + 2z = 0"),"Les nombres devant x, y, z donnent un vecteur perpendiculaire au plan : <b>n = (1, 2, 2)</b>.")],
  ["On descend le long de n",p("Le projeté orthogonal de M sur P est le point <b>H = M − λn</b> qui tombe dans le plan : il reste à trouver λ.")],
  ["Trouver λ",p("Prenons M = (3, 3, 0) :",F("H = (3 − λ, 3 − 2λ, −2λ)"),"H est dans P quand",F("(3 − λ) + 2(3 − 2λ) + 2(−2λ) = 0"),"soit 9 − 9λ = 0, donc λ = 1.")],
  ["Le projeté",p(F("H = (2, 1, −2)"),"On contrôle : 2 + 2 × 1 + 2 × (−2) = 0. H est bien dans P.")],
  ["La symétrie : deux fois plus loin",p("Pour le symétrique, on traverse le plan :",F("S = M − 2λn = (1, −1, −4)"))]],
  q:"P : x + y + z = 0 et M = (1, 2, 3). Quel est le projeté orthogonal de M sur P ?",o:["(−1, 0, 1)","(0, 1, 2)","(−3, −2, −1)"],a:0,
  e:"n = (1, 1, 1). La somme des coordonnées de M − λn vaut 6 − 3λ, donc λ = 2 et H = (−1, 0, 1). Le point (−3, −2, −1) est le symétrique."},
 {id:"distance",t:"La distance d'un point à un plan",E:[
  ["Le chemin le plus court",p("La distance de M au plan P, c'est la longueur <b>HM</b>, où H est le projeté orthogonal de M sur P.")],
  ["La longueur d'un vecteur",p("On additionne les carrés, puis on prend la racine :",F("‖(1, 2, 2)‖ = √(1 + 4 + 4) = 3"))],
  ["HM, on le connaît déjà",p("H = M − λn, donc le vecteur HM vaut λn.",F("distance = |λ| × ‖n‖"))],
  ["λ en une ligne",p("Pour P : ax + by + cz = 0 et M = (x, y, z) :",F("λ = (ax + by + cz) ÷ (a² + b² + c²)"),"En haut, on met M dans l'équation du plan.")],
  ["Un exemple en entier",p(F("P : 2x + y + 2z = 0, M = (5, 4, 2)"),"En haut : 10 + 4 + 4 = 18. En bas : 4 + 1 + 4 = 9. Donc λ = 2.","‖n‖ = √9 = 3. La distance vaut 2 × 3 = <b>6</b>.")]],
  q:"P : x − 2y + 2z = 0 et M = (3, 0, 3). Quelle est la distance de M à P ?",o:["3","9","1"],a:0,
  e:"En haut : 3 − 0 + 6 = 9. En bas : 1 + 4 + 4 = 9. Donc λ = 1, et la distance vaut 1 × √9 = 3."}];

SUITE.ana=[
 {id:"suite-minoree",t:"Suite récurrente : la minorer",E:[
  ["Une suite récurrente",p("Chaque terme se calcule avec le précédent :",F("u₀ = 5 et uₙ₊₁ = (uₙ + 3)/2"),"u₁ = 8/2 = 4, puis u₂ = 7/2 = 3,5.")],
  ["Ce qu'on veut",p("On veut montrer que <b>uₙ ≥ 3</b> pour tout n, et on le fait par <b>récurrence</b>.")],
  ["Initialisation : le premier terme",p(F("u₀ = 5 ≥ 3"),"C'est vrai pour n = 0.")],
  ["Hérédité : du terme n au suivant",p("On suppose uₙ ≥ 3. Alors",F("uₙ + 3 ≥ 6<br>(uₙ + 3)/2 ≥ 3"),"C'est exactement uₙ₊₁ ≥ 3. C'est gagné.")],
  ["Puis le sens de variation",p(F("uₙ₊₁ − uₙ = (3 − uₙ)/2"),"Comme uₙ ≥ 3, c'est négatif ou nul : la suite est <b>décroissante</b>.")]],
  q:"Dans une hérédité, on suppose uₙ ≥ 1, et uₙ₊₁ = √(uₙ + 3). Que peut-on écrire ?",o:["uₙ₊₁ ≥ 2","uₙ₊₁ ≥ 4","uₙ₊₁ ≤ 2"],a:0,
  e:"uₙ + 3 ≥ 4. La racine carrée est croissante, donc √(uₙ + 3) ≥ √4 = 2."},
 {id:"suite-limite",t:"Suite récurrente : trouver la limite",E:[
  ["D'abord : elle converge",p("Une suite <b>décroissante et minorée</b> converge, et une suite <b>croissante et majorée</b> aussi.")],
  ["Un exemple",p(F("u₀ = 5 et uₙ₊₁ = (uₙ + 3)/2"),"Elle est décroissante et minorée par 3. Donc elle converge ; on appelle L sa limite.")],
  ["L'équation de la limite",p("uₙ et uₙ₊₁ tendent tous les deux vers L, et x ↦ (x + 3)/2 est continue. On remplace :",F("L = (L + 3)/2"))],
  ["On résout",p(F("2L = L + 3, donc L = 3"),"La suite converge vers <b>3</b>.")],
  ["S'il y a deux solutions",p("Avec vₙ₊₁ = √(vₙ + 2) et vₙ ≥ 0 pour tout n :",F("L² = L + 2<br>donc L = 2 ou L = −1"),"Tous les termes sont ≥ 0, donc L ≥ 0 : on garde <b>L = 2</b>.")]],
  q:"(uₙ) converge vers L. On sait que uₙ ≥ 1 et uₙ₊₁ = √(3uₙ). Que vaut L ?",o:["3","0","√3"],a:0,
  e:"L² = 3L, donc L = 0 ou L = 3. Comme uₙ ≥ 1 pour tout n, L ≥ 1 : il reste L = 3."},
 {id:"adjacentes",t:"Suites adjacentes",E:[
  ["Deux suites qui se rejoignent",p("L'une monte, l'autre descend, et l'<b>écart</b> entre les deux tend vers 0.")],
  ["Un exemple",p(F("uₙ = 1 − 1/n et vₙ = 1 + 1/n"),"n = 1 : 0 et 2. n = 2 : 1/2 et 3/2. n = 4 : 3/4 et 5/4.")],
  ["Les trois points à vérifier",p("(uₙ) est croissante, (vₙ) est décroissante, et",F("vₙ − uₙ = 2/n → 0"))],
  ["Ce qu'on a le droit de conclure",p("Deux suites adjacentes convergent, et vers <b>la même limite</b> ; dans l'exemple, c'est 1.")],
  ["L'écart, à l'examen",p("Souvent, l'écart est au moins divisé par 2 à chaque étape. Alors",F("0 ≤ vₙ − uₙ ≤ (v₀ − u₀)/2ⁿ"),"La droite tend vers 0, donc l'écart aussi.")]],
  q:"(uₙ) est croissante et (vₙ) est décroissante. Que faut-il en plus pour qu'elles soient adjacentes ?",o:["vₙ − uₙ → 0","vₙ − uₙ ≤ 1 pour tout n","uₙ ≤ vₙ pour tout n"],a:0,
  e:"L'écart doit tendre vers 0. Contre-exemple pour les deux autres : uₙ = −1/(4n) et vₙ = 1/2 + 1/(4n). L'écart vaut 1/2 + 1/(2n) : il tend vers 1/2, pas vers 0."},
 {id:"borne-sup",t:"La borne supérieure",E:[
  ["Un majorant",p("A = [0, 1[. Tous ses éléments sont ≤ 1. Ils sont aussi ≤ 5.","1 et 5 sont des <b>majorants</b> de A.")],
  ["La borne sup : le plus petit majorant",p(F("sup(A) = 1"),"On ne peut pas descendre plus bas : 0,9 ne majore pas A, car 0,95 est dans A.")],
  ["Le maximum doit être dedans",p("1 n'est pas dans [0, 1[ : cet ensemble n'a <b>pas de maximum</b>.","[0, 1] a la même borne sup, et 1 est son maximum.")],
  ["Avec ε",p("m = sup(A) quand m est un majorant et que",F("∀ε &gt; 0, ∃a ∈ A, m − ε &lt; a"),"Si on descend un peu sous m, il y a encore des éléments de A au-dessus.")],
  ["Un ensemble d'examen",p(F("A = {1 − 1/n | n ∈ ℕ*}"),"0, 1/2, 2/3, 3/4… On s'approche de 1 sans l'atteindre.","sup(A) = 1, et A n'a pas de maximum.")]],
  q:"A = {3 + 1/n | n ∈ ℕ*}. Que peut-on dire ?",o:["sup(A) = 4, avec un maximum","sup(A) = 4, sans maximum","sup(A) = 3, sans maximum"],a:0,
  e:"Les éléments sont 4, puis 3,5, puis 3,33… Le plus grand est 4, atteint pour n = 1 : c'est le maximum. 3 est la borne inférieure."},
 {id:"derivable-en-un-point",t:"Dérivable en un point",E:[
  ["Quand les règles ne disent rien",p("Là où une valeur absolue s'annule, les règles de dérivation ne concluent pas : on revient au <b>taux d'accroissement</b>.")],
  ["Le taux d'accroissement",p(F("(f(x) − f(a))/(x − a)"),"Si ce taux a une limite <b>finie</b> quand x tend vers a, f est dérivable en a, et cette limite est f′(a).")],
  ["Une qui ne l'est pas",p("Prenons f(x) = |x| et a = 0. Pour x &gt; 0, le taux vaut x/x = 1. Pour x &lt; 0, il vaut −x/x = −1.","Deux limites différentes : |x| <b>n'est pas dérivable</b> en 0.")],
  ["Une qui l'est",p("Prenons f(x) = x|x| et a = 0 :",F("(x|x| − 0)/(x − 0) = |x| → 0"),"La fonction est dérivable en 0, et sa dérivée en 0 vaut 0.")],
  ["À l'examen de 2026",p(F("f(x) = x/(1 + |x|)"),"Le taux en 0 vaut 1/(1 + |x|). Il tend vers 1, donc <b>f′(0) = 1</b>.")]],
  q:"f(x) = 3x + x|x|. Que vaut f′(0) ?",o:["3","0","4"],a:0,
  e:"f(0) = 0, donc le taux vaut (3x + x|x|)/x = 3 + |x|. Il tend vers 3."},
 {id:"asymptotes",t:"Limites et asymptotes",E:[
  ["Horizontale : la limite à l'infini",p(F("f(x) = (2x + 1)/(x − 3)<br>= (2 + 1/x)/(1 − 3/x)"),"Quand x → +∞, f(x) → 2. La droite <b>y = 2</b> est asymptote.")],
  ["Verticale : là où le bas s'annule",p("En x = 3, le bas vaut 0 et le haut vaut 7. La limite est infinie : la droite <b>x = 3</b> est asymptote.")],
  ["+∞ ou −∞ : le signe du bas",p("Juste après 3, x − 3 est positif : f(x) → +∞.","Juste avant 3, x − 3 est négatif : f(x) → −∞.")],
  ["Au-dessus ou au-dessous",p("On regarde le signe de la différence :",F("f(x) − 2 = 7/(x − 3)"),"Pour x &gt; 3, c'est positif : la courbe est <b>au-dessus</b> de y = 2.")]],
  q:"f(x) = (3x − 1)/(x + 2). Quelle droite est asymptote en +∞ ?",o:["y = 3","y = −2","x = −2"],a:0,
  e:"f(x) = (3 − 1/x)/(1 + 2/x) → 3, donc y = 3. La droite x = −2 est bien asymptote, mais quand x tend vers −2."},
 {id:"bijection",t:"Bijection et réciproque",E:[
  ["Le théorème",p("f <b>continue et strictement monotone</b> sur un intervalle I est une bijection de I sur f(I) : chaque y de f(I) vient d'un seul x.")],
  ["On vérifie, sur un exemple",p("Sur I = ]−1, +∞[ :",F("f(x) = (x − 1)/(x + 1)<br>f′(x) = 2/(x + 1)²"),"f est continue, et f′ &gt; 0 : f est strictement croissante.")],
  ["L'intervalle d'arrivée",p("On prend les limites aux deux bouts : −∞ quand x → −1, et 1 quand x → +∞.",F("f(I) = ]−∞, 1["))],
  ["La réciproque : on isole x",p(F("y(x + 1) = x − 1<br>x(1 − y) = 1 + y"),"Donc <b>f⁻¹(y) = (1 + y)/(1 − y)</b>.")],
  ["Un contrôle rapide",p("f(3) = 2/4 = 1/2. Et f⁻¹(1/2) = 1,5/0,5 = 3. On retombe sur 3.")]],
  q:"Sur I = [0, +∞[, f(x) = 2/(x + 1) est continue et strictement décroissante. Que vaut f(I) ?",o:["]0, 2]","[0, 2]","]0, 2["],a:0,
  e:"f(0) = 2 est atteint. f(x) → 0 en +∞, sans jamais valoir 0. Donc 2 est dedans et 0 est dehors."},
 {id:"rolle",t:"Le théorème de Rolle",E:[
  ["L'idée",p("Une courbe lisse qui part et arrive à la même hauteur a, quelque part, une tangente <b>horizontale</b>.")],
  ["Les trois conditions",p("f est continue sur [a ; b], dérivable sur ]a ; b[, et f(a) = f(b). Alors",F("il existe c ∈ ]a ; b[<br>tel que f′(c) = 0"))],
  ["Un exemple",p("Sur [0 ; 4] :",F("f(x) = x² − 4x + 1"),"f(0) = 1 et f(4) = 16 − 16 + 1 = 1. f′(x) = 2x − 4 s'annule en <b>c = 2</b>.")],
  ["Pourquoi ça marche : l'extremum",p("Dans l'exemple, f a son minimum en 2, à l'intérieur de l'intervalle.",F("extremum local en c<br>⇒ f′(c) = 0"),"Il faut que f soit dérivable en c, et que c ne soit pas au bord. Dans l'autre sens, c'est faux : x³ a une dérivée nulle en 0, sans extremum.")],
  ["À l'examen",p("Rolle dit que c <b>existe</b>, pas où il est : on cite les trois conditions, puis on écrit « il existe c ».")]],
  q:"f(x) = x² − 2x. Sur quel intervalle peut-on appliquer Rolle ?",o:["[0 ; 2]","[0 ; 1]","[1 ; 3]"],a:0,
  e:"f(0) = 0 et f(2) = 0 : même hauteur. Mais f(1) = −1 et f(3) = 3, donc les deux autres intervalles ne conviennent pas."},
 {id:"accroissements-finis",t:"Les accroissements finis",E:[
  ["L'idée",p("Entre deux points d'une courbe lisse, il y a un endroit où la tangente est <b>parallèle à la corde</b>.")],
  ["L'énoncé",p("f est continue sur [a ; b] et dérivable sur ]a ; b[. Alors il existe c ∈ ]a ; b[ tel que",F("f(b) − f(a) = f′(c)(b − a)"))],
  ["Un exemple",p("f(x) = x² sur [1 ; 3] : la corde a pour pente",F("(9 − 1)/(3 − 1) = 4"),"f′(c) = 2c = 4 donne <b>c = 2</b>.")],
  ["À quoi ça sert : une inégalité",p("Pour 1 ≤ a &lt; b, avec la racine carrée :",F("√b − √a = (b − a)/(2√c)"),"Comme c ≥ 1, on a √b − √a ≤ (b − a)/2.")],
  ["Et le signe de la dérivée",p("Si f est dérivable sur un intervalle I :",F("f′ ≥ 0 sur I : f croissante<br>f′ ≤ 0 sur I : f décroissante<br>f′ = 0 sur I : f constante"),"Pour f(x) = x² sur [0 ; +∞[ : f′(x) = 2x ≥ 0, donc f est croissante.")]],
  q:"f est dérivable sur ℝ, f(0) = 1 et f′(x) ≤ 3 pour tout x. Que peut-on dire de f(2) ?",o:["f(2) ≤ 7","f(2) ≤ 6","f(2) ≤ 4"],a:0,
  e:"f(2) − f(0) = 2f′(c) ≤ 6, donc f(2) ≤ 1 + 6 = 7. Avec f(x) = 1 + 3x, on atteint 7 : on ne peut pas dire mieux."}];

SUITE.calc=[
 {id:"changement-variable",t:"Changement de variable",E:[
  ["Repérer u et sa dérivée",p(F("∫₀¹ 2x(x² + 1)³ dx"),"On pose <b>u = x² + 1</b>. Sa dérivée, 2x, est déjà dans l'intégrale.")],
  ["Changer le dx",p(F("du = 2x dx"),"2x dx disparaît, et on écrit du à la place.")],
  ["Changer les bornes",p("Quand x = 0, u = 1. Quand x = 1, u = 2.",F("∫₁² u³ du"),"Il ne reste plus aucun x.")],
  ["On calcule",p(F("[u⁴/4]₁² = 16/4 − 1/4 = 15/4"))],
  ["S'il manque un nombre",p("Dans ∫ x cos(x²) dx, on pose u = x². Alors du = 2x dx, donc",F("x dx = ½ du"),"On sort le ½ de l'intégrale.")]],
  q:"On calcule ∫₀² dx/(3x + 1) avec u = 3x + 1. Que devient l'intégrale ?",o:["⅓ ∫₁⁷ du/u","⅓ ∫₀² du/u","3 ∫₁⁷ du/u"],a:0,
  e:"du = 3 dx, donc dx = ⅓ du. Les bornes deviennent 3 × 0 + 1 = 1 et 3 × 2 + 1 = 7."},
 {id:"ipp",t:"Intégration par parties",E:[
  ["La formule",p(F("∫ₐᵇ u v′ = [u v]ₐᵇ − ∫ₐᵇ u′ v"),"On échange une intégrale contre une autre, plus simple.")],
  ["Qui est u ?",p("On prend pour u ce qui <b>se simplifie quand on dérive</b> : ln d'abord, puis x, x² et les autres polynômes.")],
  ["Un exemple : on pose",p(F("∫₀¹ x eˣ dx"),"u = x et v′ = eˣ.","Donc u′ = 1 et v = eˣ.")],
  ["On applique",p(F("[x eˣ]₀¹ − ∫₀¹ eˣ dx<br>= e − (e − 1) = 1"))],
  ["Avec un ln",p("Pour ∫ x² ln(x) dx : u = ln(x) et v′ = x².","Donc u′ = 1/x et v = x³/3.",F("u′ v = x²/3"),"Le ln a disparu.")]],
  q:"Pour calculer ∫ x cos(x) dx par parties, quel choix marche ?",o:["u = x et v′ = cos(x)","u = cos(x) et v′ = x","u = x cos(x) et v′ = x"],a:0,
  e:"Avec u = x, on a u′ = 1 : il ne reste que ∫ sin(x) dx. Avec v′ = x, on obtient x²/2, et c'est pire."},
 {id:"ordre-1",t:"y′ + a(x)y = 0",E:[
  ["La formule",p(F("y′ + a(x) y = 0<br>y = C e<sup>−A(x)</sup>"),"A est une primitive de a, et C est un réel quelconque.")],
  ["Un exemple",p(F("y′ + 2x y = 0"),"a(x) = 2x, donc A(x) = x².","Les solutions sont <b>y = C e<sup>−x²</sup></b>.")],
  ["Attention au signe",p(F("y′ − 3y = 0"),"Ici a = −3, donc A(x) = −3x et −A(x) = 3x.","Les solutions sont <b>y = C e<sup>3x</sup></b>.")],
  ["La condition de départ",p("Avec y(0) = 5 :",F("y(0) = C e⁰ = C = 5"),"La solution est y = 5e<sup>3x</sup>.")],
  ["Un contrôle",p("On dérive : y′ = 15e<sup>3x</sup>. C'est bien 3y.")]],
  q:"y′ + 4y = 0 et y(0) = 3. Quelle est la solution ?",o:["3e<sup>−4x</sup>","3e<sup>4x</sup>","4e<sup>−3x</sup>"],a:0,
  e:"a = 4, donc y = C e<sup>−4x</sup>. Et y(0) = C = 3."},
 {id:"variation-constante",t:"Variation de la constante",E:[
  ["Avec un second membre",p("Toutes les solutions = <b>une</b> solution particulière + les solutions de l'équation sans second membre.")],
  ["D'abord sans second membre",p("Pour l'équation",F("y′ − y = 2x eˣ"),"on résout y′ − y = 0 : y = C eˣ.")],
  ["La constante devient une fonction",p(F("y<sub>p</sub> = u(x) eˣ<br>y<sub>p</sub>′ = u′(x) eˣ + u(x) eˣ"))],
  ["On remplace : u s'en va",p(F("y<sub>p</sub>′ − y<sub>p</sub> = u′(x) eˣ"),"On veut 2x eˣ. Donc u′(x) = 2x, et on prend u(x) = x².")],
  ["Toutes les solutions",p(F("y = x² eˣ + C eˣ"),"Avec y(0) = 1, on trouve C = 1. La condition s'applique toujours <b>à la fin</b>.")]],
  q:"Quelle fonction est une solution particulière de y′ − 3y = 5e<sup>3x</sup> ?",o:["5x e<sup>3x</sup>","5e<sup>3x</sup>","5 + e<sup>3x</sup>"],a:0,
  e:"On pose y<sub>p</sub> = u(x) e<sup>3x</sup>. Il reste u′(x) = 5, donc u(x) = 5x. La fonction 5e<sup>3x</sup> donne 0, pas 5e<sup>3x</sup>."},
 {id:"domaine",t:"Domaine de définition",E:[
  ["Ce qui est interdit",p("Diviser par 0, prendre la racine d'un nombre négatif, prendre le ln d'un nombre négatif ou nul.")],
  ["Une fraction : quand le bas vaut-il 0 ?",p(F("f(x) = (x − 1)/(x² + x − 2)"),"x² + x − 2 = (x − 1)(x + 2). Il s'annule en 1 et en −2.")],
  ["On écrit le domaine",p(F("D = ℝ ∖ {−2, 1}"),"Tous les réels, sauf ces deux-là.")],
  ["Simplifier, mais après",p("Sur D, f(x) = 1/(x + 2). Cette écriture accepte x = 1, mais f, non : <b>1 reste interdit</b>.")],
  ["Racine et ln",p("√(x − 4) : il faut x − 4 ≥ 0, donc D = [4, +∞[.","ln(x − 4) : il faut x − 4 &gt; 0, donc D = ]4, +∞[.")]],
  q:"Quel est le domaine de f(x) = x/(x² − 5x) ?",o:["ℝ ∖ {0, 5}","ℝ ∖ {5}","ℝ ∖ {0}"],a:0,
  e:"x² − 5x = x(x − 5) s'annule en 0 et en 5. f se simplifie en 1/(x − 5), mais 0 reste interdit."},
 {id:"variations",t:"Dériver, puis donner le signe",E:[
  ["La formule du quotient",p(F("(u/v)′ = (u′v − uv′)/v²"))],
  ["On pose u et v",p(F("f(x) = x/(x² + 1)"),"u = x, donc u′ = 1.","v = x² + 1, donc v′ = 2x.")],
  ["On remplace",p("En haut : 1 × (x² + 1) − x × 2x = 1 − x².",F("f′(x) = (1 − x²)/(x² + 1)²"))],
  ["Le signe : seul le haut compte",p("Le bas est un carré, toujours positif. f′(x) a donc le signe de 1 − x² : positif entre −1 et 1, négatif ailleurs.")],
  ["Les variations",p("f est croissante sur [−1, 1], et décroissante sur ]−∞, −1] et sur [1, +∞[.")]],
  q:"f(x) = (x + 1)/(x − 2). Que vaut f′(x) ?",o:["−3/(x − 2)²","3/(x − 2)²","−1/(x − 2)²"],a:0,
  e:"En haut : 1 × (x − 2) − (x + 1) × 1 = −3. La dérivée est toujours négative."},
 {id:"module-argument",t:"Module et argument",E:[
  ["Le module : une longueur",p(F("|a + ib| = √(a² + b²)"),"Pour z = √3 + i : |z| = √(3 + 1) = <b>2</b>.")],
  ["On divise par le module",p(F("cos θ = √3/2 et sin θ = 1/2"),"On lit l'angle : <b>θ = π/6</b>. Donc z = 2e<sup>iπ/6</sup>.")],
  ["Les trois angles à savoir",p("<b>π/6</b> : cos = √3/2, sin = 1/2.","<b>π/4</b> : cos = √2/2, sin = √2/2.","<b>π/3</b> : cos = 1/2, sin = √3/2.")],
  ["Les signes disent où on est",p("Pour z = −1 + i : |z| = √2.",F("cos θ = −√2/2, sin θ = √2/2"),"À gauche et en haut : <b>θ = 3π/4</b>, pas π/4.")]],
  q:"Quel est le module et un argument de 1 − i√3 ?",o:["2 et −π/3","2 et −π/6","4 et −π/3"],a:0,
  e:"Le module est √(1 + 3) = 2. Puis cos θ = 1/2 et sin θ = −√3/2, donc θ = −π/3."},
 {id:"cos-exact",t:"Un cosinus exact avec deux complexes",E:[
  ["L'outil",p("Quand on multiplie deux complexes, les <b>modules se multiplient</b> et les <b>arguments s'ajoutent</b>.")],
  ["Les deux nombres",p(F("u = 1 + i<br>v = −1 + i√3"),"u : module √2, argument π/4.","v : module 2, argument 2π/3.")],
  ["Première écriture de uv",p("Le module vaut 2√2, et l'argument vaut π/4 + 2π/3 = 11π/12.",F("uv = 2√2 (cos(11π/12)<br>+ i sin(11π/12))"))],
  ["Deuxième écriture : on développe",p(F("(1 + i)(−1 + i√3)<br>= (−1 − √3) + i(√3 − 1)"),"On a utilisé i × i√3 = −√3.")],
  ["On compare les parties réelles",p("2√2 cos(11π/12) = −1 − √3, donc",F("cos(11π/12) = (−1 − √3)/(2√2)"),"Pour le sinus, on compare les parties imaginaires.")]],
  q:"u a pour module 2 et argument π/3. v a pour module 3 et argument π/6. Que vaut uv ?",o:["6i","5i","6"],a:0,
  e:"Le module vaut 2 × 3 = 6, et l'argument vaut π/3 + π/6 = π/2. Donc uv = 6e<sup>iπ/2</sup> = 6i."},
 {id:"ordre-2",t:"Équation d'ordre 2",E:[
  ["L'équation caractéristique",p("On remplace y″ par r², y′ par r et y par 1 :",F("y″ − 5y′ + 6y = 0<br>r² − 5r + 6 = 0"))],
  ["Deux racines, deux exponentielles",p("Δ = 25 − 24 = 1, donc r = 2 ou r = 3.",F("y = C₁e<sup>2x</sup> + C₂e<sup>3x</sup>"))],
  ["Les deux conditions",p("Avec y(0) = 1 et y′(0) = 0 :",F("C₁ + C₂ = 1<br>2C₁ + 3C₂ = 0"),"On trouve C₁ = 3 et C₂ = −2.")],
  ["Une seule racine",p("y″ − 4y′ + 4y = 0 donne (r − 2)² = 0. La racine 2 est double :",F("y = (C₁ + C₂x) e<sup>2x</sup>"))],
  ["Δ négatif",p("y″ + 2y′ + 5y = 0 donne r = −1 ± 2i :",F("y = e<sup>−x</sup>(C₁cos(2x) + C₂sin(2x))"))]],
  q:"Quelles sont les solutions de y″ − y′ − 2y = 0 ?",o:["C₁e<sup>2x</sup> + C₂e<sup>−x</sup>","C₁e<sup>−2x</sup> + C₂e<sup>x</sup>","C₁e<sup>2x</sup> + C₂e<sup>x</sup>"],a:0,
  e:"r² − r − 2 = (r − 2)(r + 1). Les racines sont 2 et −1."}];

SUITE.geo=[
 {id:"cx-distance-angle",t:"Distance et angle avec les complexes",E:[
  ["Une distance",p(F("AB = |z<sub>B</sub> − z<sub>A</sub>|"),"A d'affixe 1 + i et B d'affixe 4 + 5i : la différence est 3 + 4i, et AB = √(9 + 16) = <b>5</b>.")],
  ["Un angle",p("L'angle orienté "+an("BAC")+" est un argument de",F("(z<sub>C</sub> − z<sub>A</sub>)/(z<sub>B</sub> − z<sub>A</sub>)"),"On soustrait toujours z<sub>A</sub>, le sommet de l'angle.")],
  ["Un exemple",p("A, B, C d'affixes i, 2 + 2i et −1 + 3i :",F("(−1 + 2i)/(2 + i) = i"),"car i(2 + i) = 2i − 1.","i a pour argument π/2 : le triangle est <b>rectangle en A</b>.")],
  ["Le module compte aussi",p("Le module du quotient vaut AC/AB. Ici |i| = 1, donc AC = AB : le triangle est aussi <b>isocèle en A</b>.")]],
  q:"(z<sub>C</sub> − z<sub>A</sub>)/(z<sub>B</sub> − z<sub>A</sub>) = e<sup>iπ/3</sup>. Que dire du triangle ABC ?",o:["Il est équilatéral","Il est rectangle en A","Il est rectangle en B"],a:0,
  e:"Le module vaut 1, donc AC = AB. L'angle en A vaut π/3. Un triangle isocèle avec un angle de π/3 au sommet est équilatéral."},
 {id:"cx-rotation",t:"Une rotation en complexes",E:[
  ["La formule",p("Rotation de centre A et d'angle θ :",F("r(z) = z<sub>A</sub> + e<sup>iθ</sup>(z − z<sub>A</sub>)"))],
  ["Comment la lire",p("On part du vecteur qui va de A à M, on le <b>tourne</b> en multipliant par e<sup>iθ</sup>, puis on repart de A.")],
  ["Un exemple",p("Centre A d'affixe 1, angle π/2, donc e<sup>iπ/2</sup> = i :",F("r(z) = 1 + i(z − 1)<br>= iz + 1 − i"))],
  ["L'image d'un point",p("Pour B d'affixe 3 + i :",F("1 + i(2 + i) = 1 + 2i − 1 = 2i"),"L'image de B a pour affixe <b>2i</b>.")]],
  q:"r est la rotation de centre i et d'angle π/2. Quelle est l'image du point d'affixe 2 ?",o:["1 + 3i","2i","−1 + 3i"],a:0,
  e:"i + i(2 − i) = i + 2i − i² = 1 + 3i. Si on oublie le centre, on trouve 2i."},
 {id:"cx-nature",t:"Reconnaître z ↦ az + b",E:[
  ["a = 1 : une translation",p(F("f(z) = z + 3 − i"),"C'est la translation de vecteur d'affixe <b>3 − i</b>.")],
  ["a réel : une homothétie",p(F("g(z) = 3z − 4 − 2i"),"C'est une homothétie de rapport <b>3</b>. (a n'est ni 0 ni 1.)")],
  ["Le centre ne bouge pas",p("On résout g(z) = z :",F("3z − 4 − 2i = z<br>2z = 4 + 2i, z = 2 + i"),"Le centre a pour affixe 2 + i.")],
  ["|a| = 1 : une rotation",p(F("h(z) = iz + 2"),"i = e<sup>iπ/2</sup> : c'est une rotation d'angle <b>π/2</b>. Son centre vérifie iz + 2 = z, donc z = 2/(1 − i) = 1 + i.")]],
  q:"Quelle est la nature de f(z) = −2z + 3i ?",o:["Homothétie de rapport −2, de centre i","Homothétie de rapport −2, de centre 3i","Homothétie de rapport 2, de centre −3i"],a:0,
  e:"Le rapport est −2. Le centre vérifie z = −2z + 3i, donc 3z = 3i et z = i."},
 {id:"angle-inscrit",t:"Angle au centre, angle inscrit",E:[
  ["Le théorème",p("A, B et M sont sur un cercle de centre O :",F(an("AOB")+" = 2"+an("AMB")+" [2π]"),"Si "+an("AOB")+" = 2π/3, alors "+an("AMB")+" = π/3, à π près.")],
  ["Même arc, même angle",p("Si M se déplace sur le cercle, l'angle "+an("AMB")+" <b>ne change pas</b>, à π près.")],
  ["Le cas du diamètre",p("Si [AB] est un diamètre, l'angle au centre vaut π.",F("angle en M = π/2"),"Le triangle AMB est <b>rectangle en M</b>.")],
  ["Dans l'autre sens",p("A, B, C ne sont pas alignés. M est différent de A et de B. Si",F(an("AMB")+" = "+an("ACB")+" [π]"),"alors M est sur le cercle qui passe par A, B et C.")]],
  q:"A, B et M sont sur un cercle de centre O, et "+an("AMB")+" = π/5. Que vaut "+an("AOB")+" ?",o:["2π/5","π/10","π/5"],a:0,
  e:"L'angle au centre est le double de l'angle inscrit : 2 × π/5 = 2π/5."},
 {id:"isometrie",t:"Isométrie : garder les distances",E:[
  ["La définition",p("Une <b>isométrie</b> est une application bijective du plan dans lui-même qui garde les distances : f(A)f(B) = AB.")],
  ["Oui ou non",p("Translations, rotations et symétries : oui.","Homothétie de rapport 2 : non. Un segment de longueur 3 devient un segment de longueur 6.")],
  ["Être sur un segment",p("M est sur [AB] exactement quand",F("AB = AM + MB"),"Avec AM = 2 et MB = 3, il faut AB = 5.")],
  ["La preuve tombée en 2026",p("M est sur [AB], et f garde les distances :",F("f(A)f(B) = AB = AM + MB<br>= f(A)f(M) + f(M)f(B)"),"Donc f(M) est <b>sur [f(A)f(B)]</b>.")]],
  q:"f est une isométrie, AM = 4, MB = 3 et AB = 7. Où est f(M) ?",o:["Sur le segment [f(A)f(B)]","Au milieu de [f(A)f(B)]","En dehors de [f(A)f(B)]"],a:0,
  e:"4 + 3 = 7, donc M est sur [AB], et f(M) est sur [f(A)f(B)]. Ce n'est pas le milieu : les distances 4 et 3 sont gardées."},
 {id:"triangles",t:"Triangles isométriques",E:[
  ["L'idée",p("Deux triangles isométriques ont les <b>mêmes côtés</b> et les <b>mêmes angles</b> : l'un est une copie de l'autre.")],
  ["CCC : les trois côtés",p("ABC est isocèle en A, et I est le milieu de [BC]. On compare ABI et ACI :",F("AB = AC, BI = CI, AI = AI"),"Ils sont isométriques.")],
  ["Ce qu'on en tire",p("Les angles en I sont égaux, et leur somme vaut π. Chacun vaut π/2.","Donc <b>(AI) est perpendiculaire à (BC)</b>.")],
  ["CAC : deux côtés et l'angle entre eux",p("Il suffit aussi de deux côtés et de l'angle <b>formé par ces deux côtés</b>, pas d'un autre angle.")]],
  q:"AB = DE et AC = DF. Quelle égalité donne le cas CAC pour ABC et DEF ?",o:["|"+an("BAC")+"| = |"+an("EDF")+"|","|"+an("ABC")+"| = |"+an("DEF")+"|","|"+an("ACB")+"| = |"+an("DFE")+"|"],a:0,
  e:"L'angle entre [AB] et [AC] est en A. L'angle entre [DE] et [DF] est en D."},
 {id:"milieux",t:"Le théorème des milieux",E:[
  ["L'énoncé",p("Dans un triangle ABC, M est le milieu de [AB] et N celui de [AC] :",F("(MN) // (BC) et MN = BC/2"))],
  ["Un exemple",p("Si BC = 10, alors MN = <b>5</b>. Pas besoin de connaître les autres côtés.")],
  ["Quand y penser",p("Dès que l'énoncé donne <b>deux milieux</b> sur deux côtés d'un même triangle.")],
  ["Avec quatre points",p("Dans ABCD, on prend I et J, milieux de [AB] et [BC], puis K et L, milieux de [CD] et [DA].","Dans ABC : IJ = AC/2. Dans ACD : KL = AC/2.","Donc <b>IJ = KL</b>, et les deux droites sont parallèles à (AC).")]],
  q:"Un triangle a pour périmètre 18. On relie les milieux de ses trois côtés. Quel est le périmètre du petit triangle ?",o:["9","6","12"],a:0,
  e:"Chaque côté du petit triangle est la moitié d'un côté du grand. Le périmètre est divisé par 2 : 18/2 = 9."},
 {id:"al-kashi",t:"Al-Kashi",E:[
  ["La formule",p(F("BC² = AB² + AC²<br>− 2 AB × AC × cos("+an("BAC")+")"),"L'angle est <b>en face</b> du côté cherché.")],
  ["Pythagore en est un cas",p("Si l'angle en A est droit, son cosinus vaut 0, et il reste BC² = AB² + AC².")],
  ["Trouver un côté",p("AB = 3, AC = 8, angle en A de π/3 :",F("BC² = 9 + 64 − 2 × 3 × 8 × ½<br>= 73 − 24 = 49"),"Donc BC = <b>7</b>.")],
  ["Trouver un angle",p("AB = 3, AC = 5, BC = 7 :",F("49 = 9 + 25 − 30 cos("+an("BAC")+")"),"Le cosinus vaut −15/30 = −1/2 : l'angle mesure <b>2π/3</b>.")]],
  q:"AB = 2, AC = 3, et l'angle en A mesure π/3. Que vaut BC ?",o:["√7","√13","√19"],a:0,
  e:"BC² = 4 + 9 − 2 × 2 × 3 × ½ = 13 − 6 = 7. √13 oublie l'angle, √19 se trompe de signe."},
 {id:"tangente",t:"Droite et cercle",E:[
  ["Le point à regarder",p("On prend M, le projeté orthogonal du centre O sur la droite Δ, et on compare <b>OM</b> au rayon r.")],
  ["Les trois cas",p("OM &lt; r : deux points communs.","OM = r : un seul point, et Δ est <b>tangente</b>.","OM &gt; r : aucun point commun.")],
  ["Un exemple",p("r = 5 et OM = 3. Un point commun X donne un triangle OMX rectangle en M :",F("MX² = 25 − 9 = 16"),"Les deux points communs sont à <b>4</b> de M.")],
  ["La preuve tombée en 2026",p("Si OM = r et si X est commun au cercle et à Δ :",F("OX² = OM² + MX²<br>r² = r² + MX²"),"Donc MX = 0 et X = M : <b>un seul point commun</b>.")]],
  q:"Le cercle a pour rayon 13, et OM = 5. À quelle distance de M sont les points communs au cercle et à Δ ?",o:["12","8","18"],a:0,
  e:"Pythagore : MX² = 13² − 5² = 169 − 25 = 144, donc MX = 12."},
 {id:"droite-complexe",t:"L'équation complexe d'une droite",E:[
  ["La forme à connaître",p("Le point d'affixe z est sur la droite exactement quand",F("Re(wz) = c"),"w est un complexe non nul, et c un réel (poly, proposition 6.2.1, page 46).")],
  ["Depuis ax + by = c",p("On prend w = a − ib, avec un <b>moins</b>.",F("x − y = 1"),"Ici a = 1 et b = −1, donc w = 1 + i :",F("Re((1 + i)z) = 1"))],
  ["D'où ça vient",p("Avec z = x + iy :",F("(a − ib)(x + iy)<br>= (ax + by) + i(ay − bx)"),"La partie réelle est bien ax + by.")],
  ["La hauteur, au CC3 de 2026",p("A, B, C ont pour affixes 1 + i, 1 − √3 et 1 + 3i. M est sur la hauteur issue de A quand le produit scalaire de "+ve("AM")+" et "+ve("BC")+" est nul.","L'affixe de "+ve("BC")+" est √3 + 3i. On prend son <b>conjugué</b> :",F("Re((√3 − 3i)(z − 1 − i)) = 0"))],
  ["On développe",p(F("(√3 − 3i)(1 + i)<br>= (3 + √3) + i(√3 − 3)"),"On garde la partie réelle, 3 + √3, et on la passe à droite :",F("Re((√3 − 3i)z) = 3 + √3"))]],
  q:"Quelle est l'équation complexe de la droite 2x + 3y = 5 ?",o:["Re((2 − 3i)z) = 5","Re((2 + 3i)z) = 5","Re((3 − 2i)z) = 5"],a:0,
  e:"a = 2 et b = 3, donc w = 2 − 3i. Contrôle avec z = 1 + i, qui est sur la droite : (2 − 3i)(1 + i) = 5 − i, de partie réelle 5."},
 {id:"conjugaison",t:"Le principe de conjugaison",E:[
  ["L'énoncé",p("f est une isométrie, et s la symétrie d'axe Δ. Alors",F("f ∘ s ∘ f⁻¹"),"est la symétrie d'axe <b>f(Δ)</b> (poly, proposition 7.4.1, page 51).")],
  ["Comment la lire",p("De droite à gauche : on revient en arrière avec f⁻¹, on fait la symétrie s, puis on repart avec f.")],
  ["Un exemple",p("s est la symétrie d'axe les abscisses, et f(z) = z + i monte tout de 1.",F(`f⁻¹ : z − i<br>puis s : ${zb} + i<br>puis f : ${zb} + 2i`),"C'est la symétrie d'axe la droite y = 1. Contrôle : 0 va sur 2i.")],
  ["À quoi ça sert",p("Δ fait un angle α avec l'axe des abscisses, et passe par le point d'affixe λie<sup>iα</sup>. Avec f(z) = e<sup>iα</sup>(z + λi), on trouve",F(`s(z) = e<sup>2iα</sup>${zb} + 2λie<sup>iα</sup>`),"C'est la symétrie d'axe Δ (proposition 7.4.2, page 52).")],
  ["Pourquoi c'est vrai",p("s(M) est le point tel que [M s(M)] soit perpendiculaire à Δ, avec son milieu sur Δ. f garde les distances et les angles, donc les milieux et les angles droits :",F("f(s(M)) est le symétrique<br>de f(M) par rapport à f(Δ)"))]],
  q:"s est la symétrie d'axe la droite y = x, et f la translation de vecteur d'affixe 2. Quel est l'axe de f ∘ s ∘ f⁻¹ ?",o:["y = x − 2","y = x + 2","y = 2x"],a:0,
  e:"L'axe est f(Δ) : la droite y = x décalée de 2 vers la droite. Elle passe par (2, 0), donc c'est y = x − 2."}];
}
/* Informatique : ce qui rapporte le plus aux annales d'abord. Codes exécutés et automates refaits par tools/verif-mini-info.js. */
{
const cd=l=>(s,...v)=>W.code(String.raw(s,...v),l),AL=cd(),ML=cd("ml"),PY=cd("py"),SH=cd("sh");
const k=(s,...v)=>"<code>"+W.esc(String.raw(s,...v))+"</code>";
const F=s=>`<div class="formula">${s}</div>`;
const tab=(tete,L)=>`<table class="tbl"><thead><tr>${tete.map(x=>`<th class="var">${x}</th>`).join("")}</tr></thead><tbody>${L.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

SUITE.algo=[
 {id:"dicho",t:"La recherche dichotomique",E:[
  ["Regarder au milieu",`<p>On cherche 12 dans un tableau <b>trié</b>.</p>${F("[2, 5, 7, <b>9</b>, 12, 15, 20]")}<p>La case du milieu vaut 9. 12 est plus grand : on ne garde que la moitié droite.</p>`],
  ["Un tour de boucle",`<p>deb et fin sont les bords de la zone où l'on cherche encore. mil est le milieu.</p>${AL`mil ← (deb+fin) div 2
si T[mil]<e alors deb ← mil+1
sinon fin ← mil-1`}<p>Si T[mil] est trop petit, on part à droite. Sinon, à gauche.</p>`],
  ["La trace, avec e = 12",`<p>Au départ, deb = 0 et fin = 6.</p>${tab(["tour","mil","T[mil]","deb","fin"],[[1,3,9,4,6],[2,5,15,4,4],[3,4,12,4,3]])}<p>Au tour 3, T[mil] vaut 12, et la boucle <b>continue</b> quand même.</p>`],
  ["La fin : deb dépasse fin",`<p>La boucle s'arrête quand deb &gt; fin. On regarde alors la case deb.</p>${F("deb = 4 et T[4] = 12 : on renvoie 4")}<p>Si T[deb] n'est pas e, ou si deb est sorti du tableau, on renvoie −1.</p>`]],
  q:"T = [1, 3, 6, 8, 10] et on cherche e = 3 par dichotomie. Que valent deb et fin après le premier tour ?",o:["deb = 0 et fin = 1","deb = 3 et fin = 4","deb = 0 et fin = 2"],a:0,
  e:"mil = (0 + 4) div 2 = 2 et T[2] = 6. 6 n'est pas plus petit que 3, donc fin = mil − 1 = 1. deb ne bouge pas."},
 {id:"essais",t:"Combien d'essais pour trouver",E:[
  ["Chaque essai coupe en deux",`<p>Dans une recherche dichotomique, un essai enlève la moitié des cases.</p>${F("8 → 4 → 2 → 1")}<p>De 8 cases à une seule, il y a 3 coupes.</p>`],
  ["Compter les divisions par 2",`<p>Combien de mesures pour trouver un cheval parmi 128, rangés par taille ?</p>${F("128 = 2 × 2 × 2 × 2 × 2 × 2 × 2 = 2⁷")}<p>On divise 7 fois 128 par 2 pour arriver à 1 : <b>7 mesures</b>.</p>`],
  ["Le nom dans le cours",`${F("recherche linéaire : θ(n)<br>recherche dichotomique : θ(log n)")}<p>log n, c'est à peu près le nombre de fois qu'on divise n par 2.</p>`],
  ["À ne pas oublier",`<p>La dichotomie ne marche que sur un tableau <b>déjà trié</b>.</p>`]],
  q:"Dans un annuaire trié de 1 000 noms, il faut au plus 10 essais. Combien en faut-il au plus pour 2 000 noms ?",o:["11 essais","20 essais","12 essais"],a:0,
  e:"Le premier essai ramène 2 000 noms à 1 000. Il reste alors au plus 10 essais : 1 + 10 = 11."},
 {id:"insertion",t:"Le tri par insertion",E:[
  ["Comme des cartes en main",`<p>Le début du tableau est déjà trié. On prend la valeur suivante et on la glisse à sa place.</p>${F("[2, 5, <b>4</b>, 1, 3]<br>[2, <b>4</b>, 5, 1, 3]")}<p>4 passe devant 5, et s'arrête après 2.</p>`],
  ["Toutes les étapes",`<p>On part de [5, 2, 4, 1, 3]. À l'étape k, on range tab[k].</p>${tab(["k","rangé","le tableau après"],[[1,2,"[2, 5, 4, 1, 3]"],[2,4,"[2, 4, 5, 1, 3]"],[3,1,"[1, 2, 4, 5, 3]"],[4,3,"[1, 2, 3, 4, 5]"]])}`],
  ["Le code d'une étape",`${AL`a ← tab[k]
j ← k-1
tant que j≥0 et tab[j]>a faire
    tab[j+1] ← tab[j]
    j ← j-1
fin tq;
tab[j+1] ← a`}<p>Tant que la valeur de gauche est plus grande que a, on la décale d'une case à droite.</p>`],
  ["Le piège : j + 1, pas j",`<p>On range 4 dans [2, 5]. 5 est décalé, puis la boucle s'arrête sur 2, avec j = 0.</p>${F("4 va en case j + 1 = 1")}<p>La case j contient 2 : il ne faut pas l'écraser.</p>`],
  ["Son coût",`<p>Au pire, il coûte <b>θ(n²)</b>, mais il est très rapide sur un tableau presque trié.</p>`]],
  q:"On trie [4, 3, 1, 2] par insertion. Quel est le tableau après l'étape k = 2 ?",o:["[1, 3, 4, 2]","[3, 4, 1, 2]","[1, 2, 4, 3]"],a:0,
  e:"k = 1 range 3 : [3, 4, 1, 2]. k = 2 range 1, qui passe devant 4 et 3 : [1, 3, 4, 2]. Le 2 n'a pas encore bougé."},
 {id:"fusion",t:"La fusion et le tri fusion",E:[
  ["Fusionner deux listes triées",`<p>On compare les deux premières valeurs, et on prend la plus petite.</p>${F("[2, 5] et [1, 6]<br>1, puis 2, puis 5, puis 6<br>[1, 2, 5, 6]")}<p>Quand une liste est vide, on recopie l'autre.</p>`],
  ["Trier : couper, puis fusionner",`${F("[6, 3, 8, 1]<br>[6, 3] et [8, 1]<br>[3, 6] et [1, 8]<br>[1, 3, 6, 8]")}<p>On coupe au milieu, on trie chaque moitié de la même façon, puis on fusionne.</p>`],
  ["Dans quel ordre ?",`<p>On finit <b>toute la moitié gauche</b> avant de toucher à la droite. Le tableau après chaque fusion :</p>${F("[3, 6, 8, 1]<br>[3, 6, 1, 8]<br>[1, 3, 6, 8]")}`],
  ["Son coût",`${F("tri fusion : θ(n log n)<br>insertion, sélection, bulles : θ(n²)")}<p>Il est plus rapide sur les grands tableaux. En échange, il n'est <b>pas en place</b> : il lui faut de la mémoire en plus.</p>`],
  ["Deux autres tris, à citer",`${F("tri par tas : θ(n log n)<br>tri rapide : θ(n²) au pire,<br>θ(n log n) en moyenne")}<p>Le cours les cite seulement (diapo 114) : retiens leur nom et leur coût.</p>`]],
  q:"On fusionne [3, 7] et [4, 5]. Quelle est la troisième valeur écrite ?",o:["5","7","4"],a:0,
  e:"On écrit 3, puis 4 (4 &lt; 7), puis 5 (5 &lt; 7). La deuxième liste est vide : on recopie 7."},
 {id:"valeurs",t:"Le tri par valeurs",E:[
  ["Compter au lieu de comparer",`<p>Quand il y a peu de valeurs possibles, on compte combien de fois chacune apparaît.</p>${F("T = [2, 0, 2, 1, 0, 2]")}<p>Deux fois 0, une fois 1, trois fois 2 :</p>${F("Cpt = [2, 1, 3]")}`],
  ["Réécrire dans l'ordre",`<p>Cpt = [2, 1, 3] se lit : deux 0, un 1, trois 2.</p>${F("T = [0, 0, 1, 2, 2, 2]")}<p>Le tableau est trié, sans comparer deux cases entre elles.</p>`],
  ["Son coût",`${F("θ(n + p)")}<p>n est la taille du tableau, p le nombre de valeurs possibles. Pour des notes entières de 0 à 20, p = 21 : c'est petit et fixe, donc le tri est en <b>θ(n)</b>.</p>`],
  ["Peut-on faire mieux ?",`${F("n'importe quel tri : au moins de l'ordre de n<br>un tri par comparaison : au moins n log n")}<p>Trier sans regarder toutes les cases est impossible. θ(1) n'existe donc pas pour un tri.</p>`]],
  q:"On veut trier un tableau de n chiffres, de 0 à 9. Quel est le meilleur ordre possible ?",o:["θ(n)","θ(n log n)","θ(1)"],a:0,
  e:"Il n'y a que 10 valeurs possibles : le tri par valeurs est en θ(n + 10), donc θ(n). θ(1) est impossible, car il faut lire chaque case."},
 {id:"recursif",t:"Dérouler un algorithme récursif",E:[
  ["Une fonction qui s'appelle",`${AL`Fonction S(n : entier) : entier
  si n = 0 alors renvoyer 0
  sinon renvoyer n + S(n-1)`}<p>S(n) a besoin de S(n − 1). S(0) répond tout de suite : c'est le <b>cas de base</b>.</p>`],
  ["Descendre, puis remonter",`${F("S(3) = 3 + S(2)<br>S(2) = 2 + S(1)<br>S(1) = 1 + S(0) = 1 + 0 = 1")}<p>On remonte : S(2) = 2 + 1 = 3, puis S(3) = 3 + 3 = <b>6</b>.</p>`],
  ["Les affichages : avant ou après ?",`${AL`Procédure A(n : entier)
  si n > 0 alors
    afficher n
    A(n-1)`}<p>A(3) affiche 3, 2, 1. Si « afficher n » est écrit <b>après</b> A(n − 1), on obtient 1, 2, 3.</p>`],
  ["Le coût, en une équation",`<p>Pour S(n), avec n &gt; 0 : une comparaison, une addition, une soustraction et un appel, donc 4 opérations.</p>${F("T₀ = 1<br>Tₙ = 4 + Tₙ₋₁")}<p>Donc Tₙ = 4n + 1 : c'est θ(n).</p>`]],
  q:"P(n) fait ceci : si n &gt; 0, appeler P(n − 2), puis afficher n. Qu'affiche P(5) ?",o:["1, 3, 5","5, 3, 1","1, 2, 3, 4, 5"],a:0,
  e:"P(5) appelle P(3), qui appelle P(1), qui appelle P(−1), qui ne fait rien. L'affichage vient après l'appel : 1 sort d'abord, puis 3, puis 5."}];

const U=window.GEN&&GEN.aut;
if(U){
const X=s=>U.erH(s),D=(...a)=>U.dessin(U.auto(...a)),q=u=>`L<sub>${u}</sub>`;
SUITE.aut=[
 {id:"lire",t:"Lire un automate",E:[
  ["Des ronds et des flèches",`${D(["0","1"],["0"],["1"],[["0","a","0"],["0","b","1"],["1","a","0"],["1","b","1"]])}<p>On part du rond qui a une flèche d'entrée. Chaque lettre du mot fait suivre une flèche.</p><p>Si on finit sur un <b>double rond</b>, le mot est accepté.</p>`],
  ["Lire deux mots",`${D(["0","1"],["0"],["1"],[["0","a","0"],["0","b","1"],["1","a","0"],["1","b","1"]])}${F("aab : 0 → 0 → 0 → 1, accepté<br>aba : 0 → 0 → 1 → 0, refusé")}<p>Cet automate accepte les mots qui finissent par b.</p>`],
  ["Déterministe : jamais le choix",`${D(["0","1"],["0"],["1"],[["0","a","0"],["0","a","1"],["0","b","0"]])}<p>De 0, deux flèches portent la lettre a : on a le choix, donc il n'est <b>pas déterministe</b>.</p><p>Déterministe : un seul départ, et au plus une flèche par état et par lettre.</p>`],
  ["Complet : jamais bloqué",`${tab(["état","a","b"],[["→ 0","1","0"],["* 1","1","—"]])}<p>De 1, aucune flèche b : la case est vide, donc il n'est <b>pas complet</b>.</p><p>→ marque le départ, * un état acceptant.</p>`]],
  q:"Dans la table d'un automate, une case est vide et aucune ne contient deux états. Il a un seul état initial. Comment est-il ?",o:["déterministe, mais pas complet","complet, mais pas déterministe","ni déterministe, ni complet"],a:0,
  e:"Jamais deux états dans une case et un seul départ : déterministe. Une case vide : pas complet. L'un n'empêche pas l'autre."},
 {id:"quotient",t:"Le quotient à gauche",E:[
  ["Ce qu'on peut écrire après u",`${F(`${q("u")} = { v | uv ∈ L }`)}<p>u est déjà écrit. ${q("u")} contient tout ce qu'on peut ajouter <b>après</b> pour obtenir un mot de L.</p>`],
  ["Garder, puis enlever",`${F(`L = {aab, aba, bb}`)}<p>Pour ${q("a")}, on garde les mots qui commencent par a, puis on <b>enlève</b> ce a.</p>${F(`${q("a")} = {ab, ba}<br>${q("b")} = {b}`)}`],
  ["Deux lettres : une après l'autre",`<p>Avec L = {aab, aba, bb}, on a ${q("a")} = {ab, ba}. On recommence avec b :</p>${F(`${q("ab")} = {a}`)}<p>On vérifie : ab suivi de a donne aba, qui est bien dans L.</p>`],
  ["Le mot déjà fini : ε",`${F(`L = {a, ab}<br>${q("a")} = {ε, b}`)}<p>a est déjà un mot de L : il n'y a rien à ajouter. « Rien », c'est le mot vide ε. C'est l'oubli le plus fréquent.</p>`],
  ["Quand L est une expression",`${F(`L = ${X("a*b")}<br>${q("a")} = ${X("a*b")}<br>${q("b")} = {ε}`)}<p>Après un a, on peut encore lire des a, puis b : on retombe sur L. Après b, le mot est fini.</p>`]],
  q:`L = {ba, bab, abb}. Que vaut ${q("ba")} ?`,o:["{ε, b}","{b}","{ba, bab}"],a:0,
  e:"On garde ba et bab, puis on enlève ba devant. Il reste ε et b. ε y est, car ba est lui-même dans L."},
 {id:"automate-quotients",t:"Des quotients à l'automate",E:[
  ["Un état par quotient",`<p>On part de L = ${X("a*b")}, et on calcule ses quotients.</p>${F(`${q("a")} = ${X("a*b")}, c'est encore L<br>${q("b")} = {ε}, c'est nouveau`)}<p>Deux langages différents, donc deux états pour l'instant.</p>`],
  ["Continuer jusqu'au bout",`<p>Pour {ε}, on ne peut plus rien lire : ses deux quotients sont vides.</p>${F("de {ε} : par a, ∅ ; par b, ∅<br>de ∅ : par a, ∅ ; par b, ∅")}<p>Plus rien de nouveau : on s'arrête. ∅ compte comme un état.</p>`],
  ["La table",`${tab(["état","a","b"],[[`→ q0 : ${X("a*b")}`,"q0","q1"],["* q1 : {ε}","q2","q2"],["q2 : ∅","q2","q2"]])}<p>Un état est acceptant quand <b>ε est dans son quotient</b>. Ici, q1 seulement.</p>`],
  ["Le dessin",`${D(["q0","q1","q2"],["q0"],["q1"],[["q0","a","q0"],["q0","b","q1"],["q1","a","q2"],["q1","b","q2"],["q2","a","q2"],["q2","b","q2"]])}<p>L'état initial est celui de L. q2 est le puits : une fois dedans, on n'en sort plus.</p>`]],
  q:`Dans l'automate des quotients de L, un état correspond au quotient ${X("b*")}. Est-il acceptant ?`,o:[`Oui, car ε est dans ${X("b*")}`,`Non, car a n'est pas dans ${X("b*")}`,`Oui, car b est dans ${X("b*")}`],a:0,
  e:`L'étoile permet zéro fois, donc ε est dans ${X("b*")} : l'état est acceptant. Que b y soit aussi ne compte pas.`},
 {id:"determiniser",t:"Déterminiser un automate",E:[
  ["Le problème : deux flèches a",`${D(["0","1","2"],["0"],["2"],[["0","a","0"],["0","a","1"],["0","b","0"],["1","b","2"]])}<p>De 0 avec a, on va en 0 ou en 1. L'idée : au lieu de choisir, on garde <b>les deux</b>.</p>`],
  ["Un état est un ensemble",`<p>On part de {0}, l'ensemble des départs.</p>${F("{0} avec a : {0, 1}<br>{0} avec b : {0}")}<p>Pour {0, 1}, on réunit les arrivées de 0 et de 1 :</p>${F("{0, 1} avec b : 0 va en 0, 1 va en 2<br>donc {0, 2}")}`],
  ["La table entière",`${tab(["état","a","b"],[["→ {0}","{0, 1}","{0}"],["{0, 1}","{0, 1}","{0, 2}"],["* {0, 2}","{0, 1}","{0}"]])}<p>Chaque ensemble nouveau a sa ligne. On s'arrête quand il n'y en a plus.</p>`],
  ["Qui est acceptant ?",`<p>2 était acceptant. Un ensemble est acceptant dès qu'il <b>contient</b> 2.</p>${F("{0, 2} : oui<br>{0} et {0, 1} : non")}`],
  ["Et si on ne va nulle part ?",`<p>On écrit l'ensemble vide <b>∅</b>, qui a aussi sa ligne et mène toujours à ∅.</p>`]],
  q:"Avec la lettre a, l'état 1 va en 1 et en 2, et l'état 2 va en 3. Où va l'ensemble {1, 2} avec a ?",o:["{1, 2, 3}","{2, 3}","{1, 2}"],a:0,
  e:"On réunit les arrivées : 1 donne {1, 2}, 2 donne {3}. Ensemble : {1, 2, 3}."},
 {id:"expressions",t:"Vérifier une expression",E:[
  ["Trois signes à lire",`${F(`${X("a + b")} : a ou b<br>${X("ab")} : a, puis b<br>${X("a*")} : a, autant de fois qu'on veut`)}<p>« Autant de fois » comprend zéro. Donc ${X("(a + b)*")} donne <b>tous</b> les mots, même ε.</p>`],
  ["Un seul mot suffit",`<p>On cherche les mots qui ont au moins un a.</p>${F(`${X("a(a + b)*")} oublie ba<br>${X("(a + b)*")} accepte b, qui est de trop`)}<p>Un mot oublié, ou un mot de trop : l'expression est fausse.</p>`],
  ["Celle qui marche",`${F(X("(a + b)*a(a + b)*"))}<p>N'importe quoi, puis un a, puis n'importe quoi : c'est bien « au moins un a ».</p>`],
  ["Le réflexe",`<p>Essaie toujours les petits mots : <b>ε, a, b, ab, ba</b>.</p>`]],
  q:"Quelle expression donne tous les mots sur {a, b} qui finissent par b, et eux seuls ?",o:[X("(a + b)*b"),X("a*b"),X("(ab)*")],a:0,
  e:`N'importe quoi, puis b. ${X("a*b")} oublie bb. ${X("(ab)*")} contient ε, qui ne finit pas par b.`},
 {id:"sous-mot",t:"Un sous-mot ou un facteur",E:[
  ["Un sous-mot : on efface",`<p>On efface des lettres, sans changer l'ordre de celles qui restent.</p>${F("a<s>b</s>c<s>b</s> → ac")}<p>ac est un sous-mot de abcb. ca n'en est pas un : l'ordre a changé.</p>`],
  ["Un facteur : un seul morceau",`<p>Les lettres doivent se suivre, sans trou.</p>${F("a<b>bc</b>b")}<p>bc est un facteur de abcb. ac n'en est pas un : il y a un b au milieu.</p><p>Le cours 2 (page 17) écrit « facteur (ou sous-mot) ». Le TD 1 et l'examen de 2026 les séparent : fais comme eux.</p>`],
  ["Vérifier un sous-mot",`<p>aba est-il un sous-mot de abcab ? On lit de gauche à droite, et on coche chaque lettre dès qu'on la trouve.</p>${F("<b>ab</b>c<b>a</b>b")}<p>Les trois lettres sont trouvées, dans l'ordre : oui.</p>`]],
  q:"Lequel est un sous-mot de bacab, mais pas un facteur ?",o:["bcb","aca","bba"],a:0,
  e:"bcb : on efface les deux a, et ces lettres ne se suivent pas dans bacab. aca est un facteur. bba n'est même pas un sous-mot : aucun a après le dernier b."},
 {id:"standard",t:"L'automate standard",E:[
  ["Rien n'arrive au départ",`${D(["0","1"],["0"],["1"],[["0","b","0"],["0","a","1"],["1","a","1"],["1","b","0"]])}<p>Un automate déterministe est <b>standard</b> quand aucune flèche n'arrive sur son départ (cours 3, page 18).</p><p>Celui-ci ne l'est pas : la boucle b et la flèche 1 → 0 arrivent en 0.</p>`],
  ["Le rendre standard",`${D(["i","0","1"],["i"],["1"],[["i","a","1"],["i","b","0"],["0","b","0"],["0","a","1"],["1","a","1"],["1","b","0"]])}<p>On ajoute un départ i, avec une <b>copie des flèches qui sortent</b> de 0 (page 19). 0 reste, mais n'est plus le départ.</p><p>Si 0 était acceptant, i l'est aussi.</p>`],
  ["L'étoile L*",`${D(["0","1","2"],["0"],["0","2"],[["0","a","2"],["1","b","2"],["2","b","1"],["2","a","2"]])}<p>Feuille 3, exercice 8. L'automate de départ : 0 → 2 par a, 2 → 1 et 1 → 2 par b. Rien n'arrive en 0.</p><p>Pour L*, <b>0 devient acceptant</b>, et l'acceptant 2 reçoit une copie de la flèche du départ : 2 → 2 par a (page 23).</p>`],
  ["Le produit L₁.L₂",`${D(["0","1","2","3"],["0"],["3"],[["0","b","0"],["0","a","1"],["1","a","1"],["1","b","0"],["1","b","2"],["2","b","3"]])}<p>L₁ : les mots qui finissent par a. L₂ : le seul mot bb, avec un automate standard d → 2 → 3.</p><p>L'acceptant 1 de L₁ reçoit une copie de la flèche de d, puis on enlève d (page 21). Seul 3 est acceptant, car ε n'est pas dans L₂.</p>`],
  ["Pourquoi standard ?",`<p>Dans le premier automate, « finit par a », rends 0 acceptant sans ajouter i :</p>${F("b : 0 → 0, accepté")}<p>C'est faux : b n'est pas dans L*, dont tous les mots finissent par a, sauf ε.</p>`]],
  q:"Départ 0, acceptant 2. Flèches : 0 → 1 par a, 1 → 1 par b, 1 → 2 par a. Cet automate est-il standard ?",o:["Oui, rien n'arrive en 0","Non, une boucle arrive en 1","Non, rien n'arrive en 0"],a:0,
  e:"Seul le départ compte. La boucle est sur 1, qui n'est pas le départ : elle ne gêne pas."},
 {id:"prefixe",t:"La fermeture préfixe Pref(L)",E:[
  ["Tous les débuts de mots",`${F("L = {aba, bba}<br>Pref(L) = {ε, a, ab, aba, b, bb, bba}")}<p>Pref(L) contient les débuts des mots de L, <b>ε et les mots entiers compris</b> (feuille 4, exercice 4).</p>`],
  ["Avec un langage infini",`${F("L : les mots qui contiennent ab<br>Pref(L) : tous les mots")}<p>N'importe quel mot peut devenir un mot de L : on lui ajoute ab à la fin.</p>`],
  ["Avec l'automate",`${D(["0","1","2"],["0"],["0","1"],[["0","a","0"],["0","b","1"],["1","a","2"],["1","b","2"],["2","a","2"],["2","b","2"]])}<p>Dans l'automate déterministe de ${X("a*b")}, seul 1 était acceptant.</p><p>Pour Pref(L), on rend acceptant <b>chaque état d'où l'on peut encore atteindre un acceptant</b> : 0 le devient. Les flèches ne changent pas.</p>`],
  ["Le piège : le puits",`<p>2 est un puits : on n'en sort plus, donc il ne devient <b>jamais</b> acceptant.</p>`],
  ["La preuve, tombée en 2025",`${F("m est dans Pref(L)<br>⇔ il existe v tel que mv ∈ L<br>⇔ après m, on peut encore<br>atteindre un acceptant")}<p>Donc l'automate accepte exactement Pref(L), et Pref(L) est reconnaissable.</p>`]],
  q:"L = {ba, bb}. Que vaut Pref(L) ?",o:["{ε, b, ba, bb}","{b, ba, bb}","{ε, a, b, ba, bb}"],a:0,
  e:"ε est le début de tous les mots. Le mot a, lui, n'est le début d'aucun mot de L."}];
}

SUITE.pf=[
 {id:"type-somme",t:"Un type somme, et son match",E:[
  ["Une liste de cas",`${ML`type nombre =
  | Ent of int
  | Rat of (int * int)`}<p>Un nombre est un entier <b>ou</b> une fraction. Ent et Rat sont les <b>constructeurs</b> : ils ont une majuscule.</p>`],
  ["Écrire une valeur",`${ML`Ent 3
Rat (1, 2)
Ent (-2)`}<p>Le constructeur, puis ce qu'il contient. Un nombre négatif se met entre parenthèses.</p>`],
  ["Le match : une ligne par cas",`${ML`let haut x = match x with
  | Ent n -> n
  | Rat (p, q) -> p`}<p>Le motif donne un nom à ce qu'il y a dedans : p et q pour une fraction.</p><p>${k`haut (Rat (3, 4))`} vaut 3.</p>`],
  ["Le reste, avec _",`<p>Le motif ${k`_`} attrape tous les cas qui restent : on le met <b>en dernier</b>.</p>`]],
  q:`Avec ${k`type forme = Rond of int | Carre of int`}, quelle valeur est bien écrite ?`,o:[k`Rond 3`,k`Rond of 3`,k`rond 3`],a:0,
  e:`Le constructeur, avec sa majuscule, puis la valeur. ${k`of`} ne sert que dans la définition du type.`},
 {id:"type-recursif",t:"Une fonction sur un type récursif",E:[
  ["Un type qui se contient",`${ML`type my_string =
  | Empty
  | Cons of char * my_string`}<p>Une chaîne est vide, ou bien un caractère suivi d'une autre chaîne. « ab » s'écrit :</p>${ML`Cons ('a', Cons ('b', Empty))`}`],
  ["Deux cas, deux lignes",`${ML`let rec my_length s =
  match s with
  | Empty -> 0
  | Cons (_, r) ->
    1 + my_length r`}<p>Une chaîne vide a 0 caractère. Sinon : 1, plus la longueur du reste r.</p>`],
  ["On déroule",`<p>La longueur de « ab » :</p>${F("1 + (longueur de « b »)<br>1 + (1 + (longueur de la chaîne vide))<br>1 + (1 + 0) = 2")}`],
  ["Le piège",`<p>L'appel récursif se fait sur <b>r</b>, le reste, et jamais sur s : sinon, le calcul ne finit pas.</p>`]],
  q:`Avec ${k`type 'a set = Empty | Add of 'a * 'a set`}, on additionne les éléments d'un ensemble d'entiers. Que renvoie le cas ${k`Empty`} ?`,o:[k`0`,k`1`,k`Empty`],a:0,
  e:`La somme de rien vaut 0. ${k`Empty`} est un ensemble, et la fonction renvoie un entier.`},
 {id:"auxiliaire",t:"Chercher à partir du rang n",E:[
  ["La question du sujet",`<p>Les nombres de Mersenne sont les Mₙ = 2ⁿ − 1.</p>${F("M₁ = 1, M₂ = 3, M₃ = 7, M₄ = 15, M₅ = 31")}<p>p est-il l'un d'eux ? On les essaie un par un, mais il faut savoir quand s'arrêter.</p>`],
  ["Trois cas",`${F("Mₙ = p : trouvé, true<br>Mₙ &gt; p : trop loin, false<br>Mₙ &lt; p : on essaie le rang n + 1")}<p>Les Mₙ grandissent. Dès qu'on dépasse p, inutile de continuer.</p>`],
  ["Le code",`${ML`let rec estMersenneRec p n =
  let m = nbMersenne n in
  if m = p then true
  else if m > p then false
  else estMersenneRec p (n + 1)`}<p>${k`nbMersenne n`} calcule Mₙ. Les trois cas sont dans le même ordre.</p>`],
  ["Lancer la recherche",`${ML`let estMersenne p =
  estMersenneRec p 1`}<p>La vraie fonction appelle l'auxiliaire au <b>premier rang</b>. Ici 1, car la suite commence à M₁.</p>`]],
  q:`M₂ = 3 et M₃ = 7. Que donne ${k`estMersenneRec 6 2`}, la recherche de 6 à partir du rang 2 ?`,o:["false, car 7 dépasse 6","true, car 3 est avant 6","rien, elle ne s'arrête pas"],a:0,
  e:"Au rang 2, 3 &lt; 6 : on passe au rang 3. Là, 7 &gt; 6 : false."},
 {id:"exceptions",t:"Lever une exception",E:[
  ["Quand il n'y a pas de réponse",`${ML`let premier l = match l with
  | [] -> failwith "vide"
  | x :: _ -> x`}<p>Une liste vide n'a pas de premier élément. ${k`failwith`} arrête le calcul : aucune valeur n'est rendue.</p>`],
  ["Trois exceptions des sujets",`${ML`raise Not_found
failwith "f"
invalid_arg "f"`}<p>La deuxième lève ${k`Failure "f"`}, la troisième ${k`Invalid_argument "f"`}. L'énoncé dit laquelle lever.</p>`],
  ["La tienne",`${ML`exception Negatif of int

raise (Negatif (-3))`}<p>On la déclare, puis on la lève. Les <b>parenthèses</b> autour de ${k`Negatif (-3)`} sont obligatoires.</p>`],
  ["La rattraper",`${ML`try premier []
with Failure _ -> 0`}<p>${k`premier []`} lève Failure. try la rattrape, et le tout vaut 0.</p>`]],
  q:`Que vaut ${k`try 1 + raise Not_found with Not_found -> 5`} ?`,o:["5","6","1"],a:0,
  e:"L'exception arrête l'addition : le 1 est perdu. Le résultat est celui de la branche Not_found, donc 5."},
 {id:"deux-facons",t:"La même fonction, de deux façons",E:[
  ["Avec List.hd et List.tl",`${ML`let rec somme l =
  if l = [] then 0
  else List.hd l
       + somme (List.tl l)`}<p>${k`List.hd l`} est le premier élément, ${k`List.tl l`} le reste de la liste.</p>`],
  ["Avec le filtrage",`${ML`let rec somme = function
  | [] -> 0
  | e :: tl -> e + somme tl`}<p>C'est le même calcul. ${k`List.hd l`} est devenu e, ${k`List.tl l`} est devenu tl.</p>`],
  ["Le cas de base",`<p>La somme d'une liste vide vaut <b>0</b> : c'est le nombre qui ne change rien quand on l'ajoute.</p>`]],
  q:`Une fonction récursive <b>multiplie</b> tous les éléments d'une liste. Que renvoie-t-elle pour ${k`[]`} ?`,o:[k`1`,k`0`,k`[]`],a:0,
  e:"1 ne change rien dans un produit. Avec 0, tout le résultat vaudrait 0."},
 /* hors programme cette année (mail du 28/12) : ouverte seulement depuis la page « Hors programme cette année » */
 {id:"fold",hors:true,t:"Un calcul qui avance : fold_left",E:[
  ["Une fonction f en argument",`${ML`let rec total f = function
  | [] -> 0
  | e :: tl -> f e + total f tl`}<p>On applique f à chaque élément, et on <b>redonne f</b> à l'appel suivant.</p>${ML`total (fun x -> 2 * x) [1; 4]`}<p>2 + 8 = 10.</p>`],
  ["Un total qui avance",`<p>On additionne [2; 5; 1] en gardant un total, l'<b>accumulateur</b>.</p>${F("départ : 0<br>0 + 2 = 2<br>2 + 5 = 7<br>7 + 1 = 8")}`],
  ["fold_left fait exactement ça",`${ML`List.fold_left
  (fun acc e -> acc + e)
  0
  [2; 5; 1]`}<p>Dans l'ordre : ce qu'on fait à chaque élément, le départ, la liste. Résultat : 8.</p>`],
  ["fold_right : tout s'inverse",`${ML`List.fold_right
  (fun e acc -> e + acc)
  [2; 5; 1]
  0`}<p>L'élément vient <b>avant</b> l'accumulateur, et la liste <b>avant</b> le départ.</p>`],
  ["Garder certains éléments",`${ML`List.fold_right
  (fun e acc ->
    if e > 0 then e :: acc
    else acc)
  [3; -1; 4]
  []`}<p>On ajoute e à la liste, ou on la rend telle quelle. Résultat : ${k`[3; 4]`}.</p>`]],
  q:`Que vaut ${k`List.fold_left (fun acc e -> acc * e) 1 [2; 3; 4]`} ?`,o:["24","10","0"],a:0,
  e:"1 × 2 = 2, puis 2 × 3 = 6, puis 6 × 4 = 24. C'est un produit, et le départ est 1."}];

SUITE.usi=[
 {id:"csv",t:"Un fichier CSV dans un dictionnaire",E:[
  ["Découper une ligne",`${PY`s = "pomme,3\n"
c = s.strip().split(",")`}<p>${k`strip()`} enlève le retour à la ligne, ${k`split(",")`} coupe aux virgules.</p>${F("c = ['pomme', '3']")}`],
  ["Ranger dans un dictionnaire",`${PY`stock = {}
stock["pomme"] = 3
print(stock["pomme"])`}<p>Une <b>clé</b>, « pomme », et sa <b>valeur</b>, 3. Ce code affiche 3.</p>`],
  ["Un nombre lu est du texte",`${F(`"3" + "4" donne "34"<br>int("3") + int("4") donne 7`)}<p>Pour calculer, il faut passer par ${k`int`}.</p>`],
  ["Tout ensemble",`${PY`stock = {}
with open("stock.csv") as fd:
    for s in fd:
        c = s.strip().split(",")
        stock[c[0]] = int(c[1])`}<p>Une ligne du fichier devient une entrée du dictionnaire.</p>`]],
  q:`En Python, que donne ${k`"poire,12\n".split(",")`}, sans ${k`strip()`} ?`,o:[k`['poire', '12\n']`,k`['poire', '12']`,k`['poire', 12]`],a:0,
  e:"Sans strip(), le retour à la ligne reste collé au dernier morceau. Et split donne toujours du texte, jamais un nombre."},
 {id:"parcours",t:"Parcourir un dossier et ses sous-dossiers",E:[
  ["Lister donne des noms",`${PY`os.listdir("docs")`}<p>On obtient les noms de ce qu'il y a dans docs, sans le chemin :</p>${F("['a.txt', 'photos']")}`],
  ["Refaire le chemin complet",`${PY`chemin = "docs" + "/" + "photos"
os.path.isdir(chemin)`}<p>${k`isdir`} dit si c'est un dossier. Il lui faut <b>docs/photos</b>, pas seulement photos.</p>`],
  ["La fonction s'appelle elle-même",`${PY`def parcours(d):
    for nom in os.listdir(d):
        chemin = d + "/" + nom
        if os.path.isdir(chemin):
            parcours(chemin)
        else:
            print(chemin)`}<p>Un dossier : on recommence dedans. Un fichier : on le traite.</p>`],
  ["L'extension d'un fichier",`${PY`"notes.txt".split(".")[-1]`}<p>On coupe aux points, et ${k`[-1]`} prend le <b>dernier</b> morceau : « txt ».</p>`],
  ["Au début du script",`${PY`import os, sys
parcours(sys.argv[1])`}<p>${k`sys.argv[1]`} est le premier mot écrit après le nom du script. L'appel se met après la fonction.</p>`]],
  q:`En Python, que donne ${k`"photo.old.jpg".split(".")[-1]`} ?`,o:[k`'jpg'`,k`'old'`,k`'photo'`],a:0,
  e:"split coupe en trois : photo, old, jpg. [-1] prend le dernier."},
 {id:"bash",t:"Un script Bash qui compte",E:[
  ["Une variable",`${SH`n=0
echo $n`}<p><b>Aucun espace</b> autour du =. On écrit ${k`n`} pour la remplir, ${k`$n`} pour la lire.</p>`],
  ["Ajouter 1",`${SH`n=$((n + 1))`}<p>Un calcul se met dans ${k`$(( ))`}. Dedans, pas besoin de $ devant n.</p>`],
  ["Une boucle sur les fichiers",`${SH`for f in *.txt
do
    echo "$f"
done`}<p>f prend le nom de chaque fichier .txt du dossier, un par un.</p>`],
  ["Un test",`${SH`if [ -f "$f" ]
then
    echo "fichier"
fi`}<p>${k`-f`} : un fichier ordinaire. ${k`-d`} : un dossier. Il faut des <b>espaces</b> après [ et avant ].</p>`],
  ["Tout ensemble",`${SH`n=0
for f in $1/*
do
    if [ -f "$f" ]
    then
        n=$((n + 1))
    fi
done
echo $n`}<p>${k`$1`} est le dossier donné au script. Il compte ses fichiers ordinaires.</p>`]],
  q:`En Bash, quelle ligne multiplie par 2 la variable ${k`total`} ?`,o:[k`total=$((total * 2))`,k`$total=$((total * 2))`,k`total = total * 2`],a:0,
  e:"Pas de $ devant la variable qu'on remplit, et pas d'espace autour du =. Le calcul se met dans $(( ))."},
 {id:"regex",t:"Une expression régulière",E:[
  ["Le début et la fin",`${F(`${k`^`} : le début<br>${k`$`} : la fin`)}<p>${k`^image`} : ce qui commence par image. ${k`txt$`} : ce qui finit par txt.</p><p>Sans eux, le morceau peut être n'importe où.</p>`],
  ["Le point est un piège",`${F(`${k`.`} : n'importe quel caractère<br>${k`\.`} : un vrai point`)}<p>${k`\.txt$`} garde a.txt, et refuse atxt.</p>`],
  ["Un caractère au choix",`${F(`${k`[0-9]`} : un chiffre<br>${k`[a-z]`} : une minuscule<br>${k`[^.]`} : tout sauf un point`)}<p>Des crochets, c'est toujours <b>un seul</b> caractère.</p><p>${k`\d`} veut dire un chiffre en Python, mais pas avec ${k`grep -E`}.</p>`],
  ["Combien de fois ?",`${F(`${k`+`} : une fois ou plus<br>${k`*`} : zéro fois ou plus<br>${k`?`} : zéro ou une fois`)}<p>Le signe porte sur ce qui est juste avant : ${k`[0-9]+`} est une suite de chiffres.</p>`],
  ["Une vraie commande",`${SH`ls | grep -E "\.jpe?g$"`}<p>Un point, jp, un e facultatif, g, et la fin : les fichiers .jpg et .jpeg.</p>`]],
  q:"Quelle expression ne garde que les noms faits seulement de chiffres, comme 7 ou 2026 ?",o:[k`^[0-9]+$`,k`[0-9]+`,k`^[0-9]$`],a:0,
  e:`${k`[0-9]+`} garde aussi a7b, car rien ne fixe le début ni la fin. ${k`^[0-9]$`} n'accepte qu'un seul chiffre.`},
 {id:"find",t:"Chercher des fichiers avec find",E:[
  ["Où, puis quoi",`${SH`find . -name "*.txt"`}<p>D'abord le <b>départ</b>, puis ce qu'on cherche. Le point veut dire « ici ». find descend aussi dans tous les sous-dossiers.</p>`],
  ["D'où partir",`${F(`${k`.`} : le dossier où tu es<br>${k`..`} : le dossier au-dessus<br>${k`~`} : ta maison`)}`],
  ["Le nom, entre guillemets",`${SH`find .. -name "*DATA*"`}<p>${k`*`} remplace n'importe quoi, même rien. Ici : tous les noms qui <b>contiennent</b> DATA.</p>`],
  ["Fichier ou dossier ?",`${SH`find . -type f -name "a*"`}<p>${k`-type f`} : les fichiers seulement. ${k`-type d`} : les dossiers seulement.</p>`]],
  q:"Tu cherches les dossiers nommés src dans ta maison. Quelle commande ?",o:[k`find ~ -type d -name "src"`,k`find ~ -type f -name "src"`,k`find . -type d -name "src"`],a:0,
  e:`${k`~`} est ta maison et ${k`d`} veut dire dossier. ${k`f`} chercherait des fichiers, et ${k`.`} partirait du dossier où tu es.`},
 {id:"droits",t:"Les droits en chiffres",E:[
  ["Trois lettres, trois nombres",`${F("r = 4 : lire<br>w = 2 : modifier<br>x = 1 : exécuter")}<p>On additionne ce qui est permis : rw- vaut 4 + 2 = 6, et r-x vaut 4 + 1 = 5.</p>`],
  ["Trois groupes",`${F("rw- r-- ---<br>6 &nbsp; 4 &nbsp; 0")}<p>Dans l'ordre : le propriétaire, son groupe, les autres. Ici, les autres n'ont aucun droit.</p>`],
  ["Changer les droits",`${SH`chmod 750 projet`}<p>Le propriétaire a tout (7), le groupe a r-x (5), les autres rien (0).</p>`],
  ["Sur un dossier",`${F("r : voir la liste<br>w : créer ou supprimer dedans<br>x : entrer")}<p>Pour supprimer un fichier, il faut w et x sur <b>son dossier</b>, pas sur le fichier.</p>`],
  ["Le umask retire des droits",`<p>Un fichier neuf part de 666, un dossier neuf de 777. Avec umask 022, on retire w au groupe et aux autres :</p>${F("fichier : 644<br>dossier : 755")}`]],
  q:"Comment s'écrit rwxr-x--x en chiffres ?",o:["751","741","651"],a:0,
  e:"rwx = 4 + 2 + 1 = 7, r-x = 4 + 1 = 5, --x = 1."},
 {id:"processus",t:"Les états d'un processus",E:[
  ["Trois états",`${F("actif : il a le processeur<br>prêt : il n'attend que lui<br>bloqué : il attend autre chose")}<p>Un processus est un programme en train de s'exécuter. « Autre chose », c'est une touche du clavier, ou le disque (cours, diapo 85).</p>`],
  ["Un exemple : attendre une touche",`${F("actif → bloqué : il attend<br>bloqué → prêt : tu as tapé<br>prêt → actif : il est choisi")}<p>Après la touche, il ne repart pas tout de suite : il attend son tour, à l'état prêt.</p>`],
  ["La règle à retenir",`<p>On ne devient actif <b>qu'en passant par prêt</b> : il n'y a jamais de flèche de bloqué à actif.</p>`],
  ["L'ordonnanceur",`<p>C'est la partie du système qui choisit le prochain actif : parmi les prêts, celui de <b>plus haute priorité</b> (diapo 94).</p>`],
  ["Le changement de contexte",`${F("on sauvegarde le contexte<br>de celui qui s'arrête,<br>on restitue celui de l'élu")}<p>Le contexte, c'est ce qui serait perdu : où il en est dans son code, ses registres. Grâce à lui, un processus reprend là où il s'était arrêté (diapo 88).</p>`],
  ["Deux modes",`${F("utilisateur : son propre code<br>noyau : le code du système")}<p>Un <b>appel système</b> ou une interruption fait passer en mode noyau. Au retour, on revient en mode utilisateur (diapo 86).</p>`]],
  q:"Un processus attend une lecture sur le disque. Le processeur est libre. Dans quel état est ce processus ?",o:["bloqué","prêt","actif"],a:0,
  e:"Il lui manque autre chose que le processeur. Quand la lecture finit, il passe à prêt, puis l'ordonnanceur peut le choisir."}];
}
const TOUT={};for(const s in SUITE){TOUT[s]=[...(MINI[s]||[]),...SUITE[s]];const V=TOUT[s].filter(m=>!m.hors);if(VOIR)MINI[s]=VOIR===1?V.slice(0,1):V;}

let M=null;
function page(p){const V=MINI[p[0]]||[],L=!VOIR&&V.some(m=>m.id===p[1])?V:TOUT[p[0]]||[],k=L.findIndex(m=>m.id===p[1]),m=L[k];
  if(!m){A.$("#main").innerHTML=`<div class="page"><h1>Mini-leçon introuvable</h1><p><a class="btn pri" href="#/">Aujourd'hui</a></p></div>`;return;}
  M={sid:p[0],m,suite:L.slice(k+1).find(x=>!x.hors),i:0,rep:null,o:m.o.map((_,i)=>i).sort(()=>Math.random()-.5)};dessine();}
function dessine(){const {sid,m,suite,i,rep,o}=M,N=m.E.length+1,q=i===N-1;
  A.$("#main").innerHTML=`<div class="lp mini s-${sid}">
   <div class="lp-top"><a class="lp-x" href="#/apprendre" aria-label="Quitter la mini-leçon">✕</a><div class="lp-bar" role="progressbar" aria-label="Avancement" aria-valuemin="1" aria-valuemax="${N}" aria-valuenow="${i+1}"><i style="width:${(i+(rep==null?0:1))/N*100}%"></i></div><span class="lp-n">${i+1}/${N}</span></div>
   <div class="lp-kicker">${A.SUBJ[sid].name} · ${m.t}</div>
   <div class="lp-body">${!q?`<h2>${m.E[i][0]}</h2><div class="lx">${m.E[i][1]}</div>`:`<p class="lq">${m.q}</p><div class="opts">${o.map(j=>`<button type="button" data-o="${j}"${rep==null?"":` disabled class="${j===m.a?"good":j===rep?"bad":""}"`}>${m.o[j]}</button>`).join("")}</div>
     ${rep==null?"":`<div class="expl${rep===m.a?"":" no"}" role="status"><b>${rep===m.a?"Exact.":"Pas tout à fait."}</b> ${m.e}</div>`}`}</div>
   <div class="lp-foot"><button class="btn" type="button" id="mi-av"${i?"":" hidden"}>Retour</button>${!q?`<button class="btn pri big" type="button" id="mi-ap">Suivant</button>`:rep==null?"":suite?`<a class="btn pri big" href="#/mini/${sid}/${suite.id}">La suite : ${suite.t.charAt(0).toLowerCase()+suite.t.slice(1)}</a>`:`<a class="btn pri big" href="#/apprendre">Fini</a>`}</div></div>`;
  const va=n=>()=>{M.i+=n;dessine();scrollTo(0,0);},b=A.$("#mi-ap"),c=A.$("#mi-av");if(b)b.addEventListener("click",va(1));c.addEventListener("click",va(-1));
  if(q&&rep==null)A.$("#main .opts").addEventListener("click",e=>{const x=e.target.closest("[data-o]");if(x){M.rep=+x.dataset.o;dessine();}});}
const init0=EXT.init;
EXT.init=function(A0){const ext=init0.call(EXT,A0);A=A0;ext.routes=ext.routes||{};ext.routes.mini=page;return ext;};
})();
