/* L'évaluation d'Analyse (examen du 5/01) ; mêmes champs que eval-lin.js. x : la réponse est une expression (√3), pas une fraction. */
(window.EVAL=window.EVAL||{}).ana={ep:"ct",feuille:[["recurrente"],["adjacentes"],["etude","bijection","derpoint"],["taf"],["cours","tableau"]],themes:[
{n:"etude",c:"étude de fonction",av:["cc2/etude0"],rap:"Limites aux bornes, $f′$ factorisée et son signe, le tableau, puis l'intervalle d'arrivée lu dans le tableau.",q:[
 {s:"Tombé en janvier 2025 et 2026, ex. 3",q:"$f(x) = (2x − 1)e^{−x}$ sur $ℝ$. $f$ a un maximum, atteint en $x = a$. Donne $a$.",r:"3/2",l:"$a$",m:0.9,
  e:"$f′(x) = 2e^{−x} − (2x − 1)e^{−x} = (3 − 2x)e^{−x}$ : positif avant $3/2$, négatif après. $a = 3/2$."},
 {s:"Tombé en janvier 2025 et 2026, ex. 3",q:"$f(x) = (3x + 1)/(x + 2)$ est une bijection de $[0 ; +∞[$ sur $J = [p ; q[$. Donne $p$ et $q$.",r:"1/2;3",l:"$p$ ; $q$",m:0.9,
  e:"$f′(x) = 5/(x + 2)² &gt; 0$ : $f$ est croissante. $f(0) = 1/2$ est atteint, et $f(x) → 3$ en $+∞$ : $J = [1/2 ; 3[$."}]},
{n:"recurrente",c:"suite récurrente",av:["cc1/recurrente"],rap:"Encadrer par récurrence, chercher le sens, conclure « croissante et majorée », et seulement après écrire $ℓ = f(ℓ)$.",q:[
 {s:"Tombé en janvier 2025, ex. 1",q:"$u_{0} = 1$ et $u_{n+1} = √(5u_{n} + 6)$. On sait que la suite converge. Donne sa limite.",r:"6",l:"$ℓ$",m:0.8,
  e:"$ℓ = √(5ℓ + 6)$ donne $ℓ² − 5ℓ − 6 = 0$, soit $(ℓ − 6)(ℓ + 1) = 0$. Comme $ℓ ≥ 0$, $ℓ = 6$."},
 {s:"Tombé en janvier 2025, ex. 1, et au CC1 de 2024",q:"$u_{0} = 3/2$ et $u_{n+1} = u_{n}² − 3u_{n} + 4$. On a montré que $1 ≤ u_{n} ≤ 2$ pour tout $n$. La suite est :",r:0,m:1.2,
  o:["croissante, de limite $2$","croissante, de limite $1$","décroissante, de limite $1$","décroissante, de limite $2$"],
  e:"$u_{n+1} − u_{n} = u_{n}² − 4u_{n} + 4 = (u_{n} − 2)² ≥ 0$ : croissante, et majorée par $2$. La limite vérifie $(ℓ − 2)² = 0$ : $ℓ = 2$."}]},
{n:"adjacentes",c:"suites adjacentes",av:["cc1/adjacentes"],rap:"L'une croît, l'autre décroît, $u_{n} ≤ v_{n}$, et l'écart tend vers $0$ : elles ont la même limite.",q:[
 {s:"Cours, chapitre 2 ; tombé en janvier 2026, ex. 2",q:"$u_{n} = 5 − 2/n$ et $v_{n} = u_{n} + k/n$, avec $n ≥ 1$. Donne le plus petit entier $k$ pour lequel $(v_{n})$ est strictement décroissante.",r:"3",l:"$k$",m:0.8,
  e:"$v_{n} = 5 + (k − 2)/n$ : strictement décroissante quand $k − 2 &gt; 0$. Le plus petit entier est $3$."},
 {s:"Tombé en janvier 2026, ex. 2, et au CC1 de 2025, ex. 2",q:"$a_{0} = 0$, $b_{0} = 6$, $a_{n+1} = (2a_{n} + b_{n})/3$ et $b_{n+1} = (a_{n} + 2b_{n})/3$. Alors $b_{n} − a_{n} = 6q^{n}$. Donne $q$, puis la limite commune.",r:"1/3;3",l:"$q$ ; $ℓ$",f:"q ; ℓ",m:1.3,
  e:"$b_{n+1} − a_{n+1} = (b_{n} − a_{n})/3$ : $q = 1/3$. Et $a_{n+1} + b_{n+1} = a_{n} + b_{n} = 6$, donc $2ℓ = 6$ et $ℓ = 3$."}]},
{n:"derpoint",c:"dérivable en un point",rap:"D'abord la continuité au raccord, puis l'égalité des deux dérivées ; pour un point isolé, on revient au taux.",q:[
 {s:"TD 5, ex. 7",q:"$f(x) = x³$ si $x ≤ 1$, et $f(x) = ax + b$ si $x &gt; 1$. $f$ est dérivable en $1$. Donne $a$ et $b$.",r:"3;-2",l:"$a$ ; $b$",m:0.7,
  e:"Dérivées en $1$ : $3 = a$. Continuité : $1 = a + b$, donc $b = −2$."},
 {s:"TD 5, ex. 5 et 8 ; tombé en janvier 2026, ex. 3",q:"$f(x) = x|x| + 4x + 1$. Donne $f′(0)$.",r:"4",l:"$f′(0)$",m:0.6,
  e:"Le taux en $0$ est $(f(x) − f(0))/x = |x| + 4$, qui tend vers $4$."}]},
{n:"cours",c:"les énoncés du cours",av:["cc1/cours","cc2/demo"],rap:"Un théorème se cite avec toutes ses hypothèses, et une définition avec ses quantificateurs dans l'ordre.",q:[
 {s:"Cours, chapitre 6 ; tombé en janvier 2025, ex. 2",q:"Les hypothèses du théorème de Rolle sur $[a ; b]$ :",r:0,m:0.3,
  o:["$f$ continue sur $[a ; b]$, dérivable sur $]a ; b[$, $f(a) = f(b)$","$f$ continue sur $]a ; b[$, dérivable sur $[a ; b]$, $f(a) = f(b)$","$f$ continue sur $[a ; b]$, dérivable sur $]a ; b[$, $f′(a) = f′(b)$","$f$ continue sur $[a ; b]$, dérivable sur $]a ; b[$, $f(a) f(b) &lt; 0$"],
  e:"Continue sur l'intervalle fermé, dérivable à l'intérieur, et la même valeur aux deux bouts. $f(a) f(b) &lt; 0$, c'est pour le TVI."},
 {s:"Question de cours du CC1 de 2025 ; tombé en janvier 2026, ex. 1",q:"$m$ majore $A$. Quelle phrase dit que $m = sup(A)$ ?",r:0,m:0.5,
  o:["$∀ε &gt; 0, ∃a ∈ A, m − ε &lt; a$","$∃a ∈ A, ∀ε &gt; 0, m − ε &lt; a$","$∀ε &gt; 0, ∀a ∈ A, m − ε &lt; a$","$∃ε &gt; 0, ∃a ∈ A, m − ε &lt; a$"],
  e:"$a$ dépend de $ε$ : il vient après. La phrase « $∃a ∈ A, ∀ε &gt; 0$ » demande un seul $a$ pour tous les $ε$ : elle dit que $m$ est atteint, donc que c'est le maximum."}]},
{n:"taf",c:"accroissements finis",av:["cc2/rolle"],rap:"Il existe $c$ entre $a$ et $b$ avec $f(b) − f(a) = f′(c)(b − a)$ ; on ne calcule pas $c$, on encadre $f′(c)$.",q:[
 {s:"TD 5, ex. 11",q:"On applique les accroissements finis à $f(t) = √t$ sur $[25 ; 27]$. On en tire $√27 − 5 ≤ M$. Quel $M$ obtient-on en majorant $f′(c)$ ?",r:"1/5",l:"$M$",m:1,
  e:"$√27 − √25 = 2 × 1/(2√c) = 1/√c$ avec $c &gt; 25$, donc $√27 − 5 ≤ 1/5$."}]},
{n:"prolong",c:"prolonger, raccorder",av:["cc2/raccord2"],rap:"On prolonge par la limite, quand elle existe et qu'elle est finie.",q:[
 {s:"TD 4, ex. 9 ; TD 3, ex. 10",q:"$f(x) = (√(x + 9) − 3)/x$ pour $x ≠ 0$. On la prolonge par continuité en $0$. Quelle valeur pour $f(0)$ ?",r:"1/6",l:"$f(0)$",m:0.8,
  e:"Avec la quantité conjuguée, $f(x) = 1/(√(x + 9) + 3)$, qui tend vers $1/6$."}]},
{n:"calcul",c:"calculer une limite",av:["cc1/calcul","cc2/limites"],rap:"Forme indéterminée : on factorise, on prend la quantité conjuguée, ou on reconnaît un taux.",q:[
 {s:"TD 3, ex. 10, la quantité conjuguée",q:"Donne la limite de $√(n² + 6n) − n$ quand $n → +∞$.",r:"3",m:0.8,
  e:"$√(n² + 6n) − n = 6n/(√(n² + 6n) + n) = 6/(√(1 + 6/n) + 1) → 6/2 = 3$."}]},
{n:"tableau",c:"inf, min, max, sup",av:["cc1/tableau"],rap:"Le max est un majorant atteint ; le sup est le plus petit des majorants, atteint ou pas.",q:[
 {s:"Partie 2 des CC1 de 2024 et 2025 ; TD 1, ex. 8",q:"$A = \\{2 + (−1)^{n}/n, n ≥ 1\\}$. Donne $min(A)$ et $max(A)$.",r:"1;5/2",l:"min ; max",f:"min ; max",m:0.7,
  e:"Rangs impairs : $2 − 1/n$, le plus petit pour $n = 1$, soit $1$. Rangs pairs : $2 + 1/n$, le plus grand pour $n = 2$, soit $5/2$."}]},
{n:"bijection",c:"dérivée de la réciproque",av:["cc2/bijection"],rap:"$(f^{−1})′(y_{0}) = 1/f′(x_{0})$, avec $x_{0}$ tel que $f(x_{0}) = y_{0}$.",q:[
 {s:"TD 5, ex. 10 ; tombé en janvier 2025, ex. 3",q:"$f(x) = x³ + x$ est une bijection de $ℝ$ sur $ℝ$. $g$ est sa réciproque. Calcule $g′(10)$.",r:"1/13",l:"$g′(10)$",m:0.9,
  e:"$f(2) = 10$ et $f′(2) = 3 × 4 + 1 = 13$, donc $g′(10) = 1/13$."}]},
{n:"tvi",c:"le TVI",rap:"$f$ continue qui change de signe s'annule ; strictement monotone, elle ne s'annule qu'une fois.",q:[
 {s:"TD 4, ex. 10 et 11",q:"$x³ + 2x = 20$ a une seule solution. Elle est entre l'entier $n$ et $n + 1$. Donne $n$.",r:"2",l:"$n$",m:0.5,
  e:"$f(x) = x³ + 2x$ est continue et strictement croissante, $f(2) = 12$ et $f(3) = 33$ : la solution est entre $2$ et $3$."}]},
{n:"lim-suite",c:"limite avec ε",av:["cc1/lim-suite"],rap:"On majore $|u_{n} − ℓ|$ par quelque chose de simple, puis on choisit $N$.",q:[
 {s:"Tombé au CC1 de 2024, ex. 1 ; TD 2, ex. 6",q:"$u_{n} = (3n + 1)/(n + 2)$ tend vers $3$. On écrit $|u_{n} − 3| = k/(n + 2)$. Donne $k$.",r:"5",l:"$k$",m:0.5,
  e:"$u_{n} − 3 = (3n + 1 − 3n − 6)/(n + 2) = −5/(n + 2)$ : $k = 5$."}]}
]};
