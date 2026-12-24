/* Les feuilles « Rappel » par chapitre, sur le modèle de « Rappel géométrie » (sa note : « chaque leçon devrait en avoir une ») :
   la règle, un exemple, le piège, une question à réponse cachée. Chaque partie porte les leçons qu'elle résume : elle s'affiche
   aussi en tête de leur feuille (#/feuille/<matière>/<leçon>). Calculs, algorithmes et OCaml revérifiés par tools/verif-rappels.js. */
(function(){
"use strict";
const RAPPELS=window.RAPPELS={};
/* la réponse dans un paragraphe : .redac est une grille, qui mettrait chaque formule et chaque lien sur sa ligne */
const rep=(q,r)=>`<p>${q}</p><details class="ex"><summary><span>Voir la réponse</span></summary><div class="redac">${/^\s*<(p|ul|ol|div|pre|table)\b/.test(r)?r:`<p style="margin:0">${r}</p>`}</div></details>`;
const v=s=>`<span class="vec">${s}</span>`,ang=s=>`<span class="ang">${s}</span>`;
const mat=(R,aug)=>{const c=R[0].length;return `<span class="mat" style="--n:${c}">${R.map(r=>r.map((x,j)=>`<span${aug&&j===c-1?' class="au"':""}>${String(x).replace(/^-/,"−")}</span>`).join("")).join("")}</span>`;};
/* une partie : leçons résumées, titre, texte, puis des couples question, réponse */
const P=(les,t,h,...q)=>({les:les?les.split(" "):[],t,h:h+q.map(x=>rep(x[0],x[1])).join("")});
const page=(sid,id,t,min,lead,parts)=>{(RAPPELS[sid]=RAPPELS[sid]||[]).push({id,t,min,parts});
  const S=(window.SUBJ||{})[sid];if(!S)return;
  const p={id,t:`${t} (${min} min)`,les:parts.flatMap(x=>x.les),html:({sec})=>`<div class="title-row"><h1>${t} en ${min} min</h1></div>
<details class="aide"><summary aria-label="Aide" title="Aide"></summary><p class="lead">${lead} Pour chaque notion : la règle, un exemple, le piège, puis une question à faire sur un brouillon avant d'ouvrir la réponse.</p></details>
${parts.map((x,i)=>sec(i+1,x.t,x.h)).join("\n")}`};
  const L=S.pages=S.pages||[],k=L.map(x=>/^rappel/.test(x.id)).lastIndexOf(true);L.splice(k<0?L.length:k+1,0,p);};
const lec=(sid,id,t)=>`<a href="#/lecon/${sid}/${id}">${t}</a>`;

/* ---------- Algèbre (examen du 4 janvier) ---------- */
page("lin","rappel-ch12","Rappel chapitres 1 et 2 : repères et vecteurs",12,"Les chapitres 1 et 2 du poly et la feuille de TD 1.",[
P("l-repere","Un repère, des coordonnées",`<p>Un repère du plan, c'est un point O et deux vecteurs ${v("i")}, ${v("j")} <b>non colinéaires</b>. Dire que M a pour coordonnées (x, y), c'est dire ${v("OM")} = x${v("i")} + y${v("j")}. Test : (a, b) et (c, d) ne sont pas colinéaires exactement quand ad − bc ≠ 0.</p><p>Exemple : ${v("u")} = (2, 1) et ${v("v")} = (1, −1). 2 × (−1) − 1 × 1 = −3 ≠ 0, donc (A ; ${v("u")}, ${v("v")}) est un repère, pour tout point A.</p><p><b>Piège</b> : les axes n'ont pas besoin d'être perpendiculaires. Dans l'espace, il faut trois vecteurs non coplanaires.</p>`,
["(1, 2) et (3, 6) donnent-ils un repère du plan ?","Non : 1 × 6 − 2 × 3 = 0. Ils sont colinéaires, (3, 6) = 3(1, 2)."]),
P("l-repere","Changer de repère",`<p>R′ = (A ; ${v("u")}, ${v("v")}), et on connaît A, ${v("u")} et ${v("v")} dans R. De R′ vers R, on calcule directement : coord<sub>R</sub>(M) = coord<sub>R</sub>(A) + x′ coord<sub>R</sub>(${v("u")}) + y′ coord<sub>R</sub>(${v("v")}). De R vers R′, on résout ce système en x′ et y′.</p><p>Exemple : A = (1, 2), ${v("u")} = (2, 1), ${v("v")} = (1, −1). On obtient x = 1 + 2x′ + y′ et y = 2 + x′ − y′. En additionnant : x + y = 3 + 3x′, donc x′ = (x + y − 3)/3, puis y′ = (x − 2y + 3)/3.</p><p><b>Piège</b> : oublier les coordonnées de A. Vérifie toujours avec M = A : tu dois trouver x′ = y′ = 0.</p>`,
["Dans cet exemple, quelles sont les coordonnées dans R du point M tel que x′ = 1 et y′ = 1 ?","x = 1 + 2 + 1 = 4 et y = 2 + 1 − 1 = 2 : M = (4, 2). Dans l'autre sens, x′ = (4 + 2 − 3)/3 = 1 et y′ = (4 − 4 + 3)/3 = 1."]),
P("l-rn","Calculer dans ℝⁿ",`<p>Un vecteur de ℝⁿ est une liste de n réels, ses composantes. On additionne et on multiplie par un réel <b>composante par composante</b>. Les 8 règles de la proposition 10 permettent de calculer comme avec des nombres. Vecteurs canoniques : dans ℝ³, e<sub>1</sub> = (1, 0, 0), e<sub>2</sub> = (0, 1, 0), e<sub>3</sub> = (0, 0, 1), et x = x<sub>1</sub>e<sub>1</sub> + x<sub>2</sub>e<sub>2</sub> + x<sub>3</sub>e<sub>3</sub>.</p><p>Exemple (TD 1, ex. 5) : 2x + y = u et x − 3y = v, où x et y sont des vecteurs. y = u − 2x, donc x − 3u + 6x = v : x = (3u + v)/7, puis y = (u − 2v)/7.</p><p><b>Piège</b> : on ne multiplie pas deux vecteurs entre eux, et on ne divise jamais par un vecteur.</p>`,
["Calcule 2(1, 0, −1) − (0, 3, 1), puis écris le résultat avec e<sub>1</sub>, e<sub>2</sub>, e<sub>3</sub>.","(2, 0, −2) − (0, 3, 1) = (2, −3, −3) = 2e<sub>1</sub> − 3e<sub>2</sub> − 3e<sub>3</sub>."]),
P("l-rn","La démonstration : λx = 0 si et seulement si λ = 0 ou x = 0",`<p><b>Sens ⇐</b> : si λ = 0, chaque composante 0 × x<sub>i</sub> est nulle ; si x = 0, chaque composante λ × 0 est nulle.</p><p><b>Sens ⇒</b> : on suppose λx = 0, donc λx<sub>i</sub> = 0 pour chaque i. Si λ = 0, c'est fini. <b>Sinon, on divise par λ</b> : x<sub>i</sub> = 0 pour chaque i, donc x = 0.</p><p><b>Piège</b> : diviser par λ sans avoir mis de côté le cas λ = 0.</p>`,
["Comment démontre-t-on une règle de calcul dans ℝⁿ, comme λ(x + y) = λx + λy ?","On écrit la i-ème composante des deux côtés : λ(x<sub>i</sub> + y<sub>i</sub>) = λx<sub>i</sub> + λy<sub>i</sub>, vrai dans ℝ. C'est vrai pour chaque i, donc les deux vecteurs sont égaux."]),
P("","Le test final","",
["1. (1, −2) et (−3, 6) sont-ils colinéaires ?","1 × 6 − (−2) × (−3) = 6 − 6 = 0 : oui, (−3, 6) = −3(1, −2)."],
["2. Résous 3x − u = x + v, d'inconnue le vecteur x.","2x = u + v, donc x = (u + v)/2."],
["3. Un point a pour coordonnées (0, 0) dans R′ = (A ; "+v("u")+", "+v("v")+"). Quel est ce point ?",`C'est A : M = A + 0${v("u")} + 0${v("v")}. Une erreur ? Rouvre ${lec("lin","l-repere","les repères")} ou ${lec("lin","l-rn","les vecteurs de ℝⁿ")}.`])]);

page("lin","rappel-ch3","Rappel chapitre 3 : systèmes linéaires",25,"Le chapitre 3 du poly et la feuille de TD 2.",[
P("l-equation","Une équation, toutes ses solutions",`<p>Une équation linéaire s'écrit a<sub>1</sub>x<sub>1</sub> + … + a<sub>p</sub>x<sub>p</sub> = b ; elle est homogène si b = 0. Pour donner toutes les solutions, on exprime une variable avec les autres, qui deviennent des paramètres. Un système a <b>aucune</b> solution, <b>une seule</b>, ou une <b>infinité</b> (théorème 17), jamais deux.</p><p>Exemple : 2x − y = 5 donne y = 2x − 5, donc S = {(t, 2t − 5) | t ∈ ℝ}.</p><p><b>Piège</b> : une variable absente est libre. x − z = 2 en x, y, z donne S = {(s + 2, t, s) | s, t ∈ ℝ}, avec deux paramètres.</p>`,
["xy + 2z = 4 est-elle linéaire en x, y, z ? Et en x, z ?","Pas en x, y, z, à cause du produit xy. En x et z, oui : y est alors un paramètre, et le coefficient de x."]),
P("l-matrice-aug","La matrice augmentée et les trois opérations",`<p>Une ligne par équation, une colonne par variable, les seconds membres après la barre. Trois opérations ne changent pas les solutions (proposition 22) : L<sub>i</sub> ↔ L<sub>j</sub> ; L<sub>i</sub> ← λL<sub>i</sub> avec λ ≠ 0 ; L<sub>i</sub> ← L<sub>i</sub> + λL<sub>j</sub> avec j ≠ i.</p><p>Exemple : x + 2y = 3, −y + 4z = 1, 2x − z = 5 devient ${mat([[1,2,0,3],[0,-1,4,1],[2,0,-1,5]],1)}.</p><p><b>Pièges</b> : une variable absente a le coefficient 0, à sa place. Et jamais L<sub>2</sub> ← L<sub>2</sub> + L<sub>3</sub> et L<sub>3</sub> ← L<sub>3</sub> + L<sub>2</sub> en même temps : on obtiendrait deux lignes égales.</p>`,
["Pourquoi L<sub>2</sub> ← 0 × L<sub>2</sub> est-elle interdite ?","L'équation deviendrait 0 = 0 : on perd une condition, donc on ajoute de fausses solutions."]),
P("l-echelon","Lire une matrice échelonnée",`<p>Échelonnée : le nombre de zéros au début des lignes augmente strictement en descendant, et les lignes nulles sont en bas. <b>Réduite</b> : en plus, chaque pivot vaut 1 et il est seul dans sa colonne. On lit ensuite : une ligne 0 … 0 | b avec b ≠ 0, aucune solution ; sinon, les variables sans pivot sont libres, et on exprime les autres avec elles, de bas en haut.</p><p>Exemple : ${mat([[1,2,0,3],[0,0,1,-2]],1)} en x, y, z. Pivots en x et z, y est libre : z = −2, x = 3 − 2y. S = {(3 − 2t, t, −2) | t ∈ ℝ}.</p><p><b>Piège</b> : la dernière colonne n'est pas une variable. Et 0 … 0 | 0 ne dit rien, on l'efface.</p>`,
[mat([[1,2,0],[0,0,0],[0,0,1]])+" est-elle échelonnée ?","Non : une ligne nulle est au-dessus d'une ligne non nulle. Il suffit d'échanger L<sub>2</sub> et L<sub>3</sub>."]),
P("l-pivot","Le pivot de Gauss, de bout en bout",`<p>Colonne après colonne : un pivot non nul (on échange des lignes si besoin), puis des zéros dessous. On écrit chaque opération, et on vérifie la solution dans une équation de départ.</p><p>Exemple : x + y + z = 2, 2x + 3y + z = 3, x + 2y + 3z = 4.</p><ul><li>L<sub>2</sub> ← L<sub>2</sub> − 2L<sub>1</sub> : y − z = −1. L<sub>3</sub> ← L<sub>3</sub> − L<sub>1</sub> : y + 2z = 2.</li><li>L<sub>3</sub> ← L<sub>3</sub> − L<sub>2</sub> : 3z = 3, donc z = 1.</li><li>On remonte : y = −1 + 1 = 0, puis x = 2 − 0 − 1 = 1. S = {(1, 0, 1)}.</li></ul><p>Vérification : 1 + 2 × 0 + 3 × 1 = 4.</p><p><b>Piège</b> : l'opération porte sur toute la ligne, second membre compris.</p>`,
["Résous x + y = 1, 2x + 2y = 3.","L<sub>2</sub> ← L<sub>2</sub> − 2L<sub>1</sub> donne 0 = 1 : le système est incompatible, S = ∅."]),
P("l-homogene","S = une solution + les solutions du système homogène",`<p>Le système homogène associé a les mêmes coefficients, et 0 partout à droite. Il a toujours la solution nulle. Si s est une solution du système de départ, alors S = {s + s<sub>0</sub> | s<sub>0</sub> ∈ S<sub>0</sub>} (proposition 20).</p><p>Exemple : x + y + z = 3. Une solution : s = (3, 0, 0). Homogène : x = −y − z. Donc S = {(3 − a − b, a, b) | a, b ∈ ℝ}.</p><p><b>Piège</b> : un système homogène n'est jamais incompatible. Il a soit seulement la solution nulle, soit une infinité de solutions.</p>`,
["Un système homogène de 2 équations à 3 inconnues : combien de solutions ?","Une infinité : au plus 2 pivots pour 3 inconnues, donc au moins une variable libre (corollaire 29)."]),
P("l-compat","Des lettres à droite, ou un paramètre m",`<p><b>Lettres a, b, c à droite</b> : on fait le pivot en les traînant. Une ligne 0 = (expression) donne la condition pour qu'il y ait des solutions.</p><p>Exemple : x + y = a, y + z = b, x + 2y + z = c. L<sub>3</sub> − L<sub>1</sub> donne y + z = c − a ; moins L<sub>2</sub> : 0 = c − a − b. Compatible si et seulement si c = a + b.</p><p><b>Paramètre m</b> : on coupe en cas avant de diviser. Exemple : x + my = 1, mx + y = 1. L<sub>2</sub> − mL<sub>1</sub> : (1 − m²)y = 1 − m.</p><ul><li>m ≠ 1 et m ≠ −1 : y = 1/(1 + m), et x = 1/(1 + m) ; une seule solution.</li><li>m = 1 : 0 = 0, donc S = {(1 − t, t) | t ∈ ℝ}.</li><li>m = −1 : 0 = 2, donc S = ∅.</li></ul><p><b>Piège</b> : diviser par 1 − m² sans traiter m = 1 et m = −1 à part.</p>`,
["Pour m = 2, donne la solution et vérifie-la.","x = y = 1/3. Vérification : 1/3 + 2 × 1/3 = 1 et 2 × 1/3 + 1/3 = 1."]),
P("","Le test final","",
["1. Quelles sont les trois opérations élémentaires ?","L<sub>i</sub> ↔ L<sub>j</sub> ; L<sub>i</sub> ← λL<sub>i</sub> avec λ ≠ 0 ; L<sub>i</sub> ← L<sub>i</sub> + λL<sub>j</sub> avec j ≠ i."],
["2. Résous x − y + z = 0, 2x − 2y + 3z = 1.","L<sub>2</sub> − 2L<sub>1</sub> : z = 1. y est libre, x = y − 1. S = {(t − 1, t, 1) | t ∈ ℝ}."],
["3. À quelle condition sur a et b le système x − 2y = a, −3x + 6y = b a-t-il des solutions ?",`L<sub>2</sub> + 3L<sub>1</sub> : 0 = b + 3a. Il faut b = −3a. Une erreur ? Rouvre ${lec("lin","l-pivot","le pivot")}, ${lec("lin","l-echelon","les matrices échelonnées")} ou ${lec("lin","l-compat","les lettres et le paramètre m")}.`])]);

page("lin","rappel-ch4","Rappel chapitre 4 : Vect et sous-espaces",25,"Le chapitre 4 du poly et la feuille de TD 3.",[
P("l-colineaire","Colinéaires, combinaison linéaire",`<p>x et y sont colinéaires si l'un est un multiple de l'autre. w est une <b>combinaison linéaire</b> de v<sub>1</sub>, …, v<sub>k</sub> s'il existe des réels tels que w = λ<sub>1</sub>v<sub>1</sub> + … + λ<sub>k</sub>v<sub>k</sub> : on l'écrit composante par composante, et on résout le système en λ<sub>1</sub>, …, λ<sub>k</sub>.</p><p>Exemple (TD 3, ex. 1.2) : (1, m, 2) et (2, 4, 4). La première composante impose le facteur 2, la troisième est d'accord, la deuxième donne 4 = 2m : colinéaires si et seulement si m = 2.</p><p><b>Piège</b> : le vecteur nul est colinéaire à tous les vecteurs.</p>`,
["(3, 4) est-il une combinaison linéaire de (1, 1) et (1, 2) ?","a + b = 3 et a + 2b = 4 : b = 1, a = 2. Oui, (3, 4) = 2(1, 1) + (1, 2)."]),
P("l-vect","Vect, et enlever un vecteur inutile",`<p>Vect(v<sub>1</sub>, …, v<sub>k</sub>) est l'ensemble de <b>toutes</b> les combinaisons linéaires de ces vecteurs. Un vecteur non nul engendre une droite ; deux vecteurs non colinéaires, un plan. On peut retirer un vecteur sans changer Vect quand il est combinaison des autres (proposition 35).</p><p>Exemple : u = (1, 1, 0), v = (0, 1, 1), w = (1, 0, 1). w = au + bv donnerait a = 1, a + b = 0 et b = 1 : impossible. Donc w ∉ Vect(u, v).</p><p><b>Piège</b> : on retire un seul vecteur à la fois, puis on refait le test avec ceux qui restent.</p>`,
["Que vaut Vect((1, 2), (−2, −4)) ?","(−2, −4) = −2(1, 2), donc c'est Vect((1, 2)) : une droite."]),
P("l-sev","La définition et la démonstration à savoir",`<p>F ⊂ ℝⁿ est un <b>sous-espace vectoriel</b> si : (1) 0 ∈ F ; (2) pour tous x, y ∈ F, x + y ∈ F ; (3) pour tout x ∈ F et tout réel λ, λx ∈ F.</p><p style="border-left:3px solid var(--sc,#888);padding-left:12px"><b>Vect(v<sub>1</sub>, …, v<sub>k</sub>) en est un</b> (proposition 37). 0 = 0v<sub>1</sub> + … + 0v<sub>k</sub>. Si x = λ<sub>1</sub>v<sub>1</sub> + … + λ<sub>k</sub>v<sub>k</sub> et y = μ<sub>1</sub>v<sub>1</sub> + … + μ<sub>k</sub>v<sub>k</sub>, alors x + y = (λ<sub>1</sub> + μ<sub>1</sub>)v<sub>1</sub> + … + (λ<sub>k</sub> + μ<sub>k</sub>)v<sub>k</sub>, et αx = (αλ<sub>1</sub>)v<sub>1</sub> + … + (αλ<sub>k</sub>)v<sub>k</sub>. Les trois sont des combinaisons des v<sub>i</sub>.</p><p><b>Piège</b> : écrire les mêmes coefficients pour x et pour y. Ce sont deux vecteurs différents, il faut des λ et des μ.</p>`,
["Quelle condition unique remplace (2) et (3) ?","Pour tous x, y ∈ F et tous réels α, β : αx + βy ∈ F."]),
P("l-sev2","Prouver ou réfuter",`<p><b>C'en est un</b> : F s'écrit Vect(…), ou F est l'ensemble des solutions d'un système <b>homogène</b> (proposition 39). On cite la proposition. <b>Ce n'en est pas un</b> : 0 ∉ F, ou un contre-exemple avec des nombres.</p><p>Exemple : {(s + t, 2s − t, s) | s, t ∈ ℝ} = Vect((1, 2, 1), (1, −1, 0)), c'est un sous-espace. {(x, y) | x − 2y = 1} n'en est pas un : (0, 0) n'y est pas.</p><p><b>Piège</b> : 0 ∈ F ne suffit pas pour dire oui.</p>`,
["{(x, y) ∈ ℝ² | xy = 0} est-il un sous-espace vectoriel ?","Non. Il contient 0, mais aussi (1, 0) et (0, 1), dont la somme (1, 1) n'y est pas."]),
P("l-vect-eq","Des équations aux vecteurs, et retour",`<p><b>Équations → Vect</b> : on résout, et chaque variable libre donne un vecteur. x + y + z = 0 donne (−y − z, y, z) = y(−1, 1, 0) + z(−1, 0, 1), donc F = Vect((−1, 1, 0), (−1, 0, 1)).</p><p><b>Vect → équations</b> : (x, y, z) = αu + βv, avec x, y, z traités comme des lettres. Pour u = (1, 0, 1) et v = (0, 1, 1) : α = x, β = y, et la troisième ligne donne z = x + y. Une équation : x + y − z = 0.</p><p><b>Piège</b> : vérifie que u et v satisfont l'équation trouvée. Ici 1 + 0 − 1 = 0 et 0 + 1 − 1 = 0.</p>`,
["Écris {(x, y, z) | x − 2y + z = 0} sous la forme Vect(…).","x = 2y − z : (2y − z, y, z) = y(2, 1, 0) + z(−1, 0, 1). C'est Vect((2, 1, 0), (−1, 0, 1))."]),
P("l-affine","Sous-espace affine : a + F",`<p>a + F, c'est F décalé de a. a + Vect(v) est une droite affine, a + Vect(u, v) un plan affine. Les solutions d'un système compatible forment un sous-espace affine : S = a + S<sub>0</sub> (proposition 43).</p><p>Exemple : {(1 + 2t, t, −1 + 3t) | t ∈ ℝ} = (1, 0, −1) + Vect((2, 1, 3)). Pour les équations, on remplace chaque variable par (variable − composante de a) : si F a pour équation x + y − z = 0, alors (1, 0, 0) + F a pour équation x + y − z = 1.</p><p><b>Piège</b> : a + F n'est pas un sous-espace vectoriel quand a ∉ F, car 0 n'est pas dedans.</p>`,
["Écris {(x, y) | x + y = 2} sous la forme a + Vect(v).","x = 2 − y : (2, 0) + Vect((−1, 1))."]),
P("l3-inter","F ∩ G",`<p style="border-left:3px solid var(--sc,#888);padding-left:12px"><b>F ∩ G est un sous-espace.</b> 0 est dans F et dans G. Si x, y ∈ F ∩ G, alors x + y et λx sont dans F (c'est un sous-espace) et dans G (de même), donc dans F ∩ G.</p><p>Pour le calculer, on met les équations de F et de G ensemble. Exemple : F : x + y + z = 0 et G : x = y. Alors z = −2x, donc F ∩ G = Vect((1, 1, −2)).</p><p><b>Piège</b> : F ∪ G n'est pas un sous-espace en général. Les deux axes du plan contiennent (1, 0) et (0, 1), mais pas leur somme.</p>`,
["F : x = 0 et G : z = 0 dans ℝ³. Que vaut F ∩ G ?","{(0, y, 0)} = Vect((0, 1, 0)), une droite."]),
P("","Le test final","",
["1. Récite les trois conditions d'un sous-espace vectoriel.","0 ∈ F ; x + y ∈ F pour tous x, y ∈ F ; λx ∈ F pour tout x ∈ F et tout réel λ."],
["2. (1, 2, 3) est-il dans Vect((1, 1, 1), (0, 1, 2)) ?","a = 1, a + b = 2 donc b = 1, et a + 2b = 3 : oui, (1, 2, 3) = (1, 1, 1) + (0, 1, 2)."],
["3. {(x, y) | y = x²} est-il un sous-espace vectoriel de ℝ² ?",`Non : (1, 1) y est, mais 2(1, 1) = (2, 2) n'y est pas, car 2² = 4. Une erreur ? Rouvre ${lec("lin","l-vect","Vect")}, ${lec("lin","l-sev2","prouver ou réfuter")} ou ${lec("lin","l-vect-eq","des équations aux générateurs")}.`])]);

page("lin","rappel-ch7","Rappel chapitre 7 : orthogonalité et distances",18,"Le chapitre 7 du poly du 10/12, pour l'examen de janvier.",[
P("l3-ortho","Produit scalaire, norme, distance",`<p>x · y = x<sub>1</sub>y<sub>1</sub> + … + x<sub>n</sub>y<sub>n</sub>. Norme : ‖x‖ = √(x · x). Distance de A à B : la norme du vecteur AB. x et y sont orthogonaux quand x · y = 0.</p><p>Exemple : A = (1, 2, −1) et B = (3, −1, 1). AB = (2, −3, 2), donc d(A, B) = √(4 + 9 + 4) = √17.</p><p style="border-left:3px solid var(--sc,#888);padding-left:12px"><b>Pythagore</b> (à cœur) : ‖x + y‖² = (x + y) · (x + y) = x · x + 2x · y + y · y. Si x · y = 0, il reste ‖x‖² + ‖y‖².</p><p><b>Piège</b> : x · y est un nombre, pas un vecteur.</p>`,
["Pour quel m les vecteurs (1, m, 2) et (2, 1, −1) sont-ils orthogonaux ?","2 + m − 2 = m : pour m = 0."]),
P("l3-ortho","L'angle entre deux vecteurs",`<p>x et y non nuls, θ ∈ [0, π] leur angle non orienté : <b>x · y = ‖x‖ ‖y‖ cos θ</b> (proposition 103).</p><p style="border-left:3px solid var(--sc,#888);padding-left:12px"><b>Démonstration</b> (à cœur) : on calcule ‖x − y‖² de deux façons. Al-Kashi donne ‖x‖² + ‖y‖² − 2‖x‖ ‖y‖ cos θ. En développant (x − y) · (x − y), on trouve ‖x‖² + ‖y‖² − 2x · y. On compare.</p><p>Exemple : (1, 0, 1) et (0, 1, 1). cos θ = 1/(√2 × √2) = 1/2, donc θ = π/3.</p><p><b>Piège</b> : un produit scalaire négatif donne un angle plus grand que π/2.</p>`,
["Quel est l'angle entre (1, 1) et (−1, 0) ?","x · y = −1, ‖x‖ = √2, ‖y‖ = 1 : cos θ = −1/√2, donc θ = 3π/4."]),
P("l3-ortho","Le produit vectoriel",`<p>Dans ℝ³ : x ∧ y = (x<sub>2</sub>y<sub>3</sub> − x<sub>3</sub>y<sub>2</sub>, x<sub>3</sub>y<sub>1</sub> − x<sub>1</sub>y<sub>3</sub>, x<sub>1</sub>y<sub>2</sub> − x<sub>2</sub>y<sub>1</sub>). Il est orthogonal à x et à y : il donne un vecteur normal à un plan, donc son équation. Sa norme : ‖x ∧ y‖ = ‖x‖ ‖y‖ sin θ.</p><p>Exemple : P = Vect((1, 1, 0), (0, 1, 1)). Le produit vectoriel vaut (1, −1, 1), donc P : x − y + z = 0.</p><p><b>Piège</b> : la composante du milieu est x<sub>3</sub>y<sub>1</sub> − x<sub>1</sub>y<sub>3</sub>, dans cet ordre. Vérifie avec deux produits scalaires nuls.</p>`,
["Une équation du plan Vect((1, 0, 2), (0, 1, 1)) ?","(0 × 1 − 2 × 1, 2 × 0 − 1 × 1, 1 × 1 − 0 × 0) = (−2, −1, 1) : −2x − y + z = 0. Vérification : −2 + 2 = 0 et −1 + 1 = 0."]),
P("l3-ortho","Distance à un plan, à une droite",`<p><b>Plan ax + by + cz = 0</b> (ou droite ax + by = 0 du plan) : n = (a, b, c) est normal. On pose H = M − λn, on écrit que H est dans le plan, et d = |λ| ‖n‖. <b>Droite D = Vect(u) de l'espace</b> : on pose H = tu, on écrit HM · u = 0, et d = ‖HM‖.</p><p>Exemple : M = (1, 2, 3) et P : x + y + z = 0. H = (1 − λ, 2 − λ, 3 − λ) est dans P quand 6 − 3λ = 0 : λ = 2, H = (−1, 0, 1), d = 2√3.</p><p><b>Piège</b> : dans l'espace, une droite a tout un plan de directions orthogonales. HM = λn ne marche pas, il faut H = tu.</p>`,
["Distance de M = (1, 2, 0) à D = Vect((1, 1, 1)) ?","H = (t, t, t), HM = (1 − t, 2 − t, −t). HM · u = 3 − 3t = 0 : t = 1. HM = (0, 1, −1), d = √2."]),
P("","Le test final","",
["1. ‖(1, 2, 2)‖ ?","√(1 + 4 + 4) = 3."],
["2. Distance de (3, 1) à la droite x + y = 0 ?","H = (3 − λ, 1 − λ), 4 − 2λ = 0 : λ = 2. d = 2√2."],
["3. Que vaut x ∧ x ?",`0, car y ∧ x = −(x ∧ y). Une erreur ? Rouvre ${lec("lin","l3-ortho","la leçon du chapitre 7")}.`])]);

/* ---------- Calculus (CC final) ---------- */
page("calc","rappel-fonctions","Rappel : domaine, dérivées et limites",15,"Le chapitre 1 et la feuille de TD 1. Elle complète la feuille du CC final, qui va plus vite sur ces trois points.",[
P("c-domaine","Le domaine de définition",`<p>On cherche ce qui est interdit : dénominateur nul, ln d'un nombre ≤ 0, racine d'un nombre &lt; 0, tan en π/2 + kπ. On cherche <b>avant</b> de simplifier.</p><p>Exemple : f(x) = √(x − 2)/(x − 5). Il faut x ≥ 2 et x ≠ 5 : D = [2, 5[ ∪ ]5, +∞[.</p><p><b>Piège</b> : (x² − 1)/(x − 1) se simplifie en x + 1, mais 1 reste interdit.</p>`,
["Domaine de ln(3 − x) + 1/x ?","3 − x &gt; 0 et x ≠ 0 : D = ]−∞, 0[ ∪ ]0, 3[."]),
P("c-derivees","Dériver",`<p>(uv)′ = u′v + uv′ ; (u/v)′ = (u′v − uv′)/v² ; (e<sup>u</sup>)′ = u′e<sup>u</sup> ; (ln u)′ = u′/u ; (√u)′ = u′/(2√u) ; (u<sup>n</sup>)′ = nu′u<sup>n−1</sup>. La phrase à écrire : « f est dérivable sur D comme produit, quotient et composée de fonctions dérivables, le dénominateur ne s'annulant pas. »</p><p>Exemple : f(x) = x²e<sup>3x</sup>. f′(x) = 2xe<sup>3x</sup> + 3x²e<sup>3x</sup> = x(2 + 3x)e<sup>3x</sup> : factorisée, elle donne le signe tout de suite.</p><p><b>Piège</b> : oublier le u′ d'une composée.</p>`,
["Dérivée de ln(x² + 1) ?","2x/(x² + 1)."],
["Dérivée de √(4x + 1) ?","4/(2√(4x + 1)) = 2/√(4x + 1)."]),
P("c-limites","Lever une forme indéterminée",`<p>En ±∞, on factorise par le terme le plus fort. Pour 0/0 en a : factoriser par x − a, multiplier par la quantité conjuguée, ou reconnaître un taux d'accroissement (f(x) − f(a))/(x − a), qui tend vers f′(a). Croissances comparées : exp l'emporte sur les puissances, qui l'emportent sur ln.</p><p>Exemple : (√(x + 1) − 1)/x en 0. On multiplie en haut et en bas par √(x + 1) + 1 : il reste 1/(√(x + 1) + 1), qui tend vers 1/2.</p><p><b>Piège</b> : ∞ − ∞ et 0 × ∞ ne valent pas 0, il faut transformer.</p>`,
["Limite de (x² − 4)/(x − 2) en 2 ?","(x − 2)(x + 2)/(x − 2) = x + 2, qui tend vers 4."],
["Limite de xe<sup>−x</sup> en +∞ ?","x/e<sup>x</sup> : 0, par croissances comparées."]),
P("","Le test final","",
["1. Domaine de √(4 − x²) ?","x² ≤ 4 : [−2, 2]."],
["2. Dérivée de x/(x + 1) ?","((x + 1) − x)/(x + 1)² = 1/(x + 1)²."],
["3. Limite de (3x² + x)/(x² − 5) en +∞ ?",`3, le quotient des termes de plus haut degré. Une erreur ? Rouvre ${lec("calc","c-domaine","le domaine")}, ${lec("calc","c-derivees","les dérivées")} ou ${lec("calc","c-limites","les limites")}.`])]);

/* ---------- Automates ---------- */
page("aut","rappel-combine","Rappel : expressions régulières et automate combiné",12,"Deux points que la feuille de l'examen ne détaille pas. L'automate combiné valait 7,5 points en janvier 2025.",[
P("au-er","Lire et écrire une expression régulière",`<p>E + F : un mot de E <b>ou</b> de F. EF : un mot de E suivi d'un mot de F. E* : des mots de E bout à bout, zéro fois ou plus, donc ε compris. Priorités : l'étoile, puis la concaténation, puis +.</p><p>Exemples sur {a, b} : finit par a, (a + b)*a ; contient ba, (a + b)*ba(a + b)* ; longueur 2, (a + b)(a + b).</p><p><b>Piège</b> : ab* veut dire a(b*), pas (ab)*.</p>`,
["(a + b)* et a* + b* décrivent-elles le même langage ?","Non : ab est décrit par la première, pas par la seconde. Un seul mot suffit pour dire non."]),
P("au-combine","Construire l'automate combiné",`<p>On lit le mot dans deux automates déterministes <b>complets</b> en même temps. États : les couples (q<sub>1</sub>, q<sub>2</sub>) ; départ : le couple des départs ; lire une lettre fait avancer les deux.</p><p>Exemple (feuille 3, ex. 6) : A<sub>1</sub> reconnaît les mots avec un nombre impair de a (états 1 et 2, arrivée 2), A<sub>2</sub> les mots qui finissent par a (états 3 et 4, arrivée 4). On part de (1, 3).</p><table class="tbl"><thead><tr><th class="var">état</th><th class="var">a</th><th class="var">b</th></tr></thead><tbody><tr><td>1,3</td><td>2,4</td><td>1,3</td></tr><tr><td>2,4</td><td>1,4</td><td>2,3</td></tr><tr><td>1,4</td><td>2,4</td><td>1,3</td></tr><tr><td>2,3</td><td>1,4</td><td>2,3</td></tr></tbody></table><p><b>Piège</b> : si un des deux n'est pas complet, on lui ajoute d'abord un état puits.</p>`,
["Où mène le mot aab depuis (1, 3) ?","(1, 3), puis a : (2, 4), a : (1, 4), b : (1, 3)."]),
P("au-combine","Les états d'arrivée, l'inclusion, l'égalité",`<p><b>Union</b> : au moins un des deux est d'arrivée. <b>Intersection</b> : les deux. <b>Différence</b> L(A<sub>1</sub>) \\ L(A<sub>2</sub>) : le premier oui, le second non.</p><p>Dans l'exemple : union 2,4 ; 1,4 ; 2,3. Intersection 2,4. Différence 2,3.</p><p><b>Inclusion</b> : L(A<sub>1</sub>) ⊆ L(A<sub>2</sub>) si et seulement si aucun chemin ne mène du départ à un état d'arrivée de la différence. <b>Égalité</b> : les deux inclusions.</p><p><b>Piège</b> : au sujet de 2025, une réponse sans l'automate combiné n'était pas comptée.</p>`,
["Dans l'exemple, a-t-on L(A<sub>1</sub>) ⊆ L(A<sub>2</sub>) ?","Non : ab mène à 2,3, état d'arrivée de la différence. ab a un seul a, donc un nombre impair, mais ne finit pas par a."]),
P("","Le test final","",
["1. Une expression pour « commence par ab » ?","ab(a + b)*."],
["2. ε est-il décrit par a*b* ?","Oui, avec zéro a et zéro b."],
["3. Avec 2 et 3 états, combien d'états au plus dans l'automate combiné ?",`2 × 3 = 6 couples, et moins si certains ne sont pas atteints. Une erreur ? Rouvre ${lec("aut","au-combine","l'automate combiné")} ou ${lec("aut","au-er","les expressions régulières")}.`])]);

/* ---------- Analyse (examen du 5 janvier) ---------- */
page("ana","rappel-ch12","Rappel chapitres 1 et 2 : les réels et les suites",25,"Les chapitres 1 et 2. La borne sup et la limite avec ε sont aussi dans la feuille de l'examen.",[
P("a-abs","Valeur absolue",`<p>|x − a| est la distance entre x et a. |x − a| ≤ d ⇔ a − d ≤ x ≤ a + d. Inégalités triangulaires : |a + b| ≤ |a| + |b| et ||a| − |b|| ≤ |a − b|. Et |ab| = |a||b|.</p><p>Exemple : |2x − 6| ≤ 4 ⇔ |x − 3| ≤ 2 ⇔ x ∈ [1, 5].</p><p><b>Piège</b> : |a − b| ≤ |a| − |b| est fausse. Avec a = 0 et b = 1, elle dirait 1 ≤ −1.</p>`,
["Résous |x + 1| &lt; 3.","x est à une distance de −1 plus petite que 3 : x ∈ ]−4, 2[."]),
P("a-intervalles","Intervalle, partie entière",`<p>A est un intervalle si, entre deux points de A, tout est dans A. Pour dire non, on donne deux points de A et un point entre eux qui n'y est pas. <b>Partie entière</b> : E(x) est l'unique entier n tel que n ≤ x &lt; n + 1.</p><p>Exemple : N = E(1/ε) + 1 est un entier plus grand que 1/ε. Pour ε = 0,03 : 1/ε ≈ 33,3, donc N = 34.</p><p><b>Piège</b> : pour un négatif, on descend. E(−2,7) = −3, pas −2.</p>`,
["E(−0,5) ? Et E(4) ?","−1, car −1 ≤ −0,5 &lt; 0. Et 4, car 4 ≤ 4 &lt; 5."]),
P("a-carac-sup","La borne sup avec ε, un point adhérent",`<p>m = sup(A) ⇔ m majore A <b>et</b> ∀ε > 0, ∃a ∈ A, m − ε &lt; a. x est <b>adhérent</b> à A si ∀ε > 0, ∃a ∈ A, |x − a| &lt; ε, c'est-à-dire si une suite d'éléments de A tend vers x.</p><p>Exemple : A = {1 − 1/n | n ∈ ℕ*}. 1 majore A. Soit ε > 0 : on prend n > 1/ε, alors 1 − 1/n > 1 − ε. Donc sup(A) = 1.</p><p><b>Piège</b> : au CC1 2025, « donner une caractérisation de la borne sup » attendait la phrase avec ε, pas « le plus petit des majorants ».</p>`,
["0 est-il adhérent à ]0, 1] ? Est-il dedans ?","Adhérent, oui : 1/n est dans ]0, 1] et tend vers 0. Mais 0 n'est pas dans ]0, 1]."]),
P("a-suites","Le vocabulaire des suites",`<p>Croissante : ∀n, u<sub>n+1</sub> ≥ u<sub>n</sub>. Majorée : ∃M, ∀n, u<sub>n</sub> ≤ M. Bornée : ∃C, ∀n, |u<sub>n</sub>| ≤ C. « À partir d'un certain rang » : ∃N<sub>0</sub>, ∀n ≥ N<sub>0</sub>. Pour le sens de variation, on étudie le signe de u<sub>n+1</sub> − u<sub>n</sub>.</p><p>Exemple : u<sub>n</sub> = 1 + 1/n. u<sub>n+1</sub> − u<sub>n</sub> = 1/(n + 1) − 1/n = −1/(n(n + 1)) &lt; 0 : décroissante.</p><p><b>Piège</b> : l'ordre des quantificateurs. « ∀n, ∃M, u<sub>n</sub> ≤ M » est vrai pour toutes les suites et ne dit rien.</p>`,
["Écris « (u<sub>n</sub>) n'est pas majorée ».","∀M ∈ ℝ, ∃n ∈ ℕ, u<sub>n</sub> > M."]),
P("a-comparaison","Les gendarmes",`<p>Si u<sub>n</sub> ≤ v<sub>n</sub> ≤ w<sub>n</sub> à partir d'un rang et si u<sub>n</sub> et w<sub>n</sub> tendent vers ℓ, alors v<sub>n</sub> tend vers ℓ. En pratique : |v<sub>n</sub> − ℓ| ≤ a<sub>n</sub> avec a<sub>n</sub> → 0. Et si u<sub>n</sub> ≤ v<sub>n</sub> avec u<sub>n</sub> → +∞, alors v<sub>n</sub> → +∞.</p><p>Exemple : v<sub>n</sub> = (n + (−1)<sup>n</sup>)/n. |v<sub>n</sub> − 1| = 1/n, donc v<sub>n</sub> → 1.</p><p><b>Piège</b> : à la limite, &lt; devient ≤. 1/n > 0 pour tout n, et la limite vaut 0.</p>`,
["Limite de cos(n)/n² ?","|cos(n)/n²| ≤ 1/n², qui tend vers 0 : la limite est 0."]),
P("a-extraites","Prouver qu'une suite n'a pas de limite",`<p>Si u<sub>n</sub> → ℓ, toute suite extraite tend vers ℓ. Donc deux suites extraites avec des limites différentes prouvent que (u<sub>n</sub>) diverge. À l'inverse, si (u<sub>2n</sub>) et (u<sub>2n+1</sub>) tendent vers le <b>même</b> ℓ, alors u<sub>n</sub> → ℓ.</p><p>Exemple : u<sub>n</sub> = (−1)<sup>n</sup>. u<sub>2n</sub> = 1 et u<sub>2n+1</sub> = −1 : pas de limite.</p><p><b>Piège</b> : trouver une seule suite extraite qui converge ne prouve rien sur (u<sub>n</sub>).</p>`,
["u<sub>n</sub> = sin(nπ/2) a-t-elle une limite ?","Non : u<sub>2n</sub> = sin(nπ) = 0 et u<sub>4n+1</sub> = sin(π/2 + 2nπ) = 1."]),
P("","Le test final","",
["1. Écris |x − 2| ≤ 1/2 avec un intervalle.","[3/2, 5/2]."],
["2. Limite de (2n + sin n)/n ?","|u<sub>n</sub> − 2| = |sin n|/n ≤ 1/n : la limite est 2."],
["3. ℝ privé de 1 est-il un intervalle ?",`Non : 0 et 2 y sont, pas 1. Une erreur ? Rouvre ${lec("ana","a-abs","la valeur absolue")}, ${lec("ana","a-comparaison","les gendarmes")} ou ${lec("ana","a-extraites","les suites extraites")}.`])]);

page("ana","rappel-ch3","Rappel chapitre 3 : limites de fonctions",15,"Le chapitre 3 et la feuille de TD 3.",[
P("a-lim-fonction","Les définitions avec ε",`<p>En x<sub>0</sub> : ∀ε > 0, ∃η > 0, ∀x ∈ I, |x − x<sub>0</sub>| &lt; η ⇒ |f(x) − ℓ| &lt; ε. En +∞ : ∀ε > 0, ∃α > 0, ∀x ∈ I, x > α ⇒ |f(x) − ℓ| &lt; ε. Limite +∞ en x<sub>0</sub> : ∀A > 0, ∃η > 0, ∀x ∈ I, |x − x<sub>0</sub>| &lt; η ⇒ f(x) > A.</p><p>Exemple : x²/(x² + 1) → 1 en +∞. |f(x) − 1| = 1/(x² + 1). Soit ε > 0, on pose α = 1/√ε. Si x > α, alors x² + 1 > x² > 1/ε, donc |f(x) − 1| &lt; ε.</p><p><b>Piège</b> : on choisit α <b>après</b> « soit ε > 0 », et il dépend de ε, jamais de x.</p>`,
["Montre que 1/x → +∞ en 0 par la droite : quel η pour un A donné ?","η = 1/A. Si 0 &lt; x &lt; 1/A, alors 1/x > A."]),
P("a-lim-calc","Calculer, ou montrer qu'il n'y a pas de limite",`<p><b>0/0 avec une racine</b> : (a − b)(a + b) = a² − b². <b>Pas de limite</b> : deux suites qui tendent vers x<sub>0</sub> et dont les images ont des limites différentes, ou des limites à droite et à gauche différentes.</p><p>Exemple : (√(x + 4) − 2)/x = 1/(√(x + 4) + 2), qui tend vers 1/4 en 0. Et sin(1/x) n'a pas de limite en 0 : x<sub>n</sub> = 1/(2πn) donne 0, y<sub>n</sub> = 1/(π/2 + 2πn) donne 1.</p><p><b>Piège</b> : f(n) → L ne prouve pas f(x) → L. sin(πx) vaut 0 en chaque entier et n'a pas de limite en +∞.</p>`,
["Limite de (1 − cos x)/sin² x en 0 ?","sin² x = (1 − cos x)(1 + cos x) : il reste 1/(1 + cos x), qui tend vers 1/2."],
["|x|/x a-t-elle une limite en 0 ?","Non : 1 à droite, −1 à gauche."]),
P("","Le test final","",
["1. Écris la définition de « f(x) tend vers −∞ en x<sub>0</sub> ».","∀A > 0, ∃η > 0, ∀x ∈ I, |x − x<sub>0</sub>| &lt; η ⇒ f(x) &lt; −A."],
["2. Limite de (√x − 3)/(x − 9) en 9 ?",`1/(√x + 3), qui tend vers 1/6. Une erreur ? Rouvre ${lec("ana","a-lim-fonction","les définitions")} ou ${lec("ana","a-lim-calc","les calculs")}.`])]);

page("ana","rappel-usuelles","Rappel chapitres 6 et 7 : Rolle et fonctions usuelles",20,"Rolle et les accroissements finis (chapitre 6, partie 3), le chapitre 7, et la convexité. Les accroissements finis ont été demandés au CC2 2025-2026.",[
P("a2-usuelles","Les dérivées à connaître",`<table class="tbl"><thead><tr><th>fonction</th><th>dérivée</th><th>où</th></tr></thead><tbody><tr><td>ln x</td><td>1/x</td><td>x &gt; 0</td></tr><tr><td>√x</td><td>1/(2√x)</td><td>x &gt; 0</td></tr><tr><td>tan x</td><td>1 + tan² x</td><td>cos x ≠ 0</td></tr><tr><td>arcsin x</td><td>1/√(1 − x²)</td><td>]−1, 1[</td></tr><tr><td>arccos x</td><td>−1/√(1 − x²)</td><td>]−1, 1[</td></tr><tr><td>arctan x</td><td>1/(1 + x²)</td><td>ℝ</td></tr></tbody></table><p>Et sh′ = ch, ch′ = sh, avec sh x = (e<sup>x</sup> − e<sup>−x</sup>)/2 et ch x = (e<sup>x</sup> + e<sup>−x</sup>)/2.</p><p>Exemple : (arctan(x²))′ = 2x/(1 + x⁴).</p><p><b>Piège</b> : arcsin et arccos sont définies en −1 et 1, mais n'y sont pas dérivables.</p>`,
["Dérivée de arcsin(2x), et où ?","2/√(1 − 4x²), sur ]−1/2, 1/2[."],
["Dérivée de 2<sup>x</sup> ?","2<sup>x</sup> = exp(x ln 2), donc ln(2) × 2<sup>x</sup>."]),
P("a2-usuelles","arcsin, arccos, arctan : quel angle ?",`<p>arcsin(y) est l'angle de <b>[−π/2, π/2]</b> dont le sinus vaut y. arccos(y) est l'angle de <b>[0, π]</b> dont le cosinus vaut y. arctan(y) est l'angle de <b>]−π/2, π/2[</b> dont la tangente vaut y.</p><p>Exemple : arccos(−1/2) = 2π/3, arcsin(−1/2) = −π/6, arctan(1) = π/4.</p><p><b>Piège</b> : arcsin(sin x) = x seulement si x ∈ [−π/2, π/2]. arcsin(sin π) = arcsin(0) = 0.</p>`,
["arccos(cos(−π/3)) ?","cos(−π/3) = 1/2, donc π/3."]),
P("a2-rolle","Rolle",`<p><b>Théorème.</b> Soit a &lt; b, f continue sur [a ; b], dérivable sur ]a ; b[, avec f(a) = f(b). Alors il existe c ∈ ]a ; b[ tel que f′(c) = 0.</p><p>Exemple : f(x) = x² − 4x + 7 sur [1 ; 3]. f(1) = f(3) = 4, et f′(2) = 0.</p><p><b>Piège</b> : on vérifie les trois hypothèses une par une sur la copie. Au CC2 2024-2025, toute la difficulté était la continuité en 0.</p>`,
["Pourquoi Rolle ne s'applique-t-il pas à |x| sur [−1 ; 1] ?","|x| est continue et vaut 1 aux deux bouts, mais elle n'est pas dérivable en 0."]),
P("a2-rolle","Les accroissements finis",`<p><b>Théorème.</b> Soit a &lt; b, f continue sur [a ; b], dérivable sur ]a ; b[. Alors il existe c ∈ ]a ; b[ tel que f′(c) = (f(b) − f(a))/(b − a). <b>Inégalité</b> : si de plus |f′(x)| ≤ M sur ]a ; b[, alors |f(b) − f(a)| ≤ M|b − a|.</p><p>Exemple : f = sin, |cos x| ≤ 1, donc |sin b − sin a| ≤ |b − a| pour tous réels a et b.</p><p><b>Piège</b> : le théorème dit que c existe, jamais où il est. Et le cas a = b se traite à part.</p>`,
["Montre que ln(1 + x) ≤ x pour x &gt; 0.","f(t) = ln(1 + t) sur [0 ; x] : il existe c ∈ ]0 ; x[ tel que ln(1 + x) − ln 1 = x/(1 + c). Comme 1 + c &gt; 1, on a ln(1 + x) ≤ x."]),
P("","Convexité et point d'inflexion",`<p class="muted">Au programme de l'UE (chapitre 1, page 1) et tombée en janvier 2025, mais aucun chapitre de cette année ne l'énonce. Tout ce qui suit vient des corrigés des examens de janvier 2025 (pages 2 à 4) et de janvier 2026 (page 5).</p><p>f″ est la dérivée de f′, la <b>dérivée seconde</b> de f. Sur un intervalle :</p><ul><li>f″ ≥ 0 : f est <b>convexe</b>, son graphe est au-dessus de ses tangentes ;</li><li>f″ ≤ 0 : f est <b>concave</b>, son graphe est au-dessous de ses tangentes.</li></ul><p>Un <b>point d'inflexion</b> est un point où f change de convexité : f″, quand elle existe, s'annule <b>et change de signe</b>. En ce point, la tangente traverse le graphe.</p><p><b>Méthode</b> : dire que f′ est dérivable, calculer f″, chercher son signe, conclure sur chaque intervalle.</p><p><b>Examen de janvier 2025</b>, f(x) = ln(x)/x sur ]0 ; +∞[ :</p><ol><li>f′(x) = (1 − ln(x))/x² est un produit de fonctions dérivables.</li><li>f″(x) = (−3 + 2ln(x))/x³, du signe de −3 + 2ln(x), car x³ &gt; 0.</li><li>f″(x) = 0 ⇔ ln(x) = 3/2 ⇔ x = e<sup>3/2</sup>. Avant, f″ &lt; 0 ; après, f″ &gt; 0. C'est un point d'inflexion.</li><li>f est concave sur ]0 ; e<sup>3/2</sup>] et convexe sur [e<sup>3/2</sup> ; +∞[.</li></ol><p><b>Piège</b> : f″(a) = 0 ne suffit pas. Pour f(x) = x⁴, f″(x) = 12x² s'annule en 0 sans changer de signe : 0 n'est pas un point d'inflexion.</p>`,
["À toi, sur papier : f(x) = xe<sup>−x</sup> sur ℝ. Convexité, point d'inflexion, et tangente en ce point.","f′(x) = e<sup>−x</sup> − xe<sup>−x</sup> = (1 − x)e<sup>−x</sup>. Puis f″(x) = −e<sup>−x</sup> − (1 − x)e<sup>−x</sup> = (x − 2)e<sup>−x</sup>. Comme e<sup>−x</sup> &gt; 0, f″ a le signe de x − 2 : f est concave sur ]−∞ ; 2], convexe sur [2 ; +∞[, avec un point d'inflexion en x = 2. Tangente : f(2) = 2e<sup>−2</sup> et f′(2) = −e<sup>−2</sup>, donc y = −e<sup>−2</sup>(x − 2) + 2e<sup>−2</sup> = e<sup>−2</sup>(4 − x). Elle est au-dessus du graphe avant 2, au-dessous après."]),
P("","Le test final","",
["1. Énonce le théorème de Rolle avec ses hypothèses.","a &lt; b, f continue sur [a ; b], dérivable sur ]a ; b[, f(a) = f(b) : il existe c ∈ ]a ; b[ tel que f′(c) = 0."],
["2. Dérivée de arctan(1/x) pour x &gt; 0 ?","(−1/x²)/(1 + 1/x²) = −1/(x² + 1)."],
["3. arctan(tan(π)) ?",`arctan(0) = 0. Une erreur ? Rouvre ${lec("ana","a2-usuelles","les fonctions usuelles")} ou ${lec("ana","a2-rolle","Rolle et les accroissements finis")}.`])]);

/* ---------- Algo (CC3 du 6 janvier) ---------- */
const C=s=>window.W&&W.code?W.code(s,"pseudo"):`<pre>${s}</pre>`;
page("algo","rappel-ch12","Rappel chapitres 1 et 2 : pseudo-code et récursivité",20,"Les TD 1 et 2. Le CC3 porte surtout sur la recherche et les tris, mais il s'écrit avec ces bases.",[
P("a-forme","La forme d'un algorithme",`<p>FONCTION si l'algorithme renvoie un résultat, PROCÉDURE s'il affiche ou modifie. Paramètres : E (entrée), S (sortie), ES (les deux).</p>${C(`FONCTION : somme (E T : tableau d'entiers) : entier
SPÉCIFICATIONS : renvoie la somme des éléments de T.
Variable : s : entier
DÉBUT
    s ← 0
    pour i de 0 à taille(T)-1 faire
        s ← s + T[i]
    fin pour;
    Renvoyer s
FIN`)}<p><b>Piège</b> : sous « Variable », on déclare les mémoires de travail, pas les paramètres ni l'indice d'une boucle pour. Le compteur d'une boucle tant que, oui.</p>`,
["Une procédure a-t-elle un type après la parenthèse ?","Non : elle ne renvoie rien."]),
P("a-expressions","Types, div, mod et cond",`<p>/ donne un nombre, div le quotient entier, mod le reste. Une comparaison donne un booléen. cond(a, b, c) vaut b si a est vrai, c sinon ; b et c ont le même type. Dans « a et b », si a est faux, b n'est pas calculé ; dans « a ou b », si a est vrai, b n'est pas calculé.</p><p>Exemple : 17 / 5 = 3,4 ; 17 div 5 = 3 ; 17 mod 5 = 2. cond(17 mod 5 = 0, 1, 0) vaut 0.</p><p><b>Piège</b> : « i ≤ n et T[i] = x » est dans le bon ordre. Dans l'autre ordre, on lirait une case qui n'existe pas.</p>`,
["Que vaut true ou (5/0 = 1) ?","true : le premier est vrai, le second n'est pas calculé, donc pas d'erreur."]),
P("a-boucles","Boucles et trace",`<p><b>pour</b> quand le nombre de tours est connu, bornes comprises. <b>tant que</b> quand on attend une condition ; quelque chose doit changer dans la boucle. La trace : une colonne par variable, une ligne par tour, plus la ligne de départ.</p>${C(`s ← 0
pour i de 1 à 3 faire
    s ← s + i*i
fin pour;`)}<p>Trace de s : 0 au départ, puis 1 (i = 1), 5 (i = 2), 14 (i = 3).</p><p><b>Piège</b> : « pour j de 10 à 1 par pas de -3 » donne 10, 7, 4, 1.</p>`,
["Combien de tours fait « pour i de 0 à taille(T)-1 » si T a 6 cases ?","6 tours, pour i = 0, 1, 2, 3, 4, 5."]),
P("a-recursif","Écrire un algorithme récursif",`<p>Trois étapes : le cas de base, sans appel ; f(n) à partir de f(n − 1) ; la traduction avec cond ou si. Chaque appel doit se rapprocher du cas de base.</p><p>Exemple, la somme 1 + 2 + … + n :</p>${C(`FONCTION : som (E n : entier) : entier
DÉBUT
    Renvoyer cond(n = 0, 0, n + som(n-1))
FIN`)}<p>som(3) = 3 + som(2) = 3 + 2 + som(1) = 3 + 2 + 1 + som(0) = 6.</p><p><b>Piège</b> : lis ce que l'énoncé impose, « récursif », « sans boucle », « seules opérations autorisées ». Un résultat juste qui ne le respecte pas ne répond pas à la question.</p>`,
["Écris a<sup>n</sup> en récursif, sans l'opérateur ^.","puiss(a, n) : Renvoyer cond(n = 0, 1, a * puiss(a, n-1))."]),
P("a-affichage","Ce qu'affiche une procédure récursive",`<p>On cherche quand rien ne s'affiche, puis l'affichage pour n = 1, 2, 3, et on remplace chaque appel par ce qu'on a déjà trouvé. ligne(k) affiche k étoiles puis passe à la ligne ; « / » veut dire retour à la ligne.</p>${C(`PROCÉDURE : G (E n : entier)
DÉBUT
    si n > 0 alors
        G(n-1)
        ligne(n)
    fin si;
FIN`)}<p>G(1) : *. G(2) : * / **. G(3) : * / ** / ***.</p><p><b>Piège</b> : l'ordre compte. Avec ligne(n) avant G(n-1), G(3) affiche *** / ** / *.</p>`,
["Si on écrit G(n-1), ligne(n), G(n-1), qu'affiche G(2) ?","G(1) affiche *. Donc G(2) : * / ** / *."]),
P("a-motifs","Un motif d'étoiles",`<p>Dessine la figure pour n = 4, puis écris, pour la ligne i, le nombre d'espaces et d'étoiles en fonction de i et n. Ensuite : une boucle sur les lignes ; dedans, une boucle par morceau, puis affRL().</p><p>Exemple, un triangle collé à droite : la ligne i a n − i espaces et i étoiles.</p>${C(`pour i de 1 à n faire
    pour j de 1 à n-i faire affEspace() fin pour;
    pour j de 1 à i faire affEtoile() fin pour;
    affRL()
fin pour;`)}<p><b>Piège</b> : affRL() dans la boucle des étoiles passerait à la ligne après chaque étoile.</p>`,
["Triangle à l'envers, n étoiles sur la ligne 1 et 1 sur la ligne n : combien d'étoiles sur la ligne i ?","n − i + 1. Vérification : i = 1 donne n, i = n donne 1."]),
P("","Le test final","",
["1. 23 div 4 et 23 mod 4 ?","5 et 3, car 23 = 4 × 5 + 3."],
["2. Que manque-t-il à « Renvoyer n * fact(n-1) » ?","Le cas de base : cond(n = 0, 1, n * fact(n-1))."],
["3. Quand écrit-on une procédure plutôt qu'une fonction ?",`Quand l'algorithme affiche, ou modifie un paramètre ES, sans renvoyer de résultat. Une erreur ? Rouvre ${lec("algo","a-forme","la forme d'un algorithme")}, ${lec("algo","a-recursif","la récursivité")} ou ${lec("algo","a-affichage","les affichages")}.`])]);

page("algo","rappel-ch345","Rappel chapitres 3 à 5 : tableaux, listes, piles",20,"Les TD 3 à 5, le TP du jeu de la vie et le casse-tête des piles.",[
P("a-tableaux","Tableaux : trois schémas",`<p><b>Accumuler</b> : initialiser avant la boucle, mettre à jour dedans, renvoyer après. <b>Chercher</b> : renvoyer dès qu'on sait, et l'autre réponse après la boucle. <b>Fabriquer</b> : déclarer R, remplir ses cases, renvoyer R.</p><p>Exemple, « tous les éléments sont positifs » :</p>${C(`pour i de 0 à taille(T)-1 faire
    si T[i] < 0 alors Renvoyer false fin si;
fin pour;
Renvoyer true`)}<p><b>Piège</b> : les cases vont de 0 à taille(T) − 1. Et « sinon Renvoyer true » dans la boucle s'arrêterait à la première case.</p>`,
["Pour chercher le maximum, avec quoi initialise-t-on m ?","Avec T[0], puis i va de 1 à taille(T)-1. Avec 0, un tableau de négatifs donnerait 0."]),
P("a-tableaux2d","Tableaux 2D",`<p>T[i][j] : ligne i, colonne j. taille(T) lignes, taille(T[0]) colonnes. Deux boucles imbriquées : les lignes, puis les colonnes.</p><p>Exemple : T = [[1, 2, 3], [4, 5, 6]]. T[1][2] = 6 ; 2 lignes, 3 colonnes. Jeu de la vie : une vivante survit avec 2 ou 3 voisines, une morte naît avec exactement 3.</p><p><b>Piège</b> : la génération suivante se calcule dans un <b>nouveau</b> tableau, sinon on compte des voisines déjà changées.</p>`,
["Combien de voisines a une case dans un coin de la grille ?","3. Au milieu, 8 ; sur un bord, 5."]),
P("a-dicos","Dictionnaires",`<p>D['taille'] lit ou change une valeur, « si k dans D » teste une <b>clé</b>, « pour k dans D » parcourt les clés.</p><p>Exemple, comparer D1 et D2 : une boucle sur les clés de D1 (chacune est dans D2, avec la même valeur), puis une boucle sur les clés de D2 (chacune est dans D1).</p><p><b>Piège</b> : sans la seconde boucle, D2 pourrait avoir des clés en plus et le test dirait « égaux ».</p>`,
["« 168 dans D » est-il vrai si D['taille'] = 168 ?","Non, sauf si 168 est aussi une clé : dans teste les clés, pas les valeurs."]),
P("a-listes","Listes : tête, queue, cons",`<p>tête(L) : le premier élément. queue(L) : la liste sans lui. cons(x, L) : x ajouté devant. Le schéma : cond(estVide(L), cas de base, calcul avec tête(L) et f(queue(L))).</p><p>Exemple, la somme : som(L) = cond(estVide(L), 0, tête(L) + som(queue(L))). som([2, 3, 4]) = 2 + 3 + 4 + 0 = 9.</p><p><b>Pièges</b> : L[2] n'existe pas. Un seul élément se teste par estVide(queue(L)). cons ajoute devant : pour copier un tableau dans l'ordre, on le parcourt <b>à l'envers</b>.</p>`,
["Que valent cons(1, [2, 3]) et tête(queue([5, 6, 7])) ?","[1, 2, 3], et 6."],
["Écris la longueur d'une liste.","long(L) = cond(estVide(L), 0, 1 + long(queue(L)))."]),
P("a-piles","Piles et files",`<p><b>Pile</b> : dernier arrivé, premier sorti ; empiler(x, P), depiler(P). <b>File</b> : premier arrivé, premier sorti ; enfiler(x, F), defiler(F). Vider une pile dans une autre inverse l'ordre.</p><p>Exemple : on empile 1, 2, 3 dans P, puis « tant que non estVide(P) faire empiler(depiler(P), Q) fin tq; ». Le sommet de Q est 1.</p><p><b>Piège</b> : pas d'indice ni de tête sur une pile, et l'élément vient en premier : empiler(x, P).</p>`,
["On enfile 1, 2, 3 dans F, puis on défile une fois. Que renvoie defiler ?","1, le premier arrivé. Avec une pile, ce serait 3."]),
P("","Le test final","",
["1. Dernière case d'un tableau de 10 éléments ?","T[9]."],
["2. Pour garder l'ordre d'une pile en la déplaçant, combien de transvasements ?","Deux : le premier inverse l'ordre, le second le remet."],
["3. Que renvoie f(L) = cond(estVide(L), 0, cond(tête(L) &gt; 0, 1, 0) + f(queue(L))) sur [3, −1, 4] ?",`2, le nombre d'éléments strictement positifs. Une erreur ? Rouvre ${lec("algo","a-tableaux","les tableaux")}, ${lec("algo","a-listes","les listes")} ou ${lec("algo","a-piles","les piles et files")}.`])]);

/* ---------- Géométrie (CC final) ---------- */
page("geo","rappel-ch12","Rappel chapitres 1 et 2 : axiomes, triangles, Thalès",30,"Les chapitres 1 et 2 du poly et la feuille 1. Les énoncés se récitent au mot près.",[
P("g-definitions g-notations","Les définitions à réciter",`<ul><li><b>Segment</b> [AB] : les points M du plan tels que AM + MB = AB.</li><li><b>Milieu</b> de [AB] : l'unique point M tel que AM = MB = AB/2.</li><li><b>Demi-droite</b> [AB), pour A ≠ B : les points M de (AB) tels que M ∈ [AB] ou B ∈ [AM].</li><li><b>Cercle</b> C(O, R) : les points M du plan tels que OM = R.</li></ul><p><b>Piège</b> : AM = MB ne suffit pas pour le milieu, c'est vrai sur toute la médiatrice.</p>`,
["OM ≤ R, c'est quoi ?","Le disque. Le cercle, c'est seulement OM = R."]),
P("g-axiomes","Droites et distances",`<p><b>Axiome I</b> : par deux points distincts passe une et une seule droite. <b>Axiome II</b> : par un point passe une unique parallèle à une droite. <b>Axiome III</b> : AB ≤ AM + MB ; AB = 0 ⇔ A = B ; A, B, C sont alignés quand la plus grande des trois distances est la somme des deux autres.</p><p>Exemple : AB = 3, BC = 4, AC = 7. 7 = 3 + 4, donc les points sont alignés, avec B entre A et C.</p><p><b>Le réflexe</b> : pour montrer que deux droites sont égales, trouve deux points distincts sur les deux, ou un point commun et la même direction.</p>`,
["AB = 2, BC = 3, AC = 4 : alignés ?","Non : 4 ≠ 2 + 3. C'est un vrai triangle, car 4 &lt; 5."]),
P("g-triangles","Triangles isométriques",`<p><b>CCC</b> : trois côtés. <b>CAC</b> : deux côtés et l'angle <b>entre</b> eux. <b>ACA</b> : un côté et deux angles. Deux triangles isométriques ont tous leurs côtés et tous leurs angles égaux.</p><p>Exemple : ABC isocèle en A, I milieu de [BC]. AB = AC, BI = CI, AI = AI : ABI et ACI sont isométriques (CCC). Donc (AI) est la bissectrice en A, et (AI) ⊥ (BC).</p><p><b>Piège</b> : trois angles égaux ne suffisent pas, les triangles sont seulement semblables.</p>`,
["Prouve que les angles à la base d'un triangle isocèle en A sont égaux.","CAC entre ABC et ACB, le même triangle lu dans l'autre sens : AB = AC, AC = AB, même angle en A. Donc |B̂| = |Ĉ|."]),
P("g-angles","Angles, bissectrice, médiatrice",`<p>Chasles : ${ang("AOC")} = ${ang("AOB")} + ${ang("BOC")} [2π]. ${ang("BOA")} = −${ang("AOB")}. ${ang("AOB")} = π quand O est entre A et B. La <b>bissectrice</b> coupe l'angle en deux angles égaux. La <b>médiatrice</b> de [AB] est la perpendiculaire à (AB) passant par le milieu : c'est l'ensemble des points M tels que MA = MB.</p><p>Exemple : MA = MB et NA = NB avec M ≠ N, donc (MN) est la médiatrice de [AB].</p><p><b>Piège</b> : un angle orienté a un signe, et il est défini à 2π près.</p>`,
["Pourquoi les trois médiatrices d'un triangle se coupent-elles en un point ?","O, commun à celles de [AB] et [BC], vérifie OA = OB et OB = OC. Donc OA = OC : O est sur la troisième."]),
P("g-symetrie","Isométries et symétrie centrale",`<p>Une <b>isométrie</b> est une application du plan dans lui-même, <b>bijective</b>, telle que f(A)f(B) = AB. La symétrie de centre O envoie A sur le point A′ tel que O soit le milieu de [AA′]. C'est une isométrie, elle envoie une droite sur une droite <b>parallèle</b>, et elle préserve les angles orientés (théorème 2.2.3).</p><p>Exemple : deux droites parallèles coupées par une sécante ; la symétrie de centre le milieu du segment coupé échange les deux droites.</p><p><b>Piège</b> : oublier « bijective » dans la définition.</p>`,
["Que vaut s ∘ s pour une symétrie centrale s ?","L'identité : le symétrique du symétrique est le point de départ."]),
P("g-paralleles g-aires","Parallèles, somme des angles, aire",`<p>Angles <b>alternes-internes</b> égaux ⇔ droites parallèles (théorème 2.3.1). Par un point passe une unique perpendiculaire à une droite. Somme des angles d'un triangle : π. Aire : 𝒜(ABC) = BC × AH/2, où H est le pied de la hauteur issue de A.</p><p>Exemple, la somme des angles : la parallèle à (BC) passant par A fait avec (AB) et (AC) des angles alternes-internes égaux à ceux en B et en C. Les trois angles en A forment un angle plat : π.</p><p><b>Piège</b> : H est sur la droite (BC), pas toujours sur le segment.</p>`,
["Triangle rectangle de petits côtés 3 et 4 : la hauteur issue de l'angle droit ?","Aire 3 × 4/2 = 6, hypoténuse 5 : 5h/2 = 6, donc h = 12/5."]),
P("g-thales g-reciproque","Thalès, sa réciproque, les milieux",`<p><b>Thalès</b> : ABC non dégénéré, Δ parallèle à (BC) coupe (AB) en M et (AC) en N. Alors AM/AB = AN/AC = MN/BC. <b>Réciproque</b> : M ∈ ]AB), N ∈ ]AC) et AM/AB = AN/AC, alors (MN) // (BC). <b>Milieux</b> : M milieu de [AB], N milieu de [AC], alors (MN) // (BC) et MN = BC/2.</p><p style="border-left:3px solid var(--sc,#888);padding-left:12px"><b>L'idée de la démonstration</b> : à hauteur égale, les aires sont comme les bases. 𝒜(AMN)/𝒜(ABN) = AM/AB et 𝒜(AMN)/𝒜(ACM) = AN/AC. Et 𝒜(BMN) = 𝒜(CMN), même base [MN] et même hauteur car (MN) // (BC). Donc 𝒜(ABN) = 𝒜(ACM), et les deux rapports sont égaux.</p><p><b>Piège</b> : pour la réciproque, M et N sont sur des <b>demi-droites</b>, et on se sert de AM/AB = AN/AC, pas de MN/BC.</p>`,
["AB = 6, AC = 9, AM = 2 sur [AB], AN = 3 sur [AC], BC = 12. (MN) // (BC) ? Et MN ?","2/6 = 3/9 = 1/3 : oui, par la réciproque. Puis Thalès : MN = 12/3 = 4."]),
P("g-reste","Triangles semblables",`<p>Semblables : mêmes angles (deux suffisent). Équivalent : AB/A′B′ = AC/A′C′ = BC/B′C′, ou deux côtés proportionnels et le même angle entre eux (théorème 2.6.2).</p><p>Exemple : ABC rectangle en A, H pied de la hauteur issue de A. ABH et CBA ont l'angle en B en commun et un angle droit : semblables. Donc AB/CB = BH/BA, c'est-à-dire AB² = BH × BC.</p><p><b>Piège</b> : écris les sommets dans l'ordre qui se correspond, ABH et CBA.</p>`,
["Côtés 3, 4, 5 et 6, 8, 10 : semblables ? isométriques ?","Semblables, de rapport 2. Pas isométriques : les côtés sont différents."]),
P("","Le test final","",
["1. Récite la définition du segment [AB].","L'ensemble des points M du plan tels que AM + MB = AB."],
["2. Quels cas d'isométrie existent avec des angles orientés ?","CAC et ACA (axiome VI)."],
["3. L'énoncé du théorème des milieux ?",`M milieu de [AB] et N milieu de [AC] : (MN) // (BC) et MN = BC/2. Une erreur ? Rouvre ${lec("geo","g-definitions","les définitions")}, ${lec("geo","g-triangles","les triangles isométriques")} ou ${lec("geo","g-thales","Thalès")}.`])]);

page("geo","rappel-ch3","Rappel chapitre 3 : parallélogrammes, vecteurs, repères",20,"Le chapitre 3 du poly et la feuille 3.",[
P("g-vecteurs","Parallélogramme",`<p><b>Définition</b> : ABCD est un parallélogramme si [AC] et [BD] ont le même milieu. Alors (AB) // (CD), AB = CD, (AD) // (BC), AD = BC (proposition 3.1.2).</p><p style="border-left:3px solid var(--sc,#888);padding-left:12px"><b>Démonstration</b> : soit s la symétrie de centre O, le milieu commun. s(A) = C et s(B) = D. s est une isométrie : AB = CD. L'image de (AB) est (CD), parallèle à (AB). De même s(D) = B et s(A) = C donnent AD = BC et (AD) // (BC).</p><p><b>Piège</b> : AB = CD et AD = BC ne suffisent pas, il faut qu'une diagonale sépare les deux autres points.</p>`,
["Rectangle, losange, carré : les définitions du poly ?","Rectangle : quatre angles droits. Losange : quatre côtés de même longueur. Carré : les deux."]),
P("g-vecteurs","Vecteurs",`<p>${v("AB")} = ${v("A′B′")} ⇔ <b>ABB′A′</b> est un parallélogramme : on fait le tour A → B → B′ → A′. Chasles : ${v("AC")} = ${v("AB")} + ${v("BC")}. ${v("AB")} + ${v("AD")} = ${v("AE")} ⇔ ABED est un parallélogramme. λ${v("AB")} : sur [AB) à distance λ × AB de A si λ ≥ 0, de l'autre côté si λ ≤ 0.</p><p>Exemple : I milieu de [AB]. ${v("AI")} = ½${v("AB")}, et ${v("IA")} + ${v("IB")} = 0.</p><p><b>Piège</b> : ABA′B′ au lieu de ABB′A′. L'ordre des lettres compte.</p>`,
["Simplifie "+v("AB")+" + "+v("CD")+" + "+v("BC")+".",v("AB")+" + "+v("BC")+" + "+v("CD")+" = "+v("AD")+"."]),
P("g2-angles-reperes","Angles de vecteurs, angles de droites",`<p>(${v("u")}, ${v("v")}) = ${ang("AOB")} avec ${v("u")} = ${v("OA")} et ${v("v")} = ${v("OB")}, <b>la même origine</b>, à 2π près. L'angle de deux droites se prend à <b>π près</b>, car ${v("u")} et −${v("u")} dirigent la même droite. (Δ, Δ′) = 0 [π] ⇔ Δ et Δ′ sont parallèles. Chasles marche dans les deux cas.</p><p>Exemple : (${v("u")}, ${v("v")}) = π/3. Alors (−${v("u")}, ${v("v")}) = π/3 + π = −2π/3 [2π].</p><p><b>Piège</b> : lire l'angle entre ${v("AB")} et ${v("BC")} directement en B. Il faut les ramener à la même origine.</p>`,
["(Δ₁, Δ₂) = π/4 et (Δ₂, Δ₃) = 3π/4 [π]. Que dire de Δ₁ et Δ₃ ?","(Δ₁, Δ₃) = π/4 + 3π/4 = π = 0 [π] : elles sont parallèles."]),
P("g2-angles-reperes","Repères",`<p>(O, ${v("OA")}, ${v("OB")}) est un repère si O, A, B ne sont pas alignés. Orthonormé : (OA) ⊥ (OB) et OA = OB = 1. Direct : ${ang("AOB")} ∈ ]0, π[.</p><p>Exemple : dans un repère quelconque, le milieu de A(1, 2) et B(3, −4) est (2, −1), et ${v("AB")} = (2, −6).</p><p><b>Piège</b> : AB = √((x′ − x)² + (y′ − y)²) et xx′ + yy′ ne sont vraies que dans un repère <b>orthonormé</b>.</p>`,
["Dans un repère, A(0, 0), B(2, 1), D(1, 3). Quel C pour que ABCD soit un parallélogramme ?",v("AC")+" = "+v("AB")+" + "+v("AD")+" : C = (3, 4)."]),
P("g-reste","Projection orthogonale, convexité",`<p>Le projeté p(M) de M sur Δ est l'intersection de Δ et de la perpendiculaire à Δ passant par M. Le symétrique de M par rapport à Δ est le point dont le segment avec M a p(M) pour milieu. Une partie C est <b>convexe</b> si, pour tous A, B ∈ C, [AB] ⊂ C. Une droite coupe le plan en deux demi-plans convexes ; si A et B sont de part et d'autre, [AB] rencontre la droite.</p><p>Exemple : l'axe des abscisses, M = (3, 2). p(M) = (3, 0), et le symétrique est (3, −2).</p><p><b>Piège</b> : un cercle n'est pas convexe, un disque l'est.</p>`,
["Quand M est-il égal à son projeté sur Δ ?","Exactement quand M ∈ Δ."]),
P("","Le test final","",
["1. La définition d'un parallélogramme ?","ABCD dont les diagonales [AC] et [BD] ont le même milieu."],
["2. "+v("AB")+" = "+v("CD")+" : quel quadrilatère est un parallélogramme ?","ABDC, dans cet ordre."],
["3. Pourquoi un angle de droites se prend-il modulo π ?",`Changer ${v("u")} en −${v("u")} ajoute π. Une erreur ? Rouvre ${lec("geo","g-vecteurs","parallélogrammes et vecteurs")} ou ${lec("geo","g2-angles-reperes","angles et repères")}.`])]);

page("geo","rappel-ch78","Rappel chapitres 7 et 8 : symétries et isométries",20,"La fin du chapitre 7 (7.4 et 7.5) et le chapitre 8 du poly, pour le CC final : tout le cours est au programme. Le site n'a pas encore de leçon là-dessus, cette feuille suit le poly.",[
P("","La symétrie axiale en complexes",`<p>Δ fait un angle α ∈ [0, π[ avec l'axe des abscisses, et passe par le point d'affixe e<sup>iα</sup>λi, avec λ réel. Alors <b>s(z) = e<sup>2iα</sup>z̄ + 2e<sup>iα</sup>λi</b> (proposition 7.4.2).</p><p>Exemples : l'axe des abscisses, z̄. La droite y = x : α = π/4, λ = 0, donc s(z) = iz̄. La droite y = 1 : α = 0, λ = 1, donc s(z) = z̄ + 2i.</p><p><b>Piège</b> : c'est 2α dans l'exponentielle, et le conjugué z̄. Sans le conjugué, c'est une rotation.</p>`,
["Image de 3 + i par la symétrie d'axe y = x ?","i(3 − i) = 3i + 1 = 1 + 3i : les coordonnées sont échangées."]),
P("","La symétrie glissée, et reconnaître z ↦ e<sup>iθ</sup>z̄ + w",`<p>Une <b>symétrie glissée</b> est la composée d'une symétrie axiale et d'une translation de vecteur non nul qui <b>dirige l'axe</b>. L'ordre ne change rien.</p><p>Pour f(z) = e<sup>iθ</sup>z̄ + w : on pose α = θ/2 et w′ = e<sup>−iα</sup>w. Si Re(w′) = 0, c'est une symétrie axiale ; sinon, une symétrie glissée, de vecteur Re(w′)e<sup>iα</sup>. Dans les deux cas, λ = Im(w′)/2 donne l'axe.</p><p>Exemple : f(z) = z̄ + 2 + 2i. α = 0, w′ = 2 + 2i : glissée d'axe y = 1 et de vecteur 2. Vérification : i, sur l'axe, va sur −i + 2 + 2i = 2 + i.</p><p><b>Piège</b> : l'angle de l'axe est θ/2, pas θ.</p>`,
["Que fait f(z) = −z̄ + 4 ?","θ = π, α = π/2, w′ = −4i : partie réelle nulle, donc symétrie axiale. λ = −2, et l'axe, vertical, passe par e<sup>iπ/2</sup> × (−2) × i = 2 : la droite x = 2. Vérification : f(2) = 2."]),
P("","Isométries directes et indirectes",`<p>Une isométrie est <b>directe</b> si elle préserve les angles orientés, <b>indirecte</b> si elle change leur signe. Directe : f(z) = e<sup>iα</sup>z + w, c'est une translation ou une rotation. Indirecte : f(z) = e<sup>iθ</sup>z̄ + w, c'est une symétrie axiale ou glissée. Composer deux directes ou deux indirectes donne une directe ; une de chaque, une indirecte.</p><p>Exemple : les symétries d'axes y = 0 et y = 1, l'une après l'autre : z̄, puis le conjugué de z̄ plus 2i, donc z + 2i. C'est une translation, de vecteur le double de l'écart entre les axes.</p><p><b>Piège</b> : une homothétie de rapport différent de ±1 n'est pas une isométrie.</p>`,
["La composée d'une rotation et d'une symétrie axiale est-elle directe ?","Non, indirecte : c'est une symétrie axiale ou glissée."]),
P("","Trois symétries suffisent",`<p>Deux triangles ABC et A′B′C′ sont isométriques si et seulement si une isométrie envoie A sur A′, B sur B′ et C sur C′ (théorème 8.2.1). Toute isométrie est la composée d'<b>au plus trois</b> symétries axiales, et d'au plus deux si elle a un point fixe (corollaire 8.2.3). Une isométrie qui fixe trois points non alignés est l'identité (lemme 8.2.2).</p><p style="border-left:3px solid var(--sc,#888);padding-left:12px"><b>L'idée</b> : la symétrie d'axe la médiatrice de [AA′] envoie A sur A′. Une deuxième, d'axe la médiatrice de [B′B₁], passe par A′ et place B. Une troisième place C.</p><p><b>Piège</b> : si A = A′, on ne prend pas de symétrie à cette étape, on prend l'identité.</p>`,
["Les isométries du plan, avec ∘, forment un groupe : quelles sont les propriétés à vérifier ?","La composée de deux isométries en est une ; ∘ est associative ; l'identité est neutre ; chaque isométrie a une réciproque, qui est une isométrie."]),
P("","Démonstration du théorème 8.2.1 (exigible au CC3)",`<p>Poly, pages 55 et 56. ABC et A′B′C′ sont isométriques ⇔ il existe une isométrie f telle que A′ = f(A), B′ = f(B) et C′ = f(C). On peut prendre pour f la composée d'au plus trois symétries axiales.</p><p><b>⇐</b> f préserve les distances : les trois côtés sont égaux deux à deux. Les triangles sont isométriques par (CCC).</p><p><b>⇒</b> On construit f en trois étapes. Une symétrie d'axe une médiatrice échange les deux extrémités du segment.</p><ol><li>s₁ a pour axe la médiatrice de [AA′] (s₁ = id si A = A′). Donc s₁(A) = A′. On note B₁ = s₁(B) et C₁ = s₁(C).</li><li>s₂ a pour axe la médiatrice de [B′B₁] (s₂ = id si B₁ = B′). Donc s₂(B₁) = B′. Comme s₁ est une isométrie, A′B₁ = AB = A′B′ : A′ est sur cette médiatrice, donc s₂(A′) = A′. On note C₂ = s₂(C₁).</li><li>s₃ a pour axe la médiatrice de [C′C₂] (s₃ = id si C₂ = C′). Donc s₃(C₂) = C′. Comme s₂ ∘ s₁ est une isométrie, A′C₂ = AC = A′C′ et B′C₂ = BC = B′C′ : A′ et B′ sont sur cette médiatrice, donc s₃(A′) = A′ et s₃(B′) = B′.</li></ol><p>Ainsi <b>f = s₃ ∘ s₂ ∘ s₁</b> envoie A sur A′, B sur B′ et C sur C′.</p><p><b>Piège</b> : à chaque étape, il faut dire pourquoi les points déjà placés ne bougent plus. Sans cela, la démonstration est incomplète.</p>`,
["Pourquoi s₂ ne déplace-t-elle pas A′ ?","A′B₁ = AB = A′B′ : A′ est à égale distance de B₁ et de B′, donc sur l'axe de s₂."]),
P("","Démonstration de la proposition 8.3.2 (exigible au CC3)",`<p>Poly, pages 56 et 57. f : ℂ → ℂ est une isométrie directe ⇔ il existe α ∈ ℝ et w ∈ ℂ tels que f(z) = e<sup>iα</sup>z + w pour tout z ∈ ℂ.</p><p><b>⇒</b> D'après le corollaire 8.2.3, f est la composée d'au plus trois symétries axiales. Une symétrie axiale est indirecte et f est directe : ce nombre est pair, donc 0 ou 2.</p><ul><li>0 : f = id, avec α = 0 et w = 0.</li><li>2 : f = s₁ ∘ s₂. D'après la proposition 7.4.2, s₁(z) = e<sup>2iα₁</sup>z̄ + w₁ et s₂(z) = e<sup>2iα₂</sup>z̄ + w₂. Le conjugué de s₂(z) est e<sup>−2iα₂</sup>z + w̄₂. Donc<br>f(z) = e<sup>2iα₁</sup>(e<sup>−2iα₂</sup>z + w̄₂) + w₁<br>= <b>e<sup>2i(α₁ − α₂)</sup>z + w</b>, avec w = e<sup>2iα₁</sup>w̄₂ + w₁.</li></ul><p><b>⇐</b> C'est le corollaire 7.3.3 : si α = 0 modulo 2π, f est une translation ; sinon, f est une rotation d'angle α. Les deux sont des isométries directes.</p><p><b>Piège</b> : s₁ conjugue tout ce qu'a donné s₂. e<sup>2iα₂</sup> devient e<sup>−2iα₂</sup>, w₂ devient w̄₂, et z̄ redevient z.</p>`,
["s₁(z) = iz̄ (axe y = x) et s₂(z) = z̄ (axe des abscisses). Que vaut s₁ ∘ s₂ ?","s₁(s₂(z)) = i × z : la rotation de centre 0 et d'angle π/2."]),
P("","Le test final","",
["1. Que fait z ↦ −z̄ ?","La symétrie d'axe l'axe des ordonnées : x + iy devient −x + iy."],
["2. La composée de trois symétries axiales est-elle directe ou indirecte ?","Indirecte : un nombre impair."],
["3. f(z) = iz̄ + 1 + i : axiale ou glissée ?","α = π/4, w′ = e<sup>−iπ/4</sup>(1 + i) = √2, partie réelle non nulle : glissée, d'axe y = x et de vecteur √2e<sup>iπ/4</sup> = 1 + i. Une erreur ? Reprends la partie 2, puis <a href=\"#/geo/p/rappel-final\">la feuille du CC final</a>."])]);

/* ---------- Programmation fonctionnelle (examen) ---------- */
const M=s=>window.W&&W.code?W.code(s,"ml"):`<pre>${s}</pre>`;
page("pf","rappel-bases","Rappel : types, fonctions et récursivité",20,"Les bases de l'examen. Tout le code a été exécuté dans OCaml.",[
P("p-types","Types et opérateurs",`<p>int : <code>+ - * / mod</code>. float : <code>+. -. *. /.</code>, et le point est obligatoire dans le nombre. bool : <code>not && ||</code>. string : <code>^</code> colle deux chaînes. OCaml ne mélange jamais int et float : on convertit avec <code>float_of_int</code> ou <code>int_of_float</code>.</p><p>Exemple : <code>7 / 2</code> vaut <code>3</code>, <code>7 mod 2</code> vaut <code>1</code>, <code>7. /. 2.</code> vaut <code>3.5</code>.</p><p><b>Piège</b> : <code>2.3 + 3.1</code> est refusé, il faut <code>+.</code>. Et <code>5</code> n'est pas <code>5.</code></p>`,
["Que vaut <code>int_of_float 2.5 + 1</code> ?","3 : la fonction s'applique d'abord, <code>(int_of_float 2.5) + 1</code>."]),
P("p-iflet","if et let",`<p><code>if c then e1 else e2</code> : c est un bool, e1 et e2 ont le <b>même type</b>, qui est le type de tout le if. <code>let x = e1 in e2</code> : x vaut e1, seulement dans e2. Avec <code>and</code>, les définitions sont simultanées, l'une ne voit pas l'autre.</p>${M(`let a = 1 in
let a = 2 and b = a in
a + b`)}<p>Résultat : 3. b voit l'ancien a, qui vaut 1.</p><p><b>Piège</b> : <code>if c then 4.1</code>, sans else, est refusé, car 4.1 n'est pas de type unit.</p>`,
["Et <code>let a = 1 in let a = 2 in let b = a in a + b</code> ?","4 : ici b voit le nouveau a."]),
P("p-fonctions p2-curry","Fonctions et signatures",`<p>Avec un couple : <code>let f (x, y) = …</code>, type <code>a * b -> c</code>, appel <code>f (1, 2)</code>. Curryfiée : <code>let f x y = …</code>, type <code>a -> b -> c</code>, appel <code>f 1 2</code>, et <code>f 1</code> est encore une fonction. Pour trouver un type, on note ce que chaque opérateur impose.</p>${M(`let g x y = if y then x + 1 else 0
let succ = (+) 1`)}<p><code>g : int -> bool -> int</code> et <code>succ : int -> int</code>.</p><p><b>Piège</b> : <code>f (1, 2)</code> et <code>f 1 2</code> ne s'échangent pas.</p>`,
["Le type de <code>let h (x, y) = x +. float_of_int y</code> ?","<code>float * int -> float</code>."]),
P("p2-poly","Deviner un type polymorphe",`<p>Un type inconnu par paramètre, puis chaque opération ajoute une contrainte. Ce qui reste libre s'écrit <code>'a</code>, <code>'b</code>.</p>${M(`let paire x y = (y, x)
let ajoute x l = x :: l
let applique f x = f (f x)`)}<p><code>paire : 'a -> 'b -> 'b * 'a</code> ; <code>ajoute : 'a -> 'a list -> 'a list</code> ; <code>applique : ('a -> 'a) -> 'a -> 'a</code>.</p><p><b>Piège</b> : dans <code>applique</code>, f reçoit son propre résultat, donc l'entrée et la sortie ont le même type.</p>`,
["Le type de <code>let k x y = x</code> ?","<code>'a -> 'b -> 'a</code>."]),
P("p-rec p-chiffres","Récursivité sur les entiers",`<p>Cas de base, puis f n à partir de f (n - 1), et <code>let rec</code>. Pour les chiffres : <code>n mod 10</code> est le dernier, <code>n / 10</code> enlève le dernier, et le cas de base est <code>n &lt; 10</code>.</p>${M(`let rec somme_chiffres n =
  if n < 10 then n
  else n mod 10 + somme_chiffres (n / 10)`)}<p><code>somme_chiffres 472</code> = 2 + 7 + 4 = 13.</p><p><b>Piège</b> : le cas de base d'un produit est 1, celui d'une somme ou d'un compte est 0. Sans <code>rec</code>, le nom n'est pas connu dans sa propre définition.</p>`,
["Écris le nombre de chiffres de n.","<code>let rec nb n = if n &lt; 10 then 1 else 1 + nb (n / 10)</code>."]),
P("","Le test final","",
["1. Que vaut <code>17 / 5 * 5 + 17 mod 5</code> ?","3 * 5 + 2 = 17."],
["2. Le type de <code>let f x = if x > 0 then \"oui\" else \"non\"</code> ?","<code>int -> string</code>."],
["3. Écris la factorielle.",`<code>let rec fact n = if n = 0 then 1 else n * fact (n - 1)</code>. Une erreur ? Rouvre ${lec("pf","p-types","les types")}, ${lec("pf","p-fonctions","les fonctions")} ou ${lec("pf","p2-poly","le polymorphisme")}.`])]);

page("pf","rappel-listes","Rappel : listes, filtrage et itérateurs",20,"Les listes, avec if puis avec match, les enregistrements et les itérateurs. Tout le code a été exécuté dans OCaml.",[
P("p-listes","Les listes",`<p><code>[2; 3; 4]</code> avec des points-virgules. <code>x :: l</code> ajoute devant. <code>List.hd l</code> : le premier ; <code>List.tl l</code> : le reste ; les deux échouent sur <code>[]</code>. <code>l1 @ l2</code> colle deux listes.</p><p>Exemple : <code>1 :: [2; 3]</code> vaut <code>[1; 2; 3]</code> ; <code>List.tl [5]</code> vaut <code>[]</code>.</p><p><b>Piège</b> : <code>[2, 3]</code> a un seul élément, le couple (2, 3).</p>`,
["Le type de <code>[[1; 2]; []]</code> ?","<code>int list list</code>."]),
P("p-schema p-fabriquer p-match p2-match","Le schéma récursif, écrit par filtrage",`<p>Un cas pour <code>[]</code>, un cas pour <code>e :: tl</code>. La base : 0 pour une somme ou un compte, 1 pour un produit, <code>[]</code> pour une liste, <code>true</code> pour « tous », <code>false</code> pour « il existe ».</p>${M(`let rec tous_pairs = function
  | [] -> true
  | e :: tl -> e mod 2 = 0 && tous_pairs tl

let rec positifs = function
  | [] -> []
  | e :: tl when e > 0 -> e :: positifs tl
  | _ :: tl -> positifs tl`)}<p><code>tous_pairs [2; 4]</code> vaut <code>true</code> ; <code>positifs [3; -1; 4]</code> vaut <code>[3; 4]</code>.</p><p><b>Piège</b> : les cas sont essayés de haut en bas. Pour le maximum d'une liste non vide, la base est <code>[x]</code>, placée avant <code>x :: tl</code>.</p>`,
["Écris le maximum d'une liste non vide d'entiers, par filtrage.","<code>let rec maxi = function [] -> failwith \"vide\" | [x] -> x | x :: tl -> max x (maxi tl)</code>."]),
P("p2-ordre-sup p2-iter","Les itérateurs",`<p><code>List.map f l</code> transforme chaque élément ; <code>List.filter p l</code> garde ceux qui vérifient p ; <code>List.for_all</code> et <code>List.exists</code> testent. <code>List.fold_left (fun acc e -> …) init l</code> ; <code>List.fold_right (fun e acc -> …) l init</code>. init est le résultat pour la liste vide.</p>${M(`List.map (fun x -> x * x) [1; 2; 3]
List.fold_left
  (fun acc e -> acc + e) 0 [1; 2; 3]
List.fold_right
  (fun e acc ->
    if e > 0 then e :: acc else acc)
  [3; -1; 4] []`)}<p>Résultats : <code>[1; 4; 9]</code>, <code>6</code>, <code>[3; 4]</code>.</p><p><b>Piège</b> : fold_left reçoit l'accumulateur <b>en premier</b>, fold_right <b>en second</b>. Et fold_left avec <code>::</code> donne la liste à l'envers.</p>`,
["Que vaut <code>List.fold_left (fun acc e -> e :: acc) [] [1; 2; 3]</code> ?","<code>[3; 2; 1]</code>."],
["Compte les éléments négatifs avec un fold.","<code>List.fold_left (fun acc e -> if e &lt; 0 then acc + 1 else acc) 0 l</code>."]),
P("p2-record","Enregistrements",`<p>Le type : <code>champ : type</code>. La valeur : <code>champ = valeur</code>. Lecture : <code>v.champ</code>. Copie modifiée : <code>{v with champ = …}</code>.</p>${M(`type point = {x : int; y : int}
let p = {x = 1; y = 2}
let q = {p with y = 5}`)}<p><code>q.x + q.y</code> vaut 6, et <code>p.y</code> vaut toujours 2.</p><p><b>Piège</b> : <code>with</code> ne change pas p, il crée une copie.</p>`,
["Écris la fonction qui échange x et y.","<code>let echange p = {x = p.y; y = p.x}</code>, de type <code>point -> point</code>."]),
P("","Le test final","",
["1. Que vaut <code>List.hd (List.tl [4; 5; 6])</code> ?","5."],
["2. Écris <code>appartient x l</code> avec un itérateur.","<code>let appartient x l = List.exists (fun e -> e = x) l</code>."],
["3. Le type de <code>List.map</code> ?",`<code>('a -> 'b) -> 'a list -> 'b list</code>. Une erreur ? Rouvre ${lec("pf","p2-match","le filtrage")}, ${lec("pf","p2-iter","les itérateurs")} ou ${lec("pf","p2-record","les enregistrements")}.`])]);

/* ---------- les bases qui bloquent partout (sa demande du 10/12 : « des feuilles facile pour les bases ») ----------
   Quatre feuilles très courtes, rangées dans les matières où elles servent. Un parcours y renvoie par le champ base d'une notion. */
const BASES=window.BASES={fractions:["calc","Les fractions",5],puissances:["calc","Puissances, racines, exp et ln",7],equations:["calc","Équations et inéquations",7],logique:["ana","La logique",6]};
const feuilleBase=(id,sids,lead,parts)=>{const [,t,min]=BASES[id],fin=parts[parts.length-1];
  fin.h+=`<p>Les autres bases : ${Object.keys(BASES).filter(k=>k!==id).map(k=>`<a href="#/${BASES[k][0]}/p/rappel-${k}">${BASES[k][1]}</a>`).join(", ")}.</p>`;
  parts.forEach(x=>{x.h=x.h.replace(/« /g,"«\u00a0").replace(/ »/g,"\u00a0»");});
  sids.split(" ").forEach(sid=>{page(sid,"rappel-"+id,"Bases : "+t.charAt(0).toLowerCase()+t.slice(1),min,lead,parts);
    const p=((window.SUBJ||{})[sid]||{pages:[]}).pages.find(x=>x.id==="rappel-"+id);if(p){const h=p.html;p.html=o=>window.W&&W.tx?W.tx(h(o)):h(o);}});};

feuilleBase("fractions","calc lin","Ce qu'il faut pour le pivot, les inverses de matrices et les primitives.",[
P("","Simplifier",`<p>Dans $2/3$, le haut (2) s'appelle le numérateur et le bas (3) le dénominateur. On peut multiplier ou diviser le haut <b>et</b> le bas par un même nombre non nul : la fraction ne change pas.</p><p>Exemple : on divise 12 et 18 par 6.</p>$$ 12/18 = 2/3 $$<p><b>Piège</b> : on ne simplifie que ce qui <b>multiplie</b> tout le haut et tout le bas. Dans $(x + 3)/3$, on ne barre pas les 3 : avec $x = 3$, la fraction vaut 2, pas 3.</p>`,
["Simplifie $15/25$.","On divise le haut et le bas par 5 : $3/5$."],
["Simplifie $(2x + 4)/2$.","$2x + 4 = 2(x + 2)$ : ici, le 2 multiplie tout le haut. On simplifie, il reste $x + 2$."]),
P("","Additionner, soustraire",`<p>Il faut d'abord <b>le même bas</b>. Ensuite, on additionne les hauts et on garde le bas.</p><p>Exemple, avec 6 en bas :</p>$$ 1/2 + 1/3 = 3/6 + 2/6 ;; = 5/6 $$<p><b>Piège</b> : on n'additionne jamais les bas. $2/5$ est plus petit que $1/2$ : ça ne peut pas être la somme de $1/2$ et $1/3$.</p>`,
["Calcule $3/4 − 1/6$.","Avec 12 en bas : $9/12 − 2/12 = 7/12$."],
["Calcule $1 + 2/5$.","$1 = 5/5$, donc $5/5 + 2/5 = 7/5$."]),
P("","Multiplier, diviser",`<p>Multiplier : haut × haut, bas × bas. Diviser par une fraction, c'est <b>multiplier par la fraction retournée</b>.</p><p>Exemples :</p>$$ 2/3 × 5/4 = 10/12 = 5/6 $$$$ 2/3 ÷ 5/4 = 2/3 × 4/5 = 8/15 $$<p><b>Piège</b> : un entier ne multiplie que le haut. $3 × 2/5 = 6/5$, pas $6/15$.</p>`,
["Calcule $1/2 ÷ 3$.","Diviser par 3, c'est multiplier par $1/3$ : $1/2 × 1/3 = 1/6$."],
["Calcule $2 ÷ 3/4$ (2 divisé par trois quarts).","$2 × 4/3 = 8/3$."]),
P("","Avec des lettres",`<p>Les règles sont les mêmes. Pour avoir le même bas, on multiplie les deux bas entre eux.</p><p>Exemple :</p>$$ 1/x + 1/(x + 1) = ((x + 1) + x)/(x(x + 1)) ;; = (2x + 1)/(x(x + 1)) $$<p><b>Piège</b> : $1/(a + b)$ n'est pas $1/a + 1/b$. Avec $a = 1$ et $b = 1$, on a $1/2$ d'un côté et 2 de l'autre.</p>`,
["Calcule $1/x − 1/(x + 1)$.","$((x + 1) − x)/(x(x + 1)) = 1/(x(x + 1))$."]),
P("","Le test final","",
["1. Calcule $5/6 − 3/4$.","$10/12 − 9/12 = 1/12$."],
["2. Calcule $3/4 × 8/9$.","$24/36 = 2/3$."],
["3. Vrai ou faux : $(a + b)/a = b$ ?","Faux. $(a + b)/a = 1 + b/a$. On ne barre pas $a$ : il ne multiplie pas tout le haut."])]);

feuilleBase("puissances","calc ana","Ce qu'il faut pour les dérivées, les limites et les équations différentielles.",[
P("","Les puissances",`<p>$a^{n}$, c'est le produit de $n$ facteurs égaux à $a$. Les règles (avec $a ≠ 0$) :</p>$$ a^{m} × a^{n} = a^{m + n} ;; a^{m}/a^{n} = a^{m − n} ;; (a^{m})^{n} = a^{mn} ;; a^{−n} = 1/a^{n} ;; a^{0} = 1 $$<p>Exemples : $2^{3} × 2^{4} = 2^{7} = 128$ ; $x^{5}/x^{2} = x^{3}$ ; $2^{−3} = 1/8$.</p><p><b>Piège</b> : $x^{2} + x^{3}$ ne se simplifie pas. On ajoute les exposants dans un <b>produit</b>, jamais dans une somme.</p>`,
["Calcule $3^{2} × 3^{−1}$.","$3^{2 − 1} = 3^{1} = 3$."],
["Développe $(2x)^{3}$.","Le 2 aussi est au cube : $2^{3} × x^{3} = 8x^{3}$."]),
P("","Les racines",`<p>Pour $a ≥ 0$, $√a$ est le nombre <b>positif</b> dont le carré vaut $a$. On a $√(ab) = √a × √b$, et $√a = a^{1/2}$.</p><p>Exemple : $√12 = √4 × √3 = 2√3$.</p><p><b>Piège</b> : $√(a + b)$ n'est pas $√a + √b$. $√(9 + 16) = √25 = 5$, alors que $√9 + √16 = 7$. Et $√(x^{2}) = |x|$, pas $x$.</p>`,
["Simplifie $√50$.","$√25 × √2 = 5√2$."],
["Que vaut $√((−3)^{2})$ ?","$√9 = 3$. C'est bien $|−3|$."]),
P("","Exponentielle et logarithme",`<p>L'exponentielle transforme une somme en produit, le logarithme fait le contraire (avec $a > 0$ et $b > 0$ pour ln) :</p>$$ e^{a + b} = e^{a} × e^{b} ;; e^{−a} = 1/e^{a} ;; ln(ab) = ln a + ln b ;; ln(a/b) = ln a − ln b ;; ln(a^{n}) = n ln a $$<p>Et ils s'annulent : $ln(e^{x}) = x$, et $e^{ln x} = x$ pour $x > 0$.</p><p>Exemples : $e^{2x} × e^{−x} = e^{x}$ ; $ln 8 = ln(2^{3}) = 3 ln 2$.</p><p><b>Piège</b> : $ln(a + b)$ et $e^{a} + e^{b}$ ne se transforment pas. Et $ln x$ n'existe que pour $x > 0$.</p>`,
["Calcule $e^{3 ln 2}$.","$3 ln 2 = ln(2^{3}) = ln 8$, donc $e^{ln 8} = 8$."],
["Calcule $ln(√e)$.","$√e = e^{1/2}$, donc $ln(√e) = 1/2$."]),
P("","Développer, factoriser",`<p>Les trois identités à savoir dans les deux sens :</p>$$ (a + b)^{2} = a^{2} + 2ab + b^{2} ;; (a − b)^{2} = a^{2} − 2ab + b^{2} ;; (a − b)(a + b) = a^{2} − b^{2} $$<p>Exemples : $(x + 3)^{2} = x^{2} + 6x + 9$ ; $x^{2} − 9 = (x − 3)(x + 3)$ ; $x^{2} − 5x = x(x − 5)$.</p><p><b>Piège</b> : $(a + b)^{2}$ n'est pas $a^{2} + b^{2}$, il manque $2ab$.</p>`,
["Développe $(2x − 1)^{2}$.","$4x^{2} − 4x + 1$."],
["Factorise $x^{3} − 4x$.","On met $x$ devant, puis on reconnaît $x^{2} − 2^{2}$ : $x(x^{2} − 4) = x(x − 2)(x + 2)$."]),
P("","Le test final","",
["1. Calcule $10^{3} × 10^{−5}$.","$10^{−2} = 1/100$."],
["2. Calcule $√18 × √2$.","$√(18 × 2) = √36 = 6$."],
["3. Simplifie $ln(xe^{2}) − ln x$, avec $x > 0$.","$ln x + 2 − ln x = 2$, car $ln(e^{2}) = 2$."])]);

feuilleBase("equations","calc ana","Ce qu'il faut pour les domaines, les études de fonctions et l'équation caractéristique.",[
P("","Premier degré",`<p>On fait <b>la même chose des deux côtés</b> : ajouter, enlever, multiplier ou diviser par un nombre non nul.</p><p>Exemple : $3x − 5 = 7$. On ajoute 5, puis on divise par 3.</p>$$ 3x = 12 ;; x = 4 $$<p>On vérifie en remettant 4 : $3 × 4 − 5 = 7$.</p><p><b>Piège</b> : pour enlever un facteur, on <b>divise</b>. $2x = 6$ donne $x = 3$, pas $x = 4$.</p>`,
["Résous $5 − 2x = 1$.","$−2x = −4$, donc $x = 2$."],
["Résous $x/3 + 1 = 2x$.","On multiplie tout par 3 : $x + 3 = 6x$. Donc $5x = 3$ et $x = 3/5$."]),
P("","Un produit nul",`<p>Un produit vaut 0 quand <b>un de ses facteurs</b> vaut 0. La méthode : tout d'un côté, on factorise, puis on annule chaque facteur.</p><p>Exemple : $x^{2} = 3x$.</p>$$ x^{2} − 3x = 0 ;; x(x − 3) = 0 $$<p>Donc $x = 0$ ou $x = 3$.</p><p><b>Piège</b> : ne divise pas par $x$, tu perdrais la solution 0.</p>`,
["Résous $(x − 1)(2x + 6) = 0$.","$x = 1$ ou $x = −3$."],
["Résous $x^{2} = 16$.","$x = 4$ ou $x = −4$. La solution négative compte aussi."]),
P("","Second degré",`<p>Pour $ax^{2} + bx + c = 0$ avec $a ≠ 0$, on calcule $Δ = b^{2} − 4ac$.</p><ul><li>$Δ &gt; 0$ : deux solutions, $(−b − √Δ)/(2a)$ et $(−b + √Δ)/(2a)$.</li><li>$Δ = 0$ : une seule, $−b/(2a)$.</li><li>$Δ &lt; 0$ : aucune solution réelle.</li></ul><p>Exemple : $x^{2} − 5x + 6 = 0$. $Δ = 25 − 24 = 1$, donc $x = (5 − 1)/2 = 2$ ou $x = (5 + 1)/2 = 3$.</p><p><b>Piège</b> : $b$ garde son signe. Ici $b = −5$, donc $−b = 5$.</p>`,
["Résous $2x^{2} + x − 1 = 0$.","$Δ = 1 + 8 = 9$ et $√Δ = 3$. $x = (−1 − 3)/4 = −1$ ou $x = (−1 + 3)/4 = 1/2$."],
["Résous $x^{2} + x + 1 = 0$ dans ℝ.","$Δ = 1 − 4 = −3$, négatif : aucune solution réelle."]),
P("","Inéquations",`<p>Comme une équation, avec une règle de plus : quand on multiplie ou divise par un nombre <b>négatif</b>, on <b>retourne</b> le signe.</p><p>Exemple : $−2x &lt; 6$ donne $x &gt; −3$.</p><p>Avec une valeur absolue : $|x − a| ≤ r$ veut dire $a − r ≤ x ≤ a + r$.</p><p><b>Piège</b> : ne multiplie jamais par $x$ sans connaître son signe. Pour un produit ou un quotient, fais un tableau de signes.</p>`,
["Résous $3 − x ≥ 5$.","$−x ≥ 2$, puis on retourne le signe : $x ≤ −2$."],
["Résous $|x − 1| &lt; 2$.","$−2 &lt; x − 1 &lt; 2$, donc $−1 &lt; x &lt; 3$."],
["Résous $x^{2} &lt; 4$.","$(x − 2)(x + 2) &lt; 0$ : les deux facteurs ont des signes contraires, donc $−2 &lt; x &lt; 2$."]),
P("","Le test final","",
["1. Résous $4(x − 1) = 2x + 3$.","$4x − 4 = 2x + 3$, donc $2x = 7$ et $x = 7/2$."],
["2. Résous $x^{3} = 4x$.","$x(x − 2)(x + 2) = 0$ : $x = 0$, $x = 2$ ou $x = −2$."],
["3. Résous $(x − 1)/(x + 2) &gt; 0$.","Le haut et le bas ont le même signe : $x &lt; −2$ ou $x &gt; 1$."])]);

feuilleBase("logique","ana lin geo","Ce qu'il faut pour lire un énoncé et écrire une démonstration.",[
P("","Et, ou, non",`<p>« A et B » est vrai quand <b>les deux</b> sont vrais. « A ou B » est vrai dès que <b>l'un des deux</b> est vrai, et aussi quand les deux le sont.</p><p>Pour dire le contraire, « et » devient « ou », et « ou » devient « et ».</p><p>Exemple : le contraire de « $x &gt; 0$ et $x &lt; 5$ » est « $x ≤ 0$ ou $x ≥ 5$ ».</p><p><b>Piège</b> : le contraire de $x &gt; 0$ est $x ≤ 0$, pas $x &lt; 0$. Il ne faut pas oublier 0.</p>`,
["Le contraire de « n est pair ou n est plus grand que 10 » ?","« n est impair <b>et</b> n est plus petit ou égal à 10 »."]),
P("","Si A, alors B",`<p>« A ⇒ B » veut dire : chaque fois que A est vrai, B est vrai aussi. Pour le démontrer, on <b>suppose A</b> et on arrive à B. Pour montrer que c'est faux, il suffit d'un cas où A est vrai et B est faux.</p><p>Exemple : « si $x = 2$, alors $x^{2} = 4$ » est vrai. Dans l'autre sens, « si $x^{2} = 4$, alors $x = 2$ » est faux : $x = −2$ marche aussi.</p><p><b>Piège</b> : l'autre sens s'appelle la <b>réciproque</b>. A ⇒ B peut être vrai sans que B ⇒ A le soit. Les deux ensemble, c'est A ⇔ B.</p>`,
["« Si n est un multiple de 6, alors n est pair. » Vrai ? Et la réciproque ?","Vrai : $6k = 2 × 3k$. La réciproque est fausse : 4 est pair, mais ce n'est pas un multiple de 6."]),
P("","La contraposée",`<p>« A ⇒ B » dit exactement la même chose que « <b>non B ⇒ non A</b> », sa contraposée. On démontre celle des deux qui est la plus facile.</p><p>Exemple : montrer « si $n^{2}$ est pair, alors $n$ est pair ». On montre plutôt « si $n$ est impair, alors $n^{2}$ est impair » :</p>$$ n = 2k + 1 ;; n^{2} = 4k^{2} + 4k + 1 ;; n^{2} = 2(2k^{2} + 2k) + 1 $$<p><b>Piège</b> : la contraposée n'est pas la réciproque. On échange <b>et</b> on prend les contraires.</p>`,
["La contraposée de « s'il pleut, je prends mon parapluie » ?","« Si je ne prends pas mon parapluie, il ne pleut pas. »"]),
P("","Pour tout, il existe",`<p>∀ se lit « pour tout », ∃ se lit « il existe au moins un ». Pour dire le contraire, ∀ devient ∃, ∃ devient ∀, et on prend le contraire de la fin.</p><p>Exemple : le contraire de « ∀x ∈ ℝ, $x^{2} &gt; 0$ » est « ∃x ∈ ℝ, $x^{2} ≤ 0$ ». Ce contraire est vrai, avec $x = 0$ : la première phrase est donc fausse.</p><p><b>Piège</b> : un seul contre-exemple suffit pour montrer qu'un « pour tout » est faux. Mais cent exemples ne suffisent pas pour montrer qu'il est vrai : on écrit « soit x quelconque ».</p>`,
["Le contraire de « ∃n ∈ ℕ, $n^{2} = 2$ » ?","« ∀n ∈ ℕ, $n^{2} ≠ 2$ »."],
["« ∀x ∈ ℝ, ∃y ∈ ℝ, $x + y = 0$ » est-il vrai ? Et « ∃y ∈ ℝ, ∀x ∈ ℝ, $x + y = 0$ » ?","Le premier est vrai : on prend $y = −x$, qui dépend de x. Le second est faux : un même y devrait marcher pour tous les x. L'ordre compte."]),
P("","Le test final","",
["1. Quand « A ⇒ B » est-il faux ?","Quand A est vrai et B est faux, et seulement dans ce cas."],
["2. « Si $x &gt; 3$, alors $x &gt; 1$. » Vrai ? Et la réciproque ?","Vrai. La réciproque est fausse : avec $x = 2$, on a $x &gt; 1$ mais pas $x &gt; 3$."],
["3. Par quoi commence la démonstration de « pour tout $x ∈ F$, … » ?","Par « Soit $x ∈ F$. » On ne choisit pas x : on travaille avec un x quelconque de F."])]);

/* les autres leçons : la feuille d'épreuve qui les résume déjà */
RAPPELS.vers={
 ana:{rappel2:["a2-point","a2-derivees","a2-taux","a2-raccord"],"rappel-examen":["a-quantif","a-bornes","a-limite","a-calcul","a-monotone","a-adjacentes","a2-continuite","a2-tvi","a2-bijection","a2-etude"]},
 aut:{rappel:["au-mots","au-lire","au-construire","au-det","au-quotients"]},
 algo:{rappel2:["a2-invariant","a2-recursif","a2-compter","a2-notations","a2-boucles","a-amphi-preuve","a-amphi-complexite"],rappel3:["a3-dicho","a3-valeurs","a3-fusion","a3-tris"]},
 geo:{rappel2:["g2-transfo","g2-pythagore","g2-trigo","g2-aire-alkashi","g2-rotation-scalaire","g2-cercle","g2-angle-centre","g2-cx-zero","g2-complexes","g2-cx-demos"],"rappel-ch3":["g2-demos-34"],"rappel-ch12":["g-rediger","g2-bases"]},
 pf:{"rappel-examen":["p2-somme","p2-rectype","p2-exc","p2-terminal"]},
 lin:{"rappel-ch4":["l-demos-34"],rappel2:["l2-demos-5","l-matrices","l2-inverse","l2-gauss-inv","l2-relation","l2-base"],"rappel-examen":["l2-libre","l2-applin","l2-ker-im","l2-composee","l3-demos-6","l2-inter","l2-projection","l3-poly","l3-poly-racines"]},
 calc:{rappel2:["c-ed0","c-ed1","c2-vc","c2-ed2","c2-ed2-sm","c2-cx-alg","c2-cx-exp","c2-cx-euler","c2-cx-eq","c2-cx-racn"],"rappel-final":["c-primitives","c-ipp","c-integrales"]}
};
})();
