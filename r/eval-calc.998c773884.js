/* L'évaluation de Calculus (examen du 8/01) ; mêmes champs que eval-lin.js. x : une expression exacte (e, ln, √, π) ; v : les lettres permises. */
(window.EVAL=window.EVAL||{}).calc={ep:"ccf",feuille:[["etude","lim"],["ipp","chgt","prim"],["ed1"],["ed2","sm"],["pi12"]],themes:[
{n:"ipp",c:"l'intégration par parties",rap:"$∫u′v = [uv] − ∫uv′$ : on dérive le polynôme ou le ln, on intègre l'autre.",q:[
 {s:"Tombé en janvier 2026, ex. 2 d et e",q:"Calcule $∫_{0}^{1} (2x + 1)e^{x} dx$. Donne la valeur exacte.",x:1,r:"e+1",montre:"$e + 1$",f:"par exemple 2e − 3",m:1.1,e:"$[(2x + 1)e^{x}]_{0}^{1} − ∫_{0}^{1} 2e^{x} dx = (3e − 1) − (2e − 2) = e + 1$."},
 {s:"Tombé en janvier 2026, ex. 2 d",q:"Calcule $∫_{1}^{e} x ln(x) dx$. Donne la valeur exacte.",x:1,r:"(e^2+1)/4",montre:"$(e² + 1)/4$",f:"par exemple (e^2 − 3)/2",m:1.2,e:"$[x²/2 ln(x)]_{1}^{e} − ∫_{1}^{e} x/2 dx = e²/2 − (e² − 1)/4 = (e² + 1)/4$."}]},
{n:"etude",c:"l'étude de fonction",rap:"Domaine, limites, $f′$ factorisée, son signe, puis le tableau.",q:[
 {s:"Tombé en janvier 2026, ex. 1",q:"$f(x) = x²e^{−x}$ sur $]0 ; +∞[$. $f$ a un maximum, atteint en $x = a$. Donne $a$.",r:"2",l:"$a$",m:0.7,e:"$f′(x) = (2x − x²)e^{−x} = x(2 − x)e^{−x}$ : positif avant $2$, négatif après."},
 {s:"Tombé en janvier 2026, ex. 1",q:"$f(x) = ln(x)/x²$ sur $]0 ; +∞[$. $f$ a un maximum, atteint en $x = a$. Donne la valeur exacte de $a$.",x:1,r:"√e",montre:"$√e$",l:"$a$",f:"par exemple e^3 ou √2",m:0.9,e:"$f′(x) = (1 − 2ln(x))/x³$, nulle quand $ln(x) = 1/2$, donc $a = √e$."}]},
{n:"ed1",c:"l'équation d'ordre 1",av:["cc2/ed1"],rap:"Solution de l'équation sans second membre, puis variation de la constante, puis la condition initiale.",q:[
 {s:"TD 2 ; CC2 de 2025, ex. 1",q:"$y′ + 2y = 6$ et $y(0) = 0$. La solution s'écrit $y(x) = a + be^{−2x}$. Donne $a$ et $b$.",r:"3;-3",l:"$a$ ; $b$",m:0.6,e:"La constante $3$ est solution, et $y(0) = 3 + b = 0$ donne $b = −3$."},
 {s:"Tombé en janvier 2026, ex. 3, et au CC2 de 2025, ex. 1",q:"$xy′ + y = 2x$ sur $]0 ; +∞[$, et $y(1) = 3$. Calcule $y(2)$.",r:"3",l:"$y(2)$",m:1.2,e:"Sans second membre : $y = C/x$. Variation de la constante : $C′(x) = 2x$, donc $y = x + C/x$. $y(1) = 3$ donne $C = 2$, et $y(2) = 2 + 1 = 3$."}]},
{n:"chgt",c:"le changement de variable",rap:"On pose $t$, on remplace $dx$ et les deux bornes.",q:[
 {s:"Tombé en janvier 2026, ex. 2 a à c",q:"Calcule $∫_{0}^{1} 2x/(1 + x²)² dx$, en posant $t = 1 + x²$.",r:"1/2",m:0.8,e:"$dt = 2x dx$, et $t$ va de $1$ à $2$ : $∫_{1}^{2} dt/t² = 1 − 1/2 = 1/2$."},
 {s:"Tombé en janvier 2026, ex. 2 a à c",q:"Calcule $∫_{1}^{4} 1/(√x(1 + √x)) dx$, en posant $t = √x$. Donne la valeur exacte.",x:1,r:"2ln(3/2)",montre:"$2ln(3/2)$",f:"par exemple 3ln(5/2)",m:1.2,e:"$dt = dx/(2√x)$, et $t$ va de $1$ à $2$ : $∫_{1}^{2} 2/(1 + t) dt = 2ln(3) − 2ln(2)$."}]},
{n:"pi12",c:"module et argument",av:["cc2/module","cc2/pi12"],rap:"Le module d'un quotient est le quotient des modules, son argument est la différence des arguments.",q:[
 {s:"Tombé au CC2 de 2025, ex. 2 c",q:"$z = −1 + i$. Donne son argument dans $]−π ; π]$, en radians.",x:1,r:"3π/4",montre:"$3π/4$",f:"par exemple −π/6",m:0.5,e:"$z$ est en haut à gauche : $cos θ = −√2/2$ et $sin θ = √2/2$, donc $θ = 3π/4$."},
 {s:"Tombé au CC2 de 2025, ex. 2 d, et en janvier 2026, ex. 4",q:"$z = (1 + i)/(√3 + i)$. Donne son argument dans $]−π ; π]$, en radians.",x:1,r:"π/12",montre:"$π/12$",f:"par exemple −π/6",m:0.8,e:"$π/4 − π/6 = π/12$."}]},
{n:"ed2",c:"l'équation d'ordre 2",av:["cc2/ed2"],rap:"L'équation $r² + br + c = 0$ donne la forme des solutions ; les deux conditions donnent les constantes.",q:[
 {s:"Tombé au CC2 de 2025, ex. 3",q:"$y″ − 5y′ + 6y = 0$. Les solutions sont $Ae^{px} + Be^{qx}$, avec $p &lt; q$. Donne $p$ et $q$.",r:"2;3",l:"$p$ ; $q$",m:0.5,e:"$r² − 5r + 6 = (r − 2)(r − 3)$."},
 {s:"Tombé au CC2 de 2025, ex. 3",q:"$y″ − 4y′ + 4y = 0$, avec $y(0) = 1$ et $y′(0) = 5$. La solution s'écrit $(A + Bx)e^{2x}$. Donne $A$ et $B$.",r:"1;3",l:"$A$ ; $B$",m:0.9,e:"$y(0) = A = 1$, et $y′(0) = B + 2A = 5$, donc $B = 3$."}]},
{n:"prim",c:"reconnaître une primitive",rap:"On cherche $u′$ à côté de $u$ : $u′/u$ donne $ln|u|$, $u′u^{n}$ donne $u^{n+1}/(n + 1)$.",q:[
 {s:"Tombé en janvier 2026, ex. 3 d",q:"$F$ est la primitive de $x/(x² + 1)$ avec $F(0) = 0$. Donne la valeur exacte de $F(1)$.",x:1,r:"ln(2)/2",montre:"$ln(2)/2$",l:"$F(1)$",f:"par exemple 3ln(5)",m:0.7,e:"$F(x) = ln(x² + 1)/2$, donc $F(1) = ln(2)/2$."}]},
{n:"lim",c:"calculer une limite",rap:"Une forme $0/0$ : on factorise, ou on prend la quantité conjuguée s'il y a des racines.",q:[
 {s:"TD 1, ex. 2 d",q:"Donne la limite de $(√(1 + 3x) − √(1 − x))/x$ quand $x → 0$.",r:"2",m:0.8,e:"Quantité conjuguée : le haut devient $(1 + 3x) − (1 − x) = 4x$. Il reste $4/(√(1 + 3x) + √(1 − x))$, qui tend vers $4/2 = 2$."}]},
{n:"sm",c:"ordre 2 avec second membre",rap:"On cherche une solution de la même forme que le second membre, puis on ajoute celles sans second membre.",q:[
 {s:"TD 2, ex. 4 ; CC2 de 2023, ex. 1",q:"$y″ − y = 4e^{3x}$ a une solution de la forme $ae^{3x}$. Donne $a$.",r:"1/2",l:"$a$",m:0.5,e:"$9a − a = 4$, donc $a = 1/2$."}]},
{n:"cx",c:"le second degré dans ℂ",rap:"$Δ &lt; 0$ : deux solutions conjuguées, $(−b ± i√(−Δ))/(2a)$.",q:[
 {s:"TD 3, les équations dans ℂ",q:"Les solutions de $z² − 2z + 10 = 0$ sont $1 ± bi$, avec $b &gt; 0$. Donne $b$.",r:"3",l:"$b$",m:0.5,e:"$Δ = 4 − 40 = −36$, donc $z = (2 ± 6i)/2 = 1 ± 3i$."}]}
]};
