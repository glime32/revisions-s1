/* La feuille d'1 h de l'examen d'Algèbre (4/01). Les quatre parties : ce qui est dans le poly de cette année et qui est tombé en janvier 2024 ou 2026,
   plus le chapitre 7. Refaite le 30/12 : il sait le pivot, les systèmes et la double matrice, chaque partie part de là. Le noyau et l'image
   sont hors de l'heure, repliés en bas (hors). Exercices jumeaux, autres nombres que les sujets, les parcours et les examens blancs. */
(function(){
const {pose,toi,mat,ligne}=window.F1H;
/* le plan vu de côté, comme sur le corrigé du prof : la distance suit n, la projection suit u, la symétrie continue d'autant */
const FL=(x0,y0,x1,y1)=>{const a=Math.atan2(y1-y0,x1-x0),p=d=>(x1-9*Math.cos(a+d)).toFixed(1)+" "+(y1-9*Math.sin(a+d)).toFixed(1);return `<path d="M${x0} ${y0}L${x1} ${y1}M${p(.45)}L${x1} ${y1}L${p(-.45)}"/>`;};
const PLAN='<path d="M20 130L85 75H305L240 130z" stroke="var(--graphite)" fill="color-mix(in srgb,var(--c) 12%,transparent)"/>',PT=(x,y,t,dx,dy)=>`<circle cx="${x}" cy="${y}" r="4"/><text x="${x+dx}" y="${y+dy}">${t}</text>`;
const FIG_D=`<svg class="lsvg" viewBox="0 0 320 145" role="img" aria-label="Le point M au-dessus du plan P, son projeté orthogonal H dans le plan, et le vecteur normal n"><g fill="none" stroke-width="2">${PLAN}<path d="M150 22V102" stroke="var(--c)" stroke-dasharray="5 4"/><path d="M150 92h10v10" stroke="var(--graphite)"/><g stroke="var(--c)">${FL(230,102,230,60)}</g></g><g fill="var(--encre)" font-size="15">${PT(150,22,"M",10,5)}${PT(150,102,"H",-20,5)}<text x="240" y="72" fill="var(--c)">n</text><text x="42" y="126">P</text></g></svg>`;
const FIG_P=`<svg class="lsvg" viewBox="0 0 320 200" role="img" aria-label="On part de v, on suit la direction de u : p(v) est dans le plan P, s(v) est de l'autre côté, à la même distance"><g fill="none" stroke-width="2">${PLAN}<path d="M190 26L150 102" stroke="var(--c)"/><path d="M150 102L110 178" stroke="var(--c)" stroke-dasharray="5 4"/><g stroke="var(--c)">${FL(235,104,256,64)}</g></g><g fill="var(--encre)" font-size="15">${PT(190,26,"v",10,5)}${PT(150,102,"p(v)",10,5)}${PT(110,178,"s(v)",10,5)}<text x="262" y="74" fill="var(--c)">u</text><text x="42" y="126">P</text></g></svg>`;
window.FIG_LIN={d:FIG_D,p:FIG_P};
pose("lin",{ep:"ct",t:"L'examen d'Algèbre en 1 h",fin:"Bon examen.",
carte:"l'inverse sans pivot, la projection et la distance, les applications linéaires, puis libre ou liée et Vect. Tout est expliqué, avec quatre exercices.",
lead:`<p><b>Lundi 4 janvier, 13 h, 2 heures</b>, sans document ni calculatrice. Prends des feuilles et un stylo. Dans chaque partie : l'idée, un exemple, puis un exercice à écrire avant d'ouvrir le corrigé.</p>`,
apres:`<a href="#/express/lin/ct">Le parcours</a> reprend tout, avec un vrai exercice de janvier fait en entier à chaque fois. Pas dans cette feuille : l'inverse d'une matrice $3 × 3$ par la <a href="#/lin/c/lin-gauss-inv">double matrice</a>, que tu sais faire, et <a href="#/lecon/lin/l3-ortho">l'angle et la distance à une droite</a>.`,
parties:[
{t:"Trouver un inverse sans pivot",min:15,info:"Janvier 2024 (ex. 4 et 5), janvier 2026 (ex. 4), et le CC2 de décembre (ex. 4 et 6).",h:`
<p>$I$ est la matrice identité : $AI = IA = A$. Si $AB = I$ avec deux matrices carrées, alors $B = A⁻¹$, et $BA = I$ aussi. Le but est toujours le même : fabriquer un produit qui vaut $I$.</p>
${ligne("<b>Taille $2 × 2$ : la formule.</b> Pour $A =$",[["a","b"],["c","d"]])}
${ligne("si $ad − bc ≠ 0$ : $A⁻¹ = 1/(ad − bc) ×$",[["d","−<i>b</i>"],["−<i>c</i>","a"]])}
${ligne("<b>Exemple.</b> $4 × 3 − 2 × 5 = 2$ pour $A =$",[[4,2],[5,3]])}
${ligne("Donc $A⁻¹ = ½ ×$",[[3,-2],[-5,4]])}<p>Contrôle : $A$ fois cette matrice donne $2I$, et $½ × 2I = I$.</p>
<p><b>Premier type : une relation.</b> On sait que $A² = 3A − 2I$.</p>
<ol><li>Les $A$ d'un côté, $I$ de l'autre.$$3A − A² = 2I$$</li><li>On met $A$ devant une parenthèse. On écrit $3I$, car « $3 − A$ » n'a pas de sens.$$A(3I − A) = 2I$$</li><li>On divise par le nombre 2.$$A × ½(3I − A) = I$$Donc <b>$A⁻¹ = ½(3I − A)$</b>.</li></ol>
<p>La relation n'est pas donnée ? Calcule $A²$ et cherche $A² = aA + bI$. Une case hors de la diagonale donne $a$, puis une case de la diagonale donne $b$.</p>
<p><b>Deuxième type : $AB = A + B$.</b></p>
<ol><li>On développe sans changer l'ordre, puis on remplace $AB$ par $A + B$.$$(A − I)(B − I) ;; = AB − A − B + I ;; = I$$</li><li>Donc $A − I$ et $B − I$ sont inverses l'une de l'autre.</li><li>Le produit dans l'autre sens vaut aussi $I$.$$BA − B − A + I = I ;; BA = A + B$$Donc <b>$BA = AB$</b>.</li></ol>
${toi(6.5,`<p>1) $A² + 2A = 5I$. Montrer que $A$ est inversible et donner $A⁻¹$.</p>${ligne("2) Calculer $A²$ et trouver une relation entre $A²$, $A$ et $I$. En déduire $A⁻¹$, pour",[[1,2],[3,0]])}<p>3) $AB = 2A + 2B$. Calculer $(A − 2I)(B − 2I)$. En déduire que $A − 2I$ est inversible, puis que $AB = BA$.</p>`,
`<ol><li>On met $A$ devant, puis on divise par 5.$$A(A + 2I) = 5I ;; A × (1/5)(A + 2I) = I$$$A$ est inversible et <b>$A⁻¹ = (1/5)(A + 2I)$</b>.</li>
<li>${ligne("$A² =$",[[7,2],[3,6]])}Hors de la diagonale, $2 = a × 2$ : $a = 1$. Sur la diagonale, $7 = 1 + b$ : $b = 6$.$$A² = A + 6I ;; A(A − I) = 6I$$Donc <b>$A⁻¹ = (1/6)(A − I)$</b>.</li>
<li>On développe, puis on remplace $AB$.$$(A − 2I)(B − 2I) ;; = AB − 2A − 2B + 4I ;; = 4I$$Donc $(A − 2I) × ¼(B − 2I) = I$ : $A − 2I$ est inversible, d'inverse $¼(B − 2I)$.<br>Dans l'autre sens :$$(B − 2I)(A − 2I) = 4I ;; BA − 2B − 2A + 4I = 4I ;; BA = 2A + 2B$$Donc <b>$BA = AB$</b>.</li></ol>
<p><b>Piège</b> : écrire $AB$ à la place de $BA$ en développant. C'est justement ce qu'on veut montrer.</p>`)}`},

{t:"Projeter sur un plan, mesurer une distance",min:16,info:"Janvier 2026 (ex. 7), feuille de TD 5 et chapitre 7 du poly.",h:`
<p><b>Produit scalaire</b> : $x · y = x_{1}y_{1} + x_{2}y_{2} + x_{3}y_{3}$. S'il vaut $0$, les vecteurs sont orthogonaux. <b>Norme</b> : $‖x‖ = √(x · x)$.</p>
<p>Le plan $P : ax + by + cz = 0$ a pour <b>vecteur normal</b> $n = (a, b, c)$ : il est orthogonal à tout le plan.</p>
${window.FIG_LIN.p}
<p><b>L'idée.</b> Pour aller de $v$ jusqu'au plan en suivant une direction $u$, on enlève le bon nombre de fois $u$ : $v − λu$. On trouve $λ$ en écrivant que $v − λu$ vérifie l'équation de $P$.</p>
<ul><li><b>Projection</b> sur $P$ parallèlement à $Vect(u)$ : $p(v) = v − λu$, on s'arrête au plan.</li><li><b>Symétrie</b> : $s(v) = v − 2λu$, on traverse. Donc $Mat(s) = 2Mat(p) − I$.</li><li><b>Orthogonale</b> : on suit $u = n$.</li></ul>
<p><b>Exemple.</b> $P : x + 2y + z = 0$ et $u = (1, 1, −2)$.</p>
<ol><li>$v − λu = (x − λ, y − λ, z + 2λ)$ est dans $P$.$$(x − λ) + 2(y − λ) + (z + 2λ) = 0$$Donc $λ = x + 2y + z$.</li>
<li>On remplace $λ$. La première coordonnée est $x − λ = −2y − z$ : c'est la ligne 1 de $Mat(p)$.${ligne("$Mat(p) =$",[[0,-2,-1],[-1,-1,-1],[2,4,3]])}${ligne("$Mat(s) =$",[[-1,-4,-2],[-2,-3,-2],[4,8,5]])}</li>
<li><b>Distance</b> de $M = (2, 1, 2)$ à $P$ : on suit $n = (1, 2, 1)$. $M − λn = (2 − λ, 1 − 2λ, 2 − λ)$ est dans $P$ si $6 − 6λ = 0$, donc $λ = 1$. Le projeté orthogonal est $H = (1, −1, 1)$.$$d(M, P) = |λ| × ‖n‖ = √6$$</li></ol>
<p>Le plan est donné par $P = Vect(a, b)$ ? Son vecteur normal est le <b>produit vectoriel</b> $a ∧ b$, de coordonnées :$$a_{2}b_{3} − a_{3}b_{2} ;; a_{3}b_{1} − a_{1}b_{3} ;; a_{1}b_{2} − a_{2}b_{1}$$</p>
${toi(6,`<p>$P : x − 2y − z = 0$ et $u = (2, 1, −1)$.</p><p>1) Trouver $λ$ tel que $v − λu ∈ P$, pour $v = (x, y, z)$. 2) Donner la matrice de la projection $p$ sur $P$ parallèlement à $Vect(u)$, puis celle de la symétrie $s$. 3) Donner le projeté orthogonal $H$ de $M = (3, −4, −1)$ sur $P$, puis $d(M, P)$.</p>`,
`<ol><li>On met $v − λu$ dans l'équation.$$(x − 2λ) − 2(y − λ) ;; − (z + λ) = 0$$Donc <b>$λ = x − 2y − z$</b>.</li>
<li>$p(v) = (x − 2λ, y − λ, z + λ)$, avec ce $λ$.${ligne("$Mat(p) =$",[[-1,4,2],[-1,3,1],[1,-2,0]])}${ligne("$Mat(s) = 2Mat(p) − I =$",[[-3,8,4],[-2,5,2],[2,-4,-1]])}</li>
<li>Ici on suit $n = (1, −2, −1)$ : $M − λn = (3 − λ, −4 + 2λ, −1 + λ)$. Dans $P$ : $12 − 6λ = 0$, donc $λ = 2$ et <b>$H = (1, 0, 1)$</b>. $d(M, P) = 2‖n‖$ <b>$= 2√6$</b>.</li></ol>
<p>Contrôle : $p(u) = (0, 0, 0)$ et $1 − 0 − 1 = 0$.</p><p><b>Piège</b> : pour une distance, on suit toujours $n$, jamais $u$.</p>`)}`},

{t:"Les applications linéaires",min:14,info:"Janvier 2026 (ex. 1), janvier 2024 (ex. 6), théorème 96 du poly.",h:`
<p><b>Une application linéaire</b>, c'est la partie de gauche d'un système : $f(X) = AX$. La ligne 1 de $A$ donne la première coordonnée de $f(x, y, z)$. La colonne 1 est $f(1, 0, 0)$.</p>
<p><b>Linéaire ou pas ?</b> Oui, si chaque coordonnée n'a que des nombres fois $x$, $y$ et $z$. $f(x, y) = (x + 1, y)$ ne l'est pas, car $f(0, 0) = (1, 0)$. $f(x, y) = (xy, x)$ non plus : $f(1, 1) = (1, 1)$, mais $f(2, 2) = (4, 2)$ au lieu de $(2, 2)$.</p>
<p><b>Bijective</b> : $AX = B$ a une seule solution pour chaque $B$. Autrement dit, $A$ est inversible. En janvier 2024, il fallait le montrer pour $f − Id$, où $Id(X) = X$ : sa matrice est $A − I$, on enlève 1 sur la diagonale, puis on résout.</p>
<p><b>La définition à réciter.</b> $f$ est linéaire si, pour tous $x, x′ ∈ ℝⁿ$ et tout $λ ∈ ℝ$ :$$f(x + x′) = f(x) + f(x′) ;; f(λx) = λf(x)$$</p>
<div class="preuve"><p><b>Si $f$ et $g$ sont linéaires, $g ∘ f$ l'est aussi.</b> Rappel : $g ∘ f(x) = g(f(x))$. On ouvre l'intérieur avec $f$, puis l'extérieur avec $g$.$$g ∘ f(x + x′) ;; = g(f(x) + f(x′)) ;; = g(f(x)) + g(f(x′)) ;; = g ∘ f(x) + g ∘ f(x′)$$Raisons : $f$ linéaire, puis $g$ linéaire. De même pour $λ$ :$$g ∘ f(λx) = g(λf(x)) ;; = λg(f(x))$$</p></div>
<p><b>Sa matrice.</b> Avec $A = Mat(f)$ et $B = Mat(g)$, $g ∘ f(X) = B(AX) = (BA)X$. Donc $Mat(g ∘ f) = Mat(g) Mat(f)$.</p>
${toi(6,`<p>1) $f : ℝ² → ℝ²$ est linéaire, avec $f(1, 1) = (2, 5)$ et $f(1, 0) = (3, 1)$. Écrire $Mat(f)$. 2) $f$ est-elle bijective ? 3) Cache la page : écris la définition de « linéaire », puis montre que $g ∘ f$ est linéaire quand $f$ et $g$ le sont.</p>`,
`<ol><li>$f(0, 1) = f(1, 1) − f(1, 0) = (−1, 4)$. Les colonnes sont $f(1, 0)$ et $f(0, 1)$ :${ligne("$Mat(f) =$",[[3,-1],[1,4]])}</li>
<li>$ad − bc = 3 × 4 − (−1) × 1 = 13 ≠ 0$ : la matrice est inversible, donc $f$ est <b>bijective</b>.</li>
<li>Compare ligne à ligne. Tu dois avoir les « pour tous » de la définition, les deux calculs (la somme et $λ$), et une raison à côté de chaque égalité.</li></ol>
<p><b>Piège</b> : dans $Mat(g) Mat(f)$, $Mat(g)$ est à gauche, alors que $f$ agit en premier.</p>`)}`},

{t:"Libre ou liée, et deux Vect égaux",min:15,info:"Janvier 2026 (ex. 5), janvier 2024 (ex. 3), et les CC2.",h:`
<p><b>Libre ou liée ?</b> On cherche $a$, $b$, $c$ tels que $au + bv + cw = 0$. C'est un système : les vecteurs en colonnes, puis le pivot.</p>
<ul><li>Un pivot dans chaque colonne : seulement $a = b = c = 0$. La famille est <b>libre</b>.</li><li>Une colonne sans pivot : il y a une autre solution. Elle est <b>liée</b>.</li></ul>
${ligne("<b>Exemple.</b> $u = (1, 1, 0)$, $v = (1, 2, 1)$, $w = (1, 3, 2)$ :",[[1,1,1],[1,2,3],[0,1,2]])}
<p>$L₂ − L₁$ donne $(0, 1, 2)$, la même que $L₃$ : pas de pivot en colonne 3. Avec $c = 1$ : $b = −2$, puis $a = 1$. La famille est liée, et $u − 2v + w = 0$.</p>
<div class="preuve"><p><b>Si $(v_{1}, …, v_{k})$ est libre et $(v_{1}, …, v_{k}, v)$ liée, alors $v ∈ Vect(v_{1}, …, v_{k})$.</b> « Liée » donne des nombres pas tous nuls avec $λ_{1}v_{1} + … + λ_{k}v_{k} + αv = 0$. Si $α = 0$, les $v_{i}$ seraient liés : impossible. Donc $α ≠ 0$, on divise par $α$, et $v$ est une combinaison des $v_{i}$.</p></div>
<p><b>Vect.</b> $Vect(u, v)$, ce sont tous les $au + bv$. Pour montrer $F = G$, il faut deux vérifications :</p>
<ol><li>les vecteurs qui engendrent $F$ sont dans $G$ ;</li><li>les vecteurs qui engendrent $G$ sont dans $F$.</li></ol>
<p>Si $G$ est donné par une équation, « être dans $G$ » se vérifie en remplaçant $x$, $y$, $z$.</p>
${toi(6,`<p>$u = (1, 0, 2)$, $v = (2, 1, 3)$ et $w = (0, 1, −1)$. 1) La famille $(u, v, w)$ est-elle libre ? Sinon, donner une relation. 2) $F = Vect(u, v)$ et $G = \{(x, y, z) | 2x − y − z = 0\}$. Montrer que $F = G$.</p>`,
`<ol><li>On met les vecteurs en colonnes.${ligne("",[[1,2,0],[0,1,1],[2,3,-1]])}$L₃ − 2L₁$ donne $(0, −1, −1)$, puis $L₃ + L₂$ donne $(0, 0, 0)$ : pas de pivot en colonne 3, elle est <b>liée</b>. Avec $c = 1$ : $b = −1$ et $a = 2$, donc <b>$2u − v + w = 0$</b>.</li>
<li>$F$ dans $G$ : pour $u$, $2 − 0 − 2 = 0$ ; pour $v$, $4 − 1 − 3 = 0$.<br>$G$ dans $F$ : l'équation donne $z = 2x − y$.$$(x, y, 2x − y) ;; = x(1, 0, 2) + y(0, 1, −1) ;; = xu + yw$$Et $w = v − 2u$ est dans $F$. Donc <b>$F = G$</b>.</li></ol>
<p><b>Piège</b> : s'arrêter après la première vérification. Elle dit seulement que $F$ est dans $G$.</p>`)}
<p><b>Avant de rendre</b> : chaque opération est écrite à côté de sa ligne, chaque résultat est contrôlé, chaque question finit par une phrase.</p>`},

{hors:true,t:"Les démonstrations sur Ker(f)",min:12,info:"Au cas où : pas vu en cours magistral, pas dans le poly, seulement au TD 5 (ex. 10 et 11) et en janvier 2024 et 2026.",h:`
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

{hors:true,t:"Noyau et image, avec un seul pivot",min:18,info:"Au cas où : pas vu en cours magistral, pas dans le poly, seulement au TD 5 (ex. 10 et 11) et en janvier 2024 et 2026.",h:`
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
<p>Contrôle : $f(−3, −1, 1) = (−3 + 2 + 1, −6 + 3 + 3, −3 − 1 + 4)$ $= (0, 0, 0)$. Colonne 1 : $5 − 6 + 1 = 0$.</p>`)}`}]});
})();
