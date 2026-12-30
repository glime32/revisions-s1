/* La feuille d'1 h de l'examen d'Analyse (5/01). Choix des parties : la forme des examens de janvier 2025 et 2026 (une suite, une démonstration,
   une étude de fonction). Exercices jumeaux, autres nombres que les sujets, le parcours et les examens blancs. */
(function(){
const {pose,toi}=window.F1H;
pose("ana",{ep:"ct",t:"L'examen d'Analyse en 1 h",fin:"Bon examen.",
carte:"les suites, l'étude de fonction jusqu'à la réciproque, Rolle, les accroissements finis et la borne sup. Tout est expliqué, avec cinq exercices.",
lead:`<p><b>Mardi 5 janvier, 13 h, 2 heures.</b> Prends des feuilles et un stylo, sans document. Dans chaque partie : les mots, un exemple, puis un exercice à écrire avant d'ouvrir le corrigé.</p>`,
apres:`<a href="#/express/ana/ct">Le parcours</a> reprend tout avec d'autres nombres. Pas dans cette feuille : <a href="#/ana/p/rappel-usuelles">arcsin, arccos et arctan</a>, et le <a href="#/lecon/ana/a2-tvi">TVI</a> tout seul.`,
parties:[
{t:"Une suite récurrente, du début à la limite",min:14,info:"Janvier 2025, exercice 1, 6 points. Toujours les mêmes quatre étapes.",h:`
<p><b>Récurrente</b> : chaque terme se calcule avec le précédent, $u_{n+1} = f(u_{n})$. <b>Elle converge</b> : ses termes s'approchent d'un nombre $ℓ$, sa limite.</p>
<p><b>Le théorème</b> : une suite croissante et majorée converge. Une suite décroissante et minorée aussi.</p>
<p><b>Exemple.</b> $u_{0} = 1$ et $u_{n+1} = √(3u_{n} + 4)$.</p>
<ol><li><b>Encadrer, par récurrence.</b> On montre que $0 ≤ u_{n} ≤ 4$ pour tout $n$. Départ : $u_{0} = 1$, c'est vrai. Passage : si $0 ≤ u_{n} ≤ 4$, alors $4 ≤ 3u_{n} + 4 ≤ 16$. La racine garde l'ordre, donc $2 ≤ u_{n+1} ≤ 4$. C'est encore vrai au rang $n + 1$, donc pour tout $n$.</li>
<li><b>Le sens.</b> Les termes sont positifs, on compare les carrés : $u_{n+1}² − u_{n}² = 3u_{n} + 4 − u_{n}²$ $= (4 − u_{n})(u_{n} + 1) ≥ 0$. Donc $u_{n+1} ≥ u_{n}$ : la suite est croissante.</li>
<li><b>Conclure.</b> Croissante et majorée par $4$ : elle converge vers un $ℓ$ de $[0 ; 4]$.</li>
<li><b>La limite.</b> $f$ est continue, donc $ℓ = √(3ℓ + 4)$. Au carré : $ℓ² − 3ℓ − 4 = 0$, soit $(ℓ − 4)(ℓ + 1) = 0$. Comme $ℓ ≥ 0$, <b>$ℓ = 4$</b>.</li></ol>
<p><b>D'où sort le 4 ?</b> Au brouillon, on résout $ℓ = f(ℓ)$ en premier. La solution donne la borne à prouver. Sur la copie, $ℓ = f(ℓ)$ vient seulement après « elle converge ».</p>
${toi(6,`<p>$u_{0} = 5$ et $u_{n+1} = √(2u_{n} + 3)$.</p><p>1) Montrer que $u_{n} ≥ 3$ pour tout $n$. 2) Montrer que la suite est décroissante. 3) Montrer qu'elle converge et donner sa limite.</p>`,
`<ol><li>Par récurrence. $u_{0} = 5 ≥ 3$. Si $u_{n} ≥ 3$, alors $2u_{n} + 3 ≥ 9$, donc $u_{n+1} ≥ √9 = 3$. Donc $u_{n} ≥ 3$ pour tout $n$.</li>
<li>Les termes sont positifs. $u_{n+1}² − u_{n}² = 2u_{n} + 3 − u_{n}²$ $= −(u_{n} − 3)(u_{n} + 1) ≤ 0$, car $u_{n} ≥ 3$. Donc $u_{n+1} ≤ u_{n}$ : décroissante.</li>
<li>Décroissante et minorée par $3$ : elle converge vers $ℓ ≥ 3$. La fonction $x ↦ √(2x + 3)$ est continue, donc $ℓ = √(2ℓ + 3)$, soit $(ℓ − 3)(ℓ + 1) = 0$. Comme $ℓ ≥ 3$, <b>$ℓ = 3$</b>.</li></ol>
<p><b>Piège</b> : oublier de dire que la suite converge avant d'écrire $ℓ = f(ℓ)$.</p>`)}`},

{t:"Deux suites adjacentes",min:10,info:"Janvier 2026, exercice 2, 8 points.",h:`
<p>$(u_{n})$ et $(v_{n})$ sont <b>adjacentes</b> quand quatre choses sont vraies : $(u_{n})$ est croissante, $(v_{n})$ est décroissante, $u_{n} ≤ v_{n}$ pour tout $n$, et $v_{n} − u_{n} → 0$. Alors elles convergent vers <b>la même limite</b>.</p>
<p><b>Exemple.</b> $u_{n} = 3 − 1/n$ et $v_{n} = 3 + 2/n$, avec $n ≥ 1$.</p>
<ul><li>$u_{n+1} − u_{n} = 1/n − 1/(n + 1) &gt; 0$ : croissante.</li><li>$v_{n+1} − v_{n} = 2/(n + 1) − 2/n &lt; 0$ : décroissante.</li><li>$v_{n} − u_{n} = 3/n$ : positif, et il tend vers $0$.</li></ul>
<p>Pour le sens d'une suite, on calcule « le suivant moins le terme », puis on regarde le signe.</p>
<p><b>Si les suites sont données par une relation</b>, calcule $v_{n+1} − u_{n+1}$ et fais apparaître $v_{n} − u_{n}$. Tu trouves $q(v_{n} − u_{n})$, où $q$ est un <b>nombre</b>, par exemple $1/3$. Donc $v_{n} − u_{n} = q^{n}(v_{0} − u_{0})$, qui tend vers $0$ quand $0 &lt; q &lt; 1$. Pour la limite, cherche ce qui ne bouge pas, souvent $u_{n} + v_{n}$.</p>
${toi(4,`<p>$a_{0} = 1$, $b_{0} = 4$, $a_{n+1} = (3a_{n} + b_{n})/4$ et $b_{n+1} = (a_{n} + 3b_{n})/4$.</p><p>1) Montrer que $b_{n} − a_{n} = 3/2^{n}$. 2) Montrer que les suites sont adjacentes. 3) Montrer que $a_{n} + b_{n}$ est constant, et en déduire la limite.</p>`,
`<ol><li>$b_{n+1} − a_{n+1} = (2b_{n} − 2a_{n})/4$ $= (b_{n} − a_{n})/2$. L'écart est divisé par $2$ à chaque fois et vaut $3$ au départ : $b_{n} − a_{n} = 3/2^{n}$.</li>
<li>$a_{n+1} − a_{n} = (b_{n} − a_{n})/4 &gt; 0$ : croissante. $b_{n+1} − b_{n} = −(b_{n} − a_{n})/4 &lt; 0$ : décroissante. $b_{n} − a_{n} = 3/2^{n}$ est positif et tend vers $0$. Elles sont adjacentes, donc elles ont la même limite $ℓ$.</li>
<li>$a_{n+1} + b_{n+1} = (4a_{n} + 4b_{n})/4 = a_{n} + b_{n}$. Donc $a_{n} + b_{n} = 5$ pour tout $n$. À la limite, $2ℓ = 5$ et <b>$ℓ = 5/2$</b>.</li></ol>`)}`},

{t:"Étudier une fonction, jusqu'à sa réciproque",min:18,info:"Exercice 3 des deux examens : 10 points en 2025, 7 points en 2026.",h:`
<p><b>Asymptote</b> : une droite dont la courbe s'approche. Limite infinie en $a$ : la droite $x = a$. Limite finie $ℓ$ en $+∞$ : la droite $y = ℓ$.</p>
<p><b>Bijection</b> de $I$ sur $J$ : chaque $y$ de $J$ est l'image d'un seul $x$ de $I$. <b>Le théorème</b> : $f$ continue et strictement monotone sur l'intervalle $I$ est une bijection de $I$ sur $J = f(I)$. La <b>réciproque</b> $f^{−1}$ fait le chemin inverse : elle rend $x$ quand on lui donne $y$.</p>
<p><b>Exemple.</b> $f(x) = (2x + 1)/(x + 1)$ sur $]−1 ; +∞[$.</p>
<ol><li><b>Limites.</b> En $−1^{+}$, le haut tend vers $−1$ et le bas vers $0^{+}$ : $f → −∞$, asymptote $x = −1$. En $+∞$, on factorise par $x$ : $f(x) = (2 + 1/x)/(1 + 1/x) → 2$, asymptote $y = 2$.</li>
<li><b>Dérivée.</b> $f′(x) = (2(x + 1) − (2x + 1))/(x + 1)²$ $= 1/(x + 1)² &gt; 0$ : $f$ est strictement croissante.</li>
<li><b>Bijection.</b> $f$ est continue et strictement croissante : c'est une bijection de $]−1 ; +∞[$ sur $J = ]−∞ ; 2[$. Les bornes de $J$ sont les deux limites.</li>
<li><b>Réciproque.</b> On résout $y = f(x)$ : $y(x + 1) = 2x + 1$, donc $x(y − 2) = 1 − y$ et <b>$f^{−1}(y) = (y − 1)/(2 − y)$</b>.</li>
<li><b>Sa dérivée en un point.</b> Si $f(x_{0}) = y_{0}$ et $f′(x_{0}) ≠ 0$, alors $(f^{−1})′(y_{0}) = 1/f′(x_{0})$. Ici $f(0) = 1$ et $f′(0) = 1$, donc $(f^{−1})′(1) = 1$.</li></ol>
<p><b>À savoir</b> : en $+∞$, l'exponentielle gagne sur les puissances, et les puissances sur $ln$. $xe^{−x} → 0$ et $ln(x)/x → 0$.</p>
<p><b>Un point à part</b> (un $|x|$, un raccord) : on revient au taux $(f(x) − f(x_{0}))/(x − x_{0})$. S'il a une limite finie, elle vaut $f′(x_{0})$. Pour $x|x|$ en $0$, le taux est $|x| → 0$ : dérivable. Pour $|x|$ en $0$, il vaut $1$ à droite et $−1$ à gauche : pas dérivable.</p>
${toi(8,`<p>$f(x) = (x + 1)e^{−x}$ sur $ℝ$.</p><p>1) Limites en $−∞$ et en $+∞$, asymptote. 2) $f′$, puis le tableau de variation. 3) Montrer que $f$ est une bijection de $[0 ; +∞[$ sur un intervalle $J$ à préciser. 4) Calculer $(f^{−1})′(2/e)$ pour cette bijection.</p>`,
`<ol><li>En $−∞$ : $x + 1 → −∞$ et $e^{−x} → +∞$, donc $f → −∞$. En $+∞$ : $f(x) = xe^{−x} + e^{−x} → 0$, asymptote $y = 0$.</li>
<li>$f′(x) = e^{−x} − (x + 1)e^{−x}$ $= −xe^{−x}$. Positif si $x &lt; 0$, négatif si $x &gt; 0$. $f$ croît de $−∞$ à $f(0) = 1$, puis décroît de $1$ à $0$.</li>
<li>Sur $[0 ; +∞[$, $f$ est continue et strictement décroissante : bijection sur <b>$J = ]0 ; 1]$</b>. $1$ est pris (en $0$), $0$ est seulement une limite.</li>
<li>$f(1) = 2e^{−1} = 2/e$ et $f′(1) = −e^{−1} ≠ 0$. Donc $(f^{−1})′(2/e) = 1/f′(1)$ <b>$= −e$</b>.</li></ol>
<p><b>Piège</b> : à la question 4, calculer $f′(2/e)$. On prend $f′$ au point $x_{0} = 1$.</p>`)}`},

{t:"Rolle et les accroissements finis",min:9,info:"Janvier 2025, exercice 2, 4 points. Hors du CC2, donc attendu ici.",h:`
<p><b>Les hypothèses</b>, les mêmes pour les deux : $f$ continue sur $[a ; b]$ et dérivable sur $]a ; b[$.</p>
<ul><li><b>Rolle</b> : si en plus $f(a) = f(b)$, il existe $c ∈ ]a ; b[$ tel que $f′(c) = 0$. Partie et arrivée à la même hauteur : la courbe est plate quelque part.</li>
<li><b>Accroissements finis</b> : il existe $c ∈ ]a ; b[$ tel que $f(b) − f(a) = f′(c)(b − a)$. Quelque part, la pente est égale à la pente moyenne.</li></ul>
<p>On ne connaît pas $c$. On sait seulement où il est, et ça suffit pour encadrer $f′(c)$.</p>
<p><b>Exemple.</b> Montrer que $ln(1 + x) ≤ x$ pour tout $x &gt; 0$. On prend $f(t) = ln(1 + t)$ sur $[0 ; x]$ : continue, dérivable, $f′(t) = 1/(1 + t)$. Il existe $c ∈ ]0 ; x[$ tel que $ln(1 + x) − 0 = x/(1 + c)$. Or $c &gt; 0$, donc $1/(1 + c) &lt; 1$, et $ln(1 + x) &lt; x$.</p>
<p><b>Signe et variations</b> : si $f′ &gt; 0$ sur un intervalle, $f$ y est strictement croissante.</p>
${toi(3.5,`<p>1) Énoncer le théorème de Rolle. 2) Montrer que $e^{x} &gt; 1 + x$ pour tout $x &gt; 0$.</p>`,
`<ol><li>$f$ continue sur $[a ; b]$, dérivable sur $]a ; b[$, avec $f(a) = f(b)$. Alors il existe $c ∈ ]a ; b[$ tel que $f′(c) = 0$.</li>
<li>Soit $x &gt; 0$. $f(t) = e^{t}$ est continue sur $[0 ; x]$ et dérivable sur $]0 ; x[$, avec $f′(t) = e^{t}$. Il existe $c ∈ ]0 ; x[$ tel que $e^{x} − 1 = e^{c}x$. Comme $c &gt; 0$, $e^{c} &gt; 1$, donc $e^{x} − 1 &gt; x$.</li></ol>
<p><b>Piège</b> : un théorème cité sans ses hypothèses ne vaut presque rien.</p>`)}`},

{t:"La borne sup avec ε",min:9,info:"Janvier 2026, exercice 1, 5 points.",h:`
<p>$m$ <b>majore</b> $A$ : aucun élément de $A$ ne dépasse $m$. <b>$sup(A)$</b> est le plus petit des majorants. S'il est dans $A$, c'est aussi le <b>maximum</b>. Pour $inf$ et minimum, c'est pareil, par en dessous.</p>
<p><b>La rédaction</b> : $m = sup(A)$ si $m$ majore $A$, et si pour tout $ε &gt; 0$, il existe $a ∈ A$ tel que $m − ε &lt; a$. Autrement dit, on trouve des éléments de $A$ aussi près de $m$ qu'on veut.</p>
<p><b>Exemple.</b> $A = \{2 − 3/n, n ∈ ℕ^{*}\}$. $2$ majore $A$. Soit $ε &gt; 0$ : on veut $2 − 3/n &gt; 2 − ε$, c'est-à-dire $n &gt; 3/ε$. L'entier $n = E(3/ε) + 1$ convient ($E$ est la partie entière). Donc $sup(A) = 2$, jamais atteint : pas de maximum. Le minimum est $−1$, pour $n = 1$.</p>
<p><b>La démonstration de 2026.</b> Si $a ≤ b$ pour tous $a ∈ A$ et $b ∈ B$, alors $sup(A) ≤ inf(B)$. Chaque $b$ majore $A$, donc $sup(A) ≤ b$. Ainsi $sup(A)$ minore $B$, donc $sup(A) ≤ inf(B)$.</p>
${toi(3,`<p>$B = \{1 + 2/n, n ∈ ℕ^{*}\}$. Montrer que $inf(B) = 1$. $B$ a-t-il un minimum ? un maximum ?</p>`,
`<p>$1$ minore $B$, car $2/n &gt; 0$. Soit $ε &gt; 0$ : $n = E(2/ε) + 1$ vérifie $n &gt; 2/ε$, donc $1 + 2/n &lt; 1 + ε$. Donc <b>$inf(B) = 1$</b>.</p><p>$1$ n'est jamais atteint : pas de minimum. $1 + 2/n$ est le plus grand pour $n = 1$ : le maximum est <b>$3$</b>.</p>`)}`}]});
})();
