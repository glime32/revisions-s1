/* La feuille d'1 h du CC final de Calculus (8/01). Choix des parties : les quatre exercices du CC3 de janvier 2026, plus l'ordre 2 du CC2.
   Exercices jumeaux, autres nombres que le sujet et le parcours. */
(function(){
const {pose,toi}=window.F1H;
pose("calc",{ep:"ccf",t:"Le CC final de Calculus en 1 h",fin:"Bon CC.",
carte:"l'étude de fonction, les intégrales, les équations d'ordre 1 et 2, les complexes. Tout est expliqué, avec cinq exercices.",
lead:`<p><b>Vendredi 8 janvier, 9 h, 2 heures</b>, sans document ni calculatrice. Prends des feuilles et un stylo. Dans chaque partie : les mots, un exemple, puis un exercice à écrire avant d'ouvrir le corrigé.</p>`,
apres:`<a href="#/express/calc/ccf">Le parcours du CC final</a> reprend tout sur le sujet de janvier 2026. Pas dans cette feuille : <a href="#/express/calc/ccf/notion/sm">un second membre plus dur à l'ordre 2</a> et les racines d'un complexe.`,
parties:[
{t:"Étudier une fonction",min:12,info:"Exercice 1 du CC3 de 2026 et des deux derniers CC1.",h:`
<p><b>Le domaine</b> : les $x$ où $f(x)$ se calcule. Un dénominateur ne doit pas valoir $0$, un $ln$ veut un nombre $&gt; 0$, une racine un nombre $≥ 0$.</p>
<p><b>La dérivée</b> donne la pente : $f′ &gt; 0$, $f$ monte ; $f′ &lt; 0$, $f$ descend. Pour un quotient, $(u/v)′ = (u′v − uv′)/v²$.</p>
<p><b>Exemple.</b> $f(x) = (x² + 3)/(x − 1)$.</p>
<ol><li><b>Domaine</b> : $x − 1 ≠ 0$, donc $ℝ$ sans $1$.</li>
<li><b>Limites en $±∞$</b> : on garde les plus grandes puissances. $x²/x = x$, donc $−∞$ en $−∞$ et $+∞$ en $+∞$.</li>
<li><b>Limites en $1$</b> : le haut tend vers $4$, le bas vers $0$. Seul le signe du bas compte : $−∞$ à gauche, $+∞$ à droite.</li>
<li><b>Dérivée</b> : $f′(x) = (2x(x − 1) − (x² + 3))/(x − 1)²$ $= (x² − 2x − 3)/(x − 1)²$ $= ((x + 1)(x − 3))/(x − 1)²$.</li>
<li><b>Signe</b> : le bas est positif. Le haut est positif avant $−1$ et après $3$, négatif entre les deux. $f$ monte jusqu'à $f(−1) = −2$, descend, puis remonte à partir de $f(3) = 6$.</li></ol>
<p><b>Factorise le haut de $f′$</b>, ne le développe pas : c'est la forme factorisée qui donne le signe.</p>
<p>Une forme $0/0$ : simplifie, ou reconnais $(e^{kx} − 1)/x → k$ et $sin(x)/x → 1$ en $0$.</p>
${toi(5,`<p>$f(x) = (x² + x + 4)/(x + 1)$. 1) Domaine. 2) Limites en $±∞$, puis en $−1$ des deux côtés. 3) $f′(x)$, factorisée. 4) Le tableau de variation.</p>`,
`<ol><li>$ℝ$ sans $−1$.</li><li>En $±∞$, comme $x²/x = x$ : $−∞$ et $+∞$. En $−1$, le haut tend vers $4$ : $−∞$ à gauche, $+∞$ à droite.</li>
<li>$f′(x) = ((2x + 1)(x + 1) − (x² + x + 4))/(x + 1)²$ $= (x² + 2x − 3)/(x + 1)²$ <b>$= ((x + 3)(x − 1))/(x + 1)²$</b>.</li>
<li>$f$ monte jusqu'à $f(−3) = −5$, descend de $−3$ à $−1$, puis de $−1$ à $1$, et remonte à partir de $f(1) = 3$.</li></ol><p><b>Piège</b> : écrire que $f$ descend « de $−3$ à $1$ ». Le domaine est coupé en $−1$.</p>`)}`},

{t:"Calculer une intégrale",min:14,info:"Exercice 2 du CC3 de 2026 : trois changements de variable, deux intégrations par parties.",h:`
<p><b>Une primitive</b> $F$ de $f$ est une fonction qui a $f$ pour dérivée. Alors $∫_{a}^{b} f(x) dx = [F(x)]_{a}^{b}$ $= F(b) − F(a)$.</p>
<p>À savoir : $xⁿ$ a pour primitive $x^{n+1}/(n + 1)$, $1/x$ a $ln(x)$ pour $x &gt; 0$, $e^{ax}$ a $e^{ax}/a$, $cos$ a $sin$, $sin$ a $−cos$.</p>
<p><b>Le changement de variable</b> : tu vois une fonction $u$ <b>et sa dérivée</b> à côté. On remplace trois choses : la fonction, le $dx$ et les bornes.</p>
$$I = ∫_{0}^{1} 6x(3x² + 1)² dx$$
<p>On pose $u = 3x² + 1$, donc $du = 6x dx$. Bornes : $x = 0$ donne $u = 1$, $x = 1$ donne $u = 4$.</p>
$$I = ∫_{1}^{4} u² du ;; = [u³/3]_{1}^{4} ;; = 21$$
<p><b>L'intégration par parties</b>, pour un produit : on dérive $u$, on prend une primitive $v$ de $v′$.</p>
$$∫_{a}^{b} uv′ dx = [uv]_{a}^{b} − ∫_{a}^{b} u′v dx$$
<p>Qui dériver ? Le $ln$ en premier choix, puis le polynôme, puis l'exponentielle.</p>
<p>$J = ∫_{0}^{1} xe^{2x} dx$ : $u = x$, $v′ = e^{2x}$, donc $u′ = 1$ et $v = e^{2x}/2$.</p>
$$J = [xe^{2x}/2]_{0}^{1} − ∫_{0}^{1} e^{2x}/2 dx ;; = e²/2 − (e² − 1)/4 ;; = (e² + 1)/4$$
${toi(7,`<p>Calculer $K = ∫_{0}^{1} 3x²/(x³ + 2) dx$ avec $u = x³ + 2$, puis $L = ∫_{1}^{e} x² ln(x) dx$ par parties.</p>`,
`<p>$du = 3x² dx$, et les bornes deviennent $2$ et $3$.</p>$$K = ∫_{2}^{3} du/u ;; = ln(3) − ln(2) ;; = ln(3/2)$$<p>Pour $L$ : $u = ln(x)$ et $v′ = x²$, donc $u′ = 1/x$ et $v = x³/3$.</p>$$L = [(x³/3) ln(x)]_{1}^{e} − ∫_{1}^{e} x²/3 dx ;; = e³/3 − (e³ − 1)/9 ;; = (2e³ + 1)/9$$<p><b>Piège</b> : garder les bornes en $x$ après avoir changé de variable.</p>`)}`},

{t:"Équation différentielle d'ordre 1",min:12,info:"Exercice 3 du CC3 de 2026, exercice 1 du CC2 de 2025.",h:`
<p>On cherche une <b>fonction</b> $y$ qui vérifie $y′ + a(x)y = b(x)$. Toujours quatre étapes.</p>
<p><b>Exemple.</b> $y′ + 2y = 4xe^{−2x}$, avec $y(0) = 3$.</p>
<ol><li><b>Sans second membre</b> : $y′ + 2y = 0$. Les solutions sont $Ce^{−A(x)}$, où $A$ est une primitive de $a$. Ici $a(x) = 2$, $A(x) = 2x$ : $y = Ce^{−2x}$.</li>
<li><b>Variation de la constante</b> : on cherche $y = C(x)e^{−2x}$. En remplaçant dans l'équation, les termes en $C(x)$ s'en vont. Il reste $C′(x)e^{−2x} = 4xe^{−2x}$, donc $C′(x) = 4x$ et $C(x) = 2x²$.</li>
<li><b>Toutes les solutions</b> : $y = (2x² + C)e^{−2x}$, avec $C ∈ ℝ$.</li>
<li><b>La condition</b>, à la fin : $y(0) = C = 3$. La solution est <b>$y = (2x² + 3)e^{−2x}$</b>.</li></ol>
<p><b>Attention au signe</b> : l'équation s'écrit avec « $+ a(x)y$ ». Pour $y′ − y/x$, on a $a(x) = −1/x$, $A(x) = −ln(x)$, et $e^{−A(x)} = e^{ln(x)} = x$.</p>
<p><b>Contrôle</b> : dérive ta solution et remets-la dans l'équation. Une minute, et tu es sûr.</p>
${toi(6,`<p>Sur $]0 ; +∞[$, résoudre $y′ − y/x = 2x²$, avec $y(1) = 5$.</p>`,
`<ol><li>Sans second membre : $a(x) = −1/x$, donc $y = Ce^{ln(x)} = Cx$.</li><li>$y = C(x)x$ : il reste $C′(x)x = 2x²$, donc $C′(x) = 2x$ et $C(x) = x²$.</li><li>Toutes les solutions : $y = x³ + Cx$.</li><li>$y(1) = 1 + C = 5$, donc $C = 4$ et <b>$y = x³ + 4x$</b>.</li></ol><p>Contrôle : $y′ − y/x = 3x² + 4 − x² − 4 = 2x²$.</p>`)}`},

{t:"Équation différentielle d'ordre 2",min:10,info:"CC2 de 2025 et de 2026. Une recette avec trois cas.",h:`
<p>$ay″ + by′ + cy = 0$, avec des nombres $a, b, c$. On résout l'<b>équation caractéristique</b> $ar² + br + c = 0$.</p>
<ul><li>$Δ &gt; 0$, racines $r_{1}$ et $r_{2}$ : $y = C_{1}e^{r_{1}x} + C_{2}e^{r_{2}x}$.</li><li>$Δ = 0$, racine $r$ : $y = (C_{1} + C_{2}x)e^{rx}$.</li><li>$Δ &lt; 0$, racines $α ± iβ$ : $y = e^{αx}(C_{1} cos(βx) + C_{2} sin(βx))$.</li></ul>
<p><b>Avec un second membre</b>, on ajoute une solution particulière de la même forme que lui.</p>
<p><b>Exemple.</b> $y″ − 5y′ + 4y = 8x − 2$, avec $y(0) = 3$ et $y′(0) = 6$.</p>
<ol><li>$r² − 5r + 4 = (r − 1)(r − 4)$ : $C_{1}e^{x} + C_{2}e^{4x}$.</li>
<li>On cherche $y_{p} = ax + b$ : $−5a + 4ax + 4b = 8x − 2$. Donc $4a = 8$, $a = 2$, puis $4b = 8$, $b = 2$.</li>
<li>$y = C_{1}e^{x} + C_{2}e^{4x} + 2x + 2$.</li>
<li>$y(0) = C_{1} + C_{2} + 2 = 3$ et $y′(0) = C_{1} + 4C_{2} + 2 = 6$ : $C_{2} = 1$ et $C_{1} = 0$. <b>$y = e^{4x} + 2x + 2$</b>.</li></ol>
${toi(5,`<p>Résoudre $y″ + 4y = 8$, avec $y(0) = 3$ et $y′(0) = 2$.</p>`,
`<ol><li>$r² + 4 = 0$ : $r = ±2i$, donc $α = 0$ et $β = 2$. $C_{1} cos(2x) + C_{2} sin(2x)$.</li><li>Solution particulière constante : $4y = 8$, donc $y = 2$.</li><li>$y = C_{1} cos(2x) + C_{2} sin(2x) + 2$. $y(0) = C_{1} + 2 = 3$, donc $C_{1} = 1$. $y′(0) = 2C_{2} = 2$, donc $C_{2} = 1$. <b>$y = cos(2x) + sin(2x) + 2$</b>.</li></ol><p><b>Piège</b> : calculer $C_{1}$ et $C_{2}$ avant d'ajouter la solution particulière.</p>`)}`},

{t:"Module, argument, et une valeur exacte de cos",min:12,info:"Exercice 4 du CC3 de 2026, exercice 2 du CC2 de 2025.",h:`
<p>$z = a + ib$, avec $i² = −1$, est un point du plan. Son <b>module</b> $|z| = √(a² + b²)$ est sa distance à $0$. Son <b>argument</b> $θ$ est son angle : $cos(θ) = a/|z|$ et $sin(θ) = b/|z|$.</p>
<p><b>Forme exponentielle</b> : $z = |z|e^{iθ}$, où $e^{iθ} = cos(θ) + i sin(θ)$. Pour un produit, <b>les modules se multiplient et les arguments s'ajoutent</b>.</p>
<p><b>Exemple.</b> $u = √3 + i$ et $v = 1 + i$. Trouver $cos(5π/12)$.</p>
<ol><li>$|u| = √4 = 2$, $cos(θ) = √3/2$ et $sin(θ) = 1/2$ : $θ = π/6$. De même, $|v| = √2$ et son argument est $π/4$.</li>
<li>Avec les angles : $uv = 2√2e^{i5π/12}$, car $π/6 + π/4 = 5π/12$.</li>
<li>En développant : $uv = √3 + i√3 + i + i²$ $= (√3 − 1) + i(√3 + 1)$.</li>
<li>Les deux parties réelles sont égales : $2√2 cos(5π/12) = √3 − 1$. Donc <b>$cos(5π/12) = (√3 − 1)/(2√2)$</b>.</li></ol>
<p>L'idée : on calcule le même nombre de deux façons, puis on compare.</p>
${toi(5,`<p>$u = 1 + i√3$ et $v = 1 − i$. 1) Module et argument de $u$, de $v$, de $uv$. 2) Développer $uv$. 3) En déduire $cos(π/12)$ et $sin(π/12)$.</p>`,
`<ol><li>$|u| = 2$, argument $π/3$. $|v| = √2$, argument $−π/4$. Donc $|uv| = 2√2$, argument $π/3 − π/4 = π/12$.</li><li>$uv = 1 − i + i√3 − i²√3$ $= (1 + √3) + i(√3 − 1)$.</li><li>$cos(π/12) = (1 + √3)/(2√2)$ et $sin(π/12) = (√3 − 1)/(2√2)$.</li></ol><p><b>Piège</b> : oublier de diviser par le module $2√2$.</p>`)}`}]});
})();
