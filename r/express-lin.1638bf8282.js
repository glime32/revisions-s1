/* Trois parcours d'Algèbre : les chapitres 1 à 4 en 1 h (clé « cc1 » : pas de CC1 cette année, annulé le 20/11 ; ce contenu fait 40 % du CC2 et s'ouvre depuis le parcours du CC2), le CC2 (jeudi 17/12, sur les CC2 de 2022 à 2024), puis l'examen de janvier en 2 h (sur les examens de janvier 2024 et 2026, sans les polynômes pas encore vus). Chapitres 1 à 4 : la liste de dix points annoncée par le prof le 11/11 pour le CC1.
   Aucun barème connu : les points sont ceux des thèmes de matiere-lin.js (estimés d'après la longueur des exercices de la liste).
   Le sujet sera pris parmi ces exercices : les exemples des méthodes sont donc les exercices de la liste eux-mêmes.
   Tous les calculs sont refaits par tools/verif/express/lin.js. Les exercices sont tirés de gen-lin.js. */
(()=>{
const Z="0<sub>ℝⁿ</sub>",V=s=>`<span class="vec">${s}</span>`,M=A=>`<span class="mat" style="--n:${A[0].length}">${A.flat().map(x=>`<span>${String(x).replace("-","−")}</span>`).join("")}</span>`;
/* une matrice centrée sur sa ligne, avec ce qui la précède (« A = ») ; MD : la double matrice (A | B) */
const D=(avant,m)=>`<span class="mxd">${avant?`$${avant}$ `:""}${m}</span>`,MD=(A,B)=>`<span class="mat" style="--n:${A[0].length+B[0].length}">${A.map((l,i)=>l.concat(B[i]).map((x,j)=>`<span${j===l.length?' class="au"':""}>${String(x).replace("-","−")}</span>`).join("")).join("")}</span>`;
/* les deux dessins du plan : f1h-lin.js */
const {d:FIG_D,p:FIG_P}=window.FIG_LIN||{d:"",p:""};
(window.EXPRESS=window.EXPRESS||{}).lin={cc1:{
 t:"Algèbre, chapitres 1 à 4 en 1 h",du:"de la liste",au:"dans la liste",
 lead:"Il n'y a pas de CC1 d'algèbre cette année : il a été annulé le 20/11. Son programme, les chapitres 1 à 4, revient au CC2 : 40 % du sujet d'après le prof (oral du 3/12, rapporté par un camarade). Ce parcours suit la liste de dix points que le prof avait annoncée le 11/11 pour ce CC1 (les 2 questions de cours, TD 1 ex. 1 et 7, TD 2 ex. 10, 12 et 13, TD 3 ex. 3, 4 et 5) : ce sont les exercices qu'il a choisis lui-même dans ces chapitres. Le CC2 n'est pas limité à cette liste. Pour chaque notion : l'essentiel, la méthode sur l'exercice même de la liste, puis un exercice à faire toi-même avant de voir la correction. À la fin, un sujet express noté sur 20 (barème inconnu : les points sont estimés par moi).",
 carte:"la liste annoncée par le prof en 1 h, le pivot de Gauss d'abord, puis un sujet express noté sur 20.",
 blancLead:"Quatre questions prises dans la liste du prof : la définition, un pivot de Gauss, une condition sur a, b, c, puis une combinaison linéaire. Fais-les sans revenir aux notions : la note qui sort est celle que tu aurais eue (barème estimé par moi).",
 paliers:[[10,"Moyenne assurée"],[14,"Bonne note"]],
 notions:[
 {id:"pivot",t:"Résoudre un système par le pivot de Gauss",pts:4,ou:"TD 2, ex. 10 (dans la liste)",lect:2,exo:{g:"AL1",lv:3},
  ess:`<ul><li>On écrit la <b>matrice augmentée</b> : une ligne par équation, une colonne par inconnue, puis les seconds membres après le trait.</li>
<li>On <b>échelonne</b> : avec le pivot de la ligne 1, on fait des zéros en dessous (L₂ ← L₂ − 2L₁…), puis on recommence avec la ligne 2. Chaque opération s'écrit sur la copie.</li>
<li>On <b>lit</b> : une ligne (0 … 0 | b) avec b ≠ 0 se lit 0 = b, donc aucune solution : S = ∅. Sinon, les inconnues des colonnes qui ont un pivot sont <b>principales</b>, les autres sont <b>libres</b>.</li>
<li>On <b>remonte</b> de bas en haut. Aucune inconnue libre : une seule solution. Au moins une libre : une infinité, écrite avec les inconnues libres.</li></ul>`,
  piege:`Une ligne (0 … 0 | 0) se lit 0 = 0 : elle ne gêne pas. C'est 0 = b avec b ≠ 0 qui rend le système impossible. Et un pivot n'est jamais 0 : échange deux lignes avant.`,
  meth:`<p>TD 2, ex. 10, système 1 : x + 2y − z = 3, 2x + 5y + z = 4, 3x + 7y = 2.</p>
<ol><li>L₂ ← L₂ − 2L₁ et L₃ ← L₃ − 3L₁ : les lignes 2 et 3 deviennent (0 1 3 | −2) et (0 1 3 | −7).</li>
<li>L₃ ← L₃ − L₂ : la ligne 3 devient (0 0 0 | −5), c'est-à-dire 0 = −5. Le système est incompatible : S = ∅.</li></ol>
<p>Système 4 : x + y − 2z + 3t = 1, 2x + 3y + z − t = 4.</p>
<ol><li>L₂ ← L₂ − 2L₁ : la ligne 2 devient (0 1 5 −7 | 2). Pivots en colonnes 1 et 2 : x et y sont principales, z et t sont libres.</li>
<li>On remonte : y = 2 − 5z + 7t, puis x = 1 − y + 2z − 3t = −1 + 7z − 10t.</li>
<li>S = {(−1 + 7z − 10t, 2 − 5z + 7t, z, t) | z, t ∈ ℝ} : une infinité de solutions.</li></ol>`},
 {id:"param",t:"Seconds membres a, b, c et paramètre m",pts:4,ou:"TD 2, ex. 12 et 13 (dans la liste)",lect:2,exo:{g:"AL2",lv:2},
  ess:`<ul><li><b>Seconds membres a, b, c</b> : on fait le pivot avec a, b, c en lettres dans la dernière colonne. La dernière ligne devient (0 0 0 | une expression en a, b, c) : il y a des solutions si et seulement si elle vaut 0.</li>
<li><b>Paramètre m</b> : on ne divise jamais par une expression qui peut être nulle. On met en haut une ligne dont le pivot est un nombre, on échelonne, puis on factorise ce qui reste : 1 − m² = (1 − m)(1 + m).</li>
<li>On <b>discute</b> : le cas où ce coefficient n'est pas nul, puis chaque valeur de m qui l'annule.</li></ul>`,
  piege:`Avec m, la conclusion doit couvrir tous les réels : « si m ≠ 1 et m ≠ −1… ; si m = 1… ; si m = −1… ». Oublier un cas, c'est perdre une bonne partie des points.`,
  meth:`<p>TD 2, ex. 12 : x + 2y − 3z = a, 3x + 8y − 14z = b, 2x + 4z = c.</p>
<ol><li>L₂ ← L₂ − 3L₁ et L₃ ← L₃ − 2L₁ : (0 2 −5 | b − 3a) et (0 −4 10 | c − 2a).</li>
<li>L₃ ← L₃ + 2L₂ : (0 0 0 | −8a + 2b + c).</li>
<li>Le système a au moins une solution si et seulement si −8a + 2b + c = 0, c'est-à-dire c = 8a − 2b.</li></ol>
<p>TD 2, ex. 13 : mx + y = 1, x + my = m.</p>
<ol><li>m peut être nul : L₁ ↔ L₂, puis L₂ ← L₂ − mL₁. On obtient x + my = m et (1 − m²)y = 1 − m².</li>
<li>Si m ≠ 1 et m ≠ −1 : on divise par 1 − m², y = 1, puis x = m − m × 1 = 0. Une seule solution : S = {(0, 1)}.</li>
<li>Si m = 1 : il reste x + y = 1, S = {(1 − y, y) | y ∈ ℝ}. Si m = −1 : il reste x − y = −1, S = {(y − 1, y) | y ∈ ℝ}.</li></ol>`},
 {id:"cours",t:"Les 2 questions de cours : la définition et la proposition 37",pts:3,ou:"les 2 questions de cours de la liste",lect:1.5,
  rappel:{min:4,q:`Sur une feuille, sans regarder : écris la définition d'un sous-espace vectoriel de ℝⁿ, puis démontre la proposition 37 : si v₁, …, vₖ ∈ ℝⁿ, alors Vect(v₁, …, vₖ) est un sous-espace vectoriel de ℝⁿ.`,
   r:`<p>Soit F un sous-ensemble de ℝⁿ. F est un sous-espace vectoriel de ℝⁿ si : ${Z} ∈ F ; ∀x, y ∈ F, x + y ∈ F ; ∀x ∈ F, ∀λ ∈ ℝ, λx ∈ F.</p>
<p>Proposition 37. On vérifie les trois conditions. 1. ${Z} = 0v₁ + … + 0vₖ ∈ Vect(v₁, …, vₖ). 2. Soient x, y ∈ Vect(v₁, …, vₖ) : x = λ₁v₁ + … + λₖvₖ et y = μ₁v₁ + … + μₖvₖ, donc x + y = (λ₁ + μ₁)v₁ + … + (λₖ + μₖ)vₖ ∈ Vect(v₁, …, vₖ). 3. Soient x = λ₁v₁ + … + λₖvₖ et α ∈ ℝ : αx = (αλ₁)v₁ + … + (αλₖ)vₖ ∈ Vect(v₁, …, vₖ).</p>`},
  ess:`<p>La <b>définition 36</b> du poly. Soit F un sous-ensemble de ℝⁿ. On dit que F est un sous-espace vectoriel de ℝⁿ si :</p>
<ul><li>${Z} ∈ F ;</li><li>∀x, y ∈ F, x + y ∈ F ;</li><li>∀x ∈ F, ∀λ ∈ ℝ, λx ∈ F.</li></ul>
<p>La <b>proposition 37</b> : si v₁, …, vₖ ∈ ℝⁿ (k ≥ 1), alors Vect(v₁, …, vₖ) est un sous-espace vectoriel de ℝⁿ. Vect(v₁, …, vₖ) est l'ensemble des combinaisons linéaires λ₁v₁ + … + λₖvₖ. On la démontre en vérifiant les trois conditions de la définition.</p>`,
  piege:`Sans les « ∀ », la définition ne dit rien. Dans la démonstration, x et y ont chacun leurs coefficients (λᵢ pour x, μᵢ pour y). Au point 3, les λᵢ sont déjà les coefficients de x : appelle α le nombre (αx), pour ne pas confondre. Dans la définition, écrire λx est juste.`,
  meth:`<p>La démonstration de la proposition 37, à écrire telle quelle :</p>
<ol><li>${Z} = 0v₁ + … + 0vₖ : c'est une combinaison linéaire de v₁, …, vₖ, donc ${Z} ∈ Vect(v₁, …, vₖ).</li>
<li>Soient x, y ∈ Vect(v₁, …, vₖ). Il existe des réels λ₁, …, λₖ et μ₁, …, μₖ tels que x = λ₁v₁ + … + λₖvₖ et y = μ₁v₁ + … + μₖvₖ. Alors x + y = (λ₁ + μ₁)v₁ + … + (λₖ + μₖ)vₖ, donc x + y ∈ Vect(v₁, …, vₖ).</li>
<li>Soient x ∈ Vect(v₁, …, vₖ) et α ∈ ℝ, avec x = λ₁v₁ + … + λₖvₖ. Alors αx = (αλ₁)v₁ + … + (αλₖ)vₖ, donc αx ∈ Vect(v₁, …, vₖ).</li>
<li>Les trois conditions sont vraies : Vect(v₁, …, vₖ) est un sous-espace vectoriel de ℝⁿ.</li></ol>`},
 {id:"demo",t:"Les démonstrations courtes : λx = 0 et les propriétés de Vect",pts:3.5,ou:"TD 1, ex. 7 et TD 3, ex. 4 (dans la liste)",lect:1.5,
  rappel:{min:4,q:`Sur une feuille, sans regarder : démontre que λx = ${Z} si et seulement si x = ${Z} ou λ = 0 (TD 1, ex. 7). Puis, avec x, y ∈ Vect(u, v) et α, β ∈ ℝ, montre que αx + βy ∈ Vect(u, v) (TD 3, ex. 4).`,
   r:`<p>Avec x = (x₁, …, xₙ). Sens ⇐ : si λ = 0, λx = (0x₁, …, 0xₙ) = ${Z} ; si x = ${Z}, λx = (λ × 0, …, λ × 0) = ${Z}. Sens ⇒ : si λx = ${Z}, alors λxᵢ = 0 pour tout i. Si λ = 0, c'est fini. Sinon, on divise par λ : xᵢ = 0 pour tout i, donc x = ${Z}.</p>
<p>Il existe des réels a, b, c, d tels que x = au + bv et y = cu + dv. Alors αx + βy = (αa + βc)u + (αb + βd)v : c'est une combinaison linéaire de u et v, donc αx + βy ∈ Vect(u, v).</p>`},
  ess:`<ul><li><b>« Si et seulement si »</b> : deux sens à démontrer, ⇐ puis ⇒.</li>
<li><b>Être dans Vect(u, v)</b>, c'est s'écrire au + bv : on calcule, puis on regroupe devant u et devant v.</li>
<li><b>Une inclusion A ⊆ B</b> : on prend un élément quelconque de A et on montre qu'il est dans B. Une égalité, ce sont deux inclusions.</li></ul>`,
  piege:`On ne divise que par un nombre non nul : dans λx = ${Z}, on traite λ = 0 à part. Et chaque démonstration finit par sa conclusion écrite.`,
  meth:`<p>TD 1, ex. 7, avec x = (x₁, …, xₙ) :</p>
<ol><li>⇐ : si λ = 0, λx = (0x₁, …, 0xₙ) = ${Z}. Si x = ${Z}, λx = (λ × 0, …, λ × 0) = ${Z}.</li>
<li>⇒ : si λx = ${Z}, alors λxᵢ = 0 pour tout i. Si λ = 0, c'est fini. Sinon, on divise par λ : xᵢ = 0 pour tout i, donc x = ${Z}.</li></ol>
<p>TD 3, ex. 4 :</p>
<ol><li>${Z} = 0u + 0v + 0w et u = 1u + 0v + 0w (de même pour v et w) : tous sont dans Vect(u, v, w).</li>
<li>x = au + bv et y = cu + dv, donc αx + βy = (αa + βc)u + (αb + βd)v ∈ Vect(u, v).</li>
<li>Vect((2, −1, 3)) = {(2t, −t, 3t) | t ∈ ℝ}.</li>
<li>Un élément de Vect(λu) s'écrit μ(λu) = (μλ)u ∈ Vect(u) : Vect(λu) ⊆ Vect(u). Si λ ≠ 0, tu = (t/λ)(λu) donne l'autre inclusion. Si λ = 0, Vect(λu) = {${Z}}. Il y a égalité si et seulement si λ ≠ 0 ou u = ${Z}.</li></ol>`},
 {id:"cl",t:"Combinaison linéaire ou pas",pts:2,ou:"TD 3, ex. 3 (dans la liste)",lect:1.5,exo:{g:"AL4",lv:1},
  ess:`<ul><li>w est combinaison linéaire de u et v s'il existe des réels α, β tels que w = αu + βv.</li>
<li>Composante par composante, c'est un <b>système</b> dont les inconnues sont α et β. Sa matrice augmentée a <b>une colonne par vecteur</b>, et w après le trait.</li>
<li>Pivot de Gauss : si le système est compatible, la réponse est oui. Aucune inconnue libre : l'écriture est unique ; sinon, il y en a une infinité.</li></ul>`,
  piege:`Les vecteurs vont en colonnes, pas en lignes. Et finis par la vérification : remets tes coefficients dans αu + βv et retrouve w.`,
  meth:`<p>TD 3, ex. 3, question 1 : (−4, 5) est-il combinaison linéaire de (1, 2) et (2, 3) ?</p>
<ol><li>(−4, 5) = α(1, 2) + β(2, 3) donne α + 2β = −4 et 2α + 3β = 5.</li>
<li>L₂ ← L₂ − 2L₁ : −β = 13. Pas de ligne 0 = b avec b ≠ 0, et aucune inconnue libre.</li>
<li>β = −13, puis α = −4 − 2β = 22. Oui, et l'écriture est unique : (−4, 5) = 22(1, 2) − 13(2, 3). Vérification : 22 − 26 = −4 et 44 − 39 = 5.</li></ol>
<p>Question 3 : quatre vecteurs de ℝ³. Le pivot donne trois pivots, aucune ligne 0 = b avec b ≠ 0, et une inconnue libre : oui, avec une infinité d'écritures, une pour chaque valeur de l'inconnue libre.</p>`},
 {id:"vect",t:"Quels vecteurs enlever d'un Vect",pts:2,ou:"TD 3, ex. 5 (dans la liste)",lect:1.5,exo:{g:"AL3",lv:2},
  ess:`<ul><li>La <b>proposition 35</b> : Vect(v₁, …, vₖ, v) = Vect(v₁, …, vₖ) si et seulement si v ∈ Vect(v₁, …, vₖ).</li>
<li>Donc on peut enlever un vecteur sans changer le sous-espace engendré si et seulement s'il est <b>combinaison linéaire des autres</b>.</li>
<li>Pour chaque vecteur, on cherche s'il s'écrit avec les autres (un petit système). Avec deux vecteurs, on regarde s'ils sont colinéaires.</li></ul>`,
  piege:`On enlève un vecteur à la fois, puis on recommence avec ceux qui restent. Dans l'ex. 5, question 2, w = u + v : on peut enlever u, v ou w, mais un seul, car les deux qui restent ne sont pas colinéaires.`,
  meth:`<ol><li>Dans ℝ², u = (1, 2) et v = (−2, −4) : v = −2u. On peut enlever u ou v, un seul : Vect(u, v) = Vect(u) = Vect(v).</li>
<li>u = (1, 0, 1), v = (0, 1, 1), w = (1, 1, 2) : w = u + v. On peut enlever n'importe lequel des trois, mais un seul.</li>
<li>u = (1, 1, 0), v = (0, 1, 1), w = (1, 0, 1) : w = au + bv s'écrit (a, a + b, b) = (1, 0, 1), donc a = 1, b = 1 et a + b = 0 : impossible. Les deux autres essais échouent de la même façon : on ne peut enlever aucun vecteur.</li></ol>`},
 {id:"repere",t:"Changer de repère",pts:1.5,ou:"TD 1, ex. 1 (dans la liste)",lect:1.5,exo:{g:"AL6",lv:0},
  ess:`<ul><li>Le plan a déjà un repère (O ; ${V("i")}, ${V("j")}). (O ; ${V("u")}, ${V("v")}) est un autre <b>repère</b> quand ${V("u")} et ${V("v")} ne sont pas colinéaires : avec leurs coordonnées (a, b) et (c, d) dans (${V("i")}, ${V("j")}), ad − bc ≠ 0 (proposition 32).</li>
<li><b>Du nouveau repère vers l'ancien</b> : si M a pour coordonnées (x′, y′) dans le nouveau, on développe ${V("OM")} = x′${V("u")} + y′${V("v")} avec les coordonnées de ${V("u")} et ${V("v")}.</li>
<li><b>De l'ancien vers le nouveau</b> : on résout ce système en x′ et y′.</li></ul>`,
  piege:`Les coordonnées dans un repère sont uniques : c'est ce qui permet d'égaler les nombres devant ${V("i")} et devant ${V("j")}.`,
  meth:`<p>TD 1, ex. 1 : le repère (O ; ${V("i")} + ${V("j")}, ${V("i")} − ${V("j")}).</p>
<ol><li>Coordonnées (1, 1) et (1, −1) : 1 × (−1) − 1 × 1 = −2 ≠ 0, les vecteurs ne sont pas colinéaires : c'est un repère.</li>
<li>Du nouveau vers l'ancien : ${V("OM")} = x′(${V("i")} + ${V("j")}) + y′(${V("i")} − ${V("j")}) = (x′ + y′)${V("i")} + (x′ − y′)${V("j")}. Dans le premier repère, M a pour coordonnées (x′ + y′, x′ − y′).</li>
<li>De l'ancien vers le nouveau : x = x′ + y′ et y = x′ − y′. En additionnant, x′ = (x + y)/2 ; en soustrayant, y′ = (x − y)/2.</li></ol>`}],
 blanc:[
  {t:"Question de cours : la définition d'un sous-espace vectoriel",ou:"question de cours de la liste",pts:3,g:"AC1",lv:0},
  {t:"Résoudre un système par le pivot de Gauss",ou:"TD 2, ex. 10",pts:7,g:"AL1",lv:4},
  {t:"La condition sur a, b, c",ou:"TD 2, ex. 12",pts:6,g:"AL2",lv:1},
  {t:"Combinaison linéaire ou pas",ou:"TD 3, ex. 3",pts:4,g:"AL4",lv:0}]
},
cc2:{
 t:"Le CC2 d'Algèbre en 1 h",du:"du CC",au:"au CC",
 lead:"Programme dit à l'oral par le prof au CM du 3/12 (source : oral du prof, 3/12, rapporté par un camarade) : 40 % sur le programme du CC1, 60 % sur le chapitre 5 (matrices), et « matrice inversible, comment calculer son inverse » à bien réviser. Les applications linéaires ne sont pas au CC2 : elles sont dans le parcours de l'examen. Ce parcours suit les exercices des CC2 de 2022 à 2024 qui restent au programme, l'inverse d'abord (points estimés par moi, aucun barème connu). Pour chaque notion : l'essentiel, la méthode sur un exercice d'un ancien CC2, puis un exercice à faire toi-même avant de voir la correction. À la fin, un sujet express noté sur 20. Pour les 40 % qui portent sur les chapitres 1 à 4 (systèmes, pivot, Vect), fais aussi le parcours <a href='#/express/lin/cc1'>Algèbre, chapitres 1 à 4 en 1 h</a>.",
 carte:"l'inverse d'une matrice d'abord, puis les autres exercices des anciens CC2 qui restent au programme, en 1 h, et un sujet express noté sur 20.",
 blancLead:"Quatre questions comme aux anciens CC2, sur le programme annoncé le 3/12 : F = G ?, une matrice 3 × 3 à inverser, une famille libre ou liée, puis une relation entre matrices. Fais-les sans revenir aux notions : la note qui sort est celle que tu aurais eue (barème estimé par moi).",
 paliers:[[10,"Moyenne assurée"],[14,"Bonne note"]],
 notions:[
 {id:"inverse",t:"Calculer A⁻¹ par la double matrice",pts:5,ou:"exercice 2 des CC2 2022 à 2024 ; à bien réviser, d'après le prof",lect:1.5,exo:{g:"AL8",lv:1},
  ess:`<ul><li>On écrit la <b>double matrice</b> (A | Iₙ) : A à gauche, la matrice identité à droite.</li>
<li>On fait le pivot de Gauss sur les lignes entières jusqu'à avoir Iₙ à gauche : des zéros sous les pivots, puis <b>au-dessus</b>, et des pivots égaux à 1.</li>
<li>À droite, on lit A⁻¹. Si une ligne de zéros apparaît à gauche, A n'est pas inversible.</li>
<li>On vérifie au moins une ligne de A × A⁻¹ = Iₙ.</li></ul>`,
  piege:`Chaque opération se fait sur toute la ligne, partie droite comprise. Et seulement des opérations sur les lignes, jamais sur les colonnes.`,
  meth:`<p>CC2 2024-2025, ex. 2 :</p>${D("A =",M([[1,-3,0],[-2,5,0],[0,1,1]]))}
<ol><li><b>La double matrice</b> $(A | I₃)$ :${D("",MD([[1,-3,0],[-2,5,0],[0,1,1]],[[1,0,0],[0,1,0],[0,0,1]]))}</li>
<li><b>L₂ ← L₂ + 2L₁</b> : la ligne 2 devient (0 −1 0 | 2 1 0).<br><b>L₃ ← L₃ + L₂</b> : la ligne 3 devient (0 0 1 | 2 1 1).${D("",MD([[1,-3,0],[0,-1,0],[0,0,1]],[[1,0,0],[2,1,0],[2,1,1]]))}</li>
<li><b>L₂ ← −L₂</b> : (0 1 0 | −2 −1 0).<br><b>L₁ ← L₁ + 3L₂</b> : (1 0 0 | −5 −3 0).${D("",MD([[1,0,0],[0,1,0],[0,0,1]],[[-5,-3,0],[-2,-1,0],[2,1,1]]))}</li>
<li><b>À droite, on lit A⁻¹ :</b>${D("A⁻¹ =",M([[-5,-3,0],[-2,-1,0],[2,1,1]]))}<b>Vérification</b>, ligne 1 de A fois les colonnes de A⁻¹ : $1 × (−5) − 3 × (−2) = 1$, $1 × (−3) − 3 × (−1) = 0$, et 0.</li></ol>`},
 {id:"inv2",t:"Inverse d'une matrice 2 × 2 : la formule ad − bc",pts:2,ou:"poly, proposition 84 ; l'inverse est à bien réviser, d'après le prof",lect:1,exo:{g:"AL8",lv:4},
  ess:`<ul><li>La matrice${D("A =",M([["a","b"],["c","d"]]))}est inversible si et seulement si <b>$ad − bc ≠ 0$</b>.</li>
<li>Alors${D("A⁻¹ = 1/(ad − bc) ×",M([["d","−b"],["−c","a"]]))}On échange $a$ et $d$, on change le signe de $b$ et de $c$, puis on divise par $ad − bc$.</li>
<li>Si $ad − bc = 0$, $A$ n'est pas inversible : ses deux lignes sont proportionnelles.</li></ul>`,
  piege:`Seuls b et c changent de signe ; a et d changent de place. Et on divise par ad − bc avec son signe : si ad − bc = −2, on multiplie par −½.`,
  meth:`${D("A =",M([[3,1],[5,3]]))}
<ol><li><b>Le nombre ad − bc.</b> $ad − bc = 3 × 3 − 1 × 5 = 4 ≠ 0$ : $A$ est inversible.</li>
<li><b>On échange a et d</b>, on change le signe de $b$ et de $c$ :${D("",M([[3,-1],[-5,3]]))}</li>
<li><b>On divise par 4.</b>${D("A⁻¹ = (1/4) ×",M([[3,-1],[-5,3]]))}soit les lignes $(3/4, −1/4)$ et $(−5/4, 3/4)$.</li>
<li><b>Vérification</b>, ligne 1 de $A$ fois les colonnes de $A⁻¹$ : $3 × 3/4 + 1 × (−5/4) = 1$ et $3 × (−1/4) + 1 × 3/4 = 0$.</li></ol>`},
 {id:"fg",t:"F = G ? Deux sous-espaces de ℝ⁴",pts:4.5,ou:"exercice 1 des CC2 2022 et 2023 (chapitre 4)",lect:2.5,exo:{g:"AL14",lv:1},
  ess:`<ul><li><b>Une famille génératrice de F</b>, donné par des équations : on résout le système, on écrit les inconnues principales avec les libres, puis on donne la valeur 1 à une libre et 0 aux autres, pour chaque libre.</li>
<li><b>Des équations de G = Vect(u, v)</b> : on écrit (x, y, z, t) = au + bv et on fait le pivot avec x, y, z, t en lettres ; chaque ligne nulle à gauche donne une équation (comme avec des seconds membres a, b, c).</li>
<li><b>F = G</b>, ce sont deux inclusions. G ⊂ F : u et v vérifient les équations de F. F ⊂ G : les vecteurs qui engendrent F vérifient les équations de G.</li>
<li>Un seul vecteur de G qui ne vérifie pas une équation de F suffit : F ≠ G.</li></ul>`,
  piege:`G ⊂ F ne suffit pas pour conclure F = G : il faut aussi F ⊂ G. Et on teste les vecteurs qui engendrent, pas des vecteurs pris au hasard.`,
  meth:`<p>CC2 2023-2024, ex. 1 : $F = {(x, y, z, t) ∈ ℝ⁴ | x + y + z + 2t = 0, x + 2y − z + t = 0}$, c'est-à-dire les $(x, y, z, t)$ de $ℝ⁴$ tels que</p>
$$ {{ x + y + z + 2t = 0 ;; x + 2y − z + t = 0 }}$$
<p>et $G = Vect((−3, 0, −1, 2), (0, 1, 1, −1))$.</p>
<ol><li><b>F.</b> $L₂ ← L₂ − L₁$ donne $y − 2z − t = 0$. Donc
$$y = 2z + t ;; x = −y − z − 2t = −3z − 3t$$
$$F = Vect((−3, 2, 1, 0), (−3, 1, 0, 1))$$</li>
<li><b>G.</b> Le pivot avec $x, y, z, t$ en lettres laisse deux lignes nulles à gauche. $G$ est l'ensemble des $(x, y, z, t)$ tels que
$$ {{ x + 3y − 3z = 0 ;; y − 2z − t = 0 }}$$</li>
<li><b>G ⊂ F.</b> Pour $(−3, 0, −1, 2)$ : $−3 + 0 − 1 + 4 = 0$ et $−3 + 0 + 1 + 2 = 0$. Pour $(0, 1, 1, −1)$ : $0 + 1 + 1 − 2 = 0$ et $0 + 2 − 1 − 1 = 0$.</li>
<li><b>F ⊂ G.</b> Pour $(−3, 2, 1, 0)$ : $−3 + 6 − 3 = 0$ et $2 − 2 − 0 = 0$. Pour $(−3, 1, 0, 1)$ : $−3 + 3 − 0 = 0$ et $1 − 0 − 1 = 0$. <b>Donc F = G.</b></li></ol>`},
 {id:"produit",t:"Le produit de matrices",pts:1.5,ou:"CC1 2024 ex. 5 et feuille 4",lect:1,exo:{g:"AL9",lv:2},
  ess:`<ul><li>AB existe quand A a autant de colonnes que B a de lignes : A de taille n × p et B de taille p × q donnent AB de taille n × q.</li>
<li>Le coefficient (i, j) de AB : la ligne i de A fois la colonne j de B, terme à terme, puis la somme.</li>
<li>En général, AB ≠ BA.</li></ul>`,
  piege:`AB = 0 n'oblige pas A = 0 ou B = 0, et AB = AC n'oblige pas B = C.`,
  meth:`<p>Feuille 4, ex. 3 :</p>${D("A =",M([[1,-1],[3,1]]))}${D("B =",M([[2,1],[-1,1]]))}
<ol><li><b>AB, ligne 1</b> : $1 × 2 + (−1) × (−1) = 3$ et $1 × 1 + (−1) × 1 = 0$.<br><b>Ligne 2</b> : $3 × 2 + 1 × (−1) = 5$ et $3 × 1 + 1 × 1 = 4$.${D("AB =",M([[3,0],[5,4]]))}</li>
<li><b>BA</b>, de la même façon :${D("BA =",M([[5,-1],[2,2]]))}$AB ≠ BA$ : le produit n'est pas commutatif.</li></ol>`},
 /* Sa réponse WA4a du 10/12 : une courte partie « au cas où » en fin de parcours. Un camarade signale que le CM du 3/12
    est allé jusqu'à la section 6.3 du poly ; le mail du prof arrête le programme au chapitre 5. 0 point : hors des 20. */
 {id:"transfo",t:"Au cas où : écrire une transformation avec une matrice (poly 6.1 à 6.3)",pts:0,ou:"poly, sections 6.1 à 6.3 ; aucun exercice dans les feuilles de TD 1 à 4",lect:2,
  rappel:{min:3,q:`<p>Sur une feuille.</p><ol><li>Écris la matrice de la symétrie orthogonale par rapport à l'axe des abscisses, dans le plan.</li><li>Écris la matrice de la projection orthogonale sur le plan d'équation z = 0, dans l'espace.</li><li>On pose A = ${M([[1,2,3],[4,5,6]])}. De quel espace vers quel espace va l'application X ↦ AX ? Calcule l'image de (1, 0, −1).</li></ol>`,r:`<ol><li>Cette symétrie envoie (x, y) sur (x, −y) : l'image de (1, 0) est (1, 0), celle de (0, 1) est (0, −1). La matrice est ${M([[1,0],[0,-1]])}.</li><li>Cette projection envoie (x, y, z) sur (x, y, 0). La matrice est ${M([[1,0,0],[0,1,0],[0,0,0]])}.</li><li>La matrice possède 2 lignes et 3 colonnes : l'application va de ℝ³ vers ℝ². L'image de (1, 0, −1) est (1 × 1 + 2 × 0 + 3 × (−1), 4 × 1 + 5 × 0 + 6 × (−1)) = (−2, −2).</li></ol>`},
  ess:`<ul><li><b>Pourquoi « au cas où »</b> : le mail du prof arrête le programme au chapitre 5. Mais un camarade signale que le cours du 3/12 est allé jusqu'à la section 6.3 du poly, et le prof a dit à l'oral que le programme s'arrête là où en était le cours. Rien n'est confirmé par le prof, donc cette partie ne compte pas dans les 20 points du parcours.</li>
<li>Une matrice à p lignes et n colonnes définit l'application X ↦ AX, de ℝⁿ vers ℝᵖ : le nombre de colonnes donne l'espace de départ, le nombre de lignes l'espace d'arrivée.</li>
<li>Pour trouver la matrice d'une transformation : on écrit l'image de (x, y) en coordonnées, puis on lit les coefficients de x et de y, ligne par ligne. Les colonnes de la matrice sont les images de (1, 0) et de (0, 1).</li>
<li>À reconnaître dans le plan : l'homothétie de rapport λ, ${M([["λ",0],[0,"λ"]])} ; la symétrie orthogonale par rapport à l'axe des abscisses, ${M([[1,0],[0,-1]])} ; par rapport à l'axe des ordonnées, ${M([[-1,0],[0,1]])} ; par rapport à la droite d'équation y = x, ${M([[0,1],[1,0]])}.</li>
<li>Une symétrie garde la composante sur la droite D et change le signe de l'autre composante ; une projection garde la composante sur D et annule l'autre.</li></ul>`,
  piege:`Une matrice à 2 lignes et 3 colonnes part de ℝ³ et arrive dans ℝ² : les colonnes pour le départ, les lignes pour l'arrivée.`,
  meth:`<p>Poly, section 6.1.2 : la symétrie orthogonale par rapport à la droite D d'équation y = x.</p>
<ol><li>D est dirigée par (1, 1). La droite orthogonale D′ est dirigée par (1, −1).</li>
<li>On décompose (x, y) = a(1, 1) + b(1, −1) : a + b = x et a − b = y, donc a = (x + y)/2 et b = (x − y)/2.</li>
<li>La symétrie garde la partie sur D et change le signe de la partie sur D′ : (x, y) devient a(1, 1) − b(1, −1) = (a − b, a + b) = (y, x).</li>
<li>En coordonnées, (x, y) devient (0x + 1y, 1x + 0y) : la matrice est ${M([[0,1],[1,0]])}.</li>
<li>La projection orthogonale sur D garde seulement a(1, 1) = ((x + y)/2, (x + y)/2) : sa matrice est ½ ${M([[1,1],[1,1]])}.</li></ol>`},
 {id:"relation",t:"Inverser grâce à une relation",pts:3,ou:"CC2 2022 ex. 3, 2023 ex. 5, CC1 2024 ex. 6",lect:1,exo:{g:"AL10",lv:1},
  ess:`<ul><li>On calcule A², puis A² − kA, et on reconnaît un multiple de I.</li>
<li>On factorise par A : par exemple A² − 3A = −2I donne A(A − 3I) = −2I, donc A × (−½)(A − 3I) = I.</li>
<li>Conclusion : A est inversible et A⁻¹ = −½(A − 3I) = ½(3I − A).</li></ul>`,
  piege:`On factorise avec I : A² − 3A = A(A − 3I), et « A − 3 » n'a pas de sens. On ne divise jamais par une matrice, seulement par un nombre non nul.`,
  meth:`<p>CC1 2024-2025, ex. 6 : A = ${M([[0,1,-1],[-1,2,-1],[1,-1,2]])}</p>
<ol><li>A² = ${M([[-2,3,-3],[-3,4,-3],[3,-3,4]])}, et A² − 3A = ${M([[-2,0,0],[0,-2,0],[0,0,-2]])} = −2I.</li>
<li>A(A − 3I) = −2I, donc A × ½(3I − A) = I.</li>
<li>A est inversible et A⁻¹ = ½(3I − A) = ½ ${M([[3,-1,1],[1,1,1],[-1,1,1]])}.</li></ol>`},
 {id:"libre",t:"Famille libre ou liée, et la relation",pts:2,ou:"exercice 6 des CC2 2022 et 2023 ; poly, section 5.7",lect:1,exo:{g:"AL11",lv:2},
  ess:`<ul><li>(u, v, w) est <b>libre</b> si au + bv + cw = 0 oblige a = b = c = 0 ; sinon elle est <b>liée</b>.</li>
<li>On résout ce système homogène par le pivot, les vecteurs en colonnes : une colonne sans pivot, la famille est liée ; un pivot dans chaque colonne, elle est libre.</li>
<li>Si elle est liée, une solution non nulle (a, b, c) donne une <b>relation</b> entre les vecteurs. Exemple : si w = u + v, alors u + v − w = 0.</li>
<li>Dans ℝ³, quatre vecteurs sont toujours liés : le système a quatre inconnues pour trois équations.</li></ul>`,
  piege:`Aucun vecteur multiple d'un autre ne suffit pas : (u, v, u + v) est liée.`,
  meth:`<p>CC2 2023-2024, ex. 6 : ((1, −1, 0), (2, −1, 2), (1, 0, 1)).</p>
<ol><li>Les vecteurs en colonnes : ${M([[1,2,1],[-1,-1,0],[0,2,1]])}</li>
<li>L₂ ← L₂ + L₁ : (0 1 1). Puis L₃ ← L₃ − 2L₂ : (0 0 −1).</li>
<li>Un pivot dans chaque colonne : la seule solution est a = b = c = 0. La famille est libre.</li></ol>`},
 {id:"cours",t:"La question de cours : F ∩ G est un sous-espace",pts:2,ou:"CC2 2024 ex. 1 (programme du CC1)",lect:1,
  rappel:{min:3,q:`Sur une feuille, sans regarder : écris la définition d'un sous-espace vectoriel de ℝⁿ. Puis, F et G étant deux sous-espaces vectoriels de ℝⁿ, montre que F ∩ G en est un.`,
   r:`<p>Soit F un sous-ensemble de ℝⁿ. F est un sous-espace vectoriel de ℝⁿ si : ${Z} ∈ F ; ∀x, y ∈ F, x + y ∈ F ; ∀x ∈ F, ∀λ ∈ ℝ, λx ∈ F.</p>
<p>1. ${Z} ∈ F et ${Z} ∈ G, donc ${Z} ∈ F ∩ G. 2. Soient x, y ∈ F ∩ G : x + y ∈ F car F est un sous-espace, et x + y ∈ G de même, donc x + y ∈ F ∩ G. 3. Soient x ∈ F ∩ G et λ ∈ ℝ : λx ∈ F et λx ∈ G, donc λx ∈ F ∩ G.</p>`},
  ess:`<ul><li>La définition 36 : ${Z} ∈ F ; ∀x, y ∈ F, x + y ∈ F ; ∀x ∈ F, ∀λ ∈ ℝ, λx ∈ F.</li>
<li>Pour F ∩ G, on vérifie les trois conditions en se servant de ce que F et G sont des sous-espaces.</li>
<li>F ∪ G n'est pas un sous-espace en général : deux droites distinctes du plan.</li></ul>`,
  piege:`Pour x + y ∈ F ∩ G, il faut le dire pour F et pour G.`,
  meth:`<ol><li>F et G sont des sous-espaces, donc ${Z} ∈ F et ${Z} ∈ G : ${Z} ∈ F ∩ G.</li>
<li>Soient x, y ∈ F ∩ G. Comme x, y ∈ F et que F est stable par addition, x + y ∈ F. De même, x + y ∈ G. Donc x + y ∈ F ∩ G.</li>
<li>Soient x ∈ F ∩ G et λ ∈ ℝ. λx ∈ F et λx ∈ G, donc λx ∈ F ∩ G.</li>
<li>Conclusion : F ∩ G est un sous-espace vectoriel de ℝⁿ.</li></ol>`}],
 blanc:[
  {t:"F = G ?",ou:"exercice 1",pts:5,g:"AL14",lv:1},
  {t:"Inverser une matrice 3 × 3 par la double matrice",ou:"exercice 2",pts:7,g:"AL8",lv:1},
  {t:"Famille libre ou liée, et la relation",ou:"exercice 6 des CC2 2022 et 2023",pts:3,g:"AL11",lv:3},
  {t:"Calculer A² − kA, la relation qui donne l'inverse",ou:"comme l'exercice 3 de 2022 et le 6 du CC1 2024",pts:5,g:"AL10",lv:1}]
},
ct:{
 t:"L'examen d'Algèbre en 1 h 30",du:"de l'examen",au:"à l'examen",duree:90,coeur:["relation","abab","ortho","proj"],court:[0,5,6],
 tj:"L'examen d'Algèbre, un peu chaque jour",jours:[["2026-12-30","relation","abab"],["2026-12-31","ortho"],["2027-01-01","proj"],["2027-01-02","cours"]],feuille:"2027-01-03",suiteJours:"La veille, la feuille d'une heure reprend tout avec d'autres nombres, et t'apprend les trois notions qui rapportent le moins : la matrice d'une application, libre ou liée, deux Vect égaux.",
 lead:"Quatre notions, 10 points sur 20 : ce qui est dans le poly de cette année et qui est tombé en janvier 2024 ou 2026, plus le chapitre 7 (points estimés par moi : aucun barème n'est connu). Le noyau et l'image sont en bas de page, dans « Si tu as le temps » : ils n'ont pas été vus en cours magistral et ne sont pas dans le poly, seulement au TD 5 et dans les anciens examens. Les polynômes et les nombres complexes des anciens sujets ne sont ni dans le poly ni dans les TD de cette année : tu les sautes (pas confirmé par le prof). Pour chaque notion : l'essentiel, la méthode sur un exercice d'un ancien examen, puis un exercice à faire toi-même avant de voir la correction. À la fin, un sujet express noté sur 20. Documents et calculatrice sont interdits.",
 carte:"quatre notions qui font 10 points sur 20, d'abord ce qui est dans le poly, puis un sujet express noté sur 20.",
 courtLead:"Trois questions de calcul sur ce que tu viens de voir : un inverse par une relation, une projection et une distance à un plan. Fais-les sans revenir aux notions. La note qui sort est une estimation (barème estimé par moi) ; le sujet complet, huit questions, est dans « Si tu as le temps ».",
 plusLead:"Ce qui ne tient pas dans 1 h 30 : six notions (10 points sur 20, estimés par moi), dont le noyau et l'image, au cas où, puis le sujet express complet, huit questions. Rien d'ici n'est dans ton planning.",
 blancLead:"Huit questions de calcul, comme aux examens de janvier 2024 et 2026, plus une distance à un plan (chapitre 7) : une relation, une famille liée, le noyau et l'image, un sous-espace, une projection, une distance, puis une inverse. Fais-les sans revenir aux notions. Les démonstrations de cours ne sont pas dans ce sujet : refais-les sur papier avec leurs notions. La note qui sort est une estimation (barème estimé par moi).",
 paliers:[[10,"Moyenne assurée"],[14,"Bonne note"]],
 notions:[
 {id:"kerim",t:"Noyau, image, injective, surjective",pts:4,ou:"examens de janvier 2024 et 2026, ex. 6 ; au cas où : pas vu en cours magistral, pas dans le poly, seulement au TD 5",lect:2,exo:{g:"AL13",lv:2},
  ess:`<ul><li>Quand f est donnée par sa matrice A, on écrit d'abord f(x, y, z) : la ligne i de A donne la i-ème coordonnée.</li>
<li><b>ker f</b>, ce sont les X tels que AX = 0 : on résout ce système homogène et on l'écrit Vect(…).</li>
<li><b>im f</b> est le Vect des colonnes de A. Pour une équation, on fait le pivot sur (A | a b c) : chaque ligne nulle à gauche donne une équation entre a, b, c.</li>
<li>Un seul pivot sert pour les deux. f injective ⇔ ker f = {0}. f surjective ⇔ im f est tout l'espace d'arrivée.</li></ul>`,
  piege:`Pour dire « pas surjective », donne un vecteur qui ne vérifie pas l'équation de l'image, comme (1, 0, 0) ici. Et le noyau vit au départ, l'image à l'arrivée.`,
  meth:`<p>Janvier 2026, ex. 6 : f a pour matrice A = ${M([[-1,3,-3],[1,1,-1],[1,-1,1]])}</p>
<ol><li>f(x, y, z) = (−x + 3y − 3z, x + y − z, x − y + z).</li>
<li>(A | a b c) : L₂ ← L₂ + L₁ donne (0 4 −4 | a + b), et L₃ ← L₃ + L₁ donne (0 2 −2 | a + c).</li>
<li>L₃ ← 2L₃ − L₂ : (0 0 0 | a − b + 2c).</li>
<li>Noyau (a = b = c = 0) : 4y − 4z = 0, donc y = z, puis −x + 3y − 3z = 0 donne x = 0. ker f = Vect((0, 1, 1)) : f n'est pas injective.</li>
<li>Image : (a, b, c) ∈ im f ⇔ a − b + 2c = 0. (1, 0, 0) n'y est pas, car 1 ≠ 0 : f n'est pas surjective.</li></ol>
<p>Janvier 2026, ex. 1, les deux démonstrations (corrigé officiel).</p>
<ol><li>ker f = {x ∈ ℝⁿ | f(x) = 0} est un sous-espace : ${Z} ∈ ker f car f(${Z}) = 0 ; si x, x′ ∈ ker f, f(x + x′) = f(x) + f(x′) = 0 ; si x ∈ ker f et λ ∈ ℝ, f(λx) = λf(x) = 0.</li>
<li>Si ker f = {${Z}} : soient x, x′ avec f(x) = f(x′). Alors f(x − x′) = f(x) − f(x′) = 0, donc x − x′ ∈ ker f, et x = x′. f est injective.</li></ol>`},
 {id:"abab",t:"AB = A + B : deux matrices inverses l'une de l'autre",pts:2,ou:"janvier 2024, ex. 5 et janvier 2026, ex. 4",lect:1,
  rappel:{min:4,q:`<p>Janvier 2024, ex. 5 : $A$ et $B$ sont deux matrices carrées $n × n$ telles que $AB = A + B$. $Iₙ$ est la matrice identité de taille $n$.</p><ol><li>Montrer que $(A − Iₙ)(B − Iₙ) = Iₙ$.</li><li>Que peut-on en déduire sur les matrices $A − Iₙ$ et $B − Iₙ$ ?</li><li>En déduire que $A$ et $B$ commutent.</li></ol>`,
   r:`<ol><li>On développe, puis on remplace $AB$ par $A + B$.$$(A − Iₙ)(B − Iₙ) ;; = AB − A − B + Iₙ ;; = A + B − A − B + Iₙ ;; = Iₙ$$</li>
<li>Leur produit vaut $Iₙ$ : $A − Iₙ$ et $B − Iₙ$ sont inversibles, et inverses l'une de l'autre.</li>
<li>Le produit dans l'autre sens vaut donc $Iₙ$ aussi.$$(B − Iₙ)(A − Iₙ) = Iₙ ;; BA − B − A + Iₙ = Iₙ ;; BA = A + B$$Comme $AB = A + B$, on a $AB = BA$.</li></ol>`},
  ess:`<p><b>Ce que tu sais déjà.</b> Si $MN = I$ avec deux matrices carrées, $N$ est l'inverse de $M$. Et un inverse marche des deux côtés : $NM = I$ aussi.</p>
<p><b>Attention à l'ordre.</b> En général, $AB$ et $BA$ sont deux matrices différentes. Quand $AB = BA$, on dit que $A$ et $B$ <b>commutent</b>.</p>
<p><b>L'idée.</b> Avec $AB = A + B$, on fabrique un produit qui vaut $I$.</p>
<ol><li>On passe tout à gauche.$$AB − A − B = 0$$</li>
<li>On ajoute $I$ des deux côtés.$$AB − A − B + I = I$$</li>
<li>À gauche, c'est un produit développé.$$(A − I)(B − I) = I$$</li></ol>
<p>Pour le vérifier, on développe comme avec des nombres, sans changer l'ordre : $A × B = AB$, $A × (−I) = −A$, $(−I) × B = −B$ et $(−I) × (−I) = I$.</p>`,
  piege:`$A × B$ s'écrit $AB$ et $B × A$ s'écrit $BA$. Écrire l'un à la place de l'autre, c'est supposer ce qu'on te demande de montrer.`,
  meth:`<p><b>Janvier 2026, ex. 4, fait en entier.</b> $A$ et $B$ sont deux matrices carrées avec $AB = A + B$. 1) Montrer que $I − A$ et $I − B$ sont inverses l'une de l'autre. 2) Montrer que $AB = BA$. (Énoncé retrouvé d'après le corrigé du prof.)</p>
<ol><li><b>On développe, puis on remplace $AB$ par $A + B$.</b>$$(I − A)(I − B) ;; = I − B − A + AB ;; = I − B − A + A + B ;; = I$$</li>
<li><b>On conclut la question 1.</b> Le produit vaut $I$, donc $I − A$ et $I − B$ sont inverses l'une de l'autre.</li>
<li><b>On écrit le produit dans l'autre sens.</b> Il vaut $I$ aussi.$$(I − B)(I − A) = I$$</li>
<li><b>On développe.</b>$$I − A − B + BA = I ;; BA = A + B$$</li>
<li><b>On compare.</b> $AB$ et $BA$ valent tous les deux $A + B$, donc $AB = BA$.</li></ol>`},
 {id:"cours",t:"Démontrer « linéaire »",pts:2.5,ou:"janvier 2026, ex. 1 ; poly, théorème 96 et corollaire 97, démonstrations à savoir",lect:2,base:"logique",
  rappel:{min:5,q:`<p>$f : ℝⁿ → ℝᵖ$ et $g : ℝᵖ → ℝ^{q}$.</p><ol><li>Écris la définition de « $f$ est linéaire ».</li><li>$f$ et $g$ sont linéaires. Montre que $g ∘ f$ est linéaire, avec une raison à chaque égalité.</li><li>Montre que $Mat(g ∘ f) = Mat(g) Mat(f)$.</li></ol>`,
   r:`<ol><li>Pour tous $x, x′ ∈ ℝⁿ$ et tout $λ ∈ ℝ$ :$$f(x + x′) = f(x) + f(x′) ;; f(λx) = λf(x)$$</li>
<li>La somme, avec la linéarité de $f$, puis celle de $g$ :$$g ∘ f(x + x′) ;; = g(f(x) + f(x′)) ;; = g(f(x)) + g(f(x′)) ;; = g ∘ f(x) + g ∘ f(x′)$$Le produit par $λ$, dans le même ordre :$$g ∘ f(λx) ;; = g(λf(x)) ;; = λg(f(x)) ;; = λ g ∘ f(x)$$</li>
<li>On pose $A = Mat(f)$ et $B = Mat(g)$. Pour tout $X$ :$$g ∘ f(X) = g(AX) ;; = B(AX) ;; = (BA)X$$La matrice de $g ∘ f$ est $BA$, c'est-à-dire $Mat(g) Mat(f)$.</li></ol>`},
  ess:`<p><b>Les notations.</b> $f : ℝⁿ → ℝᵖ$ prend un vecteur à $n$ coordonnées et en rend un à $p$ coordonnées. $x$ et $x′$ sont deux vecteurs, $λ$ est un nombre.</p>
<p><b>La définition, à savoir par cœur.</b> $f$ est <b>linéaire</b> si, pour tous $x, x′ ∈ ℝⁿ$ et tout $λ ∈ ℝ$ :$$f(x + x′) = f(x) + f(x′) ;; f(λx) = λf(x)$$En mots : on peut ouvrir une somme, et sortir un nombre.</p>
<p><b>$g ∘ f$</b> se lit « $g$ rond $f$ ». On fait $f$ d'abord, puis $g$ sur le résultat : $g ∘ f(x) = g(f(x))$.</p>
<p><b>L'idée de la démonstration.</b> On part de $g ∘ f(x + x′)$. On ouvre la somme à l'intérieur, grâce à $f$. Puis on l'ouvre à l'extérieur, grâce à $g$. À chaque égalité, on écrit la raison à côté : c'est elle qui donne les points.</p>`,
  piege:`$f$ sert avant $g$, car $f$ est à l'intérieur. Mais dans le produit de matrices, $Mat(g)$ est à gauche : $Mat(g) Mat(f)$.`,
  meth:`<p><b>Janvier 2026, ex. 1, question 1, faite en entier</b> (corrigé du prof). D'abord, définir « $f : ℝⁿ → ℝᵖ$ est linéaire ». Ensuite, $f : ℝⁿ → ℝᵖ$ et $g : ℝᵖ → ℝ^{q}$ sont linéaires : montrer que $g ∘ f$ l'est aussi.</p>
<ol><li><b>La définition</b> de l'écran d'avant, avec ses « pour tous ».</li>
<li><b>La somme.</b> « Soient $x, x′ ∈ ℝⁿ$. »$$g ∘ f(x + x′) = g(f(x + x′))$$par définition de $g ∘ f$,$$= g(f(x) + f(x′))$$car $f$ est linéaire,$$= g(f(x)) + g(f(x′))$$car $g$ est linéaire,$$= g ∘ f(x) + g ∘ f(x′)$$par définition de $g ∘ f$.</li>
<li><b>Le produit par un nombre.</b> « Soit $λ ∈ ℝ$. » Mêmes raisons, même ordre.$$g ∘ f(λx) = g(f(λx)) ;; = g(λf(x)) ;; = λg(f(x)) ;; = λ g ∘ f(x)$$</li>
<li><b>La phrase à écrire.</b> « Les deux propriétés sont vraies, donc $g ∘ f$ est linéaire. »</li></ol>
<p><b>Sa matrice (théorème 96 du poly).</b> $A = Mat(f)$ veut dire $f(X) = AX$, et $B = Mat(g)$ veut dire $g(Y) = BY$.$$g ∘ f(X) = g(AX) ;; = B(AX) ;; = (BA)X$$Donc $Mat(g ∘ f) = BA = Mat(g) Mat(f)$.</p>
<details class="ex"><summary><span>L'autre démonstration à savoir (corollaire 97)</span></summary><div class="redac"><p>$f : ℝⁿ → ℝⁿ$ est linéaire, de matrice $A$. $f$ est bijective si et seulement si $A$ est inversible.</p><ol><li>Si $A$ est inversible, on pose $h(X) = A⁻¹X$. Alors $h(f(X)) = A⁻¹AX = X$ et $f(h(X)) = AA⁻¹X = X$. $f$ est bijective, et sa réciproque est $h$.</li><li>Si $f$ est bijective, sa réciproque $f⁻¹$ est linéaire (admis ici). On note $B$ sa matrice. $f ∘ f⁻¹ = Id$ donne $AB = Iₙ$, et $f⁻¹ ∘ f = Id$ donne $BA = Iₙ$ : $A$ est inversible.</li></ol></div></details>`},
 {id:"ortho",t:"Projeté orthogonal, distance, produit vectoriel",pts:3.5,ou:"poly, chapitre 7",lect:2.5,exo:{g:"AL16",lv:3},
  ess:`<p><b>Le produit scalaire.</b> On multiplie les coordonnées une à une, puis on additionne. Pour $(1, 2, 3)$ et $(4, 0, −1)$ :$$1 × 4 + 2 × 0 + 3 × (−1) = 1$$S'il vaut 0, les deux vecteurs sont <b>orthogonaux</b> : ils font un angle droit.</p>
<p><b>La norme</b>, c'est la longueur : $‖x‖ = √(x · x)$. Pour $(1, 2, 2)$, elle vaut $√9 = 3$.</p>
<p><b>Un plan et son vecteur normal.</b> Le plan $P$ a pour équation $ax + by + cz = 0$. Le vecteur $n = (a, b, c)$ est orthogonal à tout le plan : l'équation dit justement que $n · (x, y, z) = 0$.</p>
${FIG_D}
<p><b>La distance de $M$ au plan.</b> Le chemin le plus court est tout droit, le long de $n$. On part de $M$, on enlève $λ$ fois $n$, et on tombe sur le plan en $H$, le <b>projeté orthogonal</b> de $M$.$$H = M − λn$$$λ$ est un nombre à trouver : on écrit que $H$ vérifie l'équation du plan. La distance est la longueur de $λn$.$$d(M, P) = |λ| × ‖n‖$$</p>
<p><b>Si le plan est donné par deux vecteurs</b>, $P = Vect(u, v)$, on calcule d'abord $n$. C'est le <b>produit vectoriel</b> $u ∧ v$, orthogonal à $u$ et à $v$. Ses trois coordonnées :$$u₂v₃ − u₃v₂ ;; u₃v₁ − u₁v₃ ;; u₁v₂ − u₂v₁$$</p>`,
  piege:`Contrôle $n$ en 10 secondes : $n · u = 0$ et $n · v = 0$. Et la distance n'est pas $λ$ : c'est $|λ|$ fois la longueur de $n$, avec sa racine.`,
  meth:`<p><b>Un exercice du poly, fait en entier</b> (page 111, avec un autre point). $P = Vect(u, v)$ avec $u = (1, 1, 0)$ et $v = (0, 1, 1)$, et $M = (3, 0, 0)$. Trouver une équation de $P$, le projeté orthogonal $H$ de $M$, puis $d(M, P)$. Rien de ce chapitre n'est tombé en 2024 ni en 2026. Un camarade dit qu'il y aura un exercice cette année ; le prof ne l'a pas confirmé.</p>
<ol><li><b>Le vecteur normal</b> $n = u ∧ v$, coordonnée par coordonnée.$$1 × 1 − 0 × 1 = 1 ;; 0 × 0 − 1 × 1 = −1 ;; 1 × 1 − 1 × 0 = 1$$Donc $n = (1, −1, 1)$. Contrôle : $n · u = 0$ et $n · v = 0$.</li>
<li><b>L'équation.</b> Les coordonnées de $n$ sont les coefficients.$$x − y + z = 0$$</li>
<li><b>$H$.</b> $H = M − λn = (3 − λ, λ, −λ)$. On le met dans l'équation.$$(3 − λ) − λ + (−λ) = 0 ;; 3 − 3λ = 0 ;; λ = 1$$Donc $H = (2, 1, −1)$.</li>
<li><b>La distance.</b> $‖n‖ = √(1 + 1 + 1) = √3$.$$d(M, P) = 1 × √3 = √3$$</li></ol>
<p><b>Distance à une droite</b> $D = Vect(u)$ de l'espace. Cette fois, $H$ est sur la droite : $H = tu$. On cherche $t$ pour que $M − H$ soit orthogonal à $u$. Avec $M = (1, 3, 1)$ et $u = (1, 2, −1)$ :</p>
<ol><li>$M · u = 6$ et $u · u = 6$, donc $(M − tu) · u = 6 − 6t$. C'est nul pour $t = 1$ : $H = (1, 2, −1)$.</li>
<li>$M − H = (0, 1, 2)$, donc $d(M, D) = √5$.</li></ol>
<details class="ex"><summary><span>L'angle, et sa démonstration à savoir (proposition 103)</span></summary><div class="redac"><p>$x$ et $y$ sont non nuls, et $θ$ est l'angle entre eux.$$x · y = ‖x‖ ‖y‖ cos θ$$On calcule $‖x − y‖²$ de deux façons.</p><ol><li>Avec Al-Kashi dans le triangle :$$‖x‖² + ‖y‖² − 2‖x‖ ‖y‖ cos θ$$</li><li>En développant $(x − y) · (x − y)$ :$$‖x‖² + ‖y‖² − 2 x · y$$</li><li>Les deux sont égaux, donc $x · y = ‖x‖ ‖y‖ cos θ$.</li></ol></div></details>`},
 {id:"proj",t:"Projection et symétrie par rapport à un plan",pts:2.5,ou:"janvier 2026, ex. 7 ; TD 5, ex. 5 ; CC2 2024-2025, ex. 4",lect:2.5,base:"fractions",exo:{g:"AL15",lv:2},
  ess:`<p><b>La même idée que pour la distance.</b> On part d'un vecteur $v$ et on va jusqu'au plan $P$. Mais cette fois, l'énoncé impose la direction : celle d'un vecteur $u$.</p>
${FIG_P}
<ul><li><b>La projection</b> $p$ sur $P$, parallèlement à $D = Vect(u)$ : on suit $u$ et on s'arrête au plan. $p(v) = v − λu$.</li>
<li><b>La symétrie</b> $s$ : on continue d'autant de l'autre côté. $s(v) = v − 2λu$.</li></ul>
<p><b>Exemple.</b> $P : x + y + z = 0$ et $u = (1, 1, −1)$. On prend $v = (x, y, z)$.</p>
<ol><li><b>Trouver $λ$.</b> $v − λu = (x − λ, y − λ, z + λ)$ doit être dans $P$.$$(x − λ) + (y − λ) + (z + λ) = 0$$Donc $λ = x + y + z$.</li>
<li><b>Calculer $p(v)$</b>, en remplaçant $λ$. Première coordonnée : $x − λ = −y − z$. De même, la deuxième vaut $−x − z$ et la troisième $x + y + 2z$.</li>
<li><b>Lire la matrice.</b> Chaque ligne donne les nombres devant $x$, $y$ et $z$.${D("Mat(p) =",M([[0,-1,-1],[-1,0,-1],[1,1,2]]))}</li>
<li><b>La symétrie.</b> $s(v) = 2p(v) − v$. On double la matrice et on enlève 1 sur la diagonale.${D("Mat(s) = 2Mat(p) − I₃ =",M([[-1,-2,-2],[-2,-1,-2],[2,2,3]]))}</li></ol>
<p>On te demande la projection <b>orthogonale</b> ? Tu suis le vecteur normal : $u = n$.</p>`,
  piege:`La projection s'arrête au plan : $v − λu$. La symétrie le traverse : $v − 2λu$. Et dans $2Mat(p) − I₃$, on enlève 1 seulement sur la diagonale.`,
  meth:`<p><b>Janvier 2026, ex. 7, fait en entier</b> (corrigé du prof). Ici, c'est l'inverse : on te donne $f$, et tu montres que c'est une projection.$$f(x, y, z) = ;; (2x − y + z, ;; 3x − 2y + 3z, ;; x − y + 2z)$$$P$ a pour équation $x − y + z = 0$, et $D = Vect(u)$ avec $u = (1, 3, 1)$.</p>
<ol><li><b>$f$ est linéaire</b>, car $f(X) = AX$ avec :${D("A =",M([[2,-1,1],[3,-2,3],[1,-1,2]]))}</li>
<li><b>Les vecteurs qui ne bougent pas.</b> On résout $f(X) = X$. La première ligne donne $2x − y + z = x$, soit $x − y + z = 0$. La deuxième donne la même équation fois 3, la troisième la même. Donc $f(X) = X$ quand $X ∈ P$.</li>
<li><b>Les vecteurs envoyés sur 0.</b> On résout $AX = 0$ par le pivot : $x = z$ et $y = 3z$, donc $X = z(1, 3, 1)$. Ce sont les vecteurs de $D$.</li>
<li><b>$f(X)$ est toujours dans $P$.</b> On le met dans l'équation.$$(2x − y + z) ;; − (3x − 2y + 3z) ;; + (x − y + 2z)$$Tout s'annule : on trouve 0.</li>
<li><b>De $X$ à $f(X)$, on suit $u$.</b>$$f(X) − X = (x − y + z)(1, 3, 1)$$Donc $f$ est la projection sur $P$ parallèlement à $D$.</li>
<li><b>La symétrie</b> $σ$ par rapport à $P$, de direction $D$ : $f(X)$ est au milieu de $X$ et de $σ(X)$, donc $σ(X) = 2f(X) − X$.${D("Mat(σ) = 2A − I₃ =",M([[3,-2,2],[6,-5,6],[2,-2,3]]))}</li></ol>`},
 {id:"relation",t:"Inverser grâce à une relation",pts:2,ou:"janvier 2024, ex. 4 ; CC2 2022 à 2024",lect:1.5,exo:{g:"AL10",lv:2},
  ess:`<p><b>Ce que tu sais déjà.</b> Avec la double matrice, tu trouves une matrice $B$ telle que $AB = I$ : c'est $A⁻¹$. $I$ est la matrice identité, avec des 1 sur la diagonale et des 0 ailleurs. Elle joue le rôle du nombre 1 : $AI = A$.</p>
<p><b>Ce qui change.</b> Ici, pas de pivot. On te donne une égalité avec $A²$, c'est-à-dire $A × A$. On la transforme jusqu'à lire $A × (…) = I$. Ce qui est dans la parenthèse, c'est $A⁻¹$.</p>
<p><b>Un petit exemple.</b> On sait que $A² = 5A − 6I$.</p>
<ol><li><b>Les $A$ d'un côté, $I$ de l'autre.</b>$$5A − A² = 6I$$</li>
<li><b>On met $A$ devant une parenthèse</b>, car $5A = A × 5I$ et $A² = A × A$.$$A(5I − A) = 6I$$</li>
<li><b>On divise par le nombre devant $I$</b>, ici 6.$$A × (1/6)(5I − A) = I$$</li>
<li><b>On lit.</b>$$A⁻¹ = (1/6)(5I − A)$$</li></ol>`,
  piege:`Dans la parenthèse, on écrit $5I$, jamais $5$ tout seul : une matrice moins un nombre, ça n'existe pas. Et on divise par un nombre, jamais par une matrice.`,
  meth:`<p><b>Janvier 2024, ex. 4, fait en entier.</b> 1) Calculer $A²$. 2) Trouver une relation simple entre $A$, $A²$ et $I₅$. 3) En déduire que $A$ est inversible, et écrire son inverse avec $A$ et $I₅$.</p>${D("A =",M([[0,1,1,1,1],[1,0,1,1,1],[1,1,0,1,1],[1,1,1,0,1],[1,1,1,1,0]]))}
<ol><li><b>$A²$.</b> Une case, c'est une ligne de $A$ fois une colonne de $A$.<br>Sur la diagonale, ligne 1 fois colonne 1 :$$0 + 1 + 1 + 1 + 1 = 4$$Ailleurs, ligne 1 fois colonne 2 :$$0 + 0 + 1 + 1 + 1 = 3$$Les autres lignes font pareil : $A²$ a des 4 sur la diagonale et des 3 partout ailleurs.</li>
<li><b>La relation.</b> On cherche deux nombres $a$ et $b$ tels que $A² = aA + bI₅$.<br>Hors de la diagonale, $A$ a des 1 et $I₅$ des 0 : $a = 3$.<br>Sur la diagonale, $A$ a des 0 et $I₅$ des 1 : $b = 4$.$$A² = 3A + 4I₅$$</li>
<li><b>L'inverse.</b> Les $A$ d'un côté, $A$ devant, puis on divise par 4.$$A² − 3A = 4I₅ ;; A(A − 3I₅) = 4I₅ ;; A × ¼(A − 3I₅) = I₅$$</li>
<li><b>La phrase à écrire.</b> « Le produit vaut $I₅$, donc $A$ est inversible, et : »$$A⁻¹ = ¼(A − 3I₅)$$En développant, $A⁻¹ = ¼A − ¾I₅$.</li></ol>
<p>Souvent, l'énoncé t'aide : « calcule $A² − 6A$ ». Tu trouves un nombre fois $I$, et tu reprends à l'étape 3.</p>`},
 {id:"vect",t:"Deux Vect égaux, un vecteur dans une intersection",pts:1,ou:"janvier 2024, ex. 3 ; CC2 2022 à 2024, ex. 1",lect:2,exo:{g:"AL14",lv:1},
  ess:`<p><b>$Vect(a, b)$</b>, ce sont tous les vecteurs qu'on fabrique avec $a$ et $b$ : les $λa + μb$, pour tous les nombres $λ$ et $μ$.</p>
<p><b>Ce que tu sais déjà.</b> « $w$ est-il dans $Vect(a, b)$ ? », c'est un système : $λa + μb = w$, avec $λ$ et $μ$ comme inconnues.</p>
<p><b>$F = G$ ?</b> Il y a deux choses à montrer, jamais une seule :</p>
<ol><li>les vecteurs qui engendrent $F$ sont dans $G$ ;</li><li>les vecteurs qui engendrent $G$ sont dans $F$.</li></ol>
<p><b>Quand $F$ est donné par des équations</b>, c'est plus rapide : on remplace. Avec $F : x + y − z = 0$ :</p>
<ul><li>$(1, 2, 3)$ : $1 + 2 − 3 = 0$, il est dans $F$ ;</li><li>$(1, 1, 1)$ : $1 + 1 − 1 = 1$, il n'y est pas.</li></ul>
<p>Un seul vecteur de $G$ hors de $F$ suffit pour dire $F ≠ G$.</p>
<p><b>$w ∈ F ∩ G$</b> veut dire : $w$ est dans $F$, et il est aussi dans $G$. Encore deux vérifications.</p>`,
  piege:`Une seule des deux vérifications ne suffit pas pour $F = G$. Et « ça se voit » ne vaut rien : écris la combinaison, puis vérifie chaque coordonnée.`,
  meth:`<p><b>Janvier 2024, ex. 3, fait en entier.</b> $u₁ = (0, 1, −2, 1)$, $u₂ = (1, 0, 2, −1)$, $u₃ = (3, 2, 2, −1)$ et $u₄ = (0, 0, 1, 0)$. On note $a = (1, 1, 0, 0)$ et $b = (−1, 1, −4, 2)$. Vrai ou faux, en justifiant ?</p>
<p><b>1) $Vect(u₁, u₂, u₃) = Vect(a, b)$.</b></p>
<ol><li><b>$a$ et $b$ avec les $u$.</b> $a = u₁ + u₂$ et $b = u₁ − u₂$.</li>
<li><b>Les $u$ avec $a$ et $b$.</b> On additionne et on soustrait les deux égalités :$$u₁ = ½(a + b) ;; u₂ = ½(a − b)$$Et $u₃ = 2u₁ + 3u₂$, donc $u₃$ y est aussi.</li>
<li>Les deux sens sont faits : <b>vrai</b>.</li></ol>
<p><b>2) $a ∈ Vect(u₁, u₂) ∩ Vect(u₂, u₃, u₄)$.</b></p>
<ol><li><b>Dans le premier</b> : $a = u₁ + u₂$, déjà vu.</li>
<li><b>Dans le second</b> : on cherche $α$, $β$ et $γ$ tels que $αu₂ + βu₃ + γu₄ = a$.$$α + 3β = 1 ;; 2β = 1 ;; 2α + 2β + γ = 0 ;; −α − β = 0$$La deuxième donne $β = ½$, la première $α = −½$, la troisième $γ = 0$. La quatrième est vraie aussi.</li>
<li>$a = −½u₂ + ½u₃$ : <b>vrai</b>.</li></ol>`},
 {id:"applin",t:"Une application linéaire et sa matrice",pts:1,ou:"janvier 2024, ex. 6 ; janvier 2026, ex. 6 et 7 ; TD 5, ex. 8",lect:1.5,exo:{g:"AL12",lv:2},
  ess:`<p><b>Une application</b> transforme un vecteur en un autre, avec une formule. Par exemple $f(x, y, z) = (x − y, 2z, x)$ : elle envoie $(1, 0, 4)$ sur $(1, 8, 1)$.</p>
<p><b>Ce que tu sais déjà.</b> Un système s'écrit $AX = B$. Une application <b>linéaire</b>, c'est la partie de gauche : $f(X) = AX$. $A$ est la matrice de $f$, notée $Mat(f)$.</p>
<ul><li><b>Ses lignes</b> donnent les coordonnées de $f(x, y, z)$. La ligne $(1, −1, 0)$ donne $x − y$.</li>
<li><b>Ses colonnes</b> sont les images de $(1, 0, 0)$, de $(0, 1, 0)$ et de $(0, 0, 1)$, dans cet ordre.</li></ul>
<p><b>Reconnaître une application linéaire.</b> Dans chaque coordonnée, il n'y a que des nombres fois $x$, $y$ et $z$. Avec une constante ($x + 1$), un produit ($xy$) ou un carré ($x²$), elle n'est pas linéaire. Pour le prouver : $f(0) ≠ 0$, ou un exemple où $f(2X) ≠ 2f(X)$.</p>
<p><b>S'en servir.</b> Linéaire veut dire $f(X + X′) = f(X) + f(X′)$ et $f(λX) = λf(X)$. Si $f(1, 1) = (4, 3)$ et $f(0, 1) = (1, 2)$, alors :$$f(1, 0) = f(1, 1) − f(0, 1) ;; = (3, 1)$$C'est la première colonne de la matrice.</p>
<p><b>Bijective</b> : chaque vecteur d'arrivée vient d'un vecteur de départ, et d'un seul. C'est un système $AX = B$ qui a une seule solution, quel que soit $B$. Autrement dit, $A$ est inversible.</p>`,
  piege:`Pour $A − I₃$, on enlève 1 seulement sur la diagonale, pas partout. Et pour « bijective », il faut une solution, et une seule, pour chaque $(a, b, c)$.`,
  meth:`<p><b>Janvier 2024, ex. 6, questions 1 et 4, faites en entier.</b> $f : ℝ³ → ℝ³$ est l'application linéaire de matrice :</p>${D("A =",M([[1,-1,0],[-2,2,0],[0,0,2]]))}
<p>1) Expliciter $f(x, y, z)$. 4) Montrer que $f − Id$ est bijective. $Id$ est l'application qui ne change rien : $Id(X) = X$, de matrice $I₃$. (Les questions 2 et 3 portent sur le noyau et l'image, rangés « au cas où ».)</p>
<ol><li><b>Question 1.</b> On lit les lignes.$$f(x, y, z) ;; = (x − y, −2x + 2y, 2z)$$</li>
<li><b>Question 4 : la matrice de $f − Id$.</b> On enlève 1 sur la diagonale.${D("A − I₃ =",M([[0,-1,0],[-2,1,0],[0,0,1]]))}</li>
<li><b>Le système.</b> On cherche $(x, y, z)$ envoyé sur $(a, b, c)$.$$−y = a ;; −2x + y = b ;; z = c$$</li>
<li><b>On résout.</b> $y = −a$, puis $−2x = b + a$.$$x = (−a − b)/2 ;; y = −a ;; z = c$$</li>
<li><b>La phrase à écrire.</b> « Pour chaque $(a, b, c)$, il y a une solution, et une seule : $f − Id$ est bijective. »</li></ol>`},
 {id:"libre",t:"Famille libre ou liée",pts:1,ou:"janvier 2026, ex. 5 ; CC2 2022 et 2023, ex. 6",lect:1.5,exo:{g:"AL11",lv:3},
  ess:`<p><b>Ce que tu sais déjà</b> : résoudre un système dont le second membre est nul. « Tout vaut 0 » marche toujours. La question ici : y a-t-il une autre solution ?</p>
<p>On cherche les nombres $a$, $b$ et $c$ tels que $au + bv + cw = 0$.</p>
<ul><li>Une seule solution, $a = b = c = 0$ : la famille $(u, v, w)$ est <b>libre</b>.</li>
<li>Une autre solution existe : la famille est <b>liée</b>. Un des vecteurs se fabrique avec les autres.</li></ul>
<p><b>Exemple.</b> $u = (1, 2, 1)$, $v = (0, 1, 1)$ et $w = (2, 3, 1)$. On met les vecteurs en colonnes, puis on fait le pivot.</p>
${D("",M([[1,0,2],[2,1,3],[1,1,1]]))}
<ol><li>$L₂ − 2L₁$ donne $(0, 1, −1)$, et $L₃ − L₁$ donne aussi $(0, 1, −1)$.</li>
<li>$L₃ − L₂$ donne $(0, 0, 0)$ : la colonne 3 n'a pas de pivot, donc la famille est <b>liée</b>.</li>
<li>La relation : $b = c$ et $a = −2c$. Avec $c = 1$ :$$−2u + v + w = 0$$</li></ol>
<p>Avec un pivot dans chaque colonne, elle aurait été libre. « Linéairement indépendants » veut dire la même chose que « libre ».</p>`,
  piege:`« Liée » veut dire que les nombres ne sont pas tous nuls. Certains peuvent l'être.`,
  meth:`<p><b>Janvier 2026, ex. 5, fait en entier.</b> La famille $(v₁, …, vₖ, v)$ est liée et $(v₁, …, vₖ)$ est libre. Montrer que $v ∈ Vect(v₁, …, vₖ)$, c'est-à-dire que $v$ se fabrique avec $v₁, …, vₖ$. (Énoncé retrouvé d'après le corrigé du prof.)</p>
<ol><li><b>On traduit « liée ».</b> Il existe des nombres $λ₁, …, λₖ$ et $α$, pas tous nuls, tels que :$$λ₁v₁ + … + λₖvₖ + αv = 0$$</li>
<li><b>On veut isoler $v$</b>, donc diviser par $α$. Il faut d'abord montrer que $α ≠ 0$.</li>
<li><b>Et si $α = 0$ ?</b> Il resterait $λ₁v₁ + … + λₖvₖ = 0$ avec des $λᵢ$ pas tous nuls. Impossible, car $(v₁, …, vₖ)$ est libre. Donc $α ≠ 0$.</li>
<li><b>On divise par $α$.</b>$$v = (−λ₁/α)v₁ + … + (−λₖ/α)vₖ$$</li>
<li><b>La phrase à écrire.</b> « $v$ est une combinaison de $v₁, …, vₖ$, donc $v ∈ Vect(v₁, …, vₖ)$. »</li></ol>`}],
 blanc:[
  {t:"Inverser grâce à une relation",ou:"comme l'ex. 4 de janvier 2024",pts:3,g:"AL10",lv:1},
  {t:"Une famille liée : la relation",ou:"CC2, ex. 6",pts:2,g:"AL11",lv:2},
  {t:"Le noyau",ou:"comme l'ex. 6 des deux examens",pts:3,g:"AL13",lv:0},
  {t:"L'image",ou:"comme l'ex. 6 des deux examens",pts:3,g:"AL13",lv:1},
  {t:"Une famille génératrice d'un sous-espace",ou:"comme l'ex. 3 de janvier 2024",pts:2,g:"AL14",lv:0},
  {t:"Une projection et sa symétrie",ou:"comme l'ex. 7 de janvier 2026",pts:2,g:"AL15",lv:3},
  {t:"La distance d'un point à un plan",ou:"poly, chapitre 7",pts:3,g:"AL16",lv:1},
  {t:"Inverser une matrice 3 × 3",ou:"CC2, ex. 2",pts:2,g:"AL8",lv:1}]
}};
const L=window.EXPRESS.lin;
L.ct.notions.push(Object.assign({},L.cc2.notions.find(n=>n.id==="inverse"),{pts:0.5,base:"fractions",ou:"CC2 2022 à 2024, ex. 2 (pas tombé aux examens de 2024 et 2026)",exo:{g:"AL8",lv:2}}));
/* le noyau en dernier : ni dans les cours magistraux, ni dans le poly (29/12) */
L.ct.notions.push(...L.ct.notions.splice(L.ct.notions.findIndex(n=>n.id==="kerim"),1));
})();
