/* La feuille d'1 h de l'examen d'Algèbre (4/01). Choix des parties : ce qui est tombé en janvier 2024 et 2026, plus le chapitre 7
   et les projections du TD 5. Exercices jumeaux, autres nombres que les sujets, les parcours et les examens blancs. */
(function(){
const {pose,toi,mat,ligne}=window.F1H;
pose("lin",{ep:"ct",t:"L'examen d'Algèbre en 1 h",fin:"Bon examen.",
carte:"l'inverse sans pivot, la projection et la distance, les familles libres, puis le noyau et l'image, au cas où. Tout est expliqué, avec quatre exercices.",
lead:`<p><b>Lundi 4 janvier, 13 h, 2 heures</b>, sans document ni calculatrice. Prends des feuilles et un stylo. Dans chaque partie : les mots, un exemple, puis un exercice à écrire avant d'ouvrir le corrigé.</p>`,
apres:`<a href="#/express/lin/ct">Le parcours en 1 h 30</a> reprend tout avec d'autres nombres. Pas dans cette feuille : l'inverse d'une matrice $3 × 3$ par la <a href="#/lin/c/lin-gauss-inv">double matrice</a>, et <a href="#/lecon/lin/l3-ortho">l'angle et la distance à une droite</a>.`,
parties:[
{t:"Trouver un inverse sans pivot",min:12,info:"Janvier 2024 (ex. 4 et 5), janvier 2026 (ex. 4), et le CC2 de décembre.",h:`
<p>$I$ est la matrice identité : $AI = IA = A$. Une matrice carrée $A$ est <b>inversible</b> s'il existe $B$ avec $AB = I$. Alors $B = A^{−1}$, et on a aussi $BA = I$.</p>
<p><b>Premier type : une relation.</b> On sait que $A² = 3A − 2I$. Le but est d'écrire $A × (…) = I$.</p>
<ol><li>On met les $A$ d'un côté : $3A − A² = 2I$.</li><li>On factorise par $A$ : $A(3I − A) = 2I$. On écrit $3I$, car « $3 − A$ » n'a pas de sens.</li><li>On divise par le nombre $2$ : $A × ½(3I − A) = I$. Donc <b>$A^{−1} = ½(3I − A)$</b>.</li></ol>
<p>Si la relation n'est pas donnée, calcule $A²$ et compare avec $A$ : les cases hors de la diagonale donnent le nombre devant $A$, une case de la diagonale donne celui devant $I$.</p>
<p><b>Deuxième type : $AB = A + B$.</b></p>
<ol><li>On développe sans changer l'ordre : $(A − I)(B − I)$ $= AB − A − B + I$. Comme $AB = A + B$, il reste $I$.</li><li>Donc $A − I$ et $B − I$ sont inverses l'une de l'autre.</li><li>Le produit dans l'autre sens vaut aussi $I$ : $(B − I)(A − I) = BA − B − A + I = I$. Donc $BA = A + B$, et <b>$BA = AB$</b>.</li></ol>
${toi(5,`<p>1) $A² + 2A = 5I$. Montrer que $A$ est inversible et donner $A^{−1}$.</p><p>2) $AB = 2A + 2B$. Calculer $(A − 2I)(B − 2I)$. En déduire que $A − 2I$ est inversible, puis que $AB = BA$.</p>`,
`<ol><li>$A(A + 2I) = 5I$, donc $A × (1/5)(A + 2I) = I$. $A$ est inversible et <b>$A^{−1} = (1/5)(A + 2I)$</b>.</li>
<li>$(A − 2I)(B − 2I) = AB − 2A − 2B + 4I$ <b>$= 4I$</b>.<br>Donc $(A − 2I) × ¼(B − 2I) = I$ : $A − 2I$ est inversible, d'inverse $¼(B − 2I)$.<br>Dans l'autre sens : $(B − 2I)(A − 2I) = 4I$, soit $BA − 2B − 2A + 4I = 4I$. Donc $BA = 2A + 2B$ <b>$= AB$</b>.</li></ol>
<p><b>Piège</b> : écrire $AB$ à la place de $BA$ en développant. C'est justement ce qu'on veut montrer.</p>`)}`},

{t:"Projeter sur un plan, mesurer une distance",min:16,info:"Janvier 2026 (ex. 7), feuille de TD 5 et chapitre 7 du poly.",h:`
<p><b>Produit scalaire</b> : $x · y = x_{1}y_{1} + x_{2}y_{2} + x_{3}y_{3}$. S'il vaut $0$, les vecteurs sont orthogonaux. <b>Norme</b> : $‖x‖ = √(x · x)$.</p>
<p>Le plan $P : ax + by + cz = 0$ a pour <b>vecteur normal</b> $n = (a, b, c)$ : il est orthogonal à tout le plan.</p>
<p><b>L'idée.</b> Pour aller de $v$ jusqu'au plan en suivant une direction $u$, on enlève le bon nombre de fois $u$ : $v − λu$. On trouve $λ$ en écrivant que $v − λu$ vérifie l'équation de $P$.</p>
<ul><li><b>Projection</b> sur $P$ parallèlement à $Vect(u)$ : $p(v) = v − λu$, on s'arrête au plan.</li><li><b>Symétrie</b> : $s(v) = v − 2λu$, on traverse. Donc $Mat(s) = 2Mat(p) − I$.</li><li><b>Orthogonale</b> : on suit $u = n$.</li></ul>
<p><b>Exemple.</b> $P : x + 2y + z = 0$ et $u = (1, 1, −2)$.</p>
<ol><li>$v − λu = (x − λ, y − λ, z + 2λ)$. Dans $P$ : $(x − λ) + 2(y − λ) + (z + 2λ) = 0$, donc $λ = x + 2y + z$.</li>
<li>$p(v) = v − λu$ $= (−2y − z, −x − y − z, 2x + 4y + 3z)$.<br>La ligne 1 de $Mat(p)$ est la première coordonnée de $p(v)$, et ainsi de suite.${ligne("$Mat(p) =$",[[0,-2,-1],[-1,-1,-1],[2,4,3]])}${ligne("$Mat(s) =$",[[-1,-4,-2],[-2,-3,-2],[4,8,5]])}</li>
<li><b>Distance</b> de $M = (2, 1, 2)$ à $P$ : on suit $n = (1, 2, 1)$. $M − λn = (2 − λ, 1 − 2λ, 2 − λ)$ est dans $P$ si $6 − 6λ = 0$, donc $λ = 1$. Le projeté orthogonal est $H = (1, −1, 1)$, et $d(M, P) = ‖M − H‖ = ‖n‖ = √6$.</li></ol>
<p>Le plan est donné par $P = Vect(a, b)$ ? Son vecteur normal est le <b>produit vectoriel</b> $a ∧ b =$ $(a_{2}b_{3} − a_{3}b_{2},$ $a_{3}b_{1} − a_{1}b_{3},$ $a_{1}b_{2} − a_{2}b_{1})$.</p>
${toi(6,`<p>$P : x − 2y − z = 0$ et $u = (2, 1, −1)$.</p><p>1) Trouver $λ$ tel que $v − λu ∈ P$, pour $v = (x, y, z)$. 2) Donner la matrice de la projection $p$ sur $P$ parallèlement à $Vect(u)$, puis celle de la symétrie $s$. 3) Donner le projeté orthogonal $H$ de $M = (3, −4, −1)$ sur $P$, puis $d(M, P)$.</p>`,
`<ol><li>$(x − 2λ) − 2(y − λ) − (z + λ) = 0$ donne <b>$λ = x − 2y − z$</b>.</li>
<li>$p(v) = (x − 2λ, y − λ, z + λ)$ $= (−x + 4y + 2z, −x + 3y + z, x − 2y)$.${ligne("$Mat(p) =$",[[-1,4,2],[-1,3,1],[1,-2,0]])}${ligne("$Mat(s) = 2Mat(p) − I =$",[[-3,8,4],[-2,5,2],[2,-4,-1]])}</li>
<li>Ici on suit $n = (1, −2, −1)$ : $M − λn = (3 − λ, −4 + 2λ, −1 + λ)$. Dans $P$ : $12 − 6λ = 0$, donc $λ = 2$ et <b>$H = (1, 0, 1)$</b>. $d(M, P) = ‖2n‖$ <b>$= 2√6$</b>.</li></ol>
<p>Contrôle : $p(u) = (0, 0, 0)$ et $1 − 0 − 1 = 0$.</p><p><b>Piège</b> : pour une distance, on suit toujours $n$, jamais $u$.</p>`)}`},

{t:"Libre ou liée",min:2,info:"Janvier 2026, exercice 5. À lire une fois.",h:`
<p>$(v_{1}, …, v_{k})$ est <b>liée</b> si une combinaison $λ_{1}v_{1} + … + λ_{k}v_{k} = 0$ existe avec des $λ_{i}$ <b>pas tous nuls</b>. Sinon, elle est <b>libre</b>. En calcul : vecteurs en colonnes, pivot ; une colonne sans pivot, et la famille est liée.</p>
<div class="preuve"><p><b>Si $(v_{1}, …, v_{k})$ est libre et $(v_{1}, …, v_{k}, v)$ liée, alors $v ∈ Vect(v_{1}, …, v_{k})$.</b> On a $λ_{1}v_{1} + … + λ_{k}v_{k} + αv = 0$, avec des coefficients pas tous nuls. Si $α = 0$, les $v_{i}$ seraient liés : impossible. Donc $α ≠ 0$, on divise par $α$, et $v$ est une combinaison des $v_{i}$.</p></div>`},

{t:"Les démonstrations sur Ker(f)",min:12,info:"Au cas où : pas vu en cours magistral, pas dans le poly, seulement au TD 5 (ex. 10 et 11) et en janvier 2024 et 2026.",h:`
<p><b>Linéaire</b> : $f : ℝ^{n} → ℝ^{p}$ garde les sommes et les multiples. $f(X + X′) = f(X) + f(X′)$ et $f(λX) = λf(X)$. Avec $λ = 0$, on trouve $f(0) = 0$.</p>
<p><b>Le noyau</b> $Ker(f)$ : tous les vecteurs de départ que $f$ envoie sur $0$.</p>
<p><b>Injective</b> : deux vecteurs différents ont toujours deux images différentes. On le prouve ainsi : si $f(X) = f(X′)$, alors $X = X′$.</p>
<div class="preuve"><p><b>1. $Ker(f)$ est un sous-espace vectoriel de $ℝ^{n}$.</b> Il y a trois conditions à vérifier.</p><ol>
<li>$f(0) = 0$, donc $0 ∈ Ker(f)$.</li>
<li>Si $X, X′ ∈ Ker(f)$ : $f(X + X′) = f(X) + f(X′)$ $= 0 + 0 = 0$, donc $X + X′ ∈ Ker(f)$.</li>
<li>Si $X ∈ Ker(f)$ et $λ ∈ ℝ$ : $f(λX) = λf(X)$ $= λ × 0 = 0$, donc $λX ∈ Ker(f)$.</li></ol></div>
<div class="preuve"><p><b>2. Si $Ker(f) = \{0\}$, alors $f$ est injective.</b> Soient $X, X′$ avec $f(X) = f(X′)$. Alors $f(X − X′) = f(X) − f(X′) = 0$. Donc $X − X′$ est dans $Ker(f)$, qui ne contient que $0$. Donc $X = X′$.</p></div>
<p><b>L'idée</b> : on part de ce que veut dire « être dans le noyau », puis on se sert de « linéaire ». Rien d'autre.</p>
${toi(5,`<p>Cache la page. $f : ℝ^{n} → ℝ^{p}$ est linéaire. 1) Montrer que $Ker(f)$ est un sous-espace vectoriel de $ℝ^{n}$. 2) On suppose $Ker(f) = \{0\}$. Montrer que $f$ est injective.</p>`,
`<p>Compare ligne à ligne avec les deux démonstrations. Tu dois avoir :</p><ul><li>les trois conditions, chacune finie par « donc … $∈ Ker(f)$ » ;</li><li>« Soient $X, X′$ tels que $f(X) = f(X′)$ » au début de la question 2 ;</li><li>« $X − X′ ∈ Ker(f)$, donc $X − X′ = 0$ » à la fin.</li></ul><p><b>Piège</b> : partir de $f(X) = 0$ dans la question 2. C'est l'hypothèse, pas ce qu'on veut montrer.</p>`)}`},

{t:"Noyau et image, avec un seul pivot",min:18,info:"Au cas où : pas vu en cours magistral, pas dans le poly, seulement au TD 5 (ex. 10 et 11) et en janvier 2024 et 2026.",h:`
<p><b>L'image</b> $Im(f)$ : tous les vecteurs d'arrivée que $f$ atteint. <b>Surjective</b> : $f$ les atteint tous.</p>
<p><b>La matrice</b> $A = Mat(f)$ : sa ligne 1 donne la première coordonnée de $f(x, y, z)$, et ainsi de suite.</p>
<p><b>L'idée.</b> Pour le noyau, on résout $AX = 0$. Pour l'image, on cherche quand $AX = (a, b, c)$ a une solution. C'est le même pivot : on le fait une seule fois, avec $a, b, c$ à droite.</p>
${ligne("<b>Exemple.</b> $A =$",[[1,1,2],[2,1,3],[1,-1,0]])}
<ol><li>$f(x, y, z) =$ $(x + y + 2z, 2x + y + 3z, x − y)$.</li>
<li>$L_{2} ← L_{2} − 2L_{1}$ et $L_{3} ← L_{3} − L_{1}$ :${ligne("",[[1,1,2,"a"],[0,-1,-1,"b − 2a"],[0,-2,-2,"c − a"]],3)}</li>
<li>$L_{3} ← L_{3} − 2L_{2}$. À droite : $c − a − 2(b − 2a)$ $= 3a − 2b + c$.${ligne("",[[1,1,2,"a"],[0,-1,-1,"b − 2a"],[0,0,0,"3a − 2b + c"]],3)}</li>
<li><b>Noyau</b> ($a = b = c = 0$) : $−y − z = 0$ donne $y = −z$, puis $x = −y − 2z = −z$. Donc $(x, y, z) = z(−1, −1, 1)$ et <b>$Ker(f) = Vect((−1, −1, 1))$</b>.</li>
<li><b>Image</b> : la dernière ligne dit $0 = 3a − 2b + c$. Donc <b>$Im(f) = \{(a, b, c) | 3a − 2b + c = 0\}$</b>.</li>
<li>Le noyau contient autre chose que $0$ : $f$ n'est <b>pas injective</b>. $(1, 0, 0)$ ne vérifie pas l'équation : $f$ n'est <b>pas surjective</b>.</li></ol>
<p><b>Contrôle en 20 secondes</b> : $f(−1, −1, 1) = (0, 0, 0)$, et la colonne $(1, 2, 1)$ vérifie $3 − 4 + 1 = 0$.</p>
<p>On te demande $Im(f)$ comme un $Vect$ ? C'est le $Vect$ des colonnes de $A$, sans celles qui se déduisent des autres. Ici $C_{3} = C_{1} + C_{2}$, donc $Im(f) = Vect(C_{1}, C_{2})$.</p>
${toi(7,`${ligne("$f : ℝ^{3} → ℝ^{3}$ est linéaire, de matrice",[[1,-2,1],[2,-3,3],[1,1,4]])}<p>1) Expliciter $f(x, y, z)$. 2) Déterminer $Ker(f)$. 3) Déterminer $Im(f)$ par une équation. 4) $f$ est-elle injective ? surjective ?</p>`,
`<ol><li>$f(x, y, z) =$ $(x − 2y + z, 2x − 3y + 3z, x + y + 4z)$.</li>
<li>$L_{2} ← L_{2} − 2L_{1}$ et $L_{3} ← L_{3} − L_{1}$ :${ligne("",[[1,-2,1,"a"],[0,1,1,"b − 2a"],[0,3,3,"c − a"]],3)}$L_{3} ← L_{3} − 3L_{2}$ : la dernière ligne devient $(0 0 0 | 5a − 3b + c)$.<br>Avec $a = b = c = 0$ : $y = −z$, puis $x = 2y − z = −3z$. <b>$Ker(f) = Vect((−3, −1, 1))$</b>.</li>
<li><b>$Im(f) = \{(a, b, c) | 5a − 3b + c = 0\}$</b>.</li>
<li>Pas injective : $Ker(f) ≠ \{0\}$. Pas surjective : $(1, 0, 0) ∉ Im(f)$, car $5 ≠ 0$.</li></ol>
<p>Contrôle : $f(−3, −1, 1) = (−3 + 2 + 1, −6 + 3 + 3, −3 − 1 + 4)$ $= (0, 0, 0)$. Colonne 1 : $5 − 6 + 1 = 0$.</p>`)}
<p><b>Avant de rendre</b> : chaque opération est écrite à côté de sa ligne, chaque résultat est contrôlé, chaque question finit par une phrase.</p>`}]});
})();
