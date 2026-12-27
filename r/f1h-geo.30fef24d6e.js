/* La feuille d'1 h du CC final de Géométrie (11/01). Choix des parties : la forme du CC3 de janvier 2026 (questions de cours 5 à 7 points,
   une figure, un gros exercice en nombres complexes) et des examens de 2024 et 2025. Exercices jumeaux, autres nombres. */
(function(){
const {pose,toi}=window.F1H,an=s=>`<span class="ang">${s}</span>`,ab=s=>`<span class="en-nb">|${an(s)}|</span>`;
pose("geo",{ep:"ccf",t:"Le CC final de Géométrie en 1 h",fin:"Bon CC.",
carte:"les nombres complexes, les rotations, trois démonstrations, les triangles isométriques, Al-Kashi. Tout est expliqué, avec cinq exercices.",
lead:`<p><b>Lundi 11 janvier, 9 h, 2 heures</b>, sans aucun document. Prends des feuilles et un stylo. Dans chaque partie : les mots, un exemple, puis un exercice à écrire avant d'ouvrir le corrigé.</p>`,
apres:`<a href="#/express/geo/ccf">Le parcours du CC final</a> reprend tout sur les sujets de 2024 à 2026. Pas dans cette feuille : <a href="#/express/geo/ccf/notion/compo">composer deux rotations</a>, et les autres démonstrations exigibles, dans les <a href="#/reviser">cartes de Réviser</a>.`,
parties:[
{t:"Distances et angles avec les complexes",min:13,info:"Exercice 2 du CC3 de 2026, exercice 3 de janvier 2025. Le plus gros exercice du sujet.",h:`
<p>Le point $M$ de coordonnées $(x, y)$ est repéré par un seul nombre, son <b>affixe</b> $z_{M} = x + iy$, avec $i² = −1$.</p>
<ul><li><b>Vecteur</b> de $A$ vers $B$ : $z_{B} − z_{A}$, arrivée moins départ.</li>
<li><b>Distance</b> : $AB = |z_{B} − z_{A}|$, avec $|x + iy| = √(x² + y²)$.</li>
<li><b>Angle</b> de $[AB)$ vers $[AC)$ : l'argument de $(z_{C} − z_{A})/(z_{B} − z_{A})$. L'arrivée, $C$, est en haut.</li></ul>
<p>Un nombre de module $1$ s'écrit $e^{iθ} = cos(θ) + i sin(θ)$, et $θ$ est son argument. À reconnaître : $i = e^{iπ/2}$, $(1 + i√3)/2 = e^{iπ/3}$, $(√3 + i)/2 = e^{iπ/6}$.</p>
<p><b>Exemple.</b> $z_{A} = 1 + i$, $z_{B} = 3 + i$, $z_{C} = 2 + i(1 + √3)$.</p>
<ol><li>$z_{B} − z_{A} = 2$, donc $AB = 2$.</li><li>$z_{C} − z_{A} = 1 + i√3$, donc $AC = √(1 + 3) = 2$. $ABC$ est isocèle en $A$.</li>
<li>Le quotient vaut $(1 + i√3)/2 = e^{iπ/3}$ : l'angle en $A$ est $π/3$. Isocèle avec un angle de $π/3$ : <b>$ABC$ est équilatéral</b>.</li></ol>
<p><b>Milieu</b> de $[BC]$ : $(z_{B} + z_{C})/2$. <b>Parallélogramme</b> $ABDC$ : $z_{D} = z_{B} + z_{C} − z_{A}$, on retranche le sommet opposé.</p>
${toi(6,`<p>$z_{A} = 2 + i$, $z_{B} = 5 + 2i$, $z_{C} = 1 + 4i$. 1) Calculer $AB$ et $AC$. 2) Calculer $(z_{C} − z_{A})/(z_{B} − z_{A})$ ; quelle est la nature de $ABC$ ? 3) Affixe du milieu $I$ de $[BC]$. 4) Affixe de $D$ tel que $ABDC$ soit un carré.</p>`,
`<ol><li>$z_{B} − z_{A} = 3 + i$ et $z_{C} − z_{A} = −1 + 3i$ : $AB = AC = √10$.</li><li>$i(3 + i) = 3i − 1$, donc le quotient vaut <b>$i = e^{iπ/2}$</b>. $ABC$ est <b>rectangle et isocèle en $A$</b>.</li><li>$z_{I} = (6 + 6i)/2 = 3 + 3i$.</li><li>$z_{D} = z_{B} + z_{C} − z_{A} = 4 + 5i$. C'est un parallélogramme avec un angle droit et deux côtés voisins égaux, donc un carré.</li></ol><p><b>Astuce</b> : pour diviser par $3 + i$, on multiplie en haut et en bas par $3 − i$.</p>`)}`},

{t:"Rotation, homothétie, translation",min:13,info:"Cours et exercice 2 du CC3 de 2026, exercice 3 de janvier 2025.",h:`
<p>Tourner, agrandir, glisser : chaque transformation est un petit calcul sur l'affixe.</p>
<ul><li><b>Translation</b> : $z + w$, où $w$ est l'affixe du vecteur.</li>
<li><b>Homothétie</b> de centre $ω$ et de rapport $λ$ : $λ(z − ω) + ω$.</li>
<li><b>Rotation</b> de centre $ω$ et d'angle $α$ : $e^{iα}(z − ω) + ω$.</li></ul>
<p><b>L'idée</b> : on enlève le centre, on tourne ou on agrandit autour de $0$, puis on remet le centre.</p>
<p><b>Exemple.</b> La rotation $r$ de centre $A$, $z_{A} = 1 + i$, et d'angle $π/2$. Image de $B$, $z_{B} = 3 + 2i$.</p>
<ol><li>$r(z) = i(z − 1 − i) + 1 + i$.</li><li>$z_{B} − z_{A} = 2 + i$, puis $i(2 + i) = 2i − 1$.</li><li>On remet le centre : $r(z_{B}) = 2i − 1 + 1 + i$ <b>$= 3i$</b>.</li></ol>
<p><b>Dans l'autre sens</b> : on te donne $f(z) = az + b$.</p>
<ul><li>$a = 1$ : translation de vecteur $b$.</li><li>$a$ réel, autre que $0$ et $1$ : homothétie de rapport $a$.</li><li>$a = e^{iα}$, autre que $1$ : rotation d'angle $α$.</li></ul>
<p>Le centre est le point qui ne bouge pas : $az + b = z$, donc $z = b/(1 − a)$. Pour $f(z) = iz + 2$ : rotation d'angle $π/2$, de centre $2/(1 − i) = 1 + i$. C'est $r$, développée.</p>
${toi(5.5,`<p>1) $r$ est la rotation de centre $ω = 2 − i$ et d'angle $−π/2$. Écrire $r(z)$ sous la forme $az + b$, puis l'image de $4 + i$. 2) Reconnaître $f(z) = −2z + 6$ et $h(z) = z − 3 + i$, avec le centre ou le vecteur.</p>`,
`<ol><li>$e^{−iπ/2} = −i$. $r(z) = −i(z − 2 + i) + 2 − i$ $= −iz + 2i + 1 + 2 − i$ <b>$= −iz + 3 + i$</b>.<br>$r(4 + i) = −4i + 1 + 3 + i$ <b>$= 4 − 3i$</b>.</li><li>$f$ : homothétie de rapport $−2$, de centre $6/(1 + 2) = 2$. $h$ : translation de vecteur d'affixe $−3 + i$.</li></ol><p>Contrôle : $r(2 − i) = −2i − 1 + 3 + i = 2 − i$, le centre ne bouge pas.</p><p><b>Piège</b> : dire que le centre est $b$.</p>`)}`},

{t:"Trois réponses de cours à savoir écrire",min:13,info:"Questions de cours : 5 à 7 points. Celles-ci sont tombées au CC3 de 2026.",h:`
<p><b>1. Une isométrie</b> du plan est une application $f : P → P$ <b>bijective</b> telle que $f(A)f(B) = AB$ pour tous $A, B ∈ P$. En clair : elle garde les distances, et chaque point est l'image d'un seul point.</p>
<div class="preuve"><p><b>2. L'image d'un segment.</b> Si $s$ est une isométrie, $s([AB]) ⊂ [s(A)s(B)]$.</p><p>Soit $M ∈ [AB]$. Alors $AM + MB = AB$. Comme $s$ garde les distances, $s(A)s(M) + s(M)s(B) = s(A)s(B)$. Donc $s(M) ∈ [s(A)s(B)]$.</p></div>
<p>L'idée : « être sur le segment » se dit avec des distances, et $s$ les garde.</p>
<div class="preuve"><p><b>3. La tangente.</b> $C$ est un cercle de centre $O$ et de rayon $r$, $Δ$ une droite, $M$ le projeté orthogonal de $O$ sur $Δ$. Si $OM = r$, alors $C ∩ Δ = \{M\}$.</p><p>$M ∈ Δ$ et $OM = r$, donc $M$ est sur les deux. Soit $X ∈ Δ$ avec $X ≠ M$. Le triangle $OXM$ est rectangle en $M$. Pythagore : $OX² = OM² + XM² &gt; r²$. Donc $OX &gt; r$, et $X$ n'est pas sur le cercle.</p></div>
<p>L'idée : $M$ est le point de $Δ$ le plus proche de $O$. Tous les autres sont plus loin que $r$.</p>
<p><b>Le théorème des milieux</b> : $M$ milieu de $[AB]$ et $N$ milieu de $[AC]$. Alors $(MN)$ est parallèle à $(BC)$, et $MN = BC/2$.</p>
${toi(5,`<p>Cache la page. Écrire : 1) la définition d'une isométrie ; 2) la preuve que $s([AB]) ⊂ [s(A)s(B)]$ ; 3) la preuve pour la tangente.</p>`,
`<p>Compare ligne à ligne. Il te faut :</p><ul><li>« bijective » et « $f(A)f(B) = AB$ » ;</li><li>« Soit $M ∈ [AB]$ », puis l'égalité $AM + MB = AB$ ;</li><li>les deux moitiés de la tangente : $M$ est sur les deux, et aucun autre point ne l'est.</li></ul>`)}`},

{t:"Une figure : triangles et angle inscrit",min:11,info:"Exercice 1 du CC3 de 2026 (6 points), exercice 1 de janvier 2024.",h:`
<p>Pour prouver que deux longueurs sont égales, cherche <b>deux triangles isométriques</b>, c'est-à-dire superposables : l'un contient la première, l'autre la seconde. Trois cas suffisent :</p>
<ul><li><b>CCC</b> : trois côtés égaux.</li><li><b>CAC</b> : deux côtés et l'angle <b>entre</b> eux.</li><li><b>ACA</b> : un côté et les deux angles à ses bouts.</li></ul>
<p><b>Exemple.</b> $ABC$ est isocèle en $A$. $D$ est sur $[AB]$ et $E$ sur $[AC]$, avec $AD = AE$. Montrer que $BE = CD$. On compare $ABE$ et $ACD$ : $AB = AC$, $AE = AD$, et l'angle en $A$ est commun. CAC : ils sont isométriques, donc $BE = CD$.</p>
<p><b>L'angle inscrit</b> : $A$, $B$, $C$ sont sur un cercle de centre $O$. L'angle ${an("ACB")} vaut la moitié de l'angle au centre ${an("AOB")} qui voit le même arc. Si $[AB]$ est un diamètre, l'angle au centre est plat : $ABC$ est rectangle en $C$.</p>
<p>Les points $M$ tels que $MA = MB$ forment la <b>médiatrice</b> de $[AB]$.</p>
${toi(4.5,`<p>1) $ABCD$ est un carré, $M$ est sur $[AB]$ et $N$ sur $[BC]$, avec $AM = BN$. Montrer que $DM = AN$. 2) $A$, $B$, $C$ sont sur un cercle de centre $O$, avec ${ab("AOB")} $= π/2$, et $C$ sur le grand arc. Combien vaut ${ab("ACB")} ?</p>`,
`<ol><li>On compare $DAM$ et $ABN$. $DA = AB$ : côtés du carré. $AM = BN$ : énoncé. Les angles en $A$ et en $B$ sont droits, et ils sont entre ces côtés. CAC : les triangles sont isométriques, donc $DM = AN$.</li><li>La moitié : <b>$π/4$</b>.</li></ol><p><b>Piège</b> : trois angles égaux ne suffisent pas. Les triangles ont la même forme, pas forcément la même taille.</p>`)}`},

{t:"Trigonométrie et Al-Kashi",min:10,info:"Exercices 2 et 3 de janvier 2024, cours du CC3 de 2026.",h:`
<p><b>À savoir</b> : $cos(π/6) = √3/2$, $cos(π/4) = √2/2$, $cos(π/3) = 1/2$. Pour $sin$, la même liste à l'envers : $1/2$, $√2/2$, $√3/2$.</p>
<p><b>Additionner deux angles</b> :</p>
<ul><li>$cos(x + y) = cos x cos y − sin x sin y$ ;</li><li>$sin(x + y) = sin x cos y + cos x sin y$.</li></ul>
<p>Avec $y = x$ : $cos(2x) = 2cos²x − 1$ et $sin(2x) = 2 sin x cos x$.</p>
<p><b>Exemple.</b> $5π/12 = π/4 + π/6$. Donc $cos(5π/12) = (√2/2) × (√3/2) − (√2/2) × (1/2)$ $= (√6 − √2)/4$.</p>
<p><b>Al-Kashi</b>, c'est Pythagore pour un triangle quelconque : $BC² = AB² + AC² − 2 AB × AC × cos(Â)$. $Â$ est l'angle entre les deux côtés de droite. S'il est droit, le cosinus vaut $0$ : on retrouve Pythagore.</p>
<p><b>Exemple.</b> $AB = 5$, $AC = 8$, $Â = π/3$ : $BC² = 25 + 64 − 2 × 5 × 8 × 1/2 = 49$, donc $BC = 7$.</p>
${toi(5,`<p>1) $AB = 3$, $AC = 5$, $BC = 7$. Combien vaut l'angle en $A$ ? 2) Calculer $sin(7π/12)$, avec $7π/12 = π/3 + π/4$.</p>`,
`<ol><li>$49 = 9 + 25 − 30 cos(Â)$, donc $cos(Â) = −15/30 = −1/2$ et <b>$Â = 2π/3$</b>.</li><li>$(√3/2) × (√2/2) + (1/2) × (√2/2)$ <b>$= (√6 + √2)/4$</b>.</li></ol><p><b>Piège</b> : pour $cos(x + y)$, le signe entre les deux produits est un moins.</p>`)}`}]});
})();
