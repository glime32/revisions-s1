/* L'évaluation d'Algèbre (examen du 4/01) : evaluation.js. n : la notion du parcours de l'examen (express-lin.js) ; av : la même notion aux CC ;
   q : une question du niveau de l'examen, puis une plus dure ; r : la réponse ; m : les minutes de calcul, en plus de la lecture ;
   s : d'où vient la question (cours, TD ou sujet du prof : sans source, elle sort) ; rap : le rappel en une phrase quand la notion est à revoir ;
   plusieurs valeurs dans r (« 1/3;3 ») : une case par valeur, nommée par n, ou par l découpé aux « ; » ; ens : l'ordre ne compte pas ;
   cas : les notions gardées « au cas où », jamais demandées (le noyau : son choix du 29/12, le poly n'en parle pas) ; feuille : les notions de chaque partie de f1h-lin.js. */
(window.EVAL=window.EVAL||{}).lin={ep:"ct",cas:["kerim"],feuille:[["relation","abab"],["proj","ortho"],["applin","cours"],["libre","vect"]],themes:[
{n:"ortho",c:"distance et projeté orthogonal",rap:"Pour une distance à un plan, on part de $M$ et on suit le vecteur normal $n$ : $H = M − λn$, avec $H$ dans le plan.",q:[
 {s:"Poly, section 7.3.2 : distance d'un point à un plan",q:"Le plan $P$ a pour équation $2x − y + 2z = 0$, et $M = (3, 0, 3)$. Calcule la distance $d(M, P)$.",r:"4",m:0.8,
  e:"$n = (2, −1, 2)$ et $‖n‖ = 3$. $H = M − λn$ est dans $P$ si $12 − 9λ = 0$, donc $λ = 4/3$ et $d(M, P) = 4/3 × 3 = 4$."},
 {s:"Poly, section 7.3.2 : distance d'un point à une droite",q:"Dans l'espace, $D = Vect((1, 2, 2))$ et $M = (3, 3, 0)$. Calcule la distance $d(M, D)$.",r:"3",m:1.1,
  e:"$H = t(1, 2, 2)$ et $HM · u = 9 − 9t = 0$, donc $t = 1$. $HM = (2, 1, −2)$, et sa norme est $√9 = 3$."}]},
{n:"cours",c:"démontrer « linéaire »",rap:"$f$ est linéaire si $f(x + x′) = f(x) + f(x′)$ et $f(λx) = λf(x)$ ; dans une démonstration, chaque égalité a sa raison.",q:[
 {s:"Poly, théorème 96, démonstration à savoir ; tombé en janvier 2026, ex. 1",q:"$f$ et $g$ sont linéaires. On montre que $g ∘ f$ l'est aussi. Quelle raison justifie cette ligne : $g(f(x) + f(x′)) = g(f(x)) + g(f(x′))$ ?",r:1,m:0.3,
  o:["$f$ est linéaire","$g$ est linéaire","c'est la définition de $g ∘ f$","$g$ est bijective"],
  e:"On sépare la somme $f(x) + f(x′)$ à l'intérieur de $g$ : c'est la linéarité de $g$. Celle de $f$ sert juste avant, pour écrire $f(x + x′) = f(x) + f(x′)$."},
 {s:"Poly, théorème 96, démonstration à savoir",q:"$f : ℝ² → ℝ³$ et $g : ℝ³ → ℝ²$ sont linéaires. La matrice de $g ∘ f$, et sa taille ?",r:0,m:0.4,
  o:["$Mat(g) Mat(f)$, de taille $2 × 2$","$Mat(f) Mat(g)$, de taille $3 × 3$","$Mat(g) Mat(f)$, de taille $3 × 3$","$Mat(f) Mat(g)$, de taille $2 × 2$"],
  e:"$g ∘ f$ va de $ℝ²$ dans $ℝ²$ : sa matrice est de taille $2 × 2$. On écrit $Mat(g)$ à gauche, car $f$ agit en premier sur le vecteur, à droite."}]},
{n:"proj",c:"projection et symétrie",rap:"On écrit $v − λu$, on trouve $λ$ avec l'équation du plan ; la projection s'arrête à $v − λu$, la symétrie va jusqu'à $v − 2λu$.",q:[
 {s:"TD 5, ex. 5 ; tombé en janvier 2026, ex. 7",q:"$P : x + y − z = 0$ et $u = (1, 1, 1)$. On projette $v = (3, 2, 1)$ sur $P$, parallèlement à $Vect(u)$. Donne $p(v)$.",r:"-1;-2;-3",n:["$x$","$y$","$z$"],l:"$p(v)$",m:0.9,
  e:"$v − λu = (3 − λ, 2 − λ, 1 − λ)$ est dans $P$ si $4 − λ = 0$. Donc $λ = 4$ et $p(v) = (−1, −2, −3)$."},
 {s:"TD 5, ex. 5 ; tombé en janvier 2026, ex. 7",q:"$P : x − y + 2z = 0$ et $u = (1, 1, 1)$. $p$ est la projection sur $P$ parallèlement à $Vect(u)$. Donne la première ligne de $Mat(p)$.",r:"1/2;1/2;-1",n:["colonne 1","colonne 2","colonne 3"],l:"Ligne 1",m:1.3,
  e:"$λ = (x − y + 2z)/2$. La première coordonnée de $p(v)$ est $x − λ = x/2 + y/2 − z$ : la ligne 1 est $(1/2, 1/2, −1)$."}]},
{n:"abab",c:"AB = A + B",rap:"On développe sans changer l'ordre, et si $MN = I$ avec des matrices carrées, alors $NM = I$ aussi.",q:[
 {s:"Tombé en janvier 2024, ex. 5, et en janvier 2026, ex. 4",q:"$A$ et $B$ sont carrées, avec $AB = 3A + B$. En développant, $(A − I)(B − 3I) = kI$. Combien vaut $k$ ?",r:"3",l:"$k$",m:0.7,
  e:"$(A − I)(B − 3I) = AB − 3A − B + 3I$. Comme $AB = 3A + B$, il reste $3I$ : $k = 3$."},
 {s:"Tombé en janvier 2024, ex. 5, et en janvier 2026, ex. 4",q:"$A$ et $B$ sont carrées, avec $AB = 3A + 3B$. Alors $(A − 3I)^{−1} = c(B − 3I)$. Combien vaut $c$ ?",r:"1/9",l:"$c$",m:0.8,
  e:"$(A − 3I)(B − 3I) = AB − 3A − 3B + 9I = 9I$. Donc $(A − 3I)$ a pour inverse $(1/9)(B − 3I)$."}]},
{n:"relation",c:"inverse par une relation",av:["cc2/relation"],rap:"On met les $A$ d'un côté, on factorise par $A$, on divise par le nombre devant $I$.",q:[
 {s:"Tombé en janvier 2024, ex. 4, et aux CC2 de 2022 et 2023",q:"$A² = 5A − 4I$. Donc $A$ est inversible et $A^{−1} = aA + bI$. Donne $a$ et $b$.",r:"-1/4;5/4",l:"$a$ ; $b$",m:0.8,
  e:"$5A − A² = 4I$, soit $A(5I − A) = 4I$. Donc $A^{−1} = (1/4)(5I − A)$ : $a = −1/4$ et $b = 5/4$."},
 {s:"La méthode de janvier 2024, ex. 4",q:"$A³ = 2A + 3I$. Donc $A$ est inversible et $A^{−1} = aA² + bI$. Donne $a$ et $b$.",r:"1/3;-2/3",l:"$a$ ; $b$",m:0.8,
  e:"$A³ − 2A = 3I$, soit $A(A² − 2I) = 3I$. Donc $A^{−1} = (1/3)(A² − 2I)$ : $a = 1/3$ et $b = −2/3$."}]},
{n:"libre",c:"libre ou liée",av:["cc2/libre"],rap:"Vecteurs en colonnes, pivot : une colonne sans pivot, et la famille est liée.",q:[
 {s:"Poly, section 5.7 ; CC2 de 2022 et 2023, ex. 6",q:"$u = (1, 0, 1)$, $v = (1, 2, 0)$ et $w = (0, 2, k)$. Pour quelle valeur de $k$ la famille $(u, v, w)$ est-elle liée ?",r:"-1",l:"$k$",m:0.9,
  e:"$w = au + bv$ : la première coordonnée donne $a = −b$, la deuxième $b = 1$. Donc $w = v − u = (0, 2, −1)$ et $k = −1$."}]},
{n:"applin",c:"une application et sa matrice",rap:"Les colonnes de la matrice sont les images des vecteurs de base ; $f(X) = AX$.",q:[
 {s:"TD 5, ex. 8 ; poly, définition 91",q:"$f : ℝ² → ℝ²$ est linéaire, avec $f(1, 1) = (3, 1)$ et $f(0, 1) = (1, −2)$. Calcule $f(2, 1)$.",r:"5;4",n:["$x$","$y$"],l:"$f(2, 1)$",m:0.8,
  e:"$f(1, 0) = f(1, 1) − f(0, 1) = (2, 3)$. Donc $f(2, 1) = 2f(1, 0) + f(0, 1) = (4, 6) + (1, −2) = (5, 4)$."}]},
{n:"vect",c:"deux Vect égaux",av:["cc2/fg"],rap:"Deux inclusions : les vecteurs qui engendrent l'un vérifient les équations de l'autre, et inversement.",q:[
 {s:"Poly, chapitre 4 ; CC2 de 2022 et 2023, ex. 1",q:"$F = Vect((1, 1, 2), (1, −1, 4))$ a pour équation $z = ax + by$. Donne $a$ et $b$.",r:"3;-1",l:"$a$ ; $b$",m:0.8,
  e:"Les deux vecteurs vérifient l'équation : $a + b = 2$ et $a − b = 4$, donc $a = 3$ et $b = −1$."}]},
{n:"inverse",c:"l'inverse par la double matrice",av:["cc2/inverse"],rap:"Le pivot sur $(A | I)$ jusqu'à avoir $I$ à gauche : à droite, on lit $A^{−1}$.",q:[
 {s:"Poly, section 5.6 ; CC2 de 2022 à 2024, ex. 2",q:"$A$ a pour lignes $(1, 0, 2)$, $(0, 1, 0)$ et $(1, 0, 3)$. Donne la première ligne de $A^{−1}$.",r:"3;0;-2",n:["colonne 1","colonne 2","colonne 3"],l:"Ligne 1",m:1.2,
  e:"$L₃ ← L₃ − L₁$ donne $(0, 0, 1 | −1, 0, 1)$, puis $L₁ ← L₁ − 2L₃$ donne $(1, 0, 0 | 3, 0, −2)$."}]}
]};
